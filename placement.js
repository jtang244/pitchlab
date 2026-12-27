// Each block samples all skills twice. Store the prompts so reloading never
// changes a question or consumes the short Ear level test's pending items.
function placementItems(skills,lessons,shuffle){
 const blocks=[[],[],[],[]]
 skills.forEach(([,ids],skill)=>{
  const roots=shuffle([...Array(12).keys()])
  const topics=[]
  while(topics.length<8)topics.push(...(ids.length?shuffle(ids):[-1]))
  // Start with the simpler lessons within a skill before testing extensions.
  topics.length=8
  topics.sort((a,b)=>courseOrder.indexOf(a)-courseOrder.indexOf(b))
  const bags={}
  for(let i=0;i<8;i++){
   const lesson=topics[i],count=lesson<0?3:lessons[lesson].length-4
   const order=shuffle([...Array(count).keys()])
   if(!bags[lesson]?.length)bags[lesson]=shuffle(order)
   blocks[Math.floor(i/2)].push({skill,lesson,root:roots[i],step:[0,0,1,1,2,3,4,4][i],
    target:bags[lesson].pop(),pattern:i<4?0:1+i%2,order})
  }
 })
 // Keep each listening task together and progress from simple to complex.
 return blocks.flatMap(shuffle).sort((a,b)=>courseOrder.indexOf(placementLesson(a))-courseOrder.indexOf(placementLesson(b)))
}

function placementLesson(item){
 if(item.lesson>=0)return item.lesson
 return item.skill===9?52:53
}

function placementReport(skills,items,answers){
 const rows=skills.map(([name],skill)=>({skill,name,hits:0,misses:{}}))
 let correct=0,chance=0,unsure=0
 items.forEach(({skill,lesson,target,order},i)=>{
  const row=rows[skill]
  chance+=1/order.length
  if(answers[i]===target){row.hits++;correct++}
  else{
   if(answers[i]===-1)unsure++
   if(lesson>=0)row.misses[lesson]=(row.misses[lesson]||0)+1
  }
 })
 // Subtract expected random hits before assigning an estimated band.
 const adjusted=Math.max(0,(correct-chance)/(items.length-chance))
 const uneven=adjusted>=.55&&rows.some(r=>r.hits<4)
 const level=adjusted>=.8&&!uneven?3:adjusted>=.55?2:adjusted>=.25?1:0
 const titles=['Getting started','Developing','Intermediate','Advanced']
 const byNeed=rows.slice().sort((a,b)=>a.hits-b.hits||a.skill-b.skill)
 for(const row of rows){
  const misses=Object.keys(row.misses).map(Number)
  row.lesson=misses.sort((a,b)=>row.misses[b]-row.misses[a]||a-b)[0]??skills[row.skill][1].at(-1)
 }
 // Prefer an early prerequisite for beginners and a stretch goal for
 // learners who missed nothing. Keep at most one pick from each skill.
 const gaps=byNeed.filter(r=>r.lesson!==undefined&&r.hits<8)
 if(level<2)gaps.sort((a,b)=>Number(b.skill<2&&b.hits<6)-Number(a.skill<2&&a.hits<6)||a.hits-b.hits)
 const plan=gaps.length?gaps.slice(0,3):rows.filter(r=>r.lesson!==undefined).slice(-3)
 const drill=byNeed.find(r=>r.lesson===undefined&&r.hits<6)
 return {rows,correct,chance,unsure,title:titles[level],plan,stretch:!gaps.length,uneven,drill}
}

// Score actual lesson content, even on older tests that sampled different topics.
function pathResults(items,answers){
 return learningPaths.map(path=>{
  let count=0,hits=0,chance=0
  const misses=new Set()
  items.forEach(({lesson,skill,target,order},i)=>{
   const id=placementLesson({skill,lesson})
   if(!path.ids.includes(id))return
   count++
   chance+=1/order.length
   if(answers[i]===target)hits++
   else misses.add(id)
  })
  const adjusted=(hits-chance)/(count-chance)
  const firstMiss=path.ids.find(id=>misses.has(id))
  const lesson=!count||adjusted<.25?path.ids[0]:firstMiss??path.ids.at(-1)
  const band=!count?'Not sampled':adjusted<.25?'Start here':adjusted<.55?'Developing':adjusted<.8?'Intermediate':'Advanced'
  return {name:path.name,lesson,count,hits,band}
 })
}

