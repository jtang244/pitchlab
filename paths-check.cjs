const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:375,height:800},hasTouch:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
  await p.goto(url,{timeout:60000})
  const id=()=>p.inputValue('#lessonMenu')
  await p.waitForSelector('#allPaths')
  assert.equal(await id(),'52')
  await p.tap('#allPaths')
  assert.equal(await p.locator('[data-path]').count(),6)
  await p.tap('[data-path="55"]')
  await p.tap('#nextLesson')
  assert.equal(await id(),'56')
  await p.tap('#nextLesson')
  assert.equal(await id(),'62')
  await p.tap('#activities')
  await p.tap('#jumpPractice')
  await p.tap('#melodyToggle')
  for(let i=0;i<5;i++)await p.tap('[data-midi="60"]')
  assert.doesNotMatch(await p.innerText('#melodyStatus'),/Check|Matched/)
  await p.tap('[data-midi="60"]')
  assert.match(await p.innerText('#melodyStatus'),/Check/)
  await p.tap('#learn')
  await p.tap('#nextLesson')
  assert.equal(await id(),'1')
  await p.tap('#prevLesson')
  assert.equal(await id(),'62')
  const ids=await p.locator('[data-lesson]').evaluateAll(rows=>rows.map(row=>+row.dataset.lesson))
  assert.equal(ids.length,64)
  assert.equal(new Set(ids).size,64)
  assert.deepEqual(ids.slice(0,8),[52,0,63,53,54,55,56,62])
  assert(ids.indexOf(30)<ids.indexOf(58))
  await p.evaluate(()=>{
   localStorage.pitchlabCourse=JSON.stringify({current:2,version:2,marks:[24,24,24],mistakes:{7:1},due:{}})
  })
  await p.reload({timeout:60000})
  assert.equal(await id(),'2')
  await p.click('#activities')
  await p.click('#openQuiz')
  await p.click('#advance')
  assert.equal(await id(),'11')
  await p.click('#allPaths')
  await p.click('[data-path="15"]')
  assert.equal(await id(),'15')
  await p.goto(url+'#lesson-44')
  await p.tap('#activities')
  await p.tap('#jumpPractice')
  await p.waitForSelector('.jpNote')
  assert.equal(await id(),'43')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.pitchlabCourse).mistakes[7]),1)
  // A completed guide offers a shortcut without grading or losing quiz progress.
  await p.evaluate(()=>{
   const marks=[]
   marks[52]=2
   marks[0]=24
   localStorage.pitchlabCourse=JSON.stringify({current:52,version:2,marks})
  })
  await p.reload()
  const before=await p.evaluate(()=>localStorage.pitchlabCourse)
  await p.tap('#startGuide')
  await p.evaluate(()=>{
   for(let step=0;step<4;step++){
    if(step>=2){
     $('guidePlay').click()
     for(const option of document.querySelectorAll('[data-pick]')){
      option.click()
      if(!option.isConnected)break
     }
    }
    $('guideNext').click()
   }
  })
  assert.equal(await p.evaluate(()=>localStorage.pitchlabCourse),before)
  assert.match(await p.innerText('#begin'),/Continue quiz/)
  assert.match(await p.innerText('#nextGuide'),/1\.3 /)
  await p.tap('#nextGuide')
  await p.reload()
  assert.equal(await id(),'63')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.pitchlabCourse).marks[52]),2)
  assert.deepEqual(errors,[])
  console.log('Path order, six-note recall, mastery, resume and legacy links passed')
 }finally{await b.close()}
})()
