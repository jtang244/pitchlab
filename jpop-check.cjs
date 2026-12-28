const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:375,height:812}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(8000)
  await p.addInitScript(()=>Math.random=()=>.05)
  const url=process.argv[2]||require('url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
  await p.goto(url+'#lesson-44',{timeout:60000})
  await p.click('#activities')
  await p.click('#jumpPractice')
  await p.waitForSelector('.jpNote')
  assert.match(await p.innerText('#pianoRoom h2'),/Komuro/)
  const notes=['Am F G C','F C G Am','Am Em F G','C G Am Em','C G Am Em F C F G','F G Em Am','Fmaj7 E7 Am7 C7','F G♯dim Am7 C7','Am F G C']
  for(const [i,expected] of notes.entries()){
   await p.click('#learn')
   await p.selectOption('#lessonMenu',String(i+43))
   await p.click('#activities')
   await p.click('#openQuiz')
   await p.selectOption('#lessonKey','0')
   await p.click('#begin')
   await p.click('[data-choice="1"]')
   assert.equal((await p.locator('#answerStrip strong').allTextContents()).join(' '),expected)
   assert.equal(await p.locator('.jpNote a').count(),1)
   if(i===0){
    const chord=p.locator('#answerStrip button').nth(1)
    const label=await chord.getAttribute('aria-label')
    assert.match(label,/^Hear IV \(F\) at /)
    await p.check('#slower')
    const time=await chord.locator('time').innerText()
    const slowLabel='Hear IV (F) at '+time.slice(0,-1)+' seconds'
    assert.notEqual(slowLabel,label)
    assert.equal(await chord.getAttribute('aria-label'),slowLabel)
    await p.uncheck('#slower')
    assert.equal(await chord.getAttribute('aria-label'),label)
   }
   if(i===7){
    await p.click('#quizRoom .activityBack')
    await p.click('#jumpPractice')
    await p.locator('.examples').scrollIntoViewIfNeeded()
    await p.screenshot({path:'jpopmobile.png'})
   }
   assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
  }
  await p.goto(url+'#lesson-51')
  await p.click('#activities')
  await p.click('#jumpPractice')
  await p.waitForSelector('.jpNote:text("ZUTOMAYO")')
  assert.deepEqual(errors,[])
  console.log('J-pop lessons 44–52, C major chord spelling, references, links and mobile layout passed')
 }finally{await b.close()}
})()