function initPlacement({skills,lessons,select,shuffled,makeQuestion,playQuestion,panel,bar,practice}){
 // Keep short checks unchanged. Split the eight tonic prompts between home
 // and melodic recall, and reserve the pop sample for applied listening.
 skills=skills.slice()
 skills[0]=['Tonic and melody',[0,54,55,56,0,54,55,62]]
 skills[4]=['Progressions',[57,7,8,9,10,31,33,34]]
 skills[8]=['Applied listening',learningPaths[5].ids]

 const key='pitchlabPlacement1',total=skills.length*8,block=total/4
 let test=readScores(key,null),saved=true
 // Remove retired questions and their matching answers together, including
 // when only a prefix of the original 96 questions was answered.
 const legacy=test?.items?.length===96&&Array.isArray(test.answers)
 if(legacy){
  test.answers=test.answers.filter((_,i)=>test.items[i].skill!==11)
  test.items=test.items.filter(q=>q.skill!==11)
 }
 if(!Array.isArray(test?.items)||test.items.length!==total||!Array.isArray(test.answers))test=null
 const trigger=$('placement')
 function status(){
  const n=test?.answers.length||0
  trigger.textContent=n===total?'My lesson plan':n?'Resume · '+n+'/'+total:'Placement test'
  trigger.ariaLabel=n&&n<total?'Resume placement test, '+n+' of '+total+' complete':trigger.textContent
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify(test));saved=true}catch{saved=false}
  status()
 }
 function storage(){
  return saved?'Answers save on this browser as you advance. Close anytime to pause.':'Storage unavailable. Keep this tab open to preserve your answers.'
 }
 function intro(){
  const n=test?.answers.length||0,retake=n===total
  panel('Placement test',`<div class="testIntro"><div class="earCount">${test&&!retake&&!test.grouped?'4 sections':'6 paths'} · ${total} questions</div>
   <h3>Where should you start?</h3>
   <p>Listen for pitch, melody and chord changes. We’ll use your answers to pick lessons for you.</p>
   <p>Replay any clip. Choose “Not sure” to mark a miss. You can review every miss at the end.</p>
   <small>Separate from your course and Ear level scores.</small></div>
   ${n&&!retake?bar(100*n/total,'Placement progress')+'<p>'+n+' of '+total+' complete</p>':''}
   ${retake?'<p>Starting over replaces your current placement report.</p>':''}
   <div class="earActions"><button class="primary" id="placeStart">${retake?'Replace report and start':n?'Resume test':'Start placement test'}</button>
   ${retake?'<button class="pill" id="placeCancel">Keep report</button>':''}</div>
   <p id="placementStatus">${storage()}</p>`)
  if(retake)$('placeCancel').onclick=report
  $('placeStart').onclick=()=>{
   if(!test||retake){test={grouped:true,items:placementItems(skills,lessons,shuffled),answers:[]};save()}
   ask()
  }
 }
 function ask(){
  const i=test.answers.length,item=test.items[i],q=makeQuestion(item,item.skill,item.step)
  const path=pathFor(placementLesson(item))
  const section=test.grouped?learningPaths.indexOf(path):Math.floor(i/block)
  const end=test.grouped?(i+1===total||pathFor(placementLesson(test.items[i+1]))!==path):(i+1)%block===0
  panel(test.grouped?path.name:skills[item.skill][0],`<div class="earCount">Section ${1+section} / ${test.grouped?learningPaths.length:4} ${bar(Math.round(100*i/total),'Placement progress')} Question ${i+1} / ${total}</div>
   <h3>${q.prompt}</h3>
   ${quizPlayer('placeReplay')}
   <div class="earChoices">${[...item.order,-1].map(v=>`<button class="pill" data-ear-choice disabled aria-pressed="false">${v<0?'Not sure':q.choices[v]}</button>`).join('')}</div>
   <div class="earActions quizFoot"><button id="placePause">Pause</button>
   <button class="primary" id="placeNext" disabled>${i+1===total?'See my plan':end?'Finish section':'Next'} ${icon('next',15)}</button></div>
   ${saved?'':'<p id="placementStatus">'+storage()+'</p>'}`)
  const buttons=[...document.querySelectorAll('[data-ear-choice]')]
  let pick
  buttons.at(-1).classList.add('unsure')
  buttons.forEach((button,k)=>button.onclick=()=>{
   pick=item.order[k]??-1
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
   $('placeNext').disabled=false
  })
  $('placeReplay').onclick=()=>playQuestion(q)
  $('placePause').onclick=()=>dialog.close()
  $('placeNext').onclick=()=>{
   if(pick===undefined||test.answers.length!==i)return
   test.answers.push(pick);save()
   if(i+1===total)return report()
   if(!end)return ask()
   panel('Section complete',`<h3>${i+1} of ${total} complete</h3>${bar(100*(i+1)/total,'Placement progress')}
    <p>Give your ears a break. ${storage()}</p>
    <div class="earActions"><button class="primary" id="placeContinue">${test.grouped?'Next · '+learningPaths[section+1].name:'Start section '+(section+2)}</button><button class="pill" id="placePause">Pause</button></div>`)
   $('placeContinue').onclick=ask
   $('placePause').onclick=()=>dialog.close()
  }
  playQuestion(q)
 }
 function report(){
  const {title,correct,chance,unsure,rows,plan,stretch,uneven,drill}=placementReport(skills,test.items,test.answers)
  const missed=test.items.map((q,i)=>i).filter(i=>test.items[i].target!==test.answers[i])
  const lessonName=i=>lessonCode(i)+' · '+lessons[i][1]
  const paths=pathResults(test.items,test.answers)
  panel('Your lesson plan',`<div class="earSummary"><div><strong>${title}</strong><span>${correct} / ${total} correct · ${unsure} unsure</span></div>
   ${bar(Math.round(100*correct/total),'Placement accuracy')}</div>
   <p>${uneven?'Your skills are uneven. Review '+rows.filter(r=>r.hits<4).map(r=>r.name).join(', ')+' before moving on. ':''}This estimate accounts for guessing. Each skill has only eight questions, so use the breakdown as a guide.</p>
   <details><summary>How placement works</summary><p>Random guesses would average about ${Math.round(chance)} correct here. Of the points above that baseline, 25% places you at Developing, 55% at Intermediate and 80% at Advanced. Advanced also requires at least 4/8 in every skill. These are practice guidelines.</p></details>
   ${drill?`<button class="planLink" id="placeDrill">Practice ${drill.name} · ${drill.hits}/8 ${icon('next',16)}</button>`:''}
   <h3>${stretch?'Try these challenges':'Start here'}</h3>
   ${plan.map(r=>`<button class="planLink" data-plan="${r.lesson}"><span>${lessonName(r.lesson)}<small>${r.name} · ${r.hits}/8 · ${stretch?'Extend your skills':r.misses[r.lesson]+' missed in this lesson'}</small></span>${icon('next',16)}</button>`).join('')}
   ${missed.length?`<button class="pill" id="placeReview">Review missed questions · ${missed.length}</button>`:''}
   <h3>Where to start in each path</h3>
   <p>These listening scores are independent. A short sample gives a rough guide. Try Play by ear to check your playing.</p>
   ${paths.map(r=>`<button class="planLink" data-start="${r.lesson}"><span>${r.name} · ${r.band}
    <small>${r.count?r.hits+'/'+r.count+' correct · ':''}${lessonName(r.lesson)}</small></span>${icon('next',16)}</button>`).join('')}
   <h3>All skills</h3><p>Choose a skill to open its lesson or practice exercise.</p>
   <div class="earGrid">${rows.map(r=>`<button data-skill="${r.skill}"><b>${r.name}</b><span>${r.hits}/8</span>${bar(r.hits*12.5,r.name)}<small>${r.lesson===undefined?'Free practice':lessonName(r.lesson)}</small>${icon('next',14)}</button>`).join('')}</div>
   <button id="placeRetake" class="pill">Retake placement test</button>
   ${saved?'':'<p>'+storage()+'</p>'}`)
  function openLesson(i){
   dialog.close();$('learn').click();select(i)
  }
  document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.start))
  document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>openLesson(+b.dataset.plan))
  document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{
   const row=rows[+b.dataset.skill]
   if(row.lesson===undefined)practice(row.skill)
   else openLesson(row.lesson)
  })
  if(drill)$('placeDrill').onclick=()=>practice(drill.skill)
  if(missed.length)$('placeReview').onclick=()=>review(missed,0)
  $('placeRetake').onclick=intro
 }
 function review(missed,k){
  const i=missed[k],item=test.items[i],q=makeQuestion(item,item.skill,item.step)
  panel('Review · '+(k+1)+' / '+missed.length,`<p>Question ${i+1} · ${q.title}</p>
   <h3>${q.prompt}</h3>${quizPlayer('placeReplay')}
   <p>You chose · ${q.choices[test.answers[i]]??'Not sure'}</p>
   <strong>Answer · ${q.choices[q.answer]}</strong><p>${q.detail}</p>
   <div class="earActions"><button class="pill" id="placeBack">My lesson plan</button>
   ${k+1<missed.length?'<button class="primary" id="placeMore">Next miss</button>':''}</div>`)
  $('placeReplay').onclick=()=>playQuestion(q)
  $('placeBack').onclick=report
  if($('placeMore'))$('placeMore').onclick=()=>review(missed,k+1)
  playQuestion(q)
 }
 trigger.onclick=()=>test?.answers.length===total?report():intro()
 if(legacy&&test)save()
 else status()
 return skills
}
