// Local, question-driven adaptation of Jane Street's socratic-tutor.
// Only the two latest outcomes per skill count. No free-text grading or level 5.
function validTutorRecord(r){
 const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 return r&&typeof r==='object'&&Object.keys(r).length===4&&int(r.placed,4)&&
  int(r.turn,1e9)&&typeof r.passed==='boolean'&&Array.isArray(r.skills)&&r.skills.length===4&&
  r.skills.every(s=>Array.isArray(s)&&s.length===5&&int(s[4],2)&&int(s[0],2)&&int(s[1],2)&&int(s[2],8640000000000000)&&int(s[3],12))
}

function openTutor({i,lesson,makeClip,pianoKeys,playKey,listen,pause,noteNames}){
 const [,title,,,...examples]=lesson
 const skills=['Recognize the pattern','Find a note by ear','Measure the interval','Change key']
 const key='pitchlabTutor1'
 let records={},saved=true
 try{
  records=JSON.parse(localStorage.getItem(key)||'{}')
  if(!records||Array.isArray(records)||typeof records!=='object'||!Object.entries(records).every(([k,r])=>courseOrder.includes(+k)&&String(+k)===k&&validTutorRecord(r)))throw Error()
 }catch{records={};saved=false}
 const state=records[i]??{placed:0,turn:0,passed:false,skills:skills.map(()=>[0,0,0,12,0])}
 const evidence=k=>state.skills[k][0]+state.skills[k][1]
 const level=k=>state.skills[k][4]<2?0:evidence(k)
 const due=k=>state.skills[k][2]>0&&state.skills[k][2]<=Date.now()
 const order=()=>[0,1,2,3].sort((a,b)=>Number(due(b))-Number(due(a))||evidence(a)-evidence(b))
 const ready=()=>skills.every((_,k)=>level(k)===4&&!due(k))
 const pick=items=>items[Math.floor(Math.random()*items.length)]
 let exam,box
 function record(k,points,pc){
  const s=state.skills[k]
  if(points<2)state.passed=false
  // A later independent demonstration must be in another key.
  state.skills[k]=[s[1],points,Date.now()+(points===2?3:1)*86400000,pc,Math.min(2,s[4]+1)]
  state.turn++
  if(saved)try{
   const current=JSON.parse(localStorage.getItem(key)||'{}')
   current[i]=state
   localStorage.setItem(key,JSON.stringify(current))
  }catch{saved=false}
 }
 function render(label,heading,body){
  pause()
  box.innerHTML=`<small class="tutorLabel">${label}</small><h3 tabindex="-1">${heading}</h3>${body}
   ${saved?'':'<small>Progress is available for this session only.</small>'}`
  dialog.scrollTop=0
  box.querySelector('h3').focus({preventScroll:true})
 }
 const action=label=>`<button class="primary" id="tutorNext">${label} ${icon('next',16)}</button>`
 function map(message=''){
  exam=null
  const first=order()[0],final=ready()
  render('Skill map · '+lessonCode(i),title,`
   <p role="status">${message|| (state.passed?'Mixed assessment passed.':final?'Ready for a mixed assessment.':'Choose a skill or follow the recommendation.')}</p>
   <div class="tutorMap">${skills.map((name,k)=>`<button data-skill-id="${k}">
    <span>${name}${due(k)?'<small>Review due</small>':k===first&&!final?'<small>Suggested</small>':''}</span>
    <b>${state.skills[k][4]<2?(evidence(k)?'1 right':'1 miss'):level(k)+' / 5'}</b></button>`).join('')}</div>
   ${final?action(state.passed?'Repeat mixed check':'Start mixed check'):action(due(first)?'Review now':'Continue')}
   <details><summary>How levels work</summary>
   <p>Levels begin after two checks. The last two checks each earn 0 for a miss, 1 with help or 2 independently. Level 4 takes two independent answers in different keys, including a piano check. Level 5 requires a human to assess your explanation. Review returns after one or three days.</p>
   <p>These levels are separate from your quiz scores.</p></details>`)
  box.querySelectorAll('[data-skill-id]').forEach(b=>b.onclick=()=>ask(+b.dataset.skillId))
  $('tutorNext').onclick=()=>{
   if(!final)return ask(first)
   const queue=[0,1,2,3]
   for(let j=queue.length-1;j>0;j--){
    const n=Math.floor(Math.random()*(j+1))
    ;[queue[j],queue[n]]=[queue[n],queue[j]]
   }
   exam={queue:queue.concat(4),missed:[]}
   ask(exam.queue.shift())
  }
 }
 function ask(k,previous){
  const placing=state.placed<4
  const mixed=k===4,skill=mixed?3:k
  const last=state.skills[skill][3]
  const pc=placing?0:pick([0,2,4,5,7,9,10].filter(n=>n!==last))
  const root=rootMidi(pc)
  const index=pick(examples.map((_,j)=>j).filter(j=>j!==previous?.index))
  const [name,seq,why]=examples[index]
  const other=pick(examples.filter((_,j)=>j!==index))
  const clip=makeClip(seq,root,0,[1])
  const alt=makeClip(other[1],root,0,[1])
  const {events,isChord}=clip
  const first=events.findIndex((e,j)=>e.pitches.join()!==alt.events[j]?.pitches.join())
  const at=Math.max(0,first),event=events[at]
  const pitches=event.pitches
  const different=pitches.findIndex((n,j)=>alt.events[at]?.pitches[j]!==n)
  const voice=Math.max(0,different)
  const target=pitches[voice]
  const note=n=>noteNames[(n+120)%12]
  const position=voice===0?'bass note':voice===pitches.length-1?'top note':voice===1?'second note from the bottom':'third note from the bottom'
  const part=isChord?position+' in chord '+(at+1):'note '+(at+1)
  const shift=pick([2,5,7])
  const destination=note(root+shift)
  const offset=(target-root+120)%12
  const answer=skill===3?target+shift:target
  const label=placing?'Starting check · '+(state.placed+1)+' / 4':exam?'Mixed check · '+(5-exam.queue.length)+' / 5':skills[k]
  const original=`Key center · ${note(root)}`
  const prompts=[
   'Which pattern did you hear?',
   'Can you play the '+part+'?',
   'How many semitones above '+note(root)+' is the '+part+' within one octave?',
   'If home moves from '+note(root)+' to '+destination+', what does the '+part+' become?'
  ]
  let heard=false,assisted=false,phase=mixed?0:k
  const audio='<button id="tutorPlay">'+icon('play',16)+'<span>Play clip</span></button>'
  const keyboard=()=>pianoKeys(60,72,true)
  const buttons=(options,attr)=>`<div class="tutorChoices">${options.map((v,j)=>`<button ${attr}="${j}">${v}</button>`).join('')}</div>`
  function draw(){
   const pitch=phase===1||phase===3
   const defend=phase===1&&k===0
   const prompt=defend?'Someone else hears “'+other[0]+'”. Which key supports your answer for the '+part+'?':prompts[phase]
   const controls=phase===0?buttons(examples.map(x=>x[0]),'data-pattern'):
    phase===2?buttons(Array.from({length:12},(_,j)=>j),'data-distance'):keyboard()
   render(label,prompt,`
    <div class="tutorAudio">${audio}<span>${original}</span></div>
    <div class="tutorResponse">${controls}</div>
    ${pitch?'<small>Choose a piano key. Either C works.</small>':phase===2?'<small>Use 0 for the same note in any octave.</small>':''}
    <div class="tutorTools"><button id="tutorPass">${placing||exam?'Not sure':'Show me'}</button>
    ${placing||exam||assisted?'':'<button id="tutorMap">Skill map</button>'}</div>`)
   const answers=box.querySelectorAll('.tutorResponse button')
   answers.forEach(b=>{
    b.disabled=!heard
    b.onclick=()=>{
     const midi=+b.dataset.guideKey
     const correct=phase===0?+b.dataset.pattern===index:phase===2?+b.dataset.distance===offset:midi%12===answer%12
     submit(correct,!correct)
     if(Number.isFinite(midi))playKey(b,midi)
    }
   })
   $('tutorPlay').onclick=()=>{
    heard=true
    answers.forEach(b=>b.disabled=false)
    listen(seq,root,$('tutorPlay'))
   }
   $('tutorPass').onclick=()=>submit(false)
   if($('tutorMap'))$('tutorMap').onclick=()=>map()
  }
  function submit(correct,attempted=false){
   pause()
   if(correct&&(phase===0||phase===2)&&!placing&&(exam||state.skills[skill][1]===2)){
    phase=mixed?3:1
    draw()
    return
   }
   if(placing){
    state.placed++
    record(k,correct?2:0,pc)
    return state.placed<4?ask(state.placed):map('Starting check complete. Pick where to begin.')
   }
   if(exam){
    if(!correct)exam.missed.push(skill)
    if(!exam.queue.length)state.passed=!exam.missed.length
    record(skill,correct?2:0,pc)
    if(exam.queue.length)return ask(exam.queue.shift())
    return map(state.passed?'Mixed check passed.': 'Review '+skills[exam.missed[0]].toLowerCase()+' before trying again.')
   }
   if(!correct&&attempted&&!assisted){
    assisted=true
    // Require a concrete piece of evidence before retrying the original problem.
    const probe=phase===0?'Which key matches the '+part+' in the clip?':
     phase===1?'Can you match that pitch on its own?':
     phase===2?'Before counting from '+note(root)+', which key are you trying to reach?':
     'Before changing key, which pitch did you hear for the '+part+'?'
    render('One step back',probe,`
     <div class="tutorAudio"><button id="tutorZoom">${icon('play',14)} Hear just that note</button></div>
     ${keyboard()}
     <div class="tutorTools"><button id="tutorPass">Show me</button></div>`)
    $('tutorZoom').onclick=()=>playKey($('tutorZoom'),target)
    box.querySelectorAll('[data-guide-key]').forEach(b=>b.onclick=()=>{
     const midi=+b.dataset.guideKey
     if(midi%12!==target%12)return submit(false)
     draw()
     playKey(b,midi)
    })
    $('tutorPass').onclick=()=>submit(false)
    return
   }
   const points=correct?(assisted?1:2):0
   record(k,points,pc)
   const evidenceText='The '+part+' is '+note(target)+'.'
   const explanation=pc===0?why:evidenceText+' The pattern is '+name+'.'
   const reason=phase===0?explanation:phase===2?`${note(root)} to ${note(target)} spans ${offset} semitones within the octave.`:
    phase===3?`Home rises ${shift} semitones. Moving ${note(target)} by the same interval gives ${note(answer)}.`:
    (pc===0?evidenceText+' '+why:explanation)
   render(skills[k]+' · '+level(k)+' / 5',correct?(assisted?'Solved with help':'Solved independently'):'Listen for '+(phase===0?name:note(answer)),`
    <p>${reason}</p><div class="tutorAudio">${audio}<span>${original}</span></div>
    ${keyboard()}
    <div class="tutorTools">${action(correct?'Skill map':'Try a different key')}${correct?'':'<button id="tutorMap">Skill map</button>'}</div>`)
   box.querySelectorAll('[data-guide-key]').forEach(b=>{
    const midi=+b.dataset.guideKey
    b.classList.toggle('tutorTarget',midi%12===answer%12)
    b.onclick=()=>playKey(b,midi)
   })
   $('tutorPlay').onclick=()=>listen(seq,root,$('tutorPlay'))
   $('tutorNext').onclick=()=>{
    if(!correct)return ask(k,{index})
    map()
   }
   if($('tutorMap'))$('tutorMap').onclick=()=>map()
  }
  draw()
 }
 show('Socratic tutor','<section id="tutor"></section>')
 box=$('tutor')
 dialog.addEventListener('close',pause,{once:true})
 if(state.placed===4)return map()
 render('Lesson '+lessonCode(i),title,`<p>Four questions, one at a time. Listen and answer on the piano to find out what to work on. You’ll see your skill map at the end.</p>${action(state.placed?'Resume check':'Start check')}`)
 $('tutorNext').onclick=()=>ask(state.placed)
}

