const lessonScores=readScores('pitchlabLessonSongs',{})
function readScores(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))||fallback}catch{return fallback}
}
function updateLessonScore(i){
 const last=lessonScores[i]||[]
 if($('lessonScore'))$('lessonScore').textContent=last.length
  ?last.filter(Boolean).length+' / '+last.length+' correct recently · Recordings and lesson mixes'
  :'Recorded passages and lesson mixes with piano answers'
}
function saveLessonScore(i,ok){
 lessonScores[i]=[...(lessonScores[i]||[]),ok].slice(-10)
 try{localStorage.pitchlabLessonSongs=JSON.stringify(lessonScores)}catch{}
 updateLessonScore(i)
}

function quizPlayer(id){
 return `<button class="quizPlayer" id="${id}" aria-label="Replay clip">
  ${icon('play',16)} Replay<span class="tape" aria-hidden="true"><i></i></span><time></time>
 </button>`
}

function initLevels({lessons,makeClip,select}){
 const skills=[
  ['Tonic',[0]],['Triads',[1,15]],['Inversions',[2,26,35,36,37,38]],
  ['Modes',[3,4,5,6,39,40,41,42]],['Progressions',[7,8,9,10,31,32,33,34]],['Chord colors',[11,12,13,14,15]],
  ['Modal harmony',[16,17,18,19]],['Borrowing & cadences',[20,21,22,23]],
  ['Pop arrangements',[24,25,26,27,28,29,30,43,44,45,46,47,48,49,50,51]],['Pitch changes',[],0],['Intervals',[],1]
 ]
 const key='pitchlabSkills1',data=readScores(key,{results:{},pending:{}})
 // Exclude the retired skill from old scores and unfinished attempts.
 delete data.results[11]
 delete data.pending[11]
 let transportFrame
 let nodes=[],run=[],skill,idx,question,saved=true,version=0
 const random=n=>Math.floor(Math.random()*n)
 const shuffled=items=>{
  const copy=items.slice()
  for(let i=copy.length-1;i>0;i--){const n=random(i+1);[copy[i],copy[n]]=[copy[n],copy[i]]}
  return copy
 }
 const label=p=>p>=90?'Strong':p>=75?'Steady':p>=50?'Developing':'Getting started'
 const bar=(p,name)=>`<span class="earMeter" role="meter" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><i style="width:${p}%"></i></span>`
 function overall(){
  const rows=Object.values(data.results)
  const count=rows.length,pct=count?Math.round(rows.reduce((n,r)=>n+r.correct,0)*20/count):0
  return {count,pct,title:count?label(pct)+' · '+pct+'%':'Not tested yet'}
 }
 function status(){
  const {count,pct,title}=overall()
  $('levelStrip').ariaLabel='Ear level · '+title+' · '+count+' of '+skills.length+' skills tested. Open level test.'
  $('levelStrip').innerHTML=`<span class="earRow"><b>Ear level</b>${bar(pct,'Average on completed skills')}<strong>${title}</strong><small>${count} / ${skills.length} skills tested</small><em>${count||Object.keys(data.pending).length?'View levels':'Take level test'} ${icon('next',14)}</em></span>`
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}catch{saved=false}
  status()
 }
 function stopTest(){
  cancelAnimationFrame(transportFrame)
  version++
  nodes.forEach(n=>n.stop());nodes=[]
 }
 function panel(title,body){
  stopTest()
  show(title,'<div id="earTest">'+body+'</div>')
  dialog.scrollTop=0
 }
 function overview(){
  const {count,pct,title}=overall()
  // Display in teaching order without changing stored skill indices.
  const order=[0,9,10,1,2,5,4,7,3,6,8]
  const pendingSkills=order.filter(i=>data.pending[i])
  const untouched=order.filter(i=>!data.results[i]&&!data.pending[i])
  const unfinished=pendingSkills.concat(untouched)
  const lowest=Object.keys(data.results).sort((a,b)=>data.results[a].correct-data.results[b].correct)[0]
  panel('Ear training level',`<div class="earSummary"><div><strong>${title}</strong><span>${count} of ${skills.length} skills tested</span></div>${bar(pct,'Overall ear level')}
   <p>Five questions per skill. Your level averages your latest completed tests.</p></div>
   <div class="earActions"><button class="primary" id="earAll">${!unfinished.length?'Retest all skills':count||Object.keys(data.pending).length?'Continue level test':'Start level test'} ${icon('next',15)}</button>
   ${lowest!==undefined?'<button class="pill" id="earWeak">Practice '+skills[lowest][0].toLowerCase()+'</button>':''}</div>
   <p>Pick a skill or take the full test. Pause after any answer. ${saved?'':'Storage is unavailable. Scores last for this tab only.'}</p>
   <div class="earGrid">${order.map(i=>{
    const [name]=skills[i]
    const result=data.results[i],pending=data.pending[i],score=result?result.correct*20:0
    if(!result)return `<button class="unscored" data-test="${i}"><b>${name}</b>${pending?'<span>Resume · '+pending.answers.length+' / 5</span>':''}${icon('next',15)}</button>`
    return `<button data-test="${i}"><b>${name}</b><span>${score}%</span>${bar(score,name)}<small>${pending?'Resume · '+pending.answers.length+' / 5':label(score)+' · Retest'}</small>${icon('next',15)}</button>`
   }).join('')}</div>
   <small>These are short practice estimates. A five-question score can change by 20 points with one answer.</small>`)
  $('earAll').onclick=()=>start(unfinished.length?unfinished:order)
  if($('earWeak'))$('earWeak').onclick=()=>practice(+lowest)
  document.querySelectorAll('[data-test]').forEach(b=>b.onclick=()=>start([+b.dataset.test]))
 }
 function practice(i){
  const [,ids,modeIndex]=skills[i]
  dialog.close()
  if(ids.length){
   $('learn').click()
   select(data.results[i]?.review??ids[0])
  }else{
   $('practice').click()
   mode=modeIndex;results=[];round()
  }
 }
 function start(set){
  ctx.resume()
  run=set.slice()
  nextSkill()
 }
 function nextSkill(){
  skill=run.shift()
  if(!data.pending[skill]){
   const ids=skills[skill][1],roots=shuffled([...Array(12).keys()])
   const order=shuffled(ids),bags={}
   data.pending[skill]={answers:[],items:roots.slice(0,5).map((root,j)=>{
    const lesson=ids.length?order[j%ids.length]:-1
    if(!bags[lesson]?.length){
     const count=lesson<0?3:lessons[lesson].length-4
     bags[lesson]=shuffled([...Array(count).keys()])
    }
    const target=bags[lesson].pop()
    return {lesson,target,root,pattern:random(3)}
   })}
   save()
  }
  ask()
 }
 function makeQuestion({lesson,target,root,pattern},skillIndex=skill,step=idx){
  const midi=rootMidi(root)
  if(lesson>=0){
   const l=lessons[lesson],options=l.slice(4),example=options[target]
   const clip=makeClip(example[1],midi,step<2?0:2,[[1,1],[.8,1.2],[1.15,.85]][pattern])
   return {title:l[1],prompt:clip.isChord?'Which chord pattern do you hear?':'Which melody do you hear?',
    events:clip.events,drone:clip.isChord?null:midi-12,choices:options.map(o=>choiceText(o[0],makeClip(o[1],midi,0,[1]))),answer:target,detail:example[2]+' '+(clip.isChord?chordLine(clip.events):clip.events.map(e=>e.name).join(' → '))}
  }
  const test=skills[skillIndex][2],amount=[4,3,2,1,1][step]
  const interval=[2,4,7][target]
  const change=test===0?(1-target)*amount:interval
  return {title:skills[skillIndex][0],prompt:['How did the second note move?','How far apart are these notes?'][test],
   events:[{pitches:[midi],offset:0,len:.86},{pitches:[midi+change],offset:1.08,len:.86}],
   choices:[['Higher','Same','Lower'],['Major second','Major third','Perfect fifth']][test],
   answer:target,detail:change?'The second note is '+Math.abs(change)+' semitone'+(Math.abs(change)===1?'':'s')+(change>0?' higher.':' lower.'):'The pitches match.'}
 }
 function play(){return playQuestion(question)}
 async function playQuestion(clip){
  ctx.resume();stopTest()
  const id=version
  await pianoReady
  if(id!==version||!dialog.open)return
  const at=ctx.currentTime+.055
  const {events,drone}=clip
  const player=document.querySelector('#earTest .quizPlayer')
  if(player){
   const length=events.at(-1).offset+events.at(-1).len
   const cursor=player.querySelector('.tape i')
   player.querySelector('time').textContent=length.toFixed(1)+'s'
   function follow(){
    const fraction=Math.min(1,Math.max(0,(ctx.currentTime-at)/length))
    cursor.style.transform='scaleX('+fraction+')'
    if(fraction<1)transportFrame=requestAnimationFrame(follow)
   }
   follow()
  }
  if(drone)pianoNote(drone,at,events.at(-1).offset+events.at(-1).len,.17,nodes)
  events.forEach(({pitches,offset,len})=>{
   if(pitches.length>1)pianoNote(pitches[0]-12,at+offset,len*.98,.17,nodes)
   pitches.forEach(p=>pianoNote(p,at+offset,len*.98,pitches.length===1?.24:.15,nodes))
  })
  document.querySelectorAll('[data-ear-choice]').forEach(b=>b.disabled=false)
 }
 function ask(){
  const current=data.pending[skill]
  idx=current.answers.length
  question=makeQuestion(current.items[idx])
  panel(skills[skill][0],`<div class="earCount">Question ${idx+1} / 5 ${bar(idx*20,'Questions completed')}</div>
   ${question.title===skills[skill][0]?'':'<p>'+question.title+'</p>'}
   <h3>${question.prompt}</h3>${quizPlayer('earPlay')}
   <div class="earChoices">${question.choices.map((c,k)=>`<button class="pill" data-ear-choice="${k}" disabled>${c}</button>`).join('')}</div>
   <p id="earFeedback" role="status"></p>
   <div class="earActions"><button class="pill" id="earBack">All levels</button><button class="primary" id="earNext" hidden>Next question</button></div>`)
  $('earPlay').onclick=play
  $('earBack').onclick=overview
  document.querySelectorAll('[data-ear-choice]').forEach(b=>b.onclick=()=>{
   if(current.answers.length!==idx)return
   const pick=+b.dataset.earChoice,correct=pick===question.answer
   current.answers.push(correct)
   document.querySelectorAll('[data-ear-choice]').forEach((el,k)=>{
    el.disabled=true
    if(k===question.answer)el.classList.add('earYes')
    else if(k===pick)el.classList.add('earNo')
   })
   $('earFeedback').textContent=(correct?'Correct. ':'Answer · '+question.choices[question.answer]+'. ')+question.detail
   if(idx===4){
    const firstMiss=current.answers.indexOf(false)
    data.results[skill]={correct:current.answers.filter(Boolean).length,review:current.items[Math.max(0,firstMiss)].lesson}
    delete data.pending[skill]
   }
   save()
   $('earNext').hidden=false
   $('earNext').textContent=idx===4?'View result':'Next question'
   $('earNext').onclick=idx===4?result:ask
  })
  play()
 }
 function result(){
  const r=data.results[skill],pct=r.correct*20
  panel(skills[skill][0],`<h3>${r.correct} / 5 · ${label(pct)}</h3>${bar(pct,skills[skill][0])}
   <p>Overall · ${overall().title} across ${overall().count} tested skills.</p>
   <div class="earActions">${run.length?'<button class="primary" id="earContinue">Next · '+skills[run[0]][0]+'</button>':''}
   <button class="pill" id="earPractice">Practice ${r.review>=0?lessons[r.review][1]:skills[skill][0]}</button>
   <button id="earBack" class="pill">All levels</button></div>`)
  $('earBack').onclick=overview
  $('earPractice').onclick=()=>practice(skill)
  if(run.length)$('earContinue').onclick=nextSkill
 }
 dialog.addEventListener('close',stopTest)
 const placementSkills=initPlacement({skills,lessons,select,shuffled,makeQuestion,playQuestion,panel,bar,practice})
 $('levelStrip').onclick=overview
 status()
 return {skills,placementSkills}
}
