const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:375,height:812}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(7000)
  await p.goto(process.argv[2]||require('url').pathToFileURL(process.cwd()+'/Pitchlab.html').href,{timeout:60000})
  await p.click('#activities')
  await p.click('#jumpPractice')
  await p.click('#notationGuide')
  await p.evaluate(()=>pianoReady)
  assert.match(await p.innerText('#figDemo'),/V⁶ \(G\/B\)/)
  await p.screenshot({path:'notationphone.png'})
  await p.evaluate(()=>{
   for(let key=0;key<12;key++)for(let d=0;d<7;d++)for(let i=0;i<7;i++){
    const ex=figureExample(key,d,i)
    if(ex.notes[0].name!==ex.bass||ex.midi.some((n,j)=>j&&n<=ex.midi[j-1]))throw Error(ex.name)
    const intervals=ex.midi.slice(1).map(n=>n-ex.midi[0])
    const expected=[[3,5],[3,6],[4,6],[3,5,7],[3,5,6],[3,4,6],[2,4,6]][i]
    if(intervals.some((n,j)=>Math.abs(n-([0,0,2,3.5,5,7,8.5,10.5][expected[j]]))>1))throw Error(ex.name)
   }
   if(document.querySelector('dialog').scrollWidth>document.querySelector('dialog').clientWidth+1)throw Error('overflow')
  })
  await p.selectOption('#figKey','2')
  await p.click('[data-figure="6"]')
  assert.match(await p.innerText('#figDemo'),/V⁴₂ \(A7\/G\)/)
  await p.click('#figBass');await p.click('#figUp');await p.click('#figPlay')
  for(let j=0;j<7;j++){
   await p.locator('#figTest .figActions button').first().click()
   await p.waitForSelector('.figRight')
   if(j<6)await p.click('#figTest > button')
  }
  assert.match(await p.innerText('#figScore'),/7 correct/)
  await p.click('#close')
  for(const [i,s] of [[2,'I⁶₄'],[13,'I(add6)'],[26,'V⁶'],[27,'IV⁶₄'],[23,'V⁷']]){
   await p.evaluate(i=>document.querySelector('[data-lesson="'+i+'"]').click(),i)
   await p.click('#activities')
   await p.click('#jumpPractice')
   assert((await p.innerText('.examples')).includes(s),s)
  }
  assert.deepEqual(errors,[])
  console.log('588 chord voicings, mobile review, lesson notation and seven questions passed')
 }finally{await b.close()}
})()