// One prerequisite check per textbook topic, in reading order. Correct option first.
const theoryProbes=[
 ['Which white key sits between the two black keys?','D','C'],
 ['Is there a black key between D and E?','Yes','No'],
 ['If you lower G by one semitone, which direction do you move?','Left','Right'],
 ['Does the next staff position above a line skip a letter?','No','Yes'],
 ['How many eighths fill one quarter-note beat?','Two','Four'],
 ['Does a rest use up time in the bar?','Yes','No'],
 ['How many quarter notes equal a dotted half?','Three','Two'],
 ['In compound meter, how many eighths usually form one beat?','Three','Two'],
 ['How many semitones separate D and F?','Three','Four'],
 ['Counting D as one, which letter is fourth?','G','A'],
 ['Which letter must any fifth above D use?','A','G'],
 ['What do the numbers of two inverted simple intervals add up to?','Nine','Eight'],
 ['Which degree is C in G major?','Four','Three'],
 ['Which note lies a semitone below D?','C♯','C'],
 ['Does natural minor lower the fifth of the parallel major scale?','No','Yes'],
 ['Which degree of a major scale starts its relative minor?','Six','Three'],
 ['How far below the tonic is a leading tone?','One semitone','Two semitones'],
 ['Which two degrees rise in ascending melodic minor compared with natural minor?','6 and 7','3 and 6'],
 ['Which degree is higher in Dorian than in natural minor?','Sixth','Third'],
 ['On C, which note is a raised fourth?','F♯','G♭'],
 ['Which interval above the root determines major or minor triad quality?','Third','Fifth'],
 ['How many semitones do two stacked minor thirds span?','Six','Seven'],
 ['In a slash chord, which side names the lowest note?','After the slash','Before the slash'],
 ['Which chord member does the fourth replace in a sus4 triad?','Third','Fifth'],
 ['How many scale steps from the tonic to the dominant?','Four','Five'],
 ['Starting on A, which third belongs to C major?','C','C♯'],
 ['What normally follows a predominant?','Dominant','Tonic'],
 ['What resolution would a listener normally expect after G7 in C major?','C','Am'],
 ['How far below the upper root is a minor seventh?','Two semitones','One semitone'],
 ['Which note leads up by semitone to A?','G♯','G'],
 ['Which note changes when C major becomes C minor?','E','G'],
 ['Can a single secondary dominant occur without a key change?','Yes','No'],
 ['Which note sits on the line between the dots of the bass clef?','F3','A3'],
 ['Is the common pitch the highest or lowest note of C–E–G?','Lowest','Highest'],
 ['Are those voices traveling in the same direction?','No','Yes'],
 ['In ternary form, does the opening section return after the contrast?','Yes','No'],
 ['What happens to the fifth of Dm7 in a half-diminished chord?','It falls a semitone','It stays fixed'],
 ['Does an add9 symbol require a seventh?','No','Yes'],
 ['Which simple interval corresponds to a thirteenth?','Sixth','Fourth'],
 ['What is the unaltered ninth above G?','A','B'],
 ['What is the dominant root in F major?','C','G'],
 ['What quality does the diatonic seventh chord on degree 2 have in natural minor?','Half-diminished','Minor seventh'],
 ['How far apart are the two dominant roots in a tritone substitution?','Six semitones','Five semitones'],
 ['Which note leads up a semitone to G?','F♯','F'],
 ['Which chord tones define the quality of a dominant seventh shell?','Third and seventh','Root and fifth'],
 ['Which note is the third of Dm7?','F','A'],
 ['Over C, what does B natural supply?','Major seventh','Minor seventh'],
 ['In drop 2, which end of the voicing do you count from?','Top','Bottom'],
 ['In the triplet model, how many subdivisions does the long note occupy?','Two','One'],
 ['What is the sixth of D natural minor before raising it?','B♭','B'],
 ['Which interval is the blues note between the fourth and fifth?','Flat fifth','Minor sixth'],
 ['Which degrees change in Lydian and Mixolydian respectively?','4 and 7','3 and 6']
]
