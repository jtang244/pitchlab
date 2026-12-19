const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const url=process.argv[2]||pathToFileURL(process.cwd()+'/Pitchlab.html').href
  const p=await b.newPage({viewport:{width:1300,height:870}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('request',r=>{if(/^https?:/.test(r.url())&&!r.url().startsWith(url))errors.push(r.url())})
  p.setDefaultTimeout(15000)
  if(url.startsWith('file:'))await p.context().setOffline(true)
  const res=await p.goto(url,{timeout:60000})
  if(res)assert.equal(res.status(),200)
  await p.waitForSelector('#begin')
  await p.evaluate(async()=>{
   await pianoReady
   window.hits=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...a){hits.push([this.loop,...a]);return start.apply(this,a)}
  })
  await p.click('#openSongs')
  await p.click('[data-record="0"]')
  await p.waitForSelector('#playPassage:enabled')
  await p.click('#guide')
  await p.waitForSelector('[data-guide].active')
  await p.screenshot({path:'deck.png'})
  await p.waitForTimeout(8100)
  const hits=await p.evaluate(()=>window.hits.slice(window.hits.findLastIndex(x=>x[0])))
  console.log('Guide schedule',hits)
  assert.equal(hits[0][0],true)
  assert(Math.abs(hits[5][1]-hits[1][1]-7.8)<.001)
  await p.click('#partsRow button:nth-child(2)')
  const switched=await p.evaluate(()=>window.hits.filter(h=>h[0]).at(-1))
  assert(Math.abs(switched[2]-(switched[1]-hits[0][1])%7.8)<.002,'part switch lost loop position')
  await p.click('#nextSong')
  await p.waitForSelector('#playPassage:enabled')
  await p.setViewportSize({width:375,height:812})
  await p.getByRole('button',{name:'Vocals',exact:true}).click()
  await p.screenshot({path:'deckmobile.png'})
  await p.click('#excerpt')
  assert.equal(await p.innerText('#excerpt'),'Stop clip')
  await p.click('[data-compare="0"]')
  assert.equal(await p.innerText('#excerpt'),'Longer clip')
  await p.click('.playAlong summary')
  await p.click('#keys button')
  assert.equal(await p.innerText('#played'),'C')
  await p.click('#close')
  await p.click('#library')
  assert.equal(await p.locator('#tracks .option').count(),52)
  await p.fill('#query','Arpent')
  await p.click('.pick')
  await p.click('#mixer')
  await p.click('[data-part="1"] .solo')
  assert.equal(await p.innerText('#listen'),'Stop loop')
  await p.waitForFunction(()=>mixGains[1].gain.value>.1&&mixGains.every((g,i)=>i===1||g.gain.value<.001))
  await p.click('#resetMix')
  await p.waitForFunction(()=>mixSources.at(-1).buffer===buffer&&mixGains.at(-1).gain.value>.99&&mixGains.slice(0,-1).every(g=>g.gain.value<.001))
  assert.deepEqual(await p.evaluate(()=>{
   const before=[reference,lesson]
   reference={root:62,minor:false};lesson=majorLoops
   const major=progressionText(0)
   reference={root:69,minor:true};lesson=minorLoops
   const minor=progressionText(1)
   ;[reference,lesson]=before
   return [major,minor]
  }),['I (D) → V (A) → vi (Bm) → IV (G)','i (Am) → ♭VII (G) → ♭VI (F) → V (E)'])
  await p.click('#close')
  await p.click('#learn')
  const result=await p.evaluate(async()=>{
   let out=[]
   for(let i=0;i<catalog.length;i++){
    const c=catalog[i],data=await getAudio(i)
    const clips=await Promise.all([data.audio,...data.stems].map(decode64))
    if(c.root<60||c.guide.some(n=>n.pc<0)||clips.length!==7||clips[0].duration<15||clips.slice(1).some(v=>v.duration<7.79)||partLevel(clips[0])<.01)out.push(c.id)
   }
   return out
  })
  assert.deepEqual(result,[])
  assert.deepEqual(errors,[])
  console.log('All 52 recordings and 312 stems decoded, guide, voice solo, bass solo, piano and playback passed')
 }finally{await b.close()}
})()
