// Indexed by the permanent course ID, independent of path order.
const listeningCues=[
 'Hum the low note. Can you tell when the melody comes home?',
 'Follow the middle note as a major chord turns minor.',
 'Keep the chord in mind and sing the note underneath it.',
 'Find the fourth note of the scale. Hear what happens when it moves closer to the fifth.',
 'Listen to the last step up to home. Is it a half step or a whole step?',
 'Hold the fifth in your ear and sing the note just above it.',
 'Compare the first step away from home, then the highest note.',
 'Sing the bass after the home chord. Does it climb to IV or go farther to V?',
 'Predict where V will land, then check the last chord.',
 'Find the minor chord and count where it falls in the loop.',
 'Catch the change inside the last chord of a descending minor progression.',
 'Sing the note that moves as a suspended chord settles.',
 'Listen for the distance between the top note and the next octave.',
 'Track the extra note above a major triad as it moves by half steps.',
 'Can you still hear the third when a new note enters the chord?',
 'Follow the fifth of a major triad as it rises, holds or falls.',
 'Hear how a major IV sounds against a minor home chord.',
 'Find the chord a whole step below home.',
 'Listen for a raised fourth inside the chord on the second scale degree.',
 'Sing the bass from the minor tonic to each neighboring chord.',
 'Follow the small downward steps inside the chords as IV turns minor.',
 'Hear how a single raised note pulls the next chord toward V.',
 'Catch the half step that points to the relative minor.',
 'Compare the first and last chords of two jazz cadences.',
 'Listen for the third chord in the loop. Does it go home or move to iii?',
 'Separate the bass motion from the extra notes above it.',
 'Hum a descending bass line through four changing chords.',
 'Listen below the changing chords for a note that stays put.',
 'Hear a diminished chord bridge the gap between IV and V.',
 'Compare a familiar jazz cadence with one whose bass falls by half steps.',
 'Keep count through six chords and catch the change in the middle.',
 'Sing the note that leads back into the minor tonic.',
 'Hold the bass in your ear while the chord above it changes.',
 'Catch the shift from a minor key to its relative major.',
 'Predict the final bass note and hear when the cadence surprises you.',
 'Find the lowest note of the second minor chord.',
 'Trace the bass from the root to the third through a passing chord.',
 'Hear two chords share a bass note just before the cadence resolves.',
 'Find which of the four notes in a dominant seventh sits at the bottom.',
 'Sing the last four notes of three minor scales and compare the gaps.',
 'Listen for the final step into the octave over a minor sound.',
 'Compare the jump from the lowered second to each version of the third.',
 'Find the raised fourth and the lowered seventh in the same phrase.',
 'Follow the last two bass notes to hear where the loop lands.',
 'Listen for a drop to home just after the opening chord.',
 'Catch three rising bass notes after a minor opening.',
 'Wait until the fourth chord to tell these two loops apart.',
 'Count two groups of four. Follow the bass into chord six.',
 'Hear how raising the third of one chord pulls the loop toward vi.',
 'Listen for a dominant seventh on the way to the minor chord.',
 'Compare two ways of approaching vi by listening to the bass.',
 'Identify the opening chord, then sing where its bass goes next.',
 'Hold one pitch in your head and follow the next one up, down or straight across.',
 'Sing two notes and learn to judge the distance between them.',
 'Use the home note to find the second, third and fifth by ear.',
 'Trace the direction of three notes, then copy them on the piano.',
 'Sing the last note before the piano plays it.',
 'Hear the difference between moving from home to IV and moving to V.',
 'Find the three notes that change when a major scale turns minor.',
 'Pick out the lowest note of each chord, then hear the same line in the full sound.',
 'Learn a short melody by ear, then try the same approach with a recording.',
 'Learn the bass line first, then add the tune above it.',
 'Remember two groups of three notes and play them back as one phrase.',
 'Listen to the middle note of a three-note pattern to tell major from minor.'
]

