const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:375,height:810},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
  await p.goto(url,{timeout:60000})
  await p.waitForSelector('#allPaths')
  const before=await p.evaluate(()=>localStorage.pitchlabCourse)
  await p.tap('#theory')
  assert.equal(await p.innerText('#theoryPage h1'),'Finding C')
  await p.evaluate(async()=>{
   await pianoReady
   window.hits=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(at,...args){
    const sample=Object.keys(pianoBank).find(k=>pianoBank[k].audio===this.buffer)
    if(sample)hits.push({at,midi:Math.round(+sample+12*Math.log2(this.playbackRate.value))})
    return start.call(this,at,...args)
   }
  })
  const hits=()=>p.evaluate(()=>hits.splice(0))
  await p.tap('#theoryPlay')
  await p.waitForSelector('[data-key="60"].playing')
  assert.deepEqual((await hits()).map(n=>n.midi),[60,72])
  await p.waitForSelector('[data-event="1"].playing')
  await p.tap('#theoryPlay')
  await p.tap('[data-key="61"]')
  assert.deepEqual((await hits()).map(n=>n.midi),[61])
  await p.tap('[data-check="0"]')
  assert.match(await p.innerText('.theoryCheck h2'),/between the two black keys/)
  assert(await p.isHidden('[data-check]'))
  await p.tap('[data-probe="0"]')
  assert.match(await p.innerText('#checkResult'),/original question/)
  await p.tap('[data-check="2"]')
  assert.match(await p.innerText('#checkResult'),/Correct/)
  const choose=i=>p.selectOption('#theoryMenu',String(i-1))
  await choose(7)
  await p.tap('#theorySlow')
  await p.tap('[data-compare="1"]')
  const times=await hits()
  assert.equal(times.length,5)
  assert(Math.abs(times[1].at-times[0].at-.51)<.001)
  await p.tap('#theorySlow')
  await hits()
  await choose(43)
  await p.tap('[data-compare="1"]')
  const jazz=await hits()
  assert.deepEqual(jazz.map(n=>n.midi),[62,65,69,72,61,65,68,71,60,64,67,71])
  assert.equal(jazz[4].at,jazz[7].at)
  await p.waitForSelector('[data-event="1"].playing')
  assert.deepEqual(await p.locator('.theoryKeys .playing').evaluateAll(keys=>keys.map(k=>+k.dataset.key)),[61,65,68,71])
  await p.tap('#more')
  await p.tap('#settings')
  assert.equal(await p.locator('#theoryPage .playing').count(),0)
  await p.click('#close')
  await p.setViewportSize({width:320,height:700})
  const coverage=await p.evaluate(async()=>{
   let total=0,worked=0
   const menu=$('theoryMenu')
   const count=menu.options.length
   for(let i=0;i<count;i++){
    $('theoryMenu').value=i
    $('theoryMenu').dispatchEvent(new Event('change'))
    if(document.querySelector('.theoryWorkshop'))worked++
    for(const button of document.querySelectorAll('[data-compare]')){
     hits.length=0
     button.click()
     await new Promise(r=>setTimeout(r,10))
     const diagram=$('theoryDiagram')
     if(!hits.length||hits.some(n=>!Number.isFinite(n.midi))||/undefined|NaN/.test(diagram.innerHTML))throw Error('diagram or piano '+i)
     if(diagram.querySelector('svg')&&hits.some(n=>!diagram.querySelector('[data-key="'+n.midi+'"].marked')))throw Error('keyboard '+i)
     if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+i)
     total++
    }
   }
   return [count,total,worked]
  })
  assert.deepEqual(coverage,[52,106,13])
  await p.tap('.theoryWorkshop summary')
  assert(await p.isVisible('.theoryWorkshop details p'))
  await p.tap('#openExam')
  await p.tap('[data-answer="0"]')
  await p.tap('[data-answer="3"]')
  await p.reload({timeout:60000})
  assert.match(await p.innerText('#examBody .folio'),/3 \/ 52/)
  await p.tap('#examBack')
  await p.tap('[data-answer="0"]')
  await p.evaluate(()=>{
   for(let i=2;i<52;i++){
    const answer=i===36?3:i===42?1:0
    document.querySelector('[data-answer="'+answer+'"]').click()
   }
  })
  assert.match(await p.innerText('#examBody p'),/50 of 52/)
  assert.equal(await p.locator('.examScores>div').count(),13)
  assert.equal(await p.locator('.examScores button').count(),2)
  assert.equal(await p.evaluate(()=>localStorage.pitchlabCourse),before)
  await p.click('#examBody>button')
  assert.equal(await p.innerText('#theoryPage h1'),'Minor seventh families')
  await p.setViewportSize({width:1280,height:850})
  await p.reload({timeout:60000})
  await p.waitForSelector('.theoryContents')
  assert.match(await p.innerText('.theoryIndex p'),/1 complete/)
  await p.click('#openExam')
  await p.click('#retakeTheory')
  await p.click('#confirmTheory')
  assert.match(await p.innerText('#examBody .folio'),/1 \/ 52/)
  await p.click('.theoryTest [data-topic]')
  await p.click('.theoryEar')
  await p.waitForSelector('#course:not([hidden])')
  assert.equal(await p.inputValue('#lessonMenu'),'23')
  await p.click('#theory')
  await p.click('#practice')
  assert(await p.isVisible('#game'))
  assert(!await p.isVisible('#theoryPage'))
  // Exercise wrong-answer branches only after verifying the learner's saved score.
  await p.setViewportSize({width:320,height:700})
  await p.tap('#theory')
  await p.evaluate(()=>{
   for(let i=0;i<52;i++){
    $('theoryMenu').value=i
    $('theoryMenu').dispatchEvent(new Event('change'))
    const original=document.querySelector('.theoryCheck h2').textContent
    for(const choice of document.querySelectorAll('[data-check]')){
     choice.click()
     if(document.querySelector('[data-probe]'))break
    }
    const probe=document.querySelector('[data-probe="1"]')
    if(!probe||document.documentElement.scrollWidth>innerWidth)throw Error('Follow-up '+i)
    probe.click()
    if(document.querySelector('.theoryCheck h2').textContent!==original||!$('checkResult').textContent)throw Error('Retry '+i)
   }
  })
  assert.deepEqual(errors,[])
  console.log('Theory passed: 52 lessons, 106 examples, 13 workshops, touch, piano timing, jazz voicings, exam, resume, recommendations, retake and navigation')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
