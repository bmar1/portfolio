"""Render the supplied V1 Signature edit and City Center loop from their original sources.
Run with the handoff's Film/Edit requirements and FFmpeg. Never writes into the site.
"""
from pathlib import Path
import subprocess as sp
import sys
from tempfile import TemporaryDirectory
import shutil

if len(sys.argv) != 4:
    raise SystemExit("Usage: python render-signature.py PATH_TO_FILM_EDIT NEW_OUTPUT_DIRECTORY REAL_ESRGAN_DIR")

edit = Path(sys.argv[1]).resolve()
runtime = Path(sys.argv[3]).resolve()
out = Path(sys.argv[2]).resolve()
out.mkdir(parents=True, exist_ok=True)
if any((out / (name + ext)).exists() for name in ("ride", "ride-tall", "ride-tall-4k", "window", "window-portrait")
       for ext in (".mp4", ".webp")):
    raise SystemExit("Use a fresh output folder so existing renders stay intact.")
movie = edit / "Train_journey_through_city_48e94b01.mp4"


def replace(text, before, after):
    if text.count(before) != 1:
        raise ValueError(f"Unexpected V1 compositor near {before!r}")
    return text.replace(before, after)


def render(folder, name, text):
    if sys.platform == "win32":
        text = text.replace("backend=\"egl\"", "").replace("backend='egl'", "")
    path = folder / name
    path.write_text(text, encoding="utf-8")
    sp.run([sys.executable, str(path), str(movie)], cwd=folder, check=True)


# Cache the exact frames the Signature compositor reads. A dense numbered
# sequence would discard the original timestamps needed for the seam.
def interval(a, b, n):
    return [round(a + (b - a) * i / n) for i in range(n)]


sweep = (interval(3, 22, 12) + interval(22, 35, 10) + interval(35, 57, 9)
         + interval(57, 67, 7) + list(range(67, 84)) + interval(84, 96, 8))
indices = sorted({i for i in sweep if i < 66} | {min(191, i + 97) for i in sweep if i >= 59})
source_dir, enhanced = out / "original", out / "enhanced"
source_dir.mkdir(exist_ok=True)
enhanced.mkdir(exist_ok=True)
names = [f"{i:03d}.png" for i in indices]
if not all((source_dir / name).exists() for name in names):
    selected = "+".join(f"eq(n,{i})" for i in indices)
    sp.run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-i", str(movie), "-vf",
            f"select='{selected}',scale=in_color_matrix=bt601:out_range=pc,format=rgb24",
            "-fps_mode", "passthrough", "-frame_pts", "1", str(source_dir / "%03d.png")], check=True)

if not all((enhanced / name).exists() for name in names):
    exe = "realesrgan-ncnn-vulkan" + (".exe" if sys.platform == "win32" else "")
    sp.run([str(runtime / exe), "-i", str(source_dir), "-o", str(enhanced), "-t", "256",
            "-j", "1:2:2", "-n", "realesrgan-x4plus", "-s", "4", "-f", "png"],
           check=True, cwd=runtime)

