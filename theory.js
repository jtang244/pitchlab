// The pitch map and keyboard share a single spelling-to-pitch conversion.
function theoryPitch(name){
 const letter='CDEFGAB'.indexOf(name[0]),octave=Number(name.at(-1))
 const accidental=name.slice(1,-1)
 return {step:octave*7+letter,accidental,
  midi:(octave+1)*12+figScales.major.scale[letter]+(accidental==='♯'?1:accidental==='♭'?-1:0)}
}
function theoryStaff(events,bass){
 const width=Math.max(320,events.length*43+52),gap=(width-52)/events.length
 const clef=bass?
  '<path d="M10 47C7 26 39 26 36 48Q35 67 9 74Q31 62 30 44C30 30 12 30 10 47"/><circle cx="14" cy="45" r="5"/><circle cx="42" cy="39" r="2"/><circle cx="42" cy="51" r="2"/>':
  '<path d="M24 71C14 58 37 49 40 65C44 85 10 88 10 67C9 51 44 35 28 16C13 30 38 80 31 91C27 98 16 95 17 88" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="19" cy="88" r="4"/>'
 const bottom=theoryPitch(bass?'G2':'E4').step
 const lines=Array.from({length:5},(_,i)=>`<path d="M0 ${33+12*i}H${width}" stroke="currentColor" opacity=".55"/>`).join('')
 const written=new Map()
 const groups=events.map(({notes,label},i)=>{
  const heads=notes.map(name=>{
   const {step,accidental}=theoryPitch(name),dy=step-bottom
   const sign=accidental|| (written.get(step)?'♮':'')
   written.set(step,accidental)
   let ledger=''
   for(let k=dy<0?-2:10;dy<0?k>=dy:k<=dy;k+=dy<0?-2:2)
    ledger+=`<path d="M-11 ${81-k*6}h22" stroke="currentColor"/>`
   return ledger+`<g transform="translate(0 ${81-dy*6})">
    <ellipse rx="7" ry="5" transform="rotate(-20)"/>
    <text x="-14" y="6" font-size="19">${sign}</text></g>`
  }).join('')
  return `<g data-event="${i}" transform="translate(${52+gap*(i+.5)} 0)">${heads}<text y="117" font-size="14" font-weight="650">${label}</text></g>`
 }).join('')
 const description=events.map(e=>e.notes.join(' ')).join(', ')
 return `<svg role="img" aria-label="${bass?'Bass':'Treble'} clef. ${description}" viewBox="0 0 ${width} 128" text-anchor="middle" fill="currentColor">${lines+clef+groups}</svg>`
}
function theoryGrid(events){
 const length=events.reduce((n,e)=>n+Math.abs(e.beats),0)
 const beats=length===3&&events.length===2?2:length
 return `<div class="beatGrid"><div>${Array.from({length:beats},(_,i)=>'<b>'+(i+1)+'</b>').join('')}</div>
 <div>${events.map(({beats},i)=>`<span data-event="${i}" style="flex:${Math.abs(beats)}" class="${beats<0?'rest':''}">${beats<0?'Rest':''}</span>`).join('')}</div></div>`
}
function theoryKeys(events,bass){
 const played=new Map(events.flatMap(e=>e.notes).map(n=>[theoryPitch(n).midi,n]))
 const first=bass?43:60,last=bass?60:Math.max(76,...played.keys())
 let keys='',whites=0
 for(let n=first;n<=last;n++){
  const natural='C D EF G A B'[n%12].trim()
  const label=played.get(n)||((natural||['','C♯','','D♯','','','F♯','','G♯','','A♯'][n%12])+(Math.floor(n/12)-1))
  keys+=`<button data-key="${n}" aria-label="Play ${label}" class="${natural?'white':'black'} ${played.has(n)?'marked':''}" style="--position:${whites}">${natural?natural:''}</button>`
  if(natural)whites++
 }
 return `<div class="theoryKeys" style="--whites:${whites}">${keys}</div>`
}

