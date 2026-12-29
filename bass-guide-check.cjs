const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:320,height:720},isMobile:true,hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const url=process.argv[2]||pathToFileURL(process.cwd()+'/Pitchlab.html').href
  const sources=()=>p.evaluate(()=>played)
  const reset=()=>p.evaluate(()=>played.length=0)
  const near=(a,b)=>assert(Math.abs(a-b)<.00001,a+' expected '+b)
  for(const middle of ['IV','V'])for(const key of [0,2]){
   await p.goto(url,{timeout:60000})
   await p.waitForSelector('#activities')
   const q=await p.evaluate(async middle=>{
    await pianoReady
    // Deal this catalog entry first without modifying any quiz data.
    const index=songQuestions.findIndex(q=>q.id==='happy-whistling-ukulele'&&q.symbols.join(' ')==='I '+middle+' I')
    if(index<0)throw Error('Missing passage')
    $('songQuizStart').addEventListener('click',()=>{
     let i=songQuestions.length
     const random=Math.random
     Math.random=()=>--i===index?0:.99999
     setTimeout(()=>{Math.random=random},0)
    },{capture:true,once:true})
    window.played=[]
    const proto=AudioBufferSourceNode.prototype,start=proto.start,stop=proto.stop
    proto.start=function(at,from,duration){
     const sample=Object.keys(pianoBank).find(k=>pianoBank[k].audio===this.buffer)
     const rate=this.playbackRate.value
     const midi=sample?Math.round(+sample+12*Math.log2(rate)):null
     this.hit={midi,at,from,duration,rate}
     played.push(this.hit)
     return start.apply(this,arguments)
    }
    proto.stop=function(end){
     if(this.hit){
      if(end===undefined)this.hit.cancelled=true
      else this.hit.end=end
     }
     return stop.apply(this,arguments)
    }
    return songQuestions[index]
   },middle)
   await p.tap('#songQuizStart')
   await p.waitForSelector('[data-seq]')
   assert.equal(await p.innerText('.sqDeck strong'),'Happy Whistling Ukulele')
   assert.equal(await p.locator('#sqBass').count(),0)
   if(key)await p.selectOption('#sqKey',String(key))
   const correct=await p.locator('[data-seq]').evaluateAll((buttons,symbols)=>buttons.findIndex(b=>
    [...b.querySelectorAll('small')].map(n=>n.textContent).join(' ')===symbols.join(' ')),q.symbols)
   assert(correct>=0)
   await reset()
   await p.locator('[data-seq]').nth(key?(correct+1)%3:correct).tap()
   const mix=await sources()
   assert.equal(mix.length,13)
   const song=mix[0],rate=2**(key/12)
   near(song.rate,rate)
   near(song.from,q.times[0])
   near(song.duration,q.times.at(-1)-q.times[0])
   const score=()=>p.evaluate(()=>localStorage.pitchlabSongs)
   const before=await score()
   assert(await p.evaluate(()=>{
    const rect=id=>$(id).getBoundingClientRect()
    return dialog.scrollWidth<=dialog.clientWidth&&rect('sqBass').height>=44&&rect('sqBass').top===rect('sqListen').top
   }))
   await p.tap('#sqBass')
   const all=await sources(),bass=all.slice(mix.length)
   assert(all.slice(0,mix.length).every(h=>h.cancelled))
   assert.equal(bass.length,3)
   for(const [i,n] of bass.entries()){
    const chord=mix.slice(1+i*4,5+i*4)
    const low=chord.reduce((a,b)=>a.midi<b.midi?a:b)
    assert.equal(n.midi,low.midi)
    near(n.at-bass[0].at,(q.times[i]-q.times[0])/rate)
    near(n.end-n.at,low.end-low.at)
   }
   assert.deepEqual(bass.map(n=>n.midi),[36+key,36+key+(middle==='IV'?5:7),36+key])
   await p.waitForSelector('#sqChords .now')
   assert.equal(await p.innerText('#sqBass'),'Stop guide')
   await p.press('#sqBass','Space')
   assert.equal(await p.innerText('#sqBass'),'Piano bass guide')
   assert((await sources()).every(h=>h.cancelled))
   assert.equal(await p.locator('#songQuiz .now').count(),0)
   await reset()
   await p.press('#sqBass','Enter')
   await p.evaluate(()=>{$('sqListen').click();$('sqBass').click();$('sqListen').click()})
   const swaps=await sources()
   assert.equal(swaps.length,8)
   assert(swaps.slice(0,-1).every(h=>h.cancelled))
   assert.equal(swaps.at(-1).midi,null)
   for(const prop of ['from','duration','rate'])near(swaps.at(-1)[prop],song[prop])
   assert.equal(await score(),before)
   await p.tap('#sqBass')
   if(key){
    await p.tap('#close')
    await p.waitForFunction(()=>!$('songQuiz'))
    assert((await sources()).every(h=>h.cancelled))
   }else{
    await p.tap('#sqNext')
    await p.waitForSelector('[data-seq]')
    assert((await sources()).slice(-4,-1).every(h=>h.cancelled))
    assert.equal(await p.locator('#sqBass').count(),0)
    await p.tap('#close')
   }
   console.log('Passed',middle,key?'transposed':'original')
  }
  for(const id of ['0','7']){
   await p.tap('#learn')
   await p.selectOption('#lessonMenu',id)
   await p.tap('#activities')
   await p.tap('#lessonQuiz')
   await p.locator('[data-seq]').first().tap()
   await p.waitForSelector('#sqChords')
   assert.equal(await p.locator('#sqBass').count(),0)
   await p.tap('#close')
  }
  assert.deepEqual(errors,[])
  console.log('Bass timing, transport, scoring, keyboard, phone and lesson exclusions passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
