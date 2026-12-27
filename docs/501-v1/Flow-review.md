# 501 Queen · Local footage review

The five takes are archived. V1 remains unchanged and Bilal has shelved further Flow and Flash videos. Open `Flow/Play-takes.html` in the local kit to review the silent clips. It starts on Aerial. Switch between City Center A and B at the same time, toggle **Current V1**, or choose **Play Signature**. Use ← and → to step one frame at 24 fps. The sidebar shows the reference still and original brief.

## Rebuild the local review from existing files

Run PowerShell in the experimental worktree’s `portfolio-site` folder. Use Node 24, Playwright Chromium and FFmpeg with `ffprobe` on PATH. Set `FLOW_KIT` to the extracted folder containing `START-HERE.md`. The scripts use local media and leave the release assets untouched.

```powershell
$env:FLOW_KIT = Join-Path $HOME 'Downloads\501-Local'
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd run build:release
node scripts/flow-player.mjs
node scripts/site-frames.mjs
```

## Check the crop in the release

Open `Review/Stops/index.html` inside the kit. Toggle **Original crop** and **Second study** beside V1 at 1440 × 900 and emulated 390 × 844. Click any image for the full capture.

[flow-player.mjs](../../portfolio-site/scripts/flow-player.mjs) builds a separate player from `Flow/Screen-tests.html`. It requires all five silent files in `Flow/Takes`. The original downloads remain in `Flow/Originals`. [site-frames.mjs](../../portfolio-site/scripts/site-frames.mjs) uses these same files for the gallery.

| Slot | Shot | Release view |
| --- | --- | --- |
| `01A.mp4`, `01B.mp4` | City Center A and B | City Center |
| `02.mp4` | Japantown | Japantown with its own mask and lights |
| `03.mp4` | Driving | City Center as a framing test |
| `04.mp4` | Aerial | City Center as a framing test |

The slider shows nine screenshots per crop, sampled at zero-based frames 0, 26, 36, 72, 96, 130, 168, 182 and 191. The gallery labels the first frame 1. Japantown’s second study disables the original reflections and raises the phone crop. The travel alternatives test a darker grade and adjust the framing.

The original stills are in `Review/Reference-studies/index.html`. With only the handoff kit, skip the player build. The gallery falls back to `01.mp4` when the A/B pair is incomplete, then to the corresponding `Flow/Frames` PNG for any missing video. A still shows framing only.

## Check Signature and the cut

[compare-flow.mjs](../../portfolio-site/scripts/compare-flow.mjs) opens the original `Flow/Screen-tests.html` in Playwright. The following commands reproduce the two V1 controls and the five archived comparisons. Both City Center files use shot 1.

```powershell
node scripts/compare-flow.mjs 1 public/assets/express/window.mp4
node scripts/compare-flow.mjs 3 public/assets/express/window.mp4
$takes = Join-Path $env:FLOW_KIT 'Flow\Takes'
node scripts/compare-flow.mjs 1 "$takes\01A.mp4" flow-A
node scripts/compare-flow.mjs 1 "$takes\01B.mp4" flow-B
node scripts/compare-flow.mjs 2 "$takes\02.mp4" flow
node scripts/compare-flow.mjs 3 "$takes\03.mp4" flow
node scripts/compare-flow.mjs 4 "$takes\04.mp4" flow
```

The first two commands compare V1 with itself to verify loop and stop behavior. To reproduce the separate source control, copy only the supplied train film’s video stream.

```powershell
$raw = "$env:FLOW_KIT\Film\Edit\Train_journey_through_city_48e94b01.mp4"
$silent = "$env:FLOW_KIT\Review\train-silent.mp4"
if (!(Test-Path -LiteralPath $silent)) {
  ffmpeg -n -i $raw -map 0:v:0 -c:v copy -an $silent
}
node scripts/compare-flow.mjs 1 $silent original-train-control
```

Open `Review/Plates`. The five folders are `01-flow-A`, `01-flow-B`, `02-flow`, `03-flow` and `04-flow`. The three controls use only V1 and the supplied train film. If building the frame sheets for the first time, rerun `node scripts/site-frames.mjs` to include the new links in the gallery.

- `signature.jpg` shows both crops at 0, 312 and 625 ms of the title transfer after the 2.625-second ride. The tester uses the City Center layout throughout. Recheck Japantown in the release gallery.
- `motion.jpg` shows the first and last frames plus intermediate samples. Inspect the join for shots 1–2 and choose an exit frame for shots 3–4.
- `v1-frames.jpg` and `take-frames.jpg` show every source frame. Chromium decodes the video and seeks any timestamps missed during playback. The CSVs measure luma changes at 224 × 126 before overlays. `report.json` records hashes, timings and playback outcomes.

See `Review/Traffic/City-Center-join.png` for the lane comparison, `Flow/Take-log.md` for the exports and credit totals, and [Decisions.md](Decisions.md) for the verdicts.
