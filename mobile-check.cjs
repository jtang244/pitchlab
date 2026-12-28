const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:320,height:640},isMobile:true,hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
  await p.goto(url,{timeout:60000})
  await p.waitForSelector('#allPaths')
  await p.evaluate(()=>document.fonts.ready)
  const box=selector=>p.locator(selector).first().boundingBox()
  async function fits(){
   const width=p.viewportSize().width
   assert(await p.evaluate(w=>document.documentElement.scrollWidth<=w&&(!dialog.open||dialog.scrollWidth<=dialog.clientWidth+1),width),'overflow at '+width+'px')
  }
  async function accessible(selector){
   assert(await p.locator(selector).first().evaluate(el=>{
    const r=el.getBoundingClientRect()
    return el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
   }),selector+' must be reachable')
  }
  for(const width of [320,375,430]){
   await p.setViewportSize({width,height:700})
   await fits()
   for(const selector of ['#learn','#practice','#theory','#songQuizStart','#nextLesson','#lessonMenu','#startGuide','#jumpPractice','#progress','#more']){
    const r=await box(selector)
    assert(r.width>=44&&r.height>=44,selector+' touch size')
    await accessible(selector)
   }
   assert((await box('#learn')).y>600)
   assert((await box('#tempo')).y>=(await box('#learn')).y)
   await p.tap('#more')
   for(const selector of ['#library','#settings'])await accessible(selector)
   await p.tap('#more')
   await p.tap('#jumpPractice')
   await accessible('#tempo')
   await p.evaluate(()=>scrollTo(0,0))
  }
  await p.setViewportSize({width:320,height:640})
  // Every lesson must keep the full pitch range, including black keys, in bounds.
  await p.evaluate(()=>{
   for(const option of Array.from($('lessonMenu').options)){
    $('lessonMenu').value=option.value
    $('lessonMenu').dispatchEvent(new Event('change'))
    const keys=Array.from($('piano').querySelectorAll('.key'))
    const bounds=$('piano').getBoundingClientRect()
    if(document.documentElement.scrollWidth>320||keys[0].offsetHeight>=bounds.height*.6)throw Error(option.text)
    for(const [index,key] of keys.entries()){
     const r=key.getBoundingClientRect()
     if(+key.dataset.midi!==+keys[0].dataset.midi+index||r.x<bounds.left-1||r.right>bounds.right+1||r.width<16)throw Error(key.ariaLabel+' in '+option.text)
    }
    for(const cell of document.querySelectorAll('.example, .example i')){
     if(cell.scrollWidth>cell.clientWidth+2)throw Error('Crowded comparison in '+option.text)
    }
   }
  })
  await p.selectOption('#lessonMenu','0')
  await p.tap('#keyLayout')
  assert((await box('#piano')).height<130)
  await p.tap('#keyLayout')
  await p.tap('#melodyToggle')
  await p.tap('[data-midi="48"]')
  await p.tap('[data-midi="61"]')
  assert.match(await p.innerText('#melodyStatus'),/C · C♯/)
  await p.evaluate(()=>scrollTo(0,document.body.scrollHeight))
  await accessible('#theory')
  await p.tap('#theory')
  assert.equal(await p.evaluate(()=>scrollY),0)
  await p.tap('#theoryPlay')
  const keys=await box('.theoryKeys')
  assert(keys.y+keys.height<=(await box('#theory')).y)
  await accessible('#theoryPlay')
  await p.tap('#openExam')
  await p.tap('[data-answer="3"]')
  await fits()
  await p.tap('#practice')
  await p.waitForSelector('#hint summary')
  await p.tap('#hint summary')
  assert(await p.isVisible('#hint span'))
  assert(await p.isHidden('#mixer'))
  await p.tap('#playOptions summary')
  assert(await p.isVisible('#level'))
  await p.tap('#focusParts summary')
  await fits()
  assert(await p.isVisible('#parts button'))
  await p.tap('#playOptions summary')
  await p.tap('#songQuizStart')
  await p.waitForSelector('[data-seq]')
  await fits()
  await p.evaluate(()=>dialog.scrollTop=dialog.scrollHeight)
  await accessible('#close')
  await p.tap('#close')
  await p.tap('#levelStrip')
  assert.equal(await p.locator('.earGrid .unscored').count(),11)
  await fits()
  await p.tap('#close')
  await p.tap('#placement')
  await p.tap('#placeStart')
  await p.waitForSelector('#placeReplay')
  await fits()
  await p.tap('#close')
  await p.tap('#learn')
  const rows=()=>p.locator('#piano .ivory').evaluateAll(keys=>new Set(keys.map(k=>k.getBoundingClientRect().top)).size)
  await p.setViewportSize({width:667,height:375})
  assert.equal(await rows(),1)
  await fits()
  assert((await box('#learn')).y<100)
  await p.setViewportSize({width:1280,height:800})
  assert(await p.isHidden('#keyLayout'))
  assert((await box('#learn')).y<80)
  assert.equal(await rows(),1)
  await fits()
  assert.deepEqual(errors,[])
  console.log('Mobile navigation, lesson keys and labels, theory playback, quizzes, landscape and desktop passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
