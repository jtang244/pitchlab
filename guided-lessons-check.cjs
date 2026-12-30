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
  // Derive the phrase from the sampled notes, without reading the answer.
  await p.evaluate(()=>{
   window.phrase=()=>{
    const count=$('guideEntry').textContent.split('  ').length
    return notes.slice(-count).map(n=>{
     const sample=Object.keys(pianoBank).find(k=>pianoBank[k].audio===n.node.buffer)
     return Math.round(+sample+12*Math.log2(n.rate))
    })
   }
   window.enterPhrase=()=>phrase().forEach(n=>document.querySelector('[data-guide-key="'+n+'"]').click())
  })
  const tap=s=>p.tap(s)
  const key=n=>tap('[data-guide-key="'+n+'"]')
  const read=()=>p.evaluate(()=>notes.map(({when,rate,node})=>[when,rate,!!node.canceled]))
  const clear=()=>p.evaluate(()=>notes.length=0)
  const choose=async i=>{
   if(await p.isHidden('#lessonMenu')){
    assert(await p.isVisible('#quizRoom'))
    await tap('#quizRoom .activityBack')
    await tap('#backToLesson')
   }
   await p.selectOption('#lessonMenu',String(i))
  }
  const state=()=>p.evaluate(()=>({...localStorage}))
  assert(await p.isHidden('#piano'))
  assert(await p.isHidden('#checkpoint'))
  await tap('#activities')
  await tap('#jumpPractice')
  assert(await p.isVisible('#piano'))
  await tap('#pianoRoom .activityBack')
  await tap('#backToLesson')
  const before=await state()
  await tap('#topVolume')
  await tap('#startGuide')
  await tap('#guideUnmute')
  assert(await p.isHidden('#guideUnmute'))
  // Watch before playback so a slow browser round trip cannot miss the brief highlight.
  await p.evaluate(()=>{
   const beat=document.querySelector('[data-beat="1"]')
   const observer=new MutationObserver(()=>{
    if(!beat.classList.contains('sounding')||!beat.getClientRects().length)return
    window.secondBeatVisible=true
    observer.disconnect()
   })
   observer.observe(beat,{attributes:true,attributeFilter:['class']})
  })
  await tap('#guidePlay')
  const pair=await read()
  assert.equal(pair.length,3) // low reference plus two melody notes
  assert(Math.abs(pair[2][0]-pair[1][0]-.46)<.001)
  await p.waitForFunction(()=>window.secondBeatVisible)
  // Avoid starting a new clip if the previous one ended during input dispatch.
  await p.evaluate(()=>{if($('guidePlay').classList.contains('sounding'))$('guidePlay').click()})
  assert((await read()).every(note=>note[2]))
  await clear()
  await tap('[data-beat="0"]')
  assert.equal((await read()).length,1)
  await tap('#guideNext')
  await tap('[data-compare="2"]')
  await tap('.listenTip summary')
  assert.equal(await p.innerText('.guideNote b'),'Descending')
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

  await choose(55)
  await tap('#activities')
  await tap('#openQuiz')
  await p.selectOption('#lessonKey','2')
  await tap('#quizRoom .activityBack')
  await tap('#backToLesson')
  const melodyState=await state()
  await tap('#startGuide')
  assert.match(await p.innerText('#lessonGuide'),/major third/)
  assert.doesNotMatch(await p.innerText('body'),/Up then down|Keep climbing|Down to home/)
  await tap('[data-beat="1"]')
  await p.waitForSelector('[data-guide-key="64"].sounding')
  await key(61)
  assert(await p.isVisible('#guidePiano .ebony.sounding'))
  await tap('#guideNext')
  await tap('[data-compare="1"]')
  assert.deepEqual(await p.locator('[data-beat] b').allTextContents(),['C','D','E'])
  await tap('#guideNext')
  assert(await p.isDisabled('[data-guide-key="60"]'))
  await tap('#guidePlay')
  assert.equal(await p.locator('#guidePiano .sounding').count(),0)
  const answer=await p.evaluate(()=>phrase())
  assert.equal(answer.length,3)
  await key(answer[0])
  await tap('#guideUndo')
  assert.match(await p.innerText('#guideEntry'),/^—/)
  await key(answer[0])
  const partial=await p.innerText('#guideEntry')
  await tap('#guidePlay')
  assert.equal(await p.innerText('#guideEntry'),partial)
  await key(answer[1]+1)
  assert.equal(await p.innerText('#guideHint'),'')
  await key(answer[2])
  assert.match(await p.innerText('#guideHint'),/Note 2 is a semitone too high/)
  assert(await p.isDisabled('#guideNext'))
  await tap('#guideRepair')
  assert.equal(await p.innerText('#guideEntry'),partial)
  await key(answer[1])
  await key(answer[2])
  assert.match(await p.innerText('.guideNote'),/Correct/)
  await tap('#guideNext')
  assert.match(await p.innerText('#guideTitle'),/in D/)
  await tap('#guidePlay')
  const transposed=await p.evaluate(()=>phrase())
  assert(transposed.includes(66))
  await key(66)
  await tap('#guideReset')
  for(const midi of transposed)await key(midi)
  assert.match(await p.innerText('.guideNote'),/Correct/)
  await tap('#guideNext')
  assert.deepEqual(await state(),melodyState)
  await tap('#nextGuide')
  assert.equal(await p.inputValue('#lessonMenu'),'56')
  assert(await p.evaluate(()=>document.activeElement===$('startGuide')))
  await choose(57)
  await tap('#activities')
  await tap('#openQuiz')
  await p.selectOption('#lessonKey','2')
  await tap('#quizRoom .activityBack')
  await tap('#backToLesson')
  const prior=await state()
  await tap('#startGuide')
  assert(await p.isVisible('#guideBass'))
  await clear()
  await tap('#guideBass')
  assert.equal((await read()).length,2)
  await p.waitForSelector('[data-guide-key="48"].sounding')
  assert.equal(await p.locator('#guidePiano .sounding').count(),1)
  await clear()
  await tap('#guideBass')
  assert.equal((await read()).length,8)
  await p.waitForSelector('[data-guide-key="60"].sounding')
  assert.deepEqual(await p.locator('#guidePiano .sounding').evaluateAll(keys=>keys.map(k=>+k.dataset.guideKey)),[48,60,64,67])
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
     enterPhrase()
    }
    if(i<3)$('guideNext').click()
   }
  })
  await tap('#guideApply')
  assert(await p.isVisible('#melodyPractice'))
  await tap('#melodyToggle')

  await tap('#pianoRoom .activityBack')
  await tap('#backToLesson')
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
      if(el.matches('[data-guide-key]')){
       const r=el.getBoundingClientRect(),frame=$('guidePiano').getBoundingClientRect()
       if(r.width<15||r.height<44||r.left<frame.left||r.right>frame.right)throw Error('Piano key clipped in '+option.text)
       continue
      }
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
     if($('guideEntry'))enterPhrase()
     for(let k=0;k<count&&document.querySelector('[data-pick]');k++){
      document.querySelector('[data-pick="'+k+'"]').click()
      check()
     }
     if($('guideNext').disabled||!$('guidePiano'))throw Error(option.text)
     check()
     $('guideNext').click()
    }
    const i=+option.value
    const next=pathFor(i).ids[pathStep(i)]
    if(document.activeElement!==$('guideFinish')||!$('guideFinish').textContent.includes('Only the quiz'))throw Error('Missing completion '+option.text)
    if(next===undefined?!$('nextGuide').textContent.includes('Choose a learning path'):!$('nextGuide').textContent.includes(lessonCode(next)+' '))throw Error('Wrong next lesson '+option.text)
    if(document.documentElement.scrollWidth>320)throw Error('Finish overflow '+option.text)
    notes.length=0
    await new Promise(requestAnimationFrame)
   }
  })
  await tap('#nextGuide')
  assert.equal(await p.locator('[data-path]').count(),6)
  await tap('#close')
  await tap('#begin')
  assert(await p.isHidden('#guideFinish'))
  assert(await p.isHidden('#nextGuide'))
  await tap('#learn')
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
