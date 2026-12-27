// Use the release's actual masks, text, stops and light overlays in an isolated browser.
// Run after build:release. Optional 01.mp4–04.mp4 files go in the kit's Flow/Takes folder.
import { chromium } from '@playwright/test'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { existsSync } from 'node:fs'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const kit = process.env.FLOW_KIT || join(homedir(), 'Downloads', '501-Local')
const out = join(kit, 'Review', 'Stops')
const files = ['01-City-Center', '02-Japantown', '03-Street', '04-Aerial']
const viewports = { desktop: {width:1440, height:900}, phone: {width:390, height:844} }
const takePath = id => join(kit, 'Flow', 'Takes', id + '.mp4')
const sources = files.flatMap((file, i) => {
  const key = file.slice(0,2)
  const ids = i===0 && ['01A','01B'].every(id=>existsSync(takePath(id))) ? ['01A','01B'] : [key]
  return ids.map(id => {
    const video = existsSync(takePath(id))
    const frames = [0, 26, 36, 72, 96, 130, 168, 182, 191]
    const label = ['City Center','Japantown','Driving','Aerial'][i]
    return {
      name: id.length>2 ? label+' '+id.at(-1) : label, key, id, file: i===2?'03-Driving':file,
      source: video ? takePath(id) : join(kit, 'Flow', 'Frames', file+'.png'),
      video, stop: i===1 ? 'Japantown' : 'City Center',
      plates: existsSync(join(kit, 'Review', 'Plates', key+'-flow'+(id.length>2?'-'+id.at(-1):''), 'take-frames.jpg')),
      player: existsSync(join(kit,'Flow','Play-takes.html')),
      times: video ? frames.map(f=>f/24) : [0],
    }
  })
})
await mkdir(out, {recursive:true})
const server = await preview({ build: {outDir:'dist-release'}, preview: {host:'127.0.0.1',port:0,open:false} })
const url = 'http://127.0.0.1:' + server.httpServer.address().port
const browser = await chromium.launch()
try {
  for (const [view, viewport] of Object.entries(viewports)) {
    const page = await browser.newPage({viewport})
    await page.route('**/*', route => route.request().url().startsWith(url+'/') ? route.continue() : route.abort())
    const phone = view==='phone'
    for (const shot of sources) {
      await page.goto(url+'/?study='+shot.id+'#hero')
      await page.waitForSelector('.skyline[data-lit]')
      if (shot.stop==='Japantown') {
        await page.getByRole('button',{name:'Show Japantown'}).click()
        await page.waitForSelector('.skyline[data-city="Japantown"][data-lit]')
        await page.waitForFunction(()=>document.querySelectorAll('.wipe').length===1)
      }
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.querySelectorAll('#hero img')].map(i=>i.decode()))
        const active = document.querySelector('#hero .skyline')
        for (const a of document.getAnimations()) {
          if(a.effect.getComputedTiming().endTime!==Infinity) a.finish()
          else a.pause()
        }
        const v = active.querySelector('video')
        if (v) v.pause()
        const picker = document.createElement('input')
        picker.type='file'
        picker.hidden=true
        document.body.append(picker)
        return active.dataset.city
      })
      assert.equal(loaded, shot.stop)
      await page.locator('input[type=file]').last().setInputFiles(shot.source)
      await page.evaluate(async video=>{
        const original = document.querySelector('.skyline img')
        const root = original.closest('.skyline')
        const style = getComputedStyle(original)
        const target = document.createElement(video?'video':'img')
        target.className='candidate'
        target.alt=''
        if (video) { target.muted=true; target.playsInline=true }
        for (const prop of ['position','top','left','width','height','maxWidth','objectFit','objectPosition','maskImage']) {
          target.style[prop]=style[prop]
        }
        target.style.visibility='hidden'
        target.src=URL.createObjectURL([...document.querySelectorAll('input[type=file]')].at(-1).files[0])
        // The City's <picture> has a portrait <source> which would silently
        // override a second image's src. Keep Japantown under its light layer.
        if (root.dataset.city==='Japantown') original.after(target)
        else root.append(target)
        if (video) await new Promise((resolve,reject)=>{
          target.onloadeddata=resolve
          target.onerror=()=>reject(Error('Video decode failed'))
        })
        else {
          await target.decode()
          if (target.currentSrc!==target.src) throw Error('Wrong reference selected')
        }
        root.dataset.nativeStyle=root.style.cssText
        target.dataset.nativeStyle=target.style.cssText
      },shot.video)
      for(const [index,time] of shot.times.entries()) {
        for (const variant of ['v1','matched','alternate']) {
          await page.evaluate(async ({variant, time, phone, id, video})=>{
            const root = document.querySelector('#hero .skyline')
            const target = root.querySelector('.candidate')
            root.style.cssText=root.dataset.nativeStyle
            target.style.cssText=target.dataset.nativeStyle
            const show=variant!=='v1'
            for (const el of root.querySelectorAll('img:not(.candidate),.window-view')) {
              el.style.visibility=show?'hidden':'visible'
            }
            target.style.visibility=show?'visible':'hidden'
            root.toggleAttribute('data-lit',!(id==='02' && variant==='alternate'))
            if (variant==='alternate') {
              // Alternatives change the framing in this browser page alone.
              if (id==='01' && phone) target.style.objectPosition='48% center'
              if (id==='01' && !phone) target.style.transform='scale(1.055)'
              if (id==='02' && phone) {
                target.style.height='55%'
                target.style.maskImage='linear-gradient(180deg, black 73%, transparent)'
              }
              if (id==='03') {
                if (phone) target.style.objectPosition=video?'51% center':'88% center'
                else root.style.left=video?'18%':'5%'
                if (video) target.style.filter='brightness(.67) contrast(1.18) saturate(1.25)'
              }
              if (id==='04') {
                if (phone) target.style.objectPosition=video?'64% center':'56% center'
                else root.style.left='16%'
                if (video) target.style.filter='brightness(.73) contrast(1.22) saturate(1.32)'
              }
              if (video && phone && (id==='03' || id==='04')) {
                root.style.height=id==='03'?'51%':'47%'
                target.style.height='100%'
                root.style.maskImage='linear-gradient(180deg, black 86%, transparent)'
              }
            }
            const clip=show ? target : root.querySelector('.window-view')
            if (clip instanceof HTMLVideoElement) {
              clip.pause()
              if(clip.readyState<2) await new Promise(done=>clip.addEventListener('loadeddata',done,{once:true}))
              await new Promise(done=>{
                clip.addEventListener('seeked',done,{once:true})
                clip.currentTime=Math.max(0, Math.min(clip.duration-.01, time+.005))
              })
            }
            for (const a of document.getAnimations()) {
              if (a.effect.getComputedTiming().endTime===Infinity) {
                a.pause()
                a.currentTime=(id==='02' && !time ? 1.45 : time)*1000
              }
            }
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
          },{variant,time,phone,id:shot.key,video:shot.video})
          await page.screenshot({path:join(out,[shot.id,view,variant,index].join('-')+'.jpg'),quality:94})
        }
      }
      console.log(view,shot.name,shot.video?'export':'reference',shot.times.length)
    }
    await page.close()
  }
  const html = await readFile(new URL('./site-frames.html',import.meta.url),'utf8')
  await writeFile(join(out,'index.html'),html.replace('/*SHOTS*/',JSON.stringify(sources.map(({source,...rest})=>rest))))
} finally {
  await browser.close()
  await server.close()
}
