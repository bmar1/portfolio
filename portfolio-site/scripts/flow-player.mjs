// Reuse the handoff's embedded V1 films, fonts, preview layout and original prompts.
// Run from portfolio-site with node scripts/flow-player.mjs after exporting silent takes.
import assert from 'node:assert/strict'
import { access, readFile, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const kit = process.env.FLOW_KIT || join(homedir(), 'Downloads', '501-Local')
const dir = join(kit, 'Flow')
const ids = ['01A', '01B', '02', '03', '04']
for (const id of ids) await access(join(dir, 'Takes', id + '.mp4'))
let html = await readFile(join(dir, 'Screen-tests.html'), 'utf8')
function change(before, after) {
  assert(html.includes(before), 'Handoff player changed near ' + before.slice(0, 50))
  html = html.replace(before, () => after)
}

change('Night City screen tests</title>', 'Night City motion review</title>')
change('Night City screen tests</h1>', `Night City motion review</h1>
<nav aria-label="Review"><a href="../Review/Stops/index.html">Site crops ↗</a>
<a href="../Review/Decisions.md">Decision log ↗</a></nav>`)
change('Load this take<input', 'Try another file<input')
change('</style>', `
header nav{margin:0 0 0 auto;gap:1.25rem;padding-right:1rem}
header a{font-weight:580;font-size:.94rem;color:#a7eeff;text-underline-offset:4px}
#steps{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 12px}
#steps button{padding:6px 12px;border:1px solid #47415c;min-height:40px}
#steps output{min-width:0;padding:0 6px}
#steps small{font-size:.87rem;color:#c2bbd6;margin-left:auto}
#tip{margin-top:10px;padding-top:12px}
aside #label{margin:0 0 8px}
aside img{margin-bottom:8px}
#takes{margin:12px 0}
#takes button{white-space:nowrap}
@media(max-width:760px){
 header nav{order:3;width:100%;margin:0}
 #steps small{display:none}
 .row #time{min-width:0}
 .row #range{order:4;flex-basis:100%}
 #takes button{font-size:14px;padding:7px 4px}
 #takes small{margin-right:5px}
}
@media(max-width:500px){
 header h1{width:100%}
 header nav{order:initial;width:auto;gap:10px;margin:0;padding:0}
 header a{font-size:13px}
 #steps{gap:4px}
 #steps button{font-size:13px;padding:6px}
 #steps output{font-size:11px;padding:0}
 #intro,#play,#join{font-size:13px;padding:7px}
 #play{min-width:46px}
}
</style>`)
change('<footer><p id="status"', `<div id="steps" role="group" aria-label="Frame controls">
<button id="prev" aria-label="Previous frame" aria-keyshortcuts="ArrowLeft ,">← Previous</button>
<output id="frameNo" aria-live="off"></output>
<button id="next" aria-label="Next frame" aria-keyshortcuts="ArrowRight .">Next →</button>
<small>Step with ← → or , .</small></div>
<footer><p id="status"`)
change('Drop a landscape video here. The file stays on your device.', 'City Center layout · 24 fps')
change('<img id="ref"', '<p class="caption" id="label">Reference frame · Original brief</p><img id="ref"')
change('<a href="https://flow.google.com/u/1/" rel="noopener" target="_blank">Open Flow</a>', '')
change('<textarea id="prompt"', '<label for="prompt" class="caption">Original prompt</label><textarea id="prompt"')

// Keep a single embedded City Center reference. Both exports share its brief.
change('let chosen=0', `trials.splice(1, 0, {...trials[0]})
const ids=${JSON.stringify(ids)}
trials.forEach((item,i)=>{
 item.id=ids[i]
 if(i<2)item.label+=i===0?' A':' B'
 item.file=item.id+'.mp4'
 item.url=new URL('Takes/'+item.file,location.href).href
})
let chosen=0`)
change("b.innerHTML='<small>0'+(index+1)+'</small>'+item.label", `b.innerHTML='<small>'+item.id+'</small>'+item.label
 b.setAttribute('data-ready','')`)
change(' chosen=index', ` const compareCity=chosen<2 && index<2 && typeof ambient!=='undefined'
 const keep=compareCity?ambient.currentTime:0
 const resume=compareCity&&!ambient.paused
 chosen=index`)
change(" $('message').textContent=''\n build(phone)", " $('message').textContent=''\n build(phone,keep,resume)")
change("trial.tip+' The player starts with the current V1 movie until you load an export. Each shot keeps its own take in memory until you close the page.'", 'trial.tip')
change('ambient.loop=!custom||chosen<2', 'ambient.loop=!custom||chosen<3')
change("if(fileUrl)URL.revokeObjectURL(fileUrl)", "if(fileUrl?.startsWith('blob:'))URL.revokeObjectURL(fileUrl)")
change(" $('custom').disabled=!fileUrl", ` $('custom').disabled=!fileUrl
 $('custom').textContent=fileUrl?.startsWith('blob:')?'Your export':'Veo 3.1 Lite'`)
change("custom?fileName:'501  /  Corpo Plaza'", "custom?(fileUrl.startsWith('blob:')?'': 'Veo 3.1 Lite · ')+fileName:'V1 · City Center'")
change(" $('range').max=d;", " updateStepControls(); $('range').max=d;")
change('choose(0)\n</script>', `// Frame numbers shown to the viewer start at one. Seek inside each frame
// interval to avoid rounding down to the previous frame at 24 fps.
function frameState(){
 const count=Math.max(1,Math.round((ambient.duration||8)*24))
 const index=Math.min(count-1,Math.floor(ambient.currentTime*24+1e-6))
 return {count,index}
}
function updateStepControls(){
 const {count,index}=frameState()
 const disabled=inIntro||!ambient.duration
 $('prev').disabled=disabled||(!ambient.loop&&index===0)
 $('next').disabled=disabled||(!ambient.loop&&index===count-1)
 $('frameNo').textContent=disabled?'—':'Frame '+(index+1)+' / '+count
}
function step(direction){
 const {count,index}=frameState()
 if(inIntro||!ambient.duration)return
 ambient.pause()
 let target=index+direction
 if(ambient.loop)target=(target+count)%count
 if(target<0||target>=count)return
 ambient.currentTime=(target+.5)/24
 controls();readout()
}
$('prev').onclick=()=>step(-1)
$('next').onclick=()=>step(1)
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('textarea,[contenteditable],input:not([type=range])'))return
 const direction={ArrowLeft:-1,ArrowRight:1,',':-1,'.':1}[e.key]
 if(!direction||inIntro)return
 e.preventDefault();step(direction)
})
choose(4)
</script>`)

const out = join(dir, 'Play-takes.html')
await writeFile(out, html)
console.log(out)