// Some lesson introductions direct readers to controls on the main page.
// Give those slides an exercise they can do before leaving the guide.
const firstListen={
 52:'Play the pair once. Tap E, hum it, then tap G while holding your hum steady. The second note sits above your voice. The bars show pitch height.',
 54:'The low C underneath the melody is home, also called 1. Sing C, then step up to D. The number under each note tells you its place in the scale.',
 55:'Tap the first two notes and sing them back. Before you tap the third, try singing one step down. Now play all three and copy the shape.',
 56:'Tap the notes from left to right. Stop after the fourth and sing where you think the melody will land. Play the last note to check.',
 57:'Play C, the home chord. Hum its lowest note. Now tap F and sing up to its bass note. That jump is a fourth. Try it again with Bass only.',
 59:'Switch on Bass only and sing the three low notes. Switch it off and keep singing that same line while the other notes move above it.',
 60:'Tap the first two notes and sing them back. Add one note at a time until you can sing the whole phrase. Try the same approach with a recording after this lesson.',
 61:'Play the bass alone and sing along. Keep the rhythm going as you turn the full chords back on. Listen for the same low notes under the higher ones.',
 62:'Tap the first three notes and hum them back. Now tap the last three. In this version you can sing the same shape twice.'
}

function startListeningLesson({id,lesson,task,listen,makeClip,pause,keyMode}){
 const [,title,intro,,...examples]=lesson
 const cues=listeningCues[id]
 const applyOnKeys=$('melodyToggle')&&id!==60
 const pick=()=>Math.floor(Math.random()*examples.length)
 const secondRoot=keyMode==='all'?rootMidi([2,5,7,10][Math.floor(Math.random()*4)]):rootMidi(+keyMode)
 const rounds=[60,secondRoot].map(root=>({root,target:pick(),heard:false,correct:false}))
 const headings=['Listen closely','Compare the sounds','Which did you hear?',secondRoot===60?'Try one more':'Try another key']
 const captions=['Listen','Compare','By ear','Apply']
 let step=0,comparison=1,bass=false
 const clips=examples.map(item=>makeClip(item[1],60,0,[1]))
 const chord=clips[0].isChord
 const unit=chord?'chord':'note'
 // Use the same vertical scale across examples, including repeated pitches.
 const pitches=clips.flatMap(clip=>clip.events.flatMap(e=>e.pitches))
 const low=Math.min(...pitches),range=Math.max(4,Math.max(...pitches)-low)
 function roll(index,root){
  const {events}=makeClip(examples[index][1],root,0,[1])
  return `<div class="pitchRoll ${events.length>6?'longRoll':''}">${events.map(({pitches,name,symbol},n)=>
   `<button data-beat="${n}" aria-label="Play ${unit} ${n+1}, ${name}">
    <span>${pitches.map((p,k)=>`<i class="${k?'upper':''}" style="bottom:${10+80*(p-root+60-low)/range}%"></i>`).join('')}</span>
    <b>${name}</b><small>${symbol}</small></button>`).join('')}</div>`
 }
 function play(index,button,single){
  const root=step<2?60:rounds[step-2].root
  const seq=examples[index][1]
  const cells=single===undefined?$('lessonGuide').querySelectorAll('[data-beat]'):[button]
  listen(single===undefined?seq:seq.split(' ')[single],root,button,step<2&&bass,cells)
 }
 function draw(focus='#guideTitle'){
  pause()
  const round=rounds[step-2]
  const index=round?round.target:step===0?0:comparison
  const [name,,explanation]=examples[index]
  const revealed=!round||round.correct
  const question=round?.correct?(step===3?'Put it to work':'You heard it'):step===2&&id===52?'Where did the second note go?':headings[step]
  const details=step===0?(firstListen[id]||intro):step===1?(id===57?'Sing the bass from C to F, then from C to G. Which jump is wider?':cues):
   step===2?'Listen without the picture. Sing it back before you choose.':
   secondRoot===60?'Listen again in C. Trust your ear before you check.':
   `Home is now ${names[secondRoot%12]}. Listen for the same relationships starting on a different pitch.`
  const canBass=chord&&clips.some(clip=>clip.events.some(e=>e.pitches[0]!==clip.events[0].pitches[0]))
  $('lessonGuide').innerHTML=`
   <div class="slideSteps" aria-hidden="true">${captions.map((_,k)=>`<span class="${k<=step?'filled':''}"></span>`).join('')}</div>
   <div class="slideBody">
   <h3 id="guideTitle" tabindex="-1"><small>${step+1} / 4 · ${captions[step]}</small>${question}</h3>
   <p>${round?.correct?(step===3?task:explanation):details}</p>
   ${step===1?`<div class="soundChoices">${examples.map(([label],k)=>`<button data-compare="${k}" aria-pressed="${index===k}">${icon('play',14)} ${label}</button>`).join('')}</div>`:''}
   ${+$('level').value?'':`<button id="guideUnmute">${icon('mute',16)} Sound is off · Unmute</button>`}
   <div class="slidePlayer">
    <button id="guidePlay">${icon('play',18)}${icon('stop',18)}<span>${round?'Play clip':step===1?'Replay':'Play example'}</span><span>Stop</span></button>
    ${canBass&&!round?`<label><input type="checkbox" id="guideBass" ${bass?'checked':''}>Bass only</label>`:''}
   </div>
   ${revealed?`${roll(index,round?.root??60)}<small class="rollHint">Tap a ${unit} to hear it on its own.</small>
    <p class="guideNote" role="status"><b>${round?'Correct · '+name:name}</b> ${round&&step===2?'Try singing along with the replay.':explanation}</p>`:
    `<div class="soundChoices">${examples.map(([label],k)=>`<button data-pick="${k}" ${round.heard?'':'disabled'}>${label}</button>`).join('')}</div>
     <div id="guideHint" role="status"></div>`}
   ${step===3&&round.correct?`<button id="guideApply">${icon('headphones',16)} ${applyOnKeys?'Play by ear':'Open song examples'}</button>`:''}
   ${round?.correct?`<button id="guideAnother">${icon('loop',16)} Try another</button>`:''}
   </div>
   <div class="slideActions">
    <button id="guideBack">${step?icon('prev',16)+' Back':'Exit'}</button>
    <button class="primary" id="guideNext" ${revealed?'':'disabled'}>${['Compare','Test your ear','One more','Finish guide'][step]} ${icon(step===3?'check':'next',17)}</button>
   </div>`
  if($('guideUnmute'))$('guideUnmute').onclick=()=>{
   $('mute').click()
   $('guideUnmute').remove()
   $('guidePlay').focus()
  }
  $('guidePlay').onclick=()=>{
   if(round&&!round.heard){
    round.heard=true
    $('lessonGuide').querySelectorAll('[data-pick]').forEach(b=>b.disabled=false)
   }
   play(index,$('guidePlay'))
  }
  if($('guideBass'))$('guideBass').onchange=()=>{
   bass=$('guideBass').checked
   $('lessonGuide').classList.toggle('justBass',bass)
   pause()
   play(index,$('guidePlay'))
  }
  $('lessonGuide').classList.toggle('justBass',!round&&bass)
  $('lessonGuide').querySelectorAll('[data-beat]').forEach(b=>b.onclick=()=>play(index,b,+b.dataset.beat))
  $('lessonGuide').querySelectorAll('[data-compare]').forEach(b=>b.onclick=()=>{
   comparison=+b.dataset.compare
   draw('[data-compare="'+comparison+'"]')
   $('guidePlay').click()
  })
  $('lessonGuide').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
   pause()
   const guess=+b.dataset.pick
   if(guess===index){
    round.correct=true
    draw()
    return
   }
   const wrong=examples[guess][1].split(' ')
   const first=examples[index][1].split(' ').findIndex((v,i)=>v!==wrong[i])
   $('guideHint').innerHTML=`<p class="guideNote"><b>Try again.</b> Listen at ${unit} ${first+1}. That’s where your choice first differs from the clip.</p>
    <button id="guideGuess">${icon('play',15)} Hear your choice · ${examples[guess][0]}</button>`
   $('guideGuess').onclick=()=>play(guess,$('guideGuess'))
  })
  if($('guideApply'))$('guideApply').onclick=()=>{
   closeGuide()
   dialog.close()
   if(applyOnKeys)$('melodyToggle').click()
   else $('openSongs').click()
  }
  if($('guideAnother'))$('guideAnother').onclick=()=>{
   round.target=pick()
   round.correct=round.heard=false
   draw()
   $('guidePlay').click()
  }
  $('guideBack').onclick=()=>{if(step===0)dialog.close();else{step--;draw()}}
  $('guideNext').onclick=()=>{
   if(step===3){
    closeGuide()
    dialog.close()
    const next=$('begin')||$('review')||$('againSound')
    next.focus({preventScroll:true})
    next.scrollIntoView({block:'center'})
    return
   }
   step++
   draw()
  }
  $('lessonGuide').querySelector(focus).focus({preventScroll:true})
  dialog.scrollTop=0
 }
 function onHidden(){if(document.hidden)pause()}
 function closeGuide(){
  pause()
  document.removeEventListener('visibilitychange',onHidden)
  dialog.removeEventListener('close',closeGuide)
 }
 show(title,'<section id="lessonGuide"></section>')
 dialog.addEventListener('close',closeGuide)
 document.addEventListener('visibilitychange',onHidden)
 draw()
}