with TemporaryDirectory(dir=out) as temp:
    folder = Path(temp)
    for name in ("glass.frag", "ambient.frag", "facades.frag", "wordmark.webp"):
        shutil.copyfile(edit / name, folder / name)

    # Preserve some grain and light bloom from the recording. Blend before
    # the original grade, illuminated lettering and moving traffic are added.
    for name in names:
        sp.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(enhanced / name),
                "-i", str(source_dir / name), "-filter_complex_threads", "4", "-filter_complex",
                "[0:v]scale=3840:2160:flags=lanczos,format=gbrp[a];"
                "[1:v]scale=3840:2160:flags=lanczos,format=gbrp[b];"
                "[a][b]blend=all_mode=normal:all_opacity=0.82,format=rgb24",
                "-frames:v", "1", "-f", "rawvideo", name + ".rgb"], cwd=folder, check=True)
    cut = (edit / "cut.py").read_text(encoding="utf-8")
    cut = cut[:cut.index("data = sp.check_output")] + """
def source(i):
    return Path(f"{i:03d}.png.rgb").read_bytes()
""" + cut[cut.index("# Preserve"):]
    cut = replace(cut, "ctx.texture((1280, 720)", "ctx.texture((3840, 2160)")
    cut = replace(cut, '(1280, 720, "ride"), (720, 1280, "ride-tall")',
                  '(3840, 2160, "ride"), (1080, 1920, "ride-tall"), (2160, 3840, "ride-tall-4k")')
    cut = replace(cut, '[(stem, sweep), (stem + "-glass", glass)]', '[(stem, sweep)]')
    cut = replace(cut, '"fast"', '"medium"')
    cut = replace(cut, '"18"', '"18.5"')
    # Keep the first graded view lossless for the skyline, before MP4 encoding.
    cut = replace(cut, "process.stdin.write(target.read(components=3, alignment=1))",
                  """pixels = target.read(components=3, alignment=1)
            if version == "ride" and i == frames[0]:
                Path("start.ppm").write_bytes(b"P6\\n3840 2160\\n255\\n" + pixels)
            process.stdin.write(pixels)""")
    render(folder, "cut.py", cut)
    detail = (edit / "detail.py").read_text(encoding="utf-8")
    detail = replace(detail, '"ride.mp4"', '"start.ppm"')
    detail = replace(detail, "unsharp=7:7:0.79:5:5:0.25", "unsharp=5:5:0.22:5:5:0")
    detail = replace(detail, "scale=1920:1080:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p",
                     "scale=3840:2160:flags=lanczos+accurate_rnd:out_color_matrix=bt709:out_range=tv,format=yuv420p,unsharp=5:5:0.31:5:5:0")
    # Increase the resolution of the existing windows and architectural trim, keeping the
    # same coordinates and motion. Sharpen the lit glass more than the haze.
    facade = folder / "facades.frag"
    glass = facade.read_text(encoding="utf-8")
    glass = replace(glass, "power*wall*glass", "1.43*power*wall*glass")
    glass = replace(glass, "edge*.29+band*.23", "edge*.43+band*.33")
    glass = replace(glass, "col*amount*(beam", "col*amount*1.24*(beam")
    facade.write_text(glass, encoding="utf-8")
    detail = replace(detail, "c+=.195*(c-low);", "c+=.245*(c-low);")
    detail = replace(detail, "w,h=2560,1440", "w,h=3840,2160")
    detail = detail.replace("2560:1440", "3840:2160").replace("2560x1440", "3840x2160")
    detail = replace(detail, '"veryfast"', '"medium"')
    detail = replace(detail, '"16"', '"17.5"')
    render(folder, "detail.py", detail)
    for name in ("ride", "ride-tall", "ride-tall-4k", "window"):
        (folder / ("detail.mp4" if name == "window" else name + ".mp4")).rename(out / (name + ".mp4"))

# Extract the exact decoded first frames, including V1's 45% portrait crop.
for name in ("ride", "ride-tall", "ride-tall-4k", "window", "window-portrait"):
    stem = "window" if name == "window-portrait" else name
    crop = ["-vf", "crop=2640:2160:540:0,scale=1760:1440:flags=lanczos"] if stem != name else []
    sp.run(["ffmpeg", "-nostdin", "-v", "error", "-i", str(out / (stem + ".mp4")),
            *crop, "-frames:v", "1", "-quality", "91", str(out / (name + ".webp"))], check=True)

# Avoid sending a 4K landscape video to narrow screens.
sp.run(["ffmpeg", "-nostdin", "-n", "-v", "error", "-i", str(out / "window.mp4"),
        "-vf", "crop=2640:2160:540:0,scale=1760:1440:flags=lanczos,format=yuv420p",
        "-an", "-c:v", "libx264", "-preset", "fast", "-threads", "5", "-crf", "17",
        "-movflags", "+faststart", str(out / "window-portrait.mp4")], check=True)
