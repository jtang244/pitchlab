const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  const p=await b.newPage()
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(5000)
  await p.route('https://**',r=>r.abort())
  await p.addInitScript(()=>Math.random=()=>.05)
  await p.goto(require('url').pathToFileURL(process.cwd()+'/Pitchlab.html').href)
  const select=i=>p.evaluate(i=>document.querySelectorAll('[data-lesson]')[i].click(),i)
  const catalog=await p.evaluate(()=>{
   const all=[]
   for(let i=0;i<31;i++){
    document.querySelectorAll('[data-lesson]')[i].click()
    const ids=[]
    for(const btn of document.querySelectorAll('[data-record]')){
     btn.click()
     ids.push(document.getElementById('applePlayer').src.match(/song\/(\d+)/)?.[1])
     if(/undefined|NaN/.test(document.getElementById('stream').innerText))throw Error('Missing information on '+i)
     document.getElementById('backSongs').click()
    }
    all.push(ids)
   }
   return all
  })
  for(const [i,list] of catalog.entries()){
   assert(list.every(Boolean),'Missing song in lesson '+i)
   assert.equal(new Set(list).size,7,'Check lesson '+i)
  }
  console.log('Unique Apple Music IDs',new Set(catalog.flat()).size)
  await p.click('#openSongs')
  await p.click('[data-record="0"]')
  await p.click('#studied')
  await p.click('#nextSong')
  assert.equal(await p.innerText('.recordNav strong'),'2 / 7')
  await p.click('#prevSong')
  assert.equal(await p.getAttribute('#studied','aria-pressed'),'true')
  await p.click('#backSongs')
  await p.reload()
  assert.equal(await p.inputValue('#lessonMenu'),'30')
  assert.equal(await p.innerText('.recordHeading span'),'1 / 7 studied')
  await select(7)
  await p.click('#begin')
  const keys=[]
  for(let j=0;j<24;j++){
   const tonic=(await p.innerText('.checkTitle small')).split('Tonic ')[1]
   keys.push(tonic)
   await p.click('[data-choice="1"]')
   assert.equal(await p.innerText('#answerStrip strong >> nth=0'),tonic)
   if(j===5||j===11){await p.reload();await p.click('#begin')}
   else await p.click('#continueCheck')
  }
  console.log(keys.join(' '))
  assert.equal(new Set(keys.slice(0,12)).size,12)
  assert.equal(new Set(keys.slice(12)).size,12)
  assert.notEqual(keys[11],keys[12])
  await select(7)
  await p.selectOption('#lessonKey','1')
  await p.reload()
  await p.click('#begin')
  await p.click('[data-choice="0"]')
  assert.deepEqual(await p.locator('#answerStrip strong').allTextContents(),['D♭','A♭','G♭'])
  await p.click('#continueCheck')
  assert.match(await p.innerText('.checkTitle small'),/Tonic D♭/)
  await p.click('#practice')
  await p.selectOption('#freeKey','all')
  const pitches=await p.evaluate(()=>Array.from({length:12},()=>{const k=reference.root%12;round();return k}))
  assert.equal(new Set(pitches).size,12)
  await p.selectOption('#freeKey','11')
  assert.equal(await p.evaluate(()=>reference.root%12),11)
  await p.selectOption('#freeKey','song')
  assert(await p.evaluate(()=>reference===references[track]))
  await p.setViewportSize({width:375,height:812})
  await p.click('#learn')
  const issues=await p.evaluate(()=>{
   const issues=[]
   for(let i=0;i<31;i++){
    document.querySelectorAll('[data-lesson]')[i].click()
    document.getElementById('begin').click()
    const key=document.getElementById('lessonKey')
    key.value='1'
    key.dispatchEvent(new Event('change'))
    document.querySelector('[data-choice]').click()
    if(document.body.scrollWidth>window.innerWidth)issues.push('Answer width '+i)
    if(/undefined|NaN/.test(document.getElementById('answerStrip').innerText))issues.push('Spelling '+i)
    document.querySelector('[data-record]').click()
    const stream=document.getElementById('stream')
    if(stream.scrollWidth>stream.clientWidth+1)issues.push('Player width '+i)
    document.getElementById('backSongs').click()
   }
   return issues
  })
  assert.deepEqual(issues,[])
  assert.deepEqual(errors,[])
  console.log('Keys, progress and song lists passed')
 }finally{await b.close()}
})()
