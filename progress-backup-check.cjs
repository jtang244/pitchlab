const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {readFile}=require('node:fs/promises')
const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/Pitchlab.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
  // Each browser.newPage has independent storage.
  const laptop=await b.newPage({viewport:{width:1280,height:800}})
  const phone=await b.newPage({viewport:{width:320,height:660},isMobile:true,hasTouch:true})
  const errors=[]
  for(const page of [laptop,phone])page.on('pageerror',e=>errors.push(e.message))
  async function open(p){
   await p.click('#progress')
   await p.click('#openBackup')
   await p.waitForSelector('#exportProgress')
  }
  async function download(p,button='#exportProgress'){
   const [file]=await Promise.all([p.waitForEvent('download'),p.click(button)])
   return JSON.parse(await readFile(await file.path(),'utf8'))
  }
  const state=p=>p.evaluate(()=>({...localStorage}))
  const load=async data=>{
   const text=typeof data==='string'?data:JSON.stringify(data)
   await phone.setInputFiles('#progressFile',{name:'transfer.json',mimeType:'application/json',buffer:Buffer.from(text)})
   await phone.waitForSelector('#replaceProgress, #transferStatus:not(:empty)')
  }
  const fits=()=>phone.evaluate(()=>document.documentElement.scrollWidth<=320&&document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth)
  await laptop.goto(url+'#lesson-63',{timeout:60000})
  await laptop.click('#openTutor')
  await laptop.click('#tutorNext')
  await laptop.click('#tutorPass')
  await laptop.click('#close')
  await laptop.click('#activities')
  await laptop.click('#openQuiz')
  await laptop.click('#begin')
  await laptop.click('[data-choice="0"]')
  await laptop.click('#quizRoom .activityBack')
  await laptop.click('#browseSongs')
  await laptop.click('[data-record="0"]')
  await laptop.click('#studied')
  await laptop.click('#close')
  await laptop.click('#songsRoom .activityBack')
  await laptop.click('#levelStrip')
  await laptop.click('[data-test="6"]')
  await laptop.click('[data-ear-choice="0"]')
  await laptop.click('#close')
  await laptop.click('#placement')
  await laptop.click('#placeStart')
  await laptop.locator('[data-ear-choice]').last().click()
  await laptop.click('#placeNext')
  await laptop.click('#close')
  await laptop.click('#theory')
  await laptop.click('[data-check="2"]')
  await laptop.click('#openExam')
  await laptop.click('[data-answer="3"]')
  await laptop.evaluate(()=>{
   localStorage.pitchlab=JSON.stringify({played:5,right:3,streak:1,best:2})
   localStorage.pitchlabSongs=JSON.stringify({played:4,right:2})
   localStorage.pitchlabLessonSongs=JSON.stringify({62:[true,false]})
   localStorage.pitchlabToken='private'
   localStorage.pitchlabStars='[0]'
   localStorage.unrelated='secret'
  })
  await open(laptop)
  const data=await download(laptop),r=data.records
  assert.equal(data.version,1)
  assert.deepEqual(Object.keys(r).sort(),['pitchlab','pitchlabCC0-62','pitchlabCourse','pitchlabLessonSongs','pitchlabPlacement1','pitchlabSkills1','pitchlabSongs','pitchlabTheory1','pitchlabTutor1'])
  assert.equal(r.pitchlabTutor1[62].placed,1)
  assert.equal(r.pitchlabCourse.current,62)
  assert.equal(r.pitchlabSkills1.pending[6].answers.length,1)
  assert.deepEqual(r.pitchlabPlacement1.answers,[-1])
  assert.deepEqual(r.pitchlabTheory1,{current:0,done:[0],answers:[3]})
  assert.equal(r['pitchlabCC0-62'].length,1)
  await phone.goto(url+'#lesson-12',{timeout:60000})
  await phone.tap('#theory')
  await phone.selectOption('#theoryMenu','7')
  await phone.evaluate(()=>{
   localStorage.pitchlab=JSON.stringify({played:1,right:1,streak:1,best:1})
   localStorage['pitchlabCC0-0']=JSON.stringify([catalog[songSets[0][0]].id])
   localStorage.pitchlabStars='[2]'
   localStorage.unrelated='keep'
  })
  await open(phone)
  const original=await state(phone),old=await download(phone)
  assert(await fits())
  await phone.screenshot({path:'backup.png'})
  for(const bad of ['{',' '.repeat(131073),null,{...data,version:2},{...data,records:{}},
    {...data,token:'oops'},
    {...data,records:{...r,pitchlabTutor1:{62:{...r.pitchlabTutor1[62],placed:7}}}},
    {...data,records:{...r,pitchlabTutor1:{62:{...r.pitchlabTutor1[62],text:'hidden'}}}},
    {...data,records:{...r,pitchlabCourse:{...r.pitchlabCourse,marks:[25]}}},
    {...data,records:{...r,pitchlabView:'practice'}},
    {...data,records:{...r,pitchlabCourse:{...r.pitchlabCourse,turns:{'00':1}}}},
    {...data,records:{...r,pitchlabTheory1:{...r.pitchlabTheory1,answers:[4]}}},
    {...data,records:{...r,pitchlabSkills1:{results:{},pending:{6:{items:[],answers:[]}}}}},
    {...data,records:{...r,pitchlabPlacement1:{...r.pitchlabPlacement1,answers:[99]}}},
    {...data,records:{...r,'pitchlabCC0-62':['unknown']}},
    {...data,records:{...r,pitchlab:{...r.pitchlab,token:'oops'}}},
    JSON.stringify(data).replace('"records":{','"records":{"__proto__":{},')]){
   await load(bad)
   assert.equal(await phone.locator('#replaceProgress').count(),0)
   assert.deepEqual(await state(phone),original)
  }
  await load(data)
  assert(await fits())
  assert.deepEqual(await phone.locator('tr').filter({hasText:'Practice attempts'}).locator('td').allTextContents(),['1','5'])
  assert.equal(await phone.locator('#restorePreview tr').filter({hasText:'Ear skills tested'}).count(),0)
  await phone.screenshot({path:'preview.png'})
  assert.deepEqual(await state(phone),original)
  await phone.tap('#cancelRestore')
  assert.deepEqual(await state(phone),original)

  await load(data)
  await phone.evaluate(()=>localStorage.removeItem('pitchlab'))
  const changed=await state(phone)
  await phone.tap('#replaceProgress')
  assert.match(await phone.innerText('#transferStatus'),/changed/)
  assert.deepEqual(await state(phone),changed)
  await phone.evaluate(value=>localStorage.pitchlab=value,original.pitchlab)

  for(const keyToFail of ['pitchlabBeforeRestore1','pitchlabPlacement1']){
   await load(data)
   await phone.evaluate(keyToFail=>{
    const set=Storage.prototype.setItem
    Storage.prototype.setItem=function(key,value){
     if(key===keyToFail){
      Storage.prototype.setItem=set
      throw new DOMException('Full','QuotaExceededError')
     }
     return set.call(this,key,value)
    }
   },keyToFail)
   await phone.tap('#replaceProgress')
   assert.match(await phone.innerText('#transferStatus'),/unchanged|No progress was changed/)
   assert.deepEqual(await state(phone),original)
  }

  await load(data)
  await Promise.all([phone.waitForEvent('load',{timeout:60000}),phone.tap('#replaceProgress')])
  await phone.waitForSelector('#allPaths')
  assert.equal(await phone.inputValue('#lessonMenu'),'62')
  await phone.tap('#openTutor')
  await phone.tap('#tutorNext')
  assert.match(await phone.innerText('.tutorLabel'),/2 \/ 4/)
  await phone.tap('#close')
  const after=await state(phone)
  assert.equal(after.pitchlabStars,'[2]')
  assert.equal(after.unrelated,'keep')
  assert(!('pitchlabCC0-0' in after))
  for(const [key,value] of Object.entries(r))assert.deepEqual(JSON.parse(after[key]),value)
  await open(phone)
  assert.deepEqual((await download(phone,'#previousProgress')).records,old.records)
  assert.deepEqual((await download(phone)).records,r)
  await phone.tap('#close')
  await phone.tap('#activities')
  await phone.tap('#levelStrip')
  await phone.tap('#earAll')
  assert.match(await phone.innerText('.earCount'),/2 \/ 5/)
  await phone.tap('#close')
  await phone.tap('#placement')
  await phone.tap('#placeStart')
  assert.match(await phone.innerText('.earCount'),/Question 2 \/ 88/)
  await phone.tap('#close')
  await phone.tap('#theory')
  await phone.tap('#openExam')
  assert.match(await phone.innerText('#examBody .folio'),/2 \/ 52/)
  assert.deepEqual(errors,[])
  console.log('Progress backup passed: independent contexts, validation, preview, cancel, rollback, previous backup, reload, course and assessment resume')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
