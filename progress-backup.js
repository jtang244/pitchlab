// A backup contains only validated learning records. Never enumerate browser storage.
function progressBackup({lessons,total,skills,placementSkills}){
 const limit=128*1024,previousKey='pitchlabBeforeRestore1'
 const integer=(x,max=Number.MAX_SAFE_INTEGER,min=0)=>Number.isSafeInteger(x)&&x>=min&&x<=max
 const flag=x=>typeof x==='boolean'
 const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
 const list=(x,max,test)=>Array.isArray(x)&&x.length<=max&&x.every(test)
 const unique=(x,max,test)=>list(x,max,test)&&new Set(x).size===x.length
 const index=(x,size)=>integer(x,size-1)
 const pc=x=>index(x,12)
 const fields=(obj,required,optional=[])=>object(obj)&&required.every(k=>Object.hasOwn(obj,k))&&
  Object.keys(obj).every(k=>required.includes(k)||optional.includes(k))
 const indexed=(obj,size,test)=>object(obj)&&Object.entries(obj).every(([k,v])=>
  String(+k)===k&&index(+k,size)&&test(v,+k))
 const count=i=>i===-1?3:lessons[i].length-4
 const lessonMap=(obj,test)=>indexed(obj,lessons.length,test)
 const score=s=>integer(s.played)&&integer(s.right,s.played)
 function course(s){
  const checks={
   due:x=>integer(x,8640000000000000),stage:x=>integer(x,3),
   mistakes:(x,i)=>index(x,count(i)),covered:(x,i)=>unique(x,count(i),v=>index(v,count(i))),
   turns:x=>integer(x),recent:x=>list(x,6,flag),keys:x=>unique(x,12,pc),previousKey:pc
  }
  return fields(s,['version','marks','current'],['keyMode',...Object.keys(checks)])&&
   s.version===2&&index(s.current,lessons.length)&&list(s.marks,lessons.length,x=>x===null||integer(x,total))&&
   (s.keyMode===undefined||s.keyMode==='all'||['0','1','2','3','4','5','6','7','8','9','10','11'].includes(s.keyMode))&&
   Object.entries(checks).every(([k,test])=>s[k]===undefined||lessonMap(s[k],test))
 }
 const lessonIn=(id,group)=>group[1].length?group[1].includes(id):id===-1
 function prompt(item,group,placement=false){
  return fields(item,['lesson','target','root','pattern',...(placement?['skill','step','order']:[])])&&
   lessonIn(item.lesson,group)&&index(item.target,count(item.lesson))&&pc(item.root)&&integer(item.pattern,2)
 }
 function ear(s){
  return fields(s,['results','pending'])&&
   indexed(s.results,skills.length,(r,i)=>fields(r,['correct'],['review'])&&integer(r.correct,5)&&
    (r.review===undefined||lessonIn(r.review,skills[i])))&&
   indexed(s.pending,skills.length,(r,i)=>fields(r,['items','answers'])&&list(r.answers,4,flag)&&
    list(r.items,5,x=>prompt(x,skills[i]))&&r.items.length===5)
 }
 function placement(s){
  if(!fields(s,['items','answers'],['grouped'])||s.grouped!==undefined&&!flag(s.grouped))return false
  const groups=s.grouped?placementSkills:skills
  const size=groups.length*8,counts=groups.map(()=>0)
  return list(s.items,size,q=>{
   if(!object(q)||!index(q.skill,groups.length)||!prompt(q,groups[q.skill],true))return false
   const n=count(q.lesson)
   counts[q.skill]++
   return integer(q.step,4)&&unique(q.order,n,x=>index(x,n))&&q.order.length===n
  })&&counts.every(n=>n===8)&&list(s.answers,size,(x,i)=>x===-1||s.items[i].order.includes(x))
 }
 const validators={
  pitchlab:s=>fields(s,['played','right','best','streak'])&&score(s)&&integer(s.best,s.right)&&integer(s.streak,s.best),
  pitchlabSongs:s=>fields(s,['played','right'])&&score(s),
  pitchlabLessonSongs:s=>lessonMap(s,x=>list(x,10,flag)),
  pitchlabTutor1:s=>lessonMap(s,validTutorRecord),
  pitchlabCourse:course,pitchlabSkills1:ear,pitchlabPlacement1:placement,
  pitchlabTheory1:s=>fields(s,['current','done','answers'])&&index(s.current,theoryExam.length)&&
   unique(s.done,theoryExam.length,x=>index(x,theoryExam.length))&&list(s.answers,theoryExam.length,x=>integer(x,3))
 }
 lessons.forEach((_,i)=>{
  const ids=songSets[i].map(k=>catalog[k].id)
  validators['pitchlabCC0-'+i]=s=>list(s,ids.length,id=>ids.includes(id))
 })
 const keys=Object.keys(validators)
 function valid(data){
  return fields(data,['format','version','savedAt','records'])&&data.format==='pitchlab-progress'&&data.version===1&&
   integer(data.savedAt,8640000000000000)&&object(data.records)&&
   Object.entries(data.records).every(([key,value])=>Object.hasOwn(validators,key)&&validators[key](value))
 }
 function snapshot(){
  const records={},raw=new Map()
  for(const key of keys){
   const value=localStorage.getItem(key)
   raw.set(key,value)
   if(value!==null)records[key]=JSON.parse(value)
  }
  // The level screen also ignores these retired results on older devices.
  const ear=records.pitchlabSkills1
  if(ear){delete ear.results[11];delete ear.pending[11]}
  const data={format:'pitchlab-progress',version:1,savedAt:Date.now(),records}
  if(!valid(data))throw Error('Cannot read saved progress')
  return {data,raw}
 }
 function fileData(data){
  if(!valid(data)||!Object.keys(data.records).length)throw Error('Invalid backup')
  const json=JSON.stringify(data)
  if(new Blob([json]).size>limit)throw Error('Backup too large')
  return json
 }
 function download(data,label){
  const url=URL.createObjectURL(new Blob([fileData(data)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url
  a.download='pitchlab-'+label+'-'+new Date(data.savedAt).toISOString().replace(/[:.]/g,'-')+'.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(url),60000)
 }
 // Save a separate recovery copy first. Web Storage only commits one key at
 // a time, so undo completed writes in reverse order on a failed replacement.
 function replace(before,records){
  const changes=[]
  for(const [key,old] of before.raw){
   if(localStorage.getItem(key)!==old)throw Error('Progress changed. Preview the file again.')
   const value=Object.hasOwn(records,key)?JSON.stringify(records[key]):null
   if(value!==old)changes.push({key,old,value})
  }
  const write=(key,value)=>value===null?localStorage.removeItem(key):localStorage.setItem(key,value)
  const saveCopy=Object.keys(before.data.records).length>0
  const prior=localStorage.getItem(previousKey)
  if(saveCopy){
   try{write(previousKey,fileData(before.data))}
   catch{throw Error('Could not save the previous backup. No progress was changed.')}
  }
  const written=[]
  try{
   for(const change of changes){
    write(change.key,change.value)
    written.push(change)
   }
  }catch{
   let reverted=true
   for(const {key,old} of written.reverse()){
    try{write(key,old)}catch{reverted=false}
   }
   if(reverted&&saveCopy){
    try{write(previousKey,prior)}catch{throw Error('Progress unchanged. The previous backup now holds your current progress.')}
   }
   if(reverted)throw Error('Restore failed. Your original progress is unchanged.')
   throw Object.assign(Error('Storage failed. Download your original progress below before continuing.'),{recovery:true})
  }
 }
 function summary(records){
  const course=records.pitchlabCourse,ear=records.pitchlabSkills1,theory=records.pitchlabTheory1
  const count=map=>Object.keys(map||{}).length
  const studied=lessons.reduce((n,_,i)=>n+(records['pitchlabCC0-'+i]?.length||0),0)
  const recent=Object.values(records.pitchlabLessonSongs||{}).reduce((n,a)=>n+a.length,0)
  return [
   ['Current lesson',course?lessonCode(course.current):'—'],
   ['Tutor lessons',count(records.pitchlabTutor1)],
   ['Lessons mastered',course?.marks.filter(n=>n===total).length||0],
   ['Lessons practiced',lessons.filter((_,i)=>course?.turns?.[i]||course?.marks[i]).length],
   ['Scheduled reviews',count(course?.due)],
   ['Patterns to review',count(course?.mistakes)],
   ['Ear skills tested',count(ear?.results)],
   ['Ear tests in progress',count(ear?.pending)],
   ['Placement answers',records.pitchlabPlacement1?.answers.length||0],
   ['Theory lessons',theory?.done.length||0],
   ['Theory answers',theory?.answers.length||0],
   ['Practice attempts',records.pitchlab?.played||0],
   ['Song quiz attempts',records.pitchlabSongs?.played||0],
   ['Recent lesson clips',recent],
   ['Examples studied',studied]
  ]
 }
 return function open(){
  show('Back up or restore',`<section id="transfer">
   <p>Save a JSON file here, then open it in Progress on your other device. Pitchlab never uploads your file.</p>
   <div class="transferActions">
    <button class="primary" id="exportProgress">Download backup</button>
    <button class="pill" id="chooseProgress">Open backup file</button>
    <input id="progressFile" type="file" accept=".json,application/json" hidden>
   </div>
   <p id="transferStatus" role="status"></p><div id="restorePreview"></div>
   <small>Includes lessons, reviews, ear tests, placement, theory, practice scores and studied examples. Favorites and your preferred view stay here.</small>
   <button class="pill" id="previousProgress" hidden>Download previous progress</button></section>`)
  dialog.scrollTop=0
  const box=$('transfer'),file=$('progressFile'),status=$('transferStatus'),preview=$('restorePreview')
  const previous=$('previousProgress')
  try{
   const saved=localStorage.getItem(previousKey)
   if(saved){
    const data=JSON.parse(saved)
    fileData(data)
    previous.hidden=false
    previous.onclick=()=>download(data,'previous')
   }
  }catch{}
  $('exportProgress').onclick=()=>{
   try{
    const {data}=snapshot()
    if(!Object.keys(data.records).length){status.textContent='No saved progress yet.';return}
    download(data,'progress')
    status.textContent='Keep the file somewhere safe.'
   }catch{status.textContent='Could not export. Check that browser storage is available and your saved progress is readable.'}
  }
  $('chooseProgress').onclick=()=>file.click()
  file.onchange=async()=>{
   const selected=file.files[0]
   file.value=''
   preview.replaceChildren()
   status.textContent=''
   if(!selected)return
   if(selected.size>limit){status.textContent='This file exceeds the 128 KB backup limit.';return}
   let data,before
   $('chooseProgress').disabled=true
   try{
    data=JSON.parse(await selected.text())
    fileData(data)
   }catch{status.textContent='Choose a valid Pitchlab version 1 backup. Nothing was changed.';return}
   finally{box.querySelector('#chooseProgress').disabled=false}
   if(!dialog.open||!box.isConnected)return
   try{before=snapshot()}
   catch{status.textContent='Cannot read current progress safely. Nothing was changed.';return}
   const current=summary(before.data.records)
   const rows=summary(data.records).map(([name,n],i)=>[name,current[i][1],n])
    .filter(([,here,file])=>here||file)
   preview.innerHTML=`<h3 tabindex="-1">Review backup</h3><p>Saved ${new Date(data.savedAt).toLocaleString()}</p>
    <table><thead><tr><th>Progress</th><th>Here</th><th>File</th></tr></thead>
    <tbody>${rows.map(([name,here,file])=>`<tr><th scope="row">${name}</th><td>${here}</td><td>${file}</td></tr>`).join('')}</tbody></table>
    <p><strong>Replace all progress in this browser?</strong> Anything missing from the file will be cleared. Close other Pitchlab tabs first.</p>
    <p>Pitchlab keeps one previous backup here and reloads after restoring.</p>
    <div class="transferActions"><button class="pill" id="cancelRestore">Cancel</button>
    <button class="primary" id="replaceProgress">Replace progress</button></div>`
   const heading=preview.querySelector('h3')
   heading.focus()
   heading.scrollIntoView({block:'start'})
   $('cancelRestore').onclick=()=>{
    preview.replaceChildren()
    status.textContent='Canceled. Your progress is unchanged.'
    $('chooseProgress').focus()
   }
   $('replaceProgress').onclick=()=>{
    try{replace(before,data.records)}
    catch(error){
     preview.replaceChildren()
     status.textContent=error instanceof DOMException?'Storage unavailable. Check your browser settings.':error.message
     if(error.recovery){
      previous.hidden=false
      previous.onclick=()=>download(before.data,'previous')
     }
     dialog.scrollTop=0
     return
    }
    // Discard a theory deep link so reopening cannot overwrite the restored topic.
    if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch{}
    location.reload()
   }
  }
 }
}
