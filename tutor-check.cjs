const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage({viewport:{width:320,height:700},isMobile:true,hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
  await p.addInitScript(()=>{Math.random=()=>.01})
  await p.goto(url+'#lesson-58',{timeout:60000})
  const tap=id=>p.tap('#'+id)
  const key=n=>p.tap('[data-guide-key="'+n+'"]')
  const read=()=>p.evaluate(()=>JSON.parse(localStorage.pitchlabTutor1)[57])
  const course=()=>p.evaluate(()=>localStorage.pitchlabCourse)
  await p.waitForSelector('#openTutor')
  const before=await course()
  await p.evaluate(async()=>{
   await pianoReady
   window.notes=[]
   const start=AudioBufferSourceNode.prototype.start
   AudioBufferSourceNode.prototype.start=function(...args){
    notes.push(this)
    return start.apply(this,args)
   }
  })
  await tap('openTutor')
  await tap('tutorNext')
  assert(await p.isDisabled('[data-pattern="0"]'))
  await tap('tutorPlay')
  assert(await p.evaluate(()=>notes.length>0))
  await p.tap('[data-pattern="0"]')
  assert.equal((await read()).placed,1)
  await tap('close')
  await p.reload()
  await tap('openTutor')
  assert.match(await p.innerText('#tutorNext'),/Resume/)
  await tap('tutorNext')
  // C to F in the first supplied example. F moves to G in D.
  await tap('tutorPlay')
  await key(65)
  await tap('tutorPlay')
  await p.tap('[data-distance="5"]')
  await tap('tutorPlay')
  await key(67)
  assert.equal(await p.locator('[data-skill-id]').count(),4)
  assert.deepEqual((await read()).skills.map(s=>s[1]),[2,2,2,2])
  assert.equal(await course(),before)
  // First practice check moves to D. A mistake prompts an isolated G.
  await p.tap('[data-skill-id="1"]')
  await tap('tutorPlay')
  await key(60)
  assert(await p.isVisible('#tutorZoom'))
  assert.equal(await p.locator('.tutorTarget').count(),0)
  await tap('tutorZoom')
  await key(67)
  await key(67)
  assert.match(await p.innerText('#tutor'),/Solved with help/)
  assert.equal((await read()).skills[1][1],1)
  await tap('tutorNext')
  await p.tap('[data-skill-id="1"]')
  await tap('tutorPlay')
  await key(61)
  await key(62)
  assert(await p.isVisible('.tutorTarget'))
  await tap('tutorNext')
  assert.match(await p.innerText('.tutorAudio'),/D/)
  await tap('tutorPass')
  assert.equal((await read()).skills[1][1],0)
  await tap('tutorMap')
  // Work to independence. Recognition and interval claims need piano evidence.
  const solve=async()=>{
   await tap('tutorPlay')
   const home=(await p.innerText('.tutorAudio')).trim().at(-1)
   const pitch=home==='C'?65:67
   if(await p.isVisible('[data-pattern="0"]'))await p.tap('[data-pattern="0"]')
   else if(await p.isVisible('[data-distance="5"]'))await p.tap('[data-distance="5"]')
   if(await p.isVisible('.tutorResponse [data-guide-key]')){
    const transfer=(await p.innerText('#tutor h3')).includes('home moves')
    await key(pitch+(transfer?2:0))
   }
  }
  for(const k of [0,1,1,2,3]){
   await p.tap('[data-skill-id="'+k+'"]')
   await solve()
   assert.match(await p.innerText('#tutor'),/Solved independently/)
   await tap('tutorNext')
  }
  assert.match(await p.innerText('#tutorNext'),/mixed check/)
  await tap('tutorNext')
  for(let j=0;j<5;j++)await solve()
  assert.equal((await read()).passed,true)
  assert.equal(await course(),before)
  await tap('close')
  await p.evaluate(()=>{
   const data=JSON.parse(localStorage.pitchlabTutor1)
   data[57].skills[2][2]=1
   localStorage.pitchlabTutor1=JSON.stringify(data)
  })
  await tap('openTutor')
  await tap('tutorNext')
  assert.match(await p.innerText('.tutorLabel'),/interval/)
  await tap('tutorPass')
  assert.equal((await read()).passed,false)
  await tap('close')
  // Check every lesson's questions at phone width with the actual lesson menu.
  await p.evaluate(async()=>{
   for(const option of Array.from($('lessonMenu').options)){
    $('lessonMenu').value=option.value
    $('lessonMenu').dispatchEvent(new Event('change'))
    localStorage.removeItem('pitchlabTutor1')
    $('openTutor').click()
    $('tutorNext').click()
    for(let j=0;j<4;j++){
     $('tutorPlay').click()
     if(dialog.scrollWidth>dialog.clientWidth+1||/undefined|NaN/.test($('tutor').innerText))throw Error(option.text)
     $('tutorPass').click()
    }
    $('close').click()
    await new Promise(requestAnimationFrame)
   }
  })
  assert.deepEqual(errors,[])
  console.log('64 lesson diagnostics, audio, evidence, retry, resume, review, mixed assessment and score isolation passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
