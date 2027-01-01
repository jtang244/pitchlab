;(()=>{
const page=$('course')
const triads={
 I:[0,4,7],IV:[5,9,12],V:[7,11,14],vi:[9,12,16],i:[0,3,7],
 '♭VII':[-2,2,5],'♭VI':[-4,0,3],'V↓':[-5,-1,2],
 'I⁶':[4,7,12],'I⁶₄':[7,12,16],v:[-5,-2,2]
}
const degrees={'1':0,'♭2':1,'2':2,'♭3':3,'3':4,'4':5,'♯4':6,'♭5':6,'5':7,'♭6':8,'6':9,'♭7':10,'7':11,'8':12}
const lessons=[
 ['Foundations','Find home','The note that feels like home is called the tonic. Here it’s C, labeled 1. The low drone holds it for you. Sing that note while the melody moves, then listen to where the melody stops.',2,
 ['Home','1 3 5 2 1','The final note is one octave above the drone.'],
 ['Unfinished','1 3 5 2 2','The last note stays one step above home. Sing 1 to finish it.']],
 ['Foundations','Hear the third','A triad has a root, a third and a fifth. In C major they are C, E and G. Lower E to E♭ and the chord becomes minor. Follow the middle note as each chord repeats.',1,
 ['Major','I I','The third sits four semitones above the root.'],
 ['Minor','i i','The third sits three semitones above the root.']],
 ['Foundations','Track the bass','An inversion changes which chord tone is lowest. These examples all use the notes of the same major chord. Hum the first bass note, then follow it into the second chord.',4,
 ['Root position','I I','The root stays in the bass.'],
 ['First inversion','I I⁶','The bass climbs to the third. The note after the slash is the bass.'],
 ['Second inversion','I I⁶₄','The bass climbs to the fifth. The note after the slash is the bass.']],
 ['Modes','Raise the fourth','Modes are different ways of arranging steps around home. Start with Ionian, the major scale. In Lydian, only the fourth rises. Sing the note just before 5.',1,
 ['Ionian','1 3 4 5 3 1','The fourth is a whole step below 5.'],
 ['Lydian','1 3 ♯4 5 3 1','The raised fourth is only a half step below 5.']],
 ['Modes','Lower the seventh','Keep the major third and listen to the approach to the upper tonic, labeled 8. Mixolydian lowers the seventh, making the last step larger.',2,
 ['Ionian','1 3 5 7 8','The leading tone rises a half step to 8.'],
 ['Mixolydian','1 3 5 ♭7 8','The flat seventh rises a whole step to 8.']],
 ['Modes','Brighten minor','Aeolian is natural minor. Dorian keeps the minor third and raises the sixth. Hold 5 in your head and sing the next note.',5,
 ['Aeolian','1 ♭3 5 ♭6 5 ♭3 1','The flat sixth sits a half step above 5.'],
 ['Dorian','1 ♭3 5 6 5 ♭3 1','The natural sixth sits a whole step above 5.']],
 ['Modes','Hear the flat second','Phrygian lowers the second of natural minor. Locrian also lowers the fifth. First listen to the move away from home, then check how far the melody climbs.',8,
 ['Aeolian','1 2 ♭3 5 ♭3 2 1','The second is a whole step up and the fifth is perfect.'],
 ['Phrygian','1 ♭2 ♭3 5 ♭3 ♭2 1','The second is a half step up and the fifth stays perfect.'],
 ['Locrian','1 ♭2 ♭3 ♭5 ♭3 ♭2 1','Both the second and fifth are lowered.']],
 ['Progressions','Resolve the dominant','Roman numerals name chords by scale degree. In C, I is C major, IV is F major and V is G major. Lowercase vi means A minor. Hear where V takes you.',6,
 ['Return home','I IV V I','V resolves to I. The final chord matches the opening.'],
 ['Deceptive ending','I IV V vi','V moves up to vi. The last chord is minor.']],
 ['Progressions','Decode a pop loop','These loops share four chords. First listen for the minor chord, then check the bass. In C, the roots are C, G, A and F in the first loop.',7,
 ['I – V – vi – IV','I V vi IV','The minor chord comes third. The bass rises a whole step from V to vi.'],
 ['I – vi – IV – V','I vi IV V','The minor chord comes second. The final V pulls toward home.'],
 ['I – IV – V – vi','I IV V vi','The last three roots climb in steps and land on minor vi.']],
 ['Progressions','Follow minor harmony','Follow the descending bass from i through ♭VII and ♭VI. In C minor the roots are C, B♭, A♭ and G. Listen for the third of the last chord. Raising it turns minor v into major V.',0,
 ['Minor v','i ♭VII ♭VI v','The last chord contains the flat seventh of the key, one whole step below home.'],
 ['Major V','i ♭VII ♭VI V↓','The raised seventh in the last chord leads up a half step to the tonic.']]
]
let state={current:courseOrder[0],version:2,marks:[]},saved=true
try{const old=JSON.parse(localStorage.getItem('pitchlabCourse'));if(old&&Number.isInteger(old.current)&&old.current>=0&&Array.isArray(old.marks))state=old}catch{saved=false}
state.due??={}
state.stage??={}
state.mistakes??={}
state.covered??={}
if(state.version!==2){
 if(state.current>=7)state.current++
 state.marks.splice(7,0,0)
 state.covered={};state.due={};state.mistakes={};state.stage={}
 state.version=2
}
state.turns??={}
state.recent??={}
state.keyMode??='all'
state.keys??={}
state.previousKey??={}
function nextLessonKey(i){
 if(state.keyMode!=='all')return rootMidi(+state.keyMode)
 const queue=state.keys[i]??=[]
 queue.previous=state.previousKey[i]
 const pc=drawKey(queue,queue.previous===undefined)
 state.previousKey[i]=pc
 return rootMidi(pc)
}
let animation

const spellingInC={'1':'C','♭2':'D♭','2':'D','♭3':'E♭','3':'E','4':'F','♯4':'F♯','♭5':'G♭','5':'G','♭6':'A♭','6':'A','♭7':'B♭','7':'B','8':'C',I:'C',IV:'F',V:'G',vi:'Am',i:'Cm','♭VII':'B♭','♭VI':'A♭','V↓':'G','I⁶':'C/E','I⁶₄':'C/G',v:'Gm'}
const tasks=[
 'Pause before a phrase ends. Hum the home note, then try to match it on the keyboard.',
 'Choose one sustained chord. Play its root, then compare major and minor above it.',
 'Hum the bass under a chord. Test whether that note is the root, third or fifth.',
 'Find a major-sounding passage and sing 5. Compare a half step and a whole step below it. Which fits?',
 'Sing the home note. Try a note a half step below it, then a whole step below. Which matches the melody?',
 'Over a minor chord, compare the natural sixth and the flat sixth. Which do you hear?',
 'Find the home note, then sing a half step above it. Listen for that sound in the melody.',
 'Pause before a chord change. Predict a return home or a move to a minor chord, then check.',
 'Follow four bass notes. Use the keyboard to test each root, then try major and minor chords.',
 'Listen for a descending bass. Try major and minor versions of the last chord and listen for the pull home.'
]
extendCourse(lessons,triads,spellingInC,tasks)
addPathDrills(lessons,tasks)
if(!lessons[state.current])state.current=courseOrder[0]
const due=()=>courseOrder.filter(k=>state.due[k]&&state.due[k]<=Date.now())
let nodes=[],timers=[],challenge=null,tempo=1,expanded=new Set(),bass=false
const groups=learningPaths.map(path=>path.name)
const noteNames=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B']
let splitKeys=true
function keyboard(i){
 const events=lessons[i].slice(4).flatMap(c=>c[1].split(' ')).flatMap(v=>chord(v)?[triads[v][0]-12,...triads[v]]:[-12,degrees[v]])
 return pianoKeys(Math.min(...events)+60,Math.max(...events)+60)
}
function pianoKeys(first,last,guide=false){
 const natural=n=>!([1,3,6,8,10].includes(n%12))
 while(!natural(first))first--
 while(!natural(last)||last-first<(guide?12:24))last++
 // Break at a C or F near the middle so a black key never straddles rows.
 const middle=(first+last)/2
 let split=first,lowerCount=0
 for(let n=first+1;n<last;n++){
  if([0,5].includes(n%12)&&Math.abs(n-middle)<Math.abs(split-middle))split=n
 }
 let whites=0,html=''
 for(let n=first;n<=last;n++){
  if(n===split){
   lowerCount=whites
   html+='</div><div class="keyRow">'
  }
  const black=!natural(n),name=noteNames[n%12],octave=Math.floor(n/12)-1
  html+='<button class="key '+(black?'ebony':'ivory')+'" style="--pos:'+whites+'" '+(guide?'data-guide-key':'data-midi')+'="'+n+'" aria-label="Play '+name+octave+'"><span>'+name+(name==='C'?'<sub>'+octave+'</sub>':'')+'</span></button>'
  if(!black)whites++
 }
 const attrs=guide?'id="guidePiano" role="group" aria-label="Piano" class="'+(whites>11?'split':'')+'"':'id="piano"'
 return '<div '+attrs+' style="--whites:'+whites+';--lower:'+lowerCount+'"><div class="keyRow">'+html+'</div></div>'
}
let disconnectMidi
function setupMidi({connect,picker,status,onNote}){
 if(typeof navigator.requestMIDIAccess!=='function'){
  connect.parentElement.remove()
  return
 }
 const connectLabel=connect.textContent
 let access,input,pending=false,session=0
 function release(){
  if(!input)return
  input.onmidimessage=null
  input.close().catch(()=>{})
  input=null
 }
 function disconnect(message=''){
  session++
  pending=false
  if(access)access.onstatechange=null
  access=null
  release()
  picker.hidden=true
  picker.disabled=false
  picker.replaceChildren()
  connect.textContent=connectLabel
  status.textContent=message
 }
 function receive({data}){
  if(document.hidden||!connect.isConnected)return
  if(data.length!==3||(data[0]&0xf0)!==0x90||!data[2])return
  onNote(data[1])
 }
 function refresh(){
  const ports=[...access.inputs.values()].filter(p=>p.state==='connected')
  if(input&&!ports.includes(input))return disconnect('Keyboard disconnected.')
  picker.replaceChildren(new Option('Choose input',''))
  ports.forEach((p,i)=>picker.add(new Option(p.name||'Keyboard '+(i+1),p.id)))
  picker.value=input?.id||''
  picker.hidden=!ports.length
  status.textContent=ports.length?'':'No keyboard found. Plug one in or use the piano.'
 }
 picker.onchange=async()=>{
  const port=access.inputs.get(picker.value)
  release()
  if(!port)return
  const id=session
  input=port
  picker.disabled=true
  try{
   await port.open()
   if(id!==session)return
   port.onmidimessage=event=>{
    if(input===port&&id===session)receive(event)
   }
   picker.disabled=false
  }catch{
   if(id===session)disconnect('Keyboard unavailable. Try another input.')
  }
 }
 connect.onclick=async()=>{
  if(access||pending)return disconnect()
  const id=++session
  pending=true
  connect.textContent='Cancel'
  status.textContent=''
  try{
   const granted=await navigator.requestMIDIAccess({sysex:false})
   if(id!==session)return
   pending=false
   access=granted
   connect.textContent='Disconnect MIDI'
   access.onstatechange=refresh
   refresh()
   if(picker.options.length===2){
    picker.selectedIndex=1
    picker.onchange()
   }
  }catch{
   if(id===session)disconnect('MIDI access unavailable. Use the on-screen piano.')
  }
 }
 return disconnect
}
window.addEventListener('pagehide',()=>disconnectMidi?.())
document.addEventListener('visibilitychange',()=>{if(document.hidden)disconnectMidi?.()})

// Optional ear-to-instrument practice. Keep the quiz and its key queue untouched.
function melodyPractice(i){
 const box=$('melodyPractice'),toggle=$('melodyToggle')
 disconnectMidi=setupMidi({
  connect:$('connectMidi'),picker:$('midiInput'),status:$('midiStatus'),
  onNote(note){
   if(box.hidden||page.hidden||dialog.open)return
   // Free practice accepts the same pitch class in any octave.
   const key=note>=48&&note<=72?note:60+note%12
   page.querySelector('[data-midi="'+key+'"]').click()
  }
 })
 const triples=['132','321','123','352','531','235','513','342','432','121','545','253']
 const phrases=i===54?['1','2','3','4','5']:
  i===62?triples.flatMap(a=>triples.map(b=>a+b)):
  i===56||i===60?triples.flatMap(a=>triples.map(b=>a+b.slice(1))):triples
 const length=phrases[0].length
 $('echoHelp').textContent=length===6?'After home, hum both groups. Play all six notes in any octave.':
  'Listen for home, then hum '+(length===1?'the next note':'the next '+length+' notes')+'. Play back only what follows home, in any octave.'
 const keys=[]
 let root,phrase,answer=[],target=[]
 const undo=$('melodyUndo')
 function replay(notes=target){
  pause();ctx.resume()
  const start=ctx.currentTime+.06,beat=.56/tempo
  demoNote(root,start,.68,.23)
  notes.forEach((note,i)=>demoNote(note,start+.95+i*beat,beat*.86,.23))
 }
 function update(){
  const status=$('melodyStatus')
  const entries=answer.map(n=>noteNames[n])
  while(entries.length<length)entries.push('＿')
  if(length===6){
   const groups=document.createElement('span')
   groups.className='phraseGroups'
   for(const start of [0,3]){
    const group=document.createElement('span')
    group.textContent=entries.slice(start,start+3).join(' · ')
    groups.append(group)
   }
   status.replaceChildren(groups)
  }else status.textContent=entries.join(' · ')
  $('melodyRetry').disabled=!answer.length
  const complete=answer.length===length
  const miss=complete?target.findIndex((n,i)=>n%12!==answer[i]):null
  if(undo)undo.disabled=!answer.length||miss===-1
  if(!complete)return
  const feedback=miss<0?'Matched! Degrees '+[...phrase].join(' → '):
   'Check note '+(miss+1)+'. '+(miss?'Replay and listen for the move from note '+miss+'.':'Compare it with home.')
  status.append((length===6?'':' — ')+feedback)
 }
 function next(){
  const mode=$('melodyKey').value
  const pc=mode==='all'?drawKey(keys,keys.previous===undefined):+mode
  // Fit the whole major pentachord on the C3–C5 keyboard.
  root=pc===6?54:rootMidi(pc)
  const pool=phrases.filter(p=>p!==phrase)
  phrase=pool[Math.floor(Math.random()*pool.length)]
  target=[...phrase].map(d=>root+degrees[d])
  $('melodyHome').textContent='Home · '+names[pc]
  answer=[];update();replay()
 }
 toggle.onclick=()=>{
  pause()
  box.hidden=!box.hidden
  toggle.setAttribute('aria-expanded',String(!box.hidden))
  toggle.firstElementChild.textContent=box.hidden?'Play by ear':'Exit drill'
  if(box.hidden)return disconnectMidi?.()
  $('melodyKey').value=state.keyMode
  next()
  $('melodyReplay').focus({preventScroll:true})
  $('piano').scrollIntoView({block:'nearest'})
 }
 $('melodyKey').onchange=$('melodyNext').onclick=next
 $('melodyReplay').onclick=()=>replay()
 if(length===6){
  $('melodyFirst').onclick=()=>replay(target.slice(0,3))
  $('melodySecond').onclick=()=>replay(target.slice(3))
 }
 if(undo)undo.onclick=()=>{pause();answer.pop();update()}
 $('melodyRetry').onclick=()=>{answer=[];update();replay()}
 return midi=>{
  if(box.hidden||answer.length===length)return
  answer.push(midi%12);update()
 }
}
function illuminate(notes){
 page.querySelectorAll('.key').forEach(k=>k.classList.toggle('sounding',notes.includes(+k.dataset.midi)))
}
function sectionList(i){
 const active=pathFor(i).name
 if(!expanded.size)expanded.add(active)
 return groups.map((name,j)=>{
  const rows=learningPaths[j].ids
  return '<details class="unit" '+(expanded.has(name)?'open':'')+'><summary><b>'+name+'</b><small>'+rows.filter(k=>state.marks[k]>=total).length+' / '+rows.length+'</small>'+icon('chevron',15)+'</summary>'+
   rows.map(k=>'<button data-lesson="'+k+'" aria-current="'+(i===k?'step':'false')+'"><span>'+number(k)+'</span>'+lessons[k][1]+(state.marks[k]>=total?icon('check',15):state.marks[k]?'<small>'+state.marks[k]+'/'+total+'</small>':'')+'</button>').join('')+'</details>'
 }).join('')
}
$('topVolume').onclick=()=>$('mute').click()

function schedule(i,ok){
 const stage=ok?Math.min(3,(state.stage[i]??-1)+1):0
 state.stage[i]=stage
 state.due[i]=Date.now()+[1,3,7,14][stage]*86400000
}
function save(){
 try{localStorage.setItem('pitchlabCourse',JSON.stringify(state))}catch{saved=false}
}
function pause(){
 cancelAnimationFrame(animation)
 nodes.forEach(n=>n.stop());nodes=[]
 timers.forEach(clearTimeout);timers=[]
 document.querySelectorAll('#tutor .sounding, #course .sounding, #stream .sounding, #lessonGuide .sounding').forEach(el=>el.classList.remove('sounding'))
}
document.addEventListener('pauseLesson',pause)
function tone(midi,at,duration,level){
 const osc=ctx.createOscillator(),g=ctx.createGain()
 osc.type='triangle';osc.frequency.value=440*2**((midi-69)/12)
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(level,at+.009)
 g.gain.exponentialRampToValueAtTime(level*.45,at+duration-.07)
 g.gain.linearRampToValueAtTime(0,at+duration)
 osc.connect(g).connect(master);osc.start(at);osc.stop(at+duration);nodes.push(osc)
 const overtone=ctx.createOscillator(),attack=ctx.createGain()
 overtone.frequency.value=osc.frequency.value*2.006;attack.gain.setValueAtTime(level*.32,at);attack.gain.exponentialRampToValueAtTime(.0001,at+Math.min(duration,.32))
 overtone.connect(attack).connect(master);overtone.start(at);overtone.stop(at+duration);nodes.push(overtone)
}
const chord=x=>Object.hasOwn(triads,x)
function demoNote(...args){
 if(!pianoNote(...args,nodes))tone(...args)
}
function playKey(key,midi){
 pause()
 ctx.resume()
 demoNote(midi,ctx.currentTime+.015,.85,.22)
 key.classList.add('sounding')
 timers.push(setTimeout(pause,830))
}
function listen(seq,root,button,bassOnly=false,guideCells){
 const active=button.classList.contains('sounding');pause();if(active)return;ctx.resume()
 const items=seq.split(' '),beat=(chord(items[0]) ? .94 : .46)/tempo,start=ctx.currentTime+.06
 if(!chord(items[0])&&(!guideCells||items.length>1))demoNote(root-12,start,items.length*beat,.15)
 button.classList.add('sounding')
 const cells=guideCells||button.querySelectorAll('i')
 items.forEach((item,i)=>{
  const at=start+i*beat
  if(chord(item)){
   const notes=triads[item]
   demoNote(root+notes[0]-12,at,beat,.17)
   if(!bassOnly)notes.forEach((k,j)=>demoNote(root+k,at+j*.02,beat-.06,.115))
  }else demoNote(root+degrees[item],at,beat-.02,.21)
  timers.push(setTimeout(()=>{
   if(guideCells&&cells.length){
    const notes=triads[item]
    const pitches=notes?[root+notes[0]-12,...(bassOnly?[]:notes.map(n=>root+n))]:[root+degrees[item]]
    $('guidePiano').querySelectorAll('[data-guide-key]').forEach(key=>{
     key.classList.toggle('sounding',pitches.includes(+key.dataset.guideKey))
    })
   }else if(cells.length){
    const notes=triads[item]
    illuminate(notes?[root+notes[0]-12,...(bassOnly?[]:notes.map(v=>root+v))]:[root-12,root+degrees[item]])
   }
   cells.forEach(el=>el.classList.remove('sounding'));cells[i]?.classList.add('sounding')},60+beat*i*1000))
 })
 timers.push(setTimeout(()=>{pause()},80+items.length*beat*1000))
}
const number=lessonCode
function showPaths(){
 show('Learning paths',learningPaths.map(({name,ids},index)=>{
  const complete=ids.filter(id=>state.marks[id]>=total).length
  const next=ids.find(id=>!(state.marks[id]>=total))??ids[0]
  return `<button class="option" data-path="${next}"><span>${index+1}. ${name} · ${complete}/${ids.length}
   <small>${complete===ids.length?'Review':'Start at'} · ${lessons[next][1]}</small></span>${icon('next',16)}</button>`
 }).join(''))
 document.querySelectorAll('[data-path]').forEach(b=>b.onclick=()=>{dialog.close();select(+b.dataset.path)})
}
const assessmentsBar=document.querySelector('.assessments')
function clearGuideFinish(){
 $('guideFinish')?.remove()
 $('nextGuide')?.remove()
}
function finishGuide(){
 showActivity('quizRoom')
 const box=$('checkpoint')
 const note=document.createElement('p')
 note.id='guideFinish'
 note.tabIndex=-1
 note.textContent='Guide complete. Only the quiz counts toward lesson mastery.'
 box.before(note)
 // Keep a running question or the existing mastery controls intact.
 if($('begin')){
  const i=state.current
  const next=pathFor(i).ids.slice(pathStep(i)).find(k=>!(state.marks[k]>=total))
  const link=document.createElement('button')
  link.id='nextGuide'
  link.className='activityBack'
  link.textContent=next===undefined?'Choose a learning path':'Next lesson · '+number(next)+' '+lessons[next][1]
  link.onclick=()=>{
   if(next===undefined)return showPaths()
   select(next)
   $('startGuide').focus({preventScroll:true})
  }
  box.after(link)
 }
 note.focus({preventScroll:true})
}
function showActivity(id,focus=true){
 clearGuideFinish()
 pause()
 if($('melodyPractice')&&!$('melodyPractice').hidden)$('melodyToggle').click()
 page.querySelectorAll('[data-screen]').forEach(panel=>panel.hidden=panel.id!==id)
 page.querySelector('.lessonHome').classList.toggle('compact',id!=='lessonCover')
 if(focus){
  window.scrollTo(0,0)
  $(id).focus({preventScroll:true})
 }
}
function render(screen='lessonCover'){
 disconnectMidi?.()
 disconnectMidi=null
 pause()
 const i=state.current,[,title,,,...choices]=lessons[i],done=state.marks.filter(n=>n>=total).length
 const path=pathFor(i),group=path.name,pos=courseOrder.indexOf(i)
 const echo=[0,54,55,56,60,62].includes(i)
 const triad=chord(choices[0][1].split(' ')[0])

 const dueList=due()
 page.innerHTML=`<article class="lessonHome">
 <div class="chapter"><button id="allPaths">All paths ${icon('down',14)}</button>
 <div class="lessonSelect"><span><span class="compactLesson">Lesson </span>${number(i)}<span class="wideLesson"> · ${group}</span></span>${icon('down',14)}
 <select aria-label="Choose lesson" id="lessonMenu">${learningPaths.map(p=>`<optgroup label="${p.name}">${p.ids.map(k=>`<option value="${k}" ${k===i?'selected':''}>${number(k)} · ${lessons[k][1]}</option>`).join('')}</optgroup>`).join('')}</select></div>
 <div class="stepNav"><button id="prevLesson" aria-label="Previous lesson" ${pos===0?'disabled':''}>${icon('prev',18)}</button><button id="nextLesson" aria-label="Next lesson" ${pos===courseOrder.length-1?'disabled':''}>${icon('next',18)}</button></div></div>
 <div class="jacket" id="lessonCover" data-screen tabindex="-1" role="group" aria-label="Lesson overview"><div class="liner">
 <h1>${title}</h1><p class="intro">${listeningTopics[i][1]}</p>
 <div class="lessonLaunch"><button id="startGuide" class="primary">${icon('play',16)} Start lesson</button>
 <div class="lessonLinks"><button id="openTutor">Socratic tutor</button><button id="activities">Activities ${icon('next',15)}</button></div></div></div>
 <div class="album" aria-hidden="true"><div class="vinyl"></div><div class="sleeve pic${[0,2,1,3,0,1][groups.indexOf(group)]}"></div></div></div>
 </article>
 <div id="activityList" data-screen role="group" tabindex="-1" aria-label="Lesson activities">
 <button class="activityBack" id="backToLesson">${icon('prev',16)} Lesson</button>
 <h2>${title}</h2>
 <div class="activityLinks">
 <button id="jumpPractice">Piano ${icon('next',16)}</button>
 <button id="openQuiz">Lesson quiz ${icon('next',16)}</button>
 <button id="browseSongs">Song examples ${icon('next',16)}</button>
 <button id="lessonQuiz"><span>Song quiz <small id="lessonScore"></small></span>${icon('next',16)}</button>
 </div>
 <details class="courseLayout"><summary>All lessons · ${done} / ${lessons.length}</summary>
 <aside aria-label="Lessons">
 <div class="courseTitle">Learning paths <span>${done} / ${lessons.length}</span></div>
 <div class="meter"><div style="width:${done/lessons.length*100}%"></div></div>
 ${dueList.length?'<button class="due" id="due">Review due ('+dueList.length+')</button>':''}
 ${sectionList(i)}
 </aside></details></div>
 <article class="activityScreen" id="pianoRoom" data-screen tabindex="-1" aria-label="Piano">
 <button class="activityBack">${icon('prev',16)} Activities</button>
 <h2>${title}</h2>
 ${echo?`<section id="melodyPractice" hidden>
 <div class="courseActions"><strong id="melodyHome"></strong>${quizKeyMenu('melodyKey',state.keyMode)}</div>
 <p id="echoHelp"></p>
 <div class="courseActions melodyControls">
 <button class="pill" id="melodyReplay">${icon('play',14)} ${i===62?'Replay all':'Replay'}</button>
 ${i===62?`<button class="pill" id="melodyFirst" aria-label="Replay notes 1 to 3">${icon('play',13)} 1–3</button>
 <button class="pill" id="melodySecond" aria-label="Replay notes 4 to 6">${icon('play',13)} 4–6</button>`:''}
 ${i===54?'':'<button class="pill" id="melodyUndo" aria-label="Undo last note" disabled>Undo</button>'}
 <button class="pill" id="melodyRetry">Retry</button><button class="pill" id="melodyNext">New tune</button></div>
 <div class="courseActions"><button class="pill" id="connectMidi">Connect MIDI keyboard</button>
 <select hidden aria-label="MIDI input" id="midiInput" style="max-width:100%"></select>
 <small id="midiStatus" role="status"></small></div>
 <p role="status" id="melodyStatus"></p></section>`:''}
 <div class="instrument">
 <div class="panelTop"><div class="pianoLabel"><span class="led"></span>Piano</div>
 <button id="keyLayout" aria-controls="piano"></button>
 <div class="panelRight">${echo?'<button id="melodyToggle" aria-controls="melodyPractice" aria-expanded="false"><u>Play by ear</u></button>':''}${triad&&i!==1?'<label class="bassToggle"><input type="checkbox" id="bassDemo" '+(bass?'checked':'')+'>Bass only</label>':''}
 <label class="tempo">Speed<select aria-label="Example speed" id="tempo">${[.5,.75,1,1.25].map(t=>'<option value="'+t+'" '+(t===tempo?'selected':'')+'>'+t+'×</option>').join('')}</select></label></div></div>
 ${keyboard(i)}
 </div>
 <div class="demoLabel"><strong>Listen & compare</strong></div>
 <div class="examples">
 ${choices.map(([label,seq],k)=>`<button class="example" data-example="${k}"><b>${icon('play',15)}${icon('stop',14)}</b><strong>${label}</strong><span>${seq.split(' ').map((v,j)=>`<i class="${choices.some(c=>c[1].split(' ')[j]!==v)?'contrast':''}">${spellingInC[v]}<small>${romanSymbol(v)}</small></i>`).join('')}</span></button>`).join('')}
 </div>
 ${jpopNote(i)}
 <div class="figLinks"><button id="inversionQuiz">Inversion quiz</button><button id="notationGuide">${icon("book",15)} Chord notation</button></div>
 </article>
 <article class="activityScreen" id="quizRoom" data-screen tabindex="-1" aria-label="Lesson quiz">
 <button class="activityBack">${icon('prev',16)} Activities</button>
 <h2>${title}</h2>
 <section id="checkpoint"></section>
 ${saved?'':'<small>Progress is available for this tab only.</small>'}</article>
 <article class="activityScreen" id="songsRoom" data-screen tabindex="-1" aria-label="Song examples">
 <button class="activityBack">${icon('prev',16)} Activities</button>
 <section id="songExamples"></section></article>`
 page.querySelector('.courseLayout').before(assessmentsBar)
 $('activities').onclick=()=>showActivity('activityList')
 $('backToLesson').onclick=()=>showActivity('lessonCover')
 page.querySelectorAll('.activityScreen .activityBack').forEach(b=>b.onclick=$('activities').onclick)
 $('jumpPractice').onclick=()=>showActivity('pianoRoom')
 $('openQuiz').onclick=()=>showActivity('quizRoom')
 $('browseSongs').onclick=()=>showActivity('songsRoom')
 $('allPaths').onclick=showPaths
 $('openTutor').onclick=()=>openTutor({i,lesson:lessons[i],makeClip,pianoKeys,playKey,listen,pause,noteNames})
 $('startGuide').onclick=()=>{
  if(echo&&!$('melodyPractice').hidden)$('melodyToggle').click()
  startListeningLesson({id:i,lesson:lessons[i],task:tasks[i],listen,makeClip,pause,pianoKeys,playKey,setupMidi,finishGuide,keyMode:state.keyMode})
 }
 $('notationGuide').onclick=openNotation
 $('inversionQuiz').onclick=()=>openInversionQuiz()
 updateLessonScore(i)
 $('lessonQuiz').onclick=()=>document.dispatchEvent(new CustomEvent('startSongQuiz',{detail:{course:{index:i,lesson:lessons[i],makeClip}}}))
 $('lessonMenu').onchange=()=>select(+$('lessonMenu').value)
 $('prevLesson').onclick=()=>select(courseOrder[pos-1])
 $('nextLesson').onclick=()=>select(courseOrder[pos+1])
 function sizeKeyboard(){
  $('piano').classList.toggle('split',splitKeys)
  $('keyLayout').textContent=splitKeys?'One row':'Split keys'
 }
 $('keyLayout').onclick=()=>{splitKeys=!splitKeys;sizeKeyboard()}
 sizeKeyboard()
 $('tempo').onchange=()=>{pause();tempo=+$('tempo').value}
 if($('bassDemo'))$('bassDemo').onchange=()=>{pause();bass=$('bassDemo').checked}
 if($('due'))$('due').onclick=()=>{select(dueList[0]);ask()}
 page.querySelectorAll('.unit').forEach((el,j)=>el.ontoggle=()=>{
  if(!el.isConnected)return
  if(el.open)expanded.add(groups[j]);else expanded.delete(groups[j])
 })
 const enterNote=echo?melodyPractice(i):null
 page.querySelectorAll('[data-midi]').forEach(key=>{
  key.onclick=()=>{
   playKey(key,+key.dataset.midi)
   enterNote?.(+key.dataset.midi)
  }
 })
 page.querySelectorAll('[data-lesson]').forEach(el=>el.onclick=()=>select(+el.dataset.lesson))
 page.querySelectorAll('[data-example]').forEach(el=>el.onclick=()=>listen(choices[+el.dataset.example][1],60,el,$('bassDemo')?.checked))
 lessonRecords(i,title,tasks[i],choices,(sequence,root,button)=>listen(sequence,root,button),pause,{index:i,lesson:lessons[i],makeClip})
 checkpoint()
 showActivity(screen,false)
}
function select(i){
 if(!lessons[i])return
 if(pathFor(state.current)!==pathFor(i))expanded.clear()
 expanded.add(pathFor(i).name);bass=false
 state.current=i;challenge=null;save();render()
 window.scrollTo(0,0)
}
const stages=[
 ['Slow examples',4,'Start slowly. Listen for the same pattern at each new pitch.'],
 ['Faster examples',4,'Identify the same pattern at a quicker pace.'],
 ['Rhythm changes',5,'Follow the notes as their timing changes.'],
 ['Accompaniment',5,'Listen through repeated notes and bass movement.'],
 ['Mastery check',6,'Mixed keys and rhythms. Get at least five of the last six right.']
]
const total=stages.reduce((n,x)=>n+x[1],0)
const levelAt=n=>n<4?0:n<8?1:n<13?2:n<18?3:4
const startAt=[0,4,8,13,18]
function makeClip(seq,root,stage,rhythm){
 const items=seq.split(' '),isChord=chord(items[0])
 const beat=(isChord?1.06:.55)*[1.25,1.07,1,.94,.92][stage]
 let cursor=0
 const events=items.map((item,j)=>{
  const len=beat*(stage<2?1:rhythm[j%rhythm.length])
  const offset=cursor;cursor+=len
  const intervals=isChord?triads[item]:[degrees[item]]
  const pitches=intervals.map(v=>root+v)
  const symbol=romanSymbol(item)
  const name=spellingInC[item].replace(/[A-G][♭♯]?/g,n=>{
   const p=['C','D','E','F','G','A','B'].indexOf(n[0])
   const letterShift='CDEFGAB'.indexOf(names[root%12][0])
   const natural=[0,2,4,5,7,9,11],k=(p+letterShift)%7
   const diff=(root+natural[p]+(n[1]==='♭'?-1:n[1]==='♯'?1:0)-natural[k]+6)%12-6
   return 'CDEFGAB'[k]+(diff<0?'♭':'♯').repeat(Math.abs(diff))
  })
  return {pitches,name,symbol,len,offset}
 })
 return {events,root,isChord,stage}
}
function replayClip(clip,button,layer='original',single=-1,span=1){
 const active=button.classList.contains('sounding')
 pause()
 if(active)return
 ctx.resume()
 const when=ctx.currentTime+.08
 const {events,root,isChord,stage}=clip
 const strip=$('answerStrip'),start=single<0?0:events[single].offset
 const slow=$('slower')?.checked ? .72 : 1
 const chosen=single<0?events:events.slice(single,single+span)
 const length=chosen.reduce((sum,event)=>sum+event.len,0)/slow
 button.classList.add('sounding')
 if(!isChord&&layer!=='piano')tone(root-12,when,length,.12)
 chosen.forEach((event,j)=>{
  const at=when+(event.offset-start)/slow,d=event.len/slow,notes=event.pitches
  if(layer==='bass'){
   pianoNote(notes[0]-12,at,d*.96,.28,nodes)
   return
  }
  if(layer!=='piano'){
   if(isChord)tone(notes[0]-12,at,d*.96,.17)
   if(stage>=3){
    const bassKey=isChord?notes[0]-12:root-12
    tone(bassKey-12,at,d*.46,.105)
    tone(bassKey,at+d*.53,d*.4,.08)
   }
   const repeats=stage>=3&&isChord?2:1
   for(let r=0;r<repeats;r++)notes.forEach((v,k)=>{
    const delay=stage>=3?k*.047:k*.008
    tone(v,at+d*r/repeats+delay,Math.max(.125,d/repeats-delay-.02),isChord?(r ? .055 : .093):.19)
   })
  }
  if(layer==='both'||layer==='piano'){
   notes.forEach(v=>pianoNote(v,at,d*.98,isChord ? .19 : .32,nodes))
   if(isChord)pianoNote(notes[0]-12,at,d*.98,.15,nodes)
  }
 })
 if(strip&&layer!=='wrong'){
  const tick=()=>{
   const elapsed=(ctx.currentTime-when)*slow
   Array.from(strip.children).forEach((el,k)=>{
    const inBeat=elapsed>=events[k].offset-start&&elapsed<events[k].offset-start+events[k].len
    el.classList.toggle('sounding',inBeat&&(single<0||(k>=single&&k<single+span)))
   })
   if(elapsed<length*slow)animation=requestAnimationFrame(tick)
  }
  tick()
 }
 timers.push(setTimeout(pause,Math.ceil((length+.12)*1000)))
}
function keyPicker(){
 const title=$('checkpoint').querySelector('.checkTitle')
 if(!title)return
 title.insertAdjacentHTML('beforeend',quizKeyMenu('lessonKey',state.keyMode))
 $('lessonKey').onchange=()=>{
  state.keyMode=$('lessonKey').value;save()
  if(challenge&&challenge.pick===undefined){
   challenge.clip=makeClip(lessons[state.current][challenge.target+4][1],nextLessonKey(state.current),challenge.stage,challenge.rhythm)
   save();checkpoint();$('againSound').click()
  }
 }
}
function checkpoint(){
 const i=state.current,options=lessons[i].slice(4),n=state.marks[i]||0,box=$('checkpoint')
 const level=challenge?.stage??levelAt(n)
 const [name,goal,detail]=stages[level]
 const answered=challenge?.pick!==undefined
 const correct=answered&&challenge.pick===challenge.target
 const pos=courseOrder.indexOf(i)
 const pending=courseOrder.slice(pos+1).concat(courseOrder.slice(0,pos)).find(k=>!(state.marks[k]>=total))??-1
 const finished=n>=total&&!challenge
 box.className=finished?'complete':challenge?'testing':'ready'
 const steps=stages.map(([label],j)=>'<span class="'+(j<level||finished?'passed':j===level?'current':'')+'">'+(j+1)+' '+label+'</span>').join('')
 box.innerHTML='<div class="stages" aria-label="Quiz progress">'+steps+'</div>'
 if(finished){
  box.innerHTML+='<h3>Lesson mastered</h3><p>Review on '+new Date(state.due[i]||Date.now()).toLocaleDateString(undefined,{month:'short',day:'numeric'})+'</p><div class="courseActions"><button class="primary" id="advance">'+(pending<0?'Free practice':pathFor(pending)===pathFor(i)?'Next lesson':'Next · '+pathFor(pending).name)+icon('next',16)+'</button><button class="pill" id="review">Review</button></div>'
  $('advance').onclick=()=>pending<0?$('practice').click():select(pending)
  $('review').onclick=()=>ask()
  return
 }
 if(!challenge){
  box.innerHTML+='<div class="checkTitle"><h3>'+name+'</h3><small>'+(n-startAt[level])+' / '+goal+' correct</small></div><p>'+detail+'</p><button class="primary" id="begin">'+(n?'Continue quiz':'Start quiz')+icon('next',16)+'</button>'
  keyPicker();$('begin').onclick=()=>ask()
  return
 }
 const {clip,target,pick,review}=challenge
 const eventLabel=event=>clip.isChord?chordPair(event):event.name
 const right=options[target]
 const step=Math.min(goal,n-startAt[level])
 const root=names[clip.root%12]
 box.innerHTML+=`<div class="checkTitle"><h3>${review?'Review':name}</h3><small>${review?'':step+' / '+goal+' correct · '}Tonic ${root}</small></div>
 <div class="courseActions"><button class="pill" id="againSound">${icon('play',15)} Replay clip</button><label class="bassToggle"><input type="checkbox" id="slower">Slower</label></div>
 <p>${answered?'':'Which example did you hear?'}</p>
 <div class="courseActions">${options.map(([label,seq],k)=>`<button class="pill" data-choice="${k}" ${answered?'disabled':''}>${choiceText(label,makeClip(seq,clip.root,0,[1]))}</button>`).join('')}</div>`
 keyPicker()
 if(answered)$('lessonKey').parentElement.remove()
 $('againSound').onclick=()=>replayClip(clip,$('againSound'))
 $('slower').checked=!!challenge.slow
 $('slower').onchange=()=>{
  challenge.slow=$('slower').checked
  box.querySelectorAll('time').forEach((t,k)=>{
   const seconds=(clip.events[k].offset/(challenge.slow ? .72 : 1)).toFixed(1)
   t.textContent=seconds+'s'
   t.parentElement.ariaLabel='Hear '+eventLabel(clip.events[k])+' at '+seconds+' seconds'
  })
  pause()
  replayClip(clip,answered?$('withPiano'):$('againSound'),answered?'both':'original')
 }
 box.querySelectorAll('[data-choice]').forEach(el=>el.onclick=()=>{
  if(challenge.pick!==undefined)return
  pause();challenge.pick=+el.dataset.choice
  const hit=challenge.pick===target
  if(!review&&level===4){
   state.recent[i]=[...(state.recent[i]||[]),hit].slice(-6)
  }
  if(hit){
   if(state.mistakes[i]===target)delete state.mistakes[i]
   if(!review){
    const seen=state.covered[i]??=[]
    if(!seen.includes(target))seen.push(target)
    if(seen.length===options.length)state.covered[i]=[]
    const pass=n<total-1||state.recent[i].filter(Boolean).length>=5
    if(pass)state.marks[i]=n+1
    if(levelAt(state.marks[i])!==level)state.covered[i]=[]
   }
   if(state.marks[i]>=total)schedule(i,true)
  }else{
   state.mistakes[i]=target
   if(review)schedule(i,false)
  }
  save();render('quizRoom')
  $('withPiano').click()
  $('checkpoint').scrollIntoView({block:'nearest'})
 })
 if(!answered)return
 box.querySelector('[data-choice="'+target+'"]').classList.add('rightChoice')
 if(!correct)box.querySelector('[data-choice="'+pick+'"]').classList.add('missedChoice')
 const nextStage=n<total&&levelAt(n)>level
 const explain=document.createElement('div')
 explain.className='solution'
 explain.innerHTML=`<h3 role="status">${correct?'Correct · ':'Answer · '}${right[0]}</h3>
 <p>${right[2]}</p>
 <p class="keyMap">${clip.isChord?'Chords':'Notes'} in ${root} · ${clip.isChord?chordLine(clip.events):clip.events.map(e=>e.name).join(' → ')}</p>
 <div id="answerStrip" class="chordStrip">${clip.events.map((v,k)=>`<button aria-label="Hear ${eventLabel(v)} at ${(v.offset/(challenge.slow ? .72 : 1)).toFixed(1)} seconds"><strong>${v.name}</strong><small>${v.symbol}</small><time>${(v.offset/(challenge.slow ? .72 : 1)).toFixed(1)}s</time></button>`).join('')}</div>
 <div class="courseActions"><button class="pill" id="withPiano">${icon('play',14)} Clip + piano</button>
 ${clip.isChord?'<button class="pill" id="answerBass">Bass only</button>':''}
 <button class="pill" id="pianoOnly">${icon('play',14)} Piano only</button>
 ${!correct?'<button class="pill" id="compareWrong">'+icon('play',14)+' Your choice · '+options[pick][0]+'</button>':''}</div>
 <p>${review?'':n>=total?'Mastery check passed.':nextStage?'Stage complete. Next up, '+stages[level+1][0].toLowerCase()+'.':level===4?'Last six attempts · '+(state.recent[i]||[]).filter(Boolean).length+' correct. Keep going until you have six correct in this stage and five of the last six.':''}</p>
 <button class="primary" id="continueCheck">${n>=total?'Finish':nextStage?'Start next stage':'Next clip'}${icon('next',15)}</button>`
 box.append(explain)
 if(clip.isChord&&clip.events.length>1){
  const joins=document.createElement('div')
  joins.className='joins'
  joins.innerHTML='<b>Hear a change</b>'
  clip.events.slice(1).forEach((v,k)=>{
   const el=document.createElement('button')
   el.className='pill';el.dataset.join=k
   el.textContent=clip.events[k].name+' → '+v.name
   el.onclick=()=>replayClip(clip,el,'both',k,2)
   joins.append(el)
  })
  $('answerStrip').after(joins)
 }
 $('withPiano').onclick=()=>replayClip(clip,$('withPiano'),'both')
 $('pianoOnly').onclick=()=>replayClip(clip,$('pianoOnly'),'piano')
 if(clip.isChord)$('answerBass').onclick=()=>replayClip(clip,$('answerBass'),'bass')
 if(!correct){
  const wrong=makeClip(options[pick][1],clip.root,level,challenge.rhythm)
  $('compareWrong').onclick=()=>replayClip(wrong,$('compareWrong'),'wrong')
  const diff=clip.events.findIndex((e,j)=>e.pitches.join()!==wrong.events[j]?.pitches.join())
  if(diff>=0&&wrong.events[diff]){
   const label=e=>clip.isChord?chordPair(e):e.symbol+' ('+e.name+')'
   const focus=document.createElement('div')
   focus.className='mistakeFocus'
   focus.innerHTML=`<b>${clip.isChord?'Chord':'Note'} ${diff+1} · First difference</b>
    <div class="courseActions"><button class="pill" id="spotWrong">Your choice · ${label(wrong.events[diff])}</button>
    <button class="pill" id="spotRight">Answer · ${label(clip.events[diff])}</button></div>`
   $('answerStrip').children[diff].classList.add('diffStep')
   $('answerStrip').after(focus)
   const from=Math.max(0,diff-1),count=diff-from+1
   $('spotWrong').onclick=()=>replayClip(wrong,$('spotWrong'),'wrong',from,count)
   $('spotRight').onclick=()=>replayClip(clip,$('spotRight'),'original',from,count)
  }
 }
 Array.from($('answerStrip').children).forEach((el,k)=>el.onclick=()=>{pause();replayClip(clip,el,'both',k)})
 $('continueCheck').onclick=()=>{pause();challenge=null;if(n>=total)checkpoint();else ask()}
}
function ask(retryTarget){
 clearGuideFinish()
 if($('quizRoom').hidden)showActivity('quizRoom')
 const i=state.current,n=state.marks[i]||0,stage=levelAt(n)
 const count=lessons[i].length-4
 const all=Array.from({length:count},(_,k)=>k)
 const unseen=all.filter(k=>!state.covered[i]?.includes(k))
 const pool=unseen.length&&(stage===0||Math.random()<.65)?unseen:all
 const target=retryTarget??(pool.includes(state.mistakes[i])&&Math.random()<.55?state.mistakes[i]:pool[Math.floor(Math.random()*pool.length)])
 const root=nextLessonKey(i)
 state.turns[i]=(state.turns[i]||0)+1;save()
 const rhythm=[[1,1],[1.3,.7],[.85,.85,1.3],[.75,1.25]][Math.floor(Math.random()*4)]
 challenge={target,stage,rhythm,review:n>=total,clip:makeClip(lessons[i][target+4][1],root,stage,rhythm)}
 checkpoint()
 $('againSound').click()
 $('checkpoint').scrollIntoView({block:'nearest'})
}
const theory=initTheory({lessons,makeClip,leaveCourse:()=>{disconnectMidi?.();pause()}})
$('learn').onclick=()=>{
 theory.leave()
 window.scrollTo(0,0)
 try{localStorage.pitchlabView='learn'}catch{}
 stop();$('game').hidden=true;page.hidden=false
 $('practice').classList.remove('active');$('learn').classList.add('active')
 render()
}
$('practice').onclick=()=>{
 theory.leave()
 $('game').after(assessmentsBar)
 window.scrollTo(0,0)
 try{localStorage.pitchlabView='practice'}catch{}
 disconnectMidi?.()
 pause();page.hidden=true;$('game').hidden=false
 $('learn').classList.remove('active');$('practice').classList.add('active')
 waveform()
}
const assessments=initLevels({lessons,makeClip,select})
const openBackup=progressBackup({lessons,total,...assessments})
const progress=$('progress').onclick
$('progress').onclick=()=>{
 progress()
 let songs
 try{songs=JSON.parse(localStorage.pitchlabSongs||'null')}catch{}
 if(songs?.played)$('content').insertAdjacentHTML('beforeend','<h3>Song quiz</h3><p>'+Number(songs.right)+' of '+Number(songs.played)+' progressions correct</p>')
 $('content').insertAdjacentHTML('afterbegin','<h3>Learning path</h3><p>'+state.marks.filter(v=>v>=total).length+' of '+lessons.length+' lessons complete · '+due().length+' due for review</p><div class="courseActions"><button class="pill" id="resumeLearn">Continue learning</button><button class="pill" id="openBackup">Back up or restore</button></div><h3>Free practice</h3>')
 $('openBackup').onclick=openBackup
 $('resumeLearn').onclick=()=>{dialog.close();$('learn').click()}
 const misses=Object.entries(state.mistakes).filter(([i,k])=>Number.isInteger(k)&&lessons[i]?.[4+k])
 if(misses.length){
  $('resumeLearn').parentElement.insertAdjacentHTML('afterend',`<section id="missedLessons"><h3>Review missed patterns</h3>
   <p>Try the last pattern you missed in each lesson. A correct answer clears it from this list.</p>
   ${misses.map(([i])=>`<button class="option" data-retry="${i}"><span>${number(+i)} · ${lessons[i][1]}</span>${icon('play',15)}</button>`).join('')}</section>`)
  $('missedLessons').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const i=+b.dataset.retry
   dialog.close();$('learn').click();select(i);ask(state.mistakes[i])
  })
 }
}
function linkedLesson(){
 if(theory.followLink())return true
 const match=location.hash.match(/^#lesson-(\d+)$/)
 if(!match||!lessons[+match[1]-1])return false
 $('learn').click();select(+match[1]-1)
 try{history.replaceState(null,'',location.pathname+location.search)}catch{}
 return true
}
window.addEventListener('hashchange',linkedLesson)
try{if(!linkedLesson()&&localStorage.pitchlabView!=='practice')$('learn').click()}catch{$('learn').click()}
})()
