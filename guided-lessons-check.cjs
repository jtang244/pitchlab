const {chromium}=require('playwright'),assert=require('node:assert/strict')
const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:320,height:640},hasTouch:true,isMobile:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  if(url.startsWith('file:'))await p.context().setOffline(true)
  await p.goto(url,{timeout:60000})
  await p.waitForSelector('#startGuide')
  await p.evaluate(async()=>{
   await pianoReady
   await document.fonts.ready
   window.notes=[]
   const start=AudioBufferSourceNode.prototype.start,stop=AudioBufferSourceNode.prototype.stop
   AudioBufferSourceNode.prototype.start=function(when,...args){
    notes.push({node:this,when,rate:this.playbackRate.value})
    return start.call(this,when,...args)
   }
   AudioBufferSourceNode.prototype.stop=function(...args){
    if(!args.length)this.canceled=true
    return stop.apply(this,args)
   }
  })
  const tap=s=>p.tap(s)
  const read=()=>p.evaluate(()=>notes.map(({when,rate,node})=>[when,rate,!!node.canceled]))
  const clear=()=>p.evaluate(()=>notes.length=0)
  const choose=i=>p.selectOption('#lessonMenu',String(i))
  const state=()=>p.evaluate(()=>({...localStorage}))
  const before=await state()
  await tap('#topVolume')
  await tap('#startGuide')
  await tap('#guideUnmute')
  assert(await p.isHidden('#guideUnmute'))
  await tap('#guidePlay')
  const pair=await read()
  assert.equal(pair.length,3) // low reference plus two melody notes
  assert(Math.abs(pair[2][0]-pair[1][0]-.46)<.001)
  await p.waitForSelector('[data-beat="1"].sounding')
  await tap('#guidePlay')
  assert((await read()).every(note=>note[2]))
  await clear()
  await tap('[data-beat="0"]')
  assert.equal((await read()).length,1)
  await tap('#guideNext')
  await tap('[data-compare="2"]')
  assert.equal(await p.innerText('.guideNote b'),'Lower')
  await tap('#guideNext')
  assert.equal(await p.locator('[data-beat]').count(),0)
  assert(await p.isDisabled('[data-pick="0"]'))
  await tap('#guidePlay')
  await tap('#guidePlay')
  await tap('#guidePlay')
  assert.equal(await p.locator('[data-beat]').count(),0)
  for(let k=0;k<3&&await p.locator('[data-pick]').count();k++)await tap('[data-pick="'+k+'"]')
  assert.match(await p.innerText('.guideNote'),/Correct/)
  await tap('#guideAnother')
  assert.equal(await p.locator('[data-beat]').count(),0)
  await p.keyboard.press('Escape')
  await p.waitForSelector('dialog',{state:'hidden'})
  await p.waitForFunction(()=>notes.every(n=>n.node.canceled))
  assert.deepEqual(await state(),before)

  await choose(57)
  await p.selectOption('#lessonKey','2')
  const prior=await state()
  await tap('#startGuide')
  assert(await p.isVisible('#guideBass'))
  await clear()
  await tap('#guideBass')
  assert.equal((await read()).length,2)
  await clear()
  await tap('#guideBass')
  assert.equal((await read()).length,8)
  await tap('#guideNext')
  await tap('#guideNext')
  await tap('#guidePlay')
  assert.equal(await p.locator('[data-beat]').count(),0)
  // Compare the sampled destination bass to the first note, independently
  // of the answer buttons, then deliberately try the other progression.
  const target=await p.evaluate(()=>{
   const last=notes.slice(-8)
   const pitch=n=>Number(Object.keys(pianoBank).find(k=>pianoBank[k].audio===n.node.buffer))+12*Math.log2(n.rate)
   return Math.round(pitch(last[4])-pitch(last[0]))===5?0:1
  })
  await tap('[data-pick="'+(1-target)+'"]')
  assert.match(await p.innerText('#guideHint'),/chord 2/)
  assert(await p.isDisabled('#guideNext'))
  await tap('#guideGuess')
  await tap('[data-pick="'+target+'"]')
  assert.equal(await p.innerText('[data-beat="1"] b'),target?'G':'F')
  await tap('#guideNext')
  assert.match(await p.innerText('#lessonGuide p'),/now D/)
  await tap('#guideBack')
  assert.match(await p.innerText('.guideNote'),/Correct/)
  await tap('#guideNext')
  await tap('#guidePlay')
  await tap('[data-pick="0"]')
  if(await p.locator('[data-pick]').count())await tap('[data-pick="1"]')
  assert.equal(await p.innerText('[data-beat="0"] b'),'D')
  await tap('#guideNext')
  assert(await p.isHidden('dialog'))
  assert.deepEqual(await state(),prior)
  await choose(62)
  await tap('#startGuide')
  await p.evaluate(()=>{
   for(let i=0;i<4;i++){
    if(i>=2){
     $('guidePlay').click()
     while(document.querySelector('[data-pick]')){
      const b=Array.from(document.querySelectorAll('[data-pick]')).find(b=>!b.dataset.tried)
      b.dataset.tried=1
      b.click()
     }
    }
    if(i<3)$('guideNext').click()
   }
  })
  await tap('#guideApply')
  assert(await p.isVisible('#melodyPractice'))
  await tap('#melodyToggle')

  // Check all layouts using the actual lesson menu and generated slides.
  await p.evaluate(async()=>{
   const menu=Array.from($('lessonMenu').options)
   if(menu.length!==64)throw Error('Missing lessons')
   for(const option of menu){
    $('lessonMenu').value=option.value
    $('lessonMenu').dispatchEvent(new Event('change'))
    const check=()=>{
     if(document.documentElement.scrollWidth>320||dialog.scrollWidth>dialog.clientWidth+1||
       /undefined|NaN/.test($('lessonGuide').innerText)||!document.querySelector('.intro').innerText)throw Error(option.text)
     for(const el of $('lessonGuide').querySelectorAll('button')){
      if(el.clientWidth<44||el.clientHeight<44||el.scrollWidth>el.clientWidth+2)throw Error(option.text+' crowded '+el.outerHTML.slice(0,160))
     }
    }
    $('startGuide').click()
    check()
    $('guideNext').click()
    check()
    const count=document.querySelectorAll('[data-compare]').length
    if(count!==document.querySelectorAll('.example').length)throw Error(option.text)
    $('guideNext').click()
    for(let q=0;q<2;q++){
     check()
     if(document.querySelector('[data-beat]'))throw Error('Answer visible too soon')
     $('guidePlay').click()
     for(let k=0;k<count&&document.querySelector('[data-pick]');k++){
      document.querySelector('[data-pick="'+k+'"]').click()
      check()
     }
     if($('guideNext').disabled)throw Error(option.text)
     $('guideNext').click()
    }
    notes.length=0
    await new Promise(requestAnimationFrame)
   }
  })
  await p.setViewportSize({width:1280,height:800})
  await p.focus('#startGuide')
  await p.keyboard.press('Enter')
  await p.focus('#guidePlay')
  await p.keyboard.press('Space')
  await p.waitForSelector('#guidePlay.sounding')
  await p.keyboard.press('Escape')
  await p.waitForSelector('dialog',{state:'hidden'})
  assert.deepEqual(errors,[])
  console.log('Guided lessons passed across all 64 lessons, touch, keyboard, audio scheduling, retries, hidden answers, transposition, practice and score isolation')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