function initTheory({lessons,makeClip,leaveCourse}){
 const page=$('theoryPage'),book=theoryLessons(lessons,makeClip)
 const chapters=[...new Set(book.map(t=>t.chapter))].map(name=>({
  name,ids:book.map((t,i)=>t.chapter===name?i:-1).filter(i=>i>=0)
 }))
 function workshop(i){
  const chapterIndex=chapters.findIndex(c=>c.ids.at(-1)===i)
  if(chapterIndex<0)return ''
  const [title,task,solution]=theoryWorkshops[chapterIndex]
  return `<section class="theoryWorkshop"><div class="folio">Chapter exercise</div>
   <h2>${title}</h2><p>${task}</p>
   <details><summary>Show worked solution</summary><p>${solution}</p></details></section>`
 }
 const number=i=>String(i+1).padStart(2,'0')
 let current=0,done=new Set(),answers=[],saved=true
 try{
  const data=JSON.parse(localStorage.pitchlabTheory1||'{}')
  if(Number.isInteger(data.current)&&book[data.current])current=data.current
  if(Array.isArray(data.done))done=new Set(data.done.filter(i=>Number.isInteger(i)&&book[i]))
  if(Array.isArray(data.answers)&&data.answers.length<=book.length&&data.answers.every(x=>Number.isInteger(x)&&x>=0&&x<=3))answers=data.answers
 }catch{}
 function save(){
  try{localStorage.pitchlabTheory1=JSON.stringify({current,done:[...done],answers})}
  catch{saved=false}
 }
 let generation=0,voices=[],frame,slow=false
 function playLabel(active=false){
  if($('theoryPlay'))$('theoryPlay').innerHTML=active?icon('stop',17)+'Stop':icon('play',17)+'Play'
 }
 function silence(){
  generation++
  cancelAnimationFrame(frame)
  voices.forEach(v=>v.stop())
  voices=[]
  page.querySelectorAll('.playing').forEach(el=>el.classList.remove('playing'))
  playLabel()
 }
 document.addEventListener('pauseLesson',silence)
 window.addEventListener('pagehide',silence)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()})
 async function sound(events,single){
  silence()
  const token=generation
  playLabel(true)
  try{await Promise.all([ctx.resume(),pianoReady])}
  catch{
   if(token===generation){silence();$('theoryStatus').textContent='Piano unavailable. Reload to try again.'}
   return
  }
  if(token!==generation)return
  const start=ctx.currentTime+.05
  let end=0,previous=-1
  const timing=events.map(({notes,beats})=>{
   const duration=(slow?1.5:1)*(beats?Math.abs(beats)*.68:notes.length>1?1.35:.65)
   const pitches=single?[single]:notes.map(n=>theoryPitch(n).midi)
   if(!(beats<0))for(const midi of pitches)pianoNote(midi,start+end,duration*.97,.27/Math.sqrt(pitches.length),voices)
   end+=duration
   return {end,pitches}
  })
  function follow(){
   const time=ctx.currentTime-start
   if(time>=end)return silence()
   const index=time<0?-1:timing.findIndex(e=>time<e.end)
   if(index!==previous){
    const keys=timing[index].pitches
    page.querySelectorAll('[data-event]').forEach(el=>el.classList.toggle('playing',!single&&+el.dataset.event===index))
    page.querySelectorAll('[data-key]').forEach(el=>el.classList.toggle('playing',keys.includes(+el.dataset.key)))
    previous=index
   }
   frame=requestAnimationFrame(follow)
  }
  follow()
 }
 function figure(topic){
  const bass=topic.title==='Reading bass clef'
  let choice=0
  $('theoryFigure').innerHTML=`<div class="theoryCompare">${topic.examples.map((e,i)=>`<button data-compare="${i}">${e.title}</button>`).join('')}</div>
   <div id="theoryDiagram"></div>
   <div class="theoryControls"><button id="theoryPlay"></button><button id="theorySlow" aria-pressed="${slow}">Slow</button><span id="theoryStatus" role="status"></span></div>
   <figcaption id="theoryGuide"></figcaption>`
  function drawExample(i){
   silence()
   choice=i
   const {events,guide}=topic.examples[i]
   page.querySelectorAll('[data-compare]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.compare===i))
   $('theoryGuide').textContent=guide
   $('theoryDiagram').innerHTML=events[0].beats?theoryGrid(events):theoryStaff(events,bass)+theoryKeys(events,bass)
   $('theoryStatus').textContent=events[0].beats?'Tap along':'Try the keys'
   page.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{
    $('theoryStatus').textContent=b.ariaLabel.slice(5)
    sound([{notes:[]}],+b.dataset.key)
   })
  }
  drawExample(0)
  function playExample(){
   $('theoryStatus').textContent=''
   if(matchMedia('(max-width:720px)').matches)$('theoryDiagram').scrollIntoView({block:'nearest'})
   sound(topic.examples[choice].events)
  }
  page.querySelectorAll('[data-compare]').forEach(b=>b.onclick=()=>{
   drawExample(+b.dataset.compare)
   playExample()
  })
  $('theoryPlay').onclick=()=>{
   if($('theoryPlay').textContent==='Stop')return silence()
   playExample()
  }
  $('theorySlow').onclick=()=>{
   slow=!slow
   $('theorySlow').setAttribute('aria-pressed',slow)
   if(voices.length&&$('theoryStatus').textContent==='')sound(topic.examples[choice].events)
  }
 }
 function sidebar(){
  return `<aside class="theoryIndex"><h2>Music theory</h2><p>${book.length} lessons · ${done.size} complete</p>
    <button id="openExam">${answers.length===book.length?'Placement results':answers.length?'Resume placement':'Placement exam'} ${icon('next',16)}</button>
    <label class="contentsMenu">Contents ${icon("down",14)}<select id="theoryMenu" aria-label="Choose a theory lesson">${chapters.map(c=>`<optgroup label="${c.name}">${c.ids.map(i=>`<option value="${i}" ${current===i?'selected':''}>${number(i)} · ${book[i].title}${done.has(i)?' ✓':''}</option>`).join('')}</optgroup>`).join('')}</select></label>
    <div class="theoryContents">${chapters.map(c=>`<details ${c.ids.includes(current)?'open':''}><summary>${c.name}</summary>
    ${c.ids.map(i=>`<button data-topic="${i}" ${current===i?'aria-current="page"':''}><span>${number(i)}</span>${book[i].title}${done.has(i)?' ✓':''}</button>`).join('')}</details>`).join('')}</div>
   </aside>`
 }
 function updateHash(key){
  try{history.replaceState(null,'',location.pathname+location.search+(key?'#theory-'+key:''))}catch{}
 }
 function connectLinks(){
  page.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>read(+b.dataset.topic))
  window.scrollTo(0,0)
 }
 function optionOrder(options){
  const order=options.map((_,i)=>i)
  for(let i=order.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[order[i],order[j]]=[order[j],order[i]]
  }
  return order
 }
 function read(i){
  silence()
  current=i
  save()
  updateHash(i+1)
  const t=book[i]
  page.innerHTML=`<div class="theoryLayout">${sidebar()}
   <article><div class="folio">${t.chapter} · ${number(i)} / ${book.length}</div>
   <h1>${t.title}</h1><p class="theoryLead">${t.text}</p>
   <figure id="theoryFigure"></figure>
   <section class="theoryCheck"><h2>${t.question}</h2><div class="theoryOptions">${optionOrder(t.answers).map(k=>`<button data-check="${k}">${t.answers[k]}</button>`).join('')}</div>
   <p id="checkResult" role="status"></p></section>
   ${t.ear==null?'':`<a href="#lesson-${t.ear+1}" class="theoryEar">${icon('headphones',17)} Ear training · ${lessons[t.ear][1]}</a>`}
   ${workshop(i)}
   <footer>${i?`<button data-topic="${i-1}">${icon('prev')} Back</button>`:''}
   ${i+1<book.length?`<button data-topic="${i+1}">Next · ${book[i+1].title} ${icon('next')}</button>`:'<button data-topic="0">Back to the start</button>'}</footer></article></div>`
  $('openExam').onclick=exam
  $('theoryMenu').onchange=e=>read(+e.target.value)
  figure(t)
  const check=page.querySelector('.theoryCheck')
  const original=check.innerHTML
  let misses=0
  function bindCheck(){
   check.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{
    const right=+b.dataset.check===t.correct
    check.querySelectorAll('[data-check]').forEach(el=>el.className='')
    b.className=right?'right':'wrong'
    if(!right&&++misses===1){
     const [question,...choices]=theoryProbes[i]
     check.innerHTML=`<h2 tabindex="-1">${question}</h2>
      <div class="theoryOptions">${optionOrder(choices).map(k=>`<button data-probe="${k}">${choices[k]}</button>`).join('')}</div>`
     check.querySelector('h2').focus({preventScroll:true})
     check.querySelectorAll('[data-probe]').forEach(probe=>probe.onclick=()=>{
      check.innerHTML=original
      bindCheck()
      $('checkResult').textContent=+probe.dataset.probe===0?'Use that idea to try the original question.':t.hint||t.why
      check.querySelector('h2').tabIndex=-1
      check.querySelector('h2').focus({preventScroll:true})
     })
     return
    }
    $('checkResult').textContent=right?'Correct. '+t.why:t.why
    if(right&&!done.has(i)){
     done.add(i)
     save()
     page.querySelector('.theoryIndex p').textContent=book.length+' lessons · '+done.size+' complete'
     page.querySelector('[aria-current="page"]').append(' ✓')
     $('theoryMenu').selectedOptions[0].append(' ✓')
    }
   })
  }
  bindCheck()
  connectLinks()
 }

 function exam(){
  silence()
  updateHash('exam')
  const n=answers.length
  page.innerHTML=`<section class="theoryTest"><button data-topic="${current}">${icon('prev',16)} Back to textbook</button>
   <h1>Theory placement</h1><div id="examBody"></div></section>`
  const body=$('examBody')
  if(n<book.length){
   const [question,...options]=theoryExam[n].split('|')
   const order=optionOrder(options)
   body.innerHTML=`<p>${n?'':book.length+' questions across '+chapters.length+' chapters. Choose “Not sure” to flag a topic for review. '}${saved?'Progress saves on this device.':'Keep this tab open. Progress can’t be saved.'}</p>
    <progress max="${book.length}" value="${n}"></progress>
    <div class="folio">${book[n].chapter} · ${n+1} / ${book.length}</div>
    <h2 tabindex="-1">${question}</h2><div class="theoryOptions">${[...order,3].map(i=>`<button data-answer="${i}">${options[i]||'Not sure'}</button>`).join('')}</div>
    ${n?'<button id="examBack">Previous question</button>':''}`
   body.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
    answers.push(+b.dataset.answer)
    save()
    exam()
   })
   if(n)$('examBack').onclick=()=>{answers.pop();save();exam()}
   body.querySelector('h2').focus({preventScroll:true})
  }else{
   const first=answers.findIndex(x=>x!==0)
   body.innerHTML=`<p>${answers.filter(x=>x===0).length} of ${book.length} correct. ${first<0?'All topics covered. Try applying them in ear training.':'Start with the earliest gap or choose a chapter below. Each chapter samples four skills.'}</p>
    ${first<0?'<button id="examLearn">Open ear training</button>':`<button data-topic="${first}">Start with ${book[first].title} ${icon('next')}</button>`}
    <section class="examScores">${chapters.map(c=>{
     const gaps=c.ids.filter(i=>answers[i]!==0)
     return `<div><h2>${c.name} <span>${c.ids.length-gaps.length} / ${c.ids.length}</span></h2>
      ${gaps.map(i=>{
       const [question,...choices]=theoryExam[i].split('|')
       return `<div class="examGap"><button data-topic="${i}">${book[i].title} ${icon('next',15)}</button>
        <details><summary>Review answer</summary><p>${question}</p>
        <p>You chose <b>${choices[answers[i]]||'Not sure'}</b><br>Correct answer <b>${choices[0]}</b></p></details></div>`
      }).join('')}</div>`
    }).join('')}</section><button id="retakeTheory">Retake exam</button>`
   if($('examLearn'))$('examLearn').onclick=()=>$('learn').click()
   $('retakeTheory').onclick=()=>{
    $('retakeTheory').outerHTML='<button id="confirmTheory">Clear results and start again</button>'
    $('confirmTheory').onclick=()=>{answers=[];save();exam()}
   }
  }
  connectLinks()
 }
 function open(target){
  stop()
  leaveCourse()
  $('game').hidden=$('course').hidden=true
  page.hidden=false
  for(const id of ['practice','learn','theory'])$(id).classList.toggle('active',id==='theory')
  if(target==='exam')exam()
  else read(book[+target-1]?+target-1:current)
 }
 $('theory').onclick=()=>open()
 return {
  followLink(){
   const match=location.hash.match(/^#theory(?:-(exam|\d+))?$/)
   if(!match)return false
   open(match[1])
   return true
  },
  leave(){
   silence()
   page.hidden=true
   $('theory').classList.remove('active')
   if(location.hash.startsWith('#theory'))updateHash('')
  }
 }
}
