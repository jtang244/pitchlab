const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:1366,height:900}})
  const url=process.argv.slice(2).find(s=>s.startsWith('http'))||pathToFileURL(process.cwd()+'/Pitchlab.html').href
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(13000)
  if(url.startsWith('file:'))await p.context().setOffline(true)
  await p.goto(url,{timeout:60000})
  await p.waitForSelector('#activities')
  const instrument=()=>p.evaluate(async()=>{
   await pianoReady
   window.playedSources=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(t,from,duration){
    const midi=Object.keys(pianoBank).find(k=>pianoBank[k].audio===this.buffer)
    window.playedSources.push({midi:midi?Math.round(+midi+12*Math.log2(this.playbackRate.value)):null,rate:this.playbackRate.value,t,from,duration})
    start.apply(this,arguments)
   }
  })
  await instrument()
  const reset=()=>p.evaluate(()=>window.playedSources.length=0)
  const wait=()=>p.waitForSelector('#sqPanel [data-seq]')
  const get=()=>p.evaluate(()=>window.playedSources)
  const meta=await p.evaluate(()=>songQuestions.map(q=>({...q,name:catalog[q.track].title})))
  const seen=new Set()
  const check=async(wrong)=>{
   await wait()
   const hits=await get()
   assert.equal(hits.length,1)
   assert.equal(hits[0].midi,null)
   const song=await p.innerText('.sqDeck strong')
   const q=meta.find(x=>x.name===song&&x.times[0]===hits[0].from)
   assert(q,song+' '+hits[0].from)
   seen.add(song+' '+q.times[0])
   const opts=await p.locator('[data-seq]').evaluateAll(btns=>btns.map(b=>[...b.querySelectorAll('small')].map(el=>el.innerText).join(' ')))
   assert.equal(new Set(opts).size,3)
   const correct=opts.indexOf(q.symbols.join(' '))
   assert(correct>=0)
   await reset()
   await p.click('[data-seq="'+(wrong?(correct+1)%3:correct)+'"]')
   assert.equal(await p.locator(wrong?'.sqMiss':'.sqRight').count(),1)
   const played=await get(),rate=hits[0].rate
   const tonic=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'].indexOf(q.key.replace('m','').replace('F#','Gb'))
   assert(tonic>=0)
   const steps={I:0,i:0,'♭II':1,ii:2,II:2,'♭III':3,iii:4,IV:5,iv:5,V:7,v:7,'♭VI':8,vi:9,'♭VII':10}
   assert.equal(played.length,1+q.symbols.length*4)
   assert.equal(played[0].from,hits[0].from)
   assert.equal(played[0].duration,hits[0].duration)
   assert.equal(played[0].rate,rate)
   for(let n=0;n<q.symbols.length;n++){
    const notes=played.slice(1+4*n,5+4*n)
    const at=(q.times[n]-q.times[0])/rate
    for(const v of notes)assert(Math.abs(v.t-played[0].t-at)<.00001)
    const minor=q.symbols[n]===q.symbols[n].toLowerCase()
    assert.equal(notes[1].midi%12,(tonic+steps[q.symbols[n]]+Math.round(12*Math.log2(rate))+12)%12)
    assert.deepEqual(notes.map(v=>v.midi-notes[1].midi),[-12,0,minor?3:4,7])
   }
   assert(!/undefined|NaN/.test(await p.innerText('#songQuiz')))
   return q
  }
  await p.click('#songQuizStart')
  await wait()
  await p.screenshot({path:'songquestion.png'})
  await check(true)
  await p.waitForSelector('#sqChords .now')
  await p.screenshot({path:'songanswer.png'})
  await p.setViewportSize({width:375,height:812})
  assert(await p.isHidden('#sqVolume'))
  await p.click('.sqReview summary')
  assert(await p.isVisible('#sqVolume'))
  await p.screenshot({path:'songphone.png'})
  await reset()
  await p.click('[data-transition="1"]')
  assert.equal((await get()).length,9)
  await reset()
  await p.click('[data-step="1"]')
  assert.equal((await get()).length,5)
  await reset()
  await p.click('[data-layer="guess"]')
  assert((await get()).every(v=>v.midi))
  await reset()
  await p.click('[data-layer="piano"]')
  assert((await get()).every(v=>v.midi))
  await reset()
  await p.click('#sqListen')
  assert.equal((await get()).length,1)
  for(let i=1;i<5;i++){
   await reset()
   await p.click('#sqNext')
   await wait()
   if(i===1){
    await reset()
    await p.selectOption('#sqKey','6')
    await p.screenshot({path:'songqphone.png'})
   }
   await check(false)
  }
  await p.click('#sqNext')
  assert.match(await p.innerText('#sqBody'),/4 of 5/)
  await reset();await p.click('#sqRetry');await check(false)
  await p.click('#sqNext')
  assert.match(await p.innerText('#sqBody'),/1 of 1/)
  await p.click('#close')
  await p.click('#progress')
  assert.match(await p.innerText('#content'),/5 of 6 progressions/)
  await p.click('#close')
  await p.click('#activities')
  await p.click('#browseSongs')
  await p.click('[data-record="0"]')
  await p.click('#quizRecording')
  await wait()
  assert.match(await p.innerText('.sqDeck strong'),/Motions/)
  await p.click('#close')
  if(process.argv.includes('--all')){
   await p.reload()
   await instrument()
   seen.clear()
   await p.waitForSelector('#activities')
   for(let s=0;s<Math.ceil(meta.length/5)+1;s++){
    const songs=new Set()
    for(let i=0;i<5;i++){
     await reset()
     await p.click(i?'#sqNext':s?'#sqAgain':'#songQuizStart')
     const q=await check(false)
     songs.add(q.id)
     assert(await p.evaluate(()=>document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth))
    }
    assert.equal(songs.size,5)
    await p.click('#sqNext')
   }
   assert.equal(seen.size,meta.length)
   await p.click('#close')
  }
  assert.deepEqual(errors,[])
  console.log('Recording quiz passed',seen.size,'unique passages tested')
 }finally{await b.close()}
})()
