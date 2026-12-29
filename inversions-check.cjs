const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage({viewport:{width:375,height:812}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(8500)
  await p.goto(process.argv[2]||require('url').pathToFileURL(process.cwd()+'/Pitchlab.html').href,{timeout:60000})
  await p.click('#activities')
  await p.click('#jumpPractice')
  await p.click('#notationGuide')
  await p.evaluate(()=>pianoReady)
  await p.selectOption('#figKey','9')
  await p.selectOption('#figMode','natural')
  assert.match(await p.innerText('#figDemo'),/v⁶ \(Em\/G\)/)
  await p.selectOption('#figMode','harmonic')
  assert.match(await p.innerText('#figDemo'),/V⁶ \(E\/G♯\)/)
  await p.evaluate(()=>{
   for(const mode of Object.keys(figScales))for(let k=0;k<12;k++){
    for(let d=0;d<7;d++)for(let i=0;i<7;i++){
     const ex=figureExample(k,d,i,mode)
     if(ex.notes[0].name!==ex.bass||ex.midi.some((n,j)=>j&&n<=ex.midi[j-1]))throw Error(ex.name)
     for(const {name,pitch} of ex.notes){
      const pc=[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(name[0])]+(name.includes('♭')?-1:1)*(name.length-1)
      if((pitch-pc)%12)throw Error(name)
     }
    }
    for(const kind of ['triads','sevenths','both']){
     const qs=inversionSet(mode,k,kind)
     if(new Set(qs.map(q=>q.variants[q.answer].position+q.variants.length)).size!==({triads:3,sevenths:4,both:7})[kind])throw Error(kind)
    }
   }
   window.notesPlayed=[]
   const orig=pianoNote
   pianoNote=(...args)=>{notesPlayed.push(args[0]);return orig(...args)}
  })
  await p.click('#figQuiz')
  assert.equal(await p.inputValue('#invMode'),'harmonic')
  assert.equal(await p.inputValue('#invKey'),'9')
  await p.click('#invStart')
  for(let j=0;j<7;j++){
   await p.waitForSelector('[data-inv]:enabled')
   if(!j)await p.screenshot({path:'invphone.png'})
   await p.click('#invBass')
   await p.waitForTimeout(120)
   const expected=await p.evaluate(()=>{
    const idx=[...document.querySelectorAll('#invPath div')].findIndex(c=>c.classList.contains('target'))
    const pc=notesPlayed.slice(-4)[idx]%12
    return [...document.querySelectorAll('[data-inv] span')].findIndex(b=>{
     const name=b.textContent.slice(b.textContent.indexOf('(')+1).split('/').at(-1)
     return ([0,2,4,5,7,9,11]['CDEFGAB'.indexOf(name[0])]+(name[1]==='♯'?1:name[1]==='♭'?-1:0)+12)%12===pc
    })
   })
   assert(expected>=0)
   await p.click('[data-inv="'+(!j?(expected+1)%3:expected)+'"]')
   assert.equal(await p.getAttribute('#invOptions .right','data-inv'),String(expected))
   if(!j){
    await p.click('#invCompare')
    await p.waitForSelector('#invPlaying:text("Your choice")')
    await p.click('#invReplay')
    await p.screenshot({path:'invanswer.png'})
   }
   assert(await p.evaluate(()=>document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1))
   await p.click('#invNext')
  }
  assert.match(await p.innerText('#invBody'),/6 \/ 7/)
  await p.click('#invRetry')
  assert.match(await p.innerText('.invMeta'),/1 \/ 1/)
  await p.click('#close')
  await p.click('#inversionQuiz')
  await p.click('#invStart')
  await p.waitForSelector('[data-inv]:enabled')
  assert.deepEqual(errors,[])
  console.log('1764 voicings, 108 sets, audio bass matching, score, retry and both entry points passed')
 }finally{await b.close()}
})()
