// Indexed by the permanent course ID, independent of path order.
const listeningTopics=[
 ["Resolve to the tonic", "Hum the low note. Can you tell when the melody comes home?"],
 ["Locate the third", "Follow the middle note as a major chord turns minor."],
 ["Identify the bass note", "Keep the chord in mind and sing the note underneath it."],
 ["Isolate the raised fourth", "Find the fourth note of the scale. Hear what happens when it moves closer to the fifth."],
 ["Measure the final step", "Listen to the last step up to home. Is it a half step or a whole step?"],
 ["Compare the two sixths", "Hold the fifth in your ear and sing the note just above it."],
 ["Separate the second and fifth", "Compare the first step away from home, then the highest note."],
 ["Trace the first chord change", "Sing the bass after the home chord. Does it climb to IV or go farther to V?"],
 ["Predict the resolution", "Predict where V will land, then check the last chord."],
 ["Locate the minor chord", "Find the minor chord and count where it falls in the loop."],
 ["Compare the dominant thirds", "Catch the change inside the last chord of a descending minor progression."],
 ["Follow the suspension", "Sing the note that moves as a suspended chord settles."],
 ["Measure the seventh", "Listen for the distance between the top note and the next octave."],
 ["Isolate the added tone", "Track the extra note above a major triad as it moves by half steps."],
 ["Listen for the retained third", "Can you still hear the third when a new note enters the chord?"],
 ["Track the fifth", "Follow the fifth of a major triad as it rises, holds or falls."],
 ["Find the natural sixth", "Hear how a major IV sounds against a minor home chord."],
 ["Hear the subtonic chord", "Find the chord a whole step below home."],
 ["Identify the raised fourth", "Listen for a raised fourth inside the chord on the second scale degree."],
 ["Trace the semitone above i", "Sing the bass from the minor tonic to each neighboring chord."],
 ["Follow the chromatic descent", "Follow the small downward steps inside the chords as IV turns minor."],
 ["Hear the approach to V", "Hear how a single raised note pulls the next chord toward V."],
 ["Hear the approach to vi", "Catch the half step that points to the relative minor."],
 ["Compare the outer chords", "Compare the first and last chords of two jazz cadences."],
 ["Follow the third chord", "Listen for the third chord in the loop. Does it go home or move to iii?"],
 ["Identify the added sevenths", "Separate the bass motion from the extra notes above it."],
 ["Trace the descending bass", "Hum a descending bass line through four changing chords."],
 ["Separate bass and harmony", "Listen below the changing chords for a note that stays put."],
 ["Connect IV to V", "Hear a diminished chord bridge the gap between IV and V."],
 ["Substitute the dominant", "Compare a familiar jazz cadence with one whose bass falls by half steps."],
 ["Isolate the middle pair", "Keep count through six chords and catch the change in the middle."],
 ["Find the leading tone", "Sing the note that leads back into the minor tonic."],
 ["Identify the harmony over A♭", "Hold the bass in your ear while the chord above it changes."],
 ["Hear the relative major", "Catch the shift from a minor key to its relative major."],
 ["Test the expected resolution", "Predict the final bass note and hear when the cadence surprises you."],
 ["Locate the minor third", "Find the lowest note of the second minor chord."],
 ["Connect two tonic voicings", "Trace the bass from the root to the third through a passing chord."],
 ["Listen over a sustained bass", "Hear two chords share a bass note just before the cadence resolves."],
 ["Locate the seventh in the bass", "Find which of the four notes in a dominant seventh sits at the bottom."],
 ["Measure degrees 6 to 7", "Sing the last four notes of three minor scales and compare the gaps."],
 ["Compare the sevenths", "Listen for the final step into the octave over a minor sound."],
 ["Identify the third", "Compare the jump from the lowered second to each version of the third."],
 ["Combine two modal colors", "Find the raised fourth and the lowered seventh in the same phrase."],
 ["Recognize the closing cadence", "Follow the last two bass notes to hear where the loop lands."],
 ["Follow IV to its destination", "Listen for a drop to home just after the opening chord."],
 ["Track the final three roots", "Catch three rising bass notes after a minor opening."],
 ["Identify chord four", "Wait until the fourth chord to tell these two loops apart."],
 ["Find the first divergence", "Count two groups of four. Follow the bass into chord six."],
 ["Hear the altered third", "Hear how raising the third of one chord pulls the loop toward vi."],
 ["Recognize the dominant of vi", "Listen for a dominant seventh on the way to the minor chord."],
 ["Compare the approach to vi", "Compare two ways of approaching vi by listening to the bass."],
 ["Identify the first two roots", "Identify the opening chord, then sing where its bass goes next."],
 ["Establish a pitch reference", "Distinguish a repeated pitch from an ascending minor third or a descending major third."],
 ["Measure the interval", "Distinguish a major second, major third and perfect fifth from the same tonic."],
 ["Sing against the tonic", "Identify a pitch by its distance from the tonic, then reproduce it on the piano."],
 ["A major third and a whole step", "Use scale degrees to transcribe a three-note melody, then play it by ear in a different key."],
 ["Distinguish resolution from repetition", "Transcribe a five-note phrase and hear how the final scale degree changes the resolution."],
 ["Compare a fourth and a fifth", "Recognize I–IV and I–V by the interval between their bass notes."],
 ["Locate the three altered degrees", "Find the three notes that change when a major scale turns minor."],
 ["Separate the bass line", "Pick out the lowest note of each chord, then hear the same line in the full sound."],
 ["Transcribe in short segments", "Learn a short melody by ear, then try the same approach with a recording."],
 ["Build from the bass", "Learn the bass line first, then add the tune above it."],
 ["Group six notes into two phrases", "Transcribe a six-note melody by comparing two three-note motifs."],
 ["Isolate the third", "Listen to the middle note of a three-note pattern to tell major from minor."]
]

// Some lesson introductions direct readers to controls on the main page.
// Give those slides an exercise they can do before leaving the guide.
const firstListen={
 52:'Play E and sustain it with your voice. While holding E, play G. The distance between those pitches is a minor third. Compare that sound with a repeated E.',
 54:'The low C is the tonic, or degree 1. Play D against it and sing the interval. A whole step above the tonic gives you degree 2.',
 56:'Both phrases outline a C major triad and continue to D. Stop after the fourth note. Sing C, then D, and compare the effect of each ending.',
 57:'Play the C and F chords. Their bass notes are a perfect fourth apart, or five semitones. Isolate the bass, then follow the same interval in the full chords.',
 59:'Switch on Bass only and sing the three low notes. Switch it off and keep singing that same line while the other notes move above it.',
 60:'Tap the first two notes and sing them back. Add one note at a time until you can sing the whole phrase. Try the same approach with a recording after this lesson.',
 61:'Play the bass alone and sing along. Keep the rhythm going as you turn the full chords back on. Listen for the same low notes under the higher ones.',
 62:'The first motif is C–E–D, or 1–3–2. Memorize its opening major third. Listen for that interval again at the start of the second group.'
}

const comparePrompts={
 55:'Compare 1–3–2 with 1–2–3. Both start on C. Does the second note reach E immediately, or pass through D first? Then listen for the phrase that starts on E.',
 56:'The first four notes are identical. Isolate the last pair and compare D–C with D–D. Which ending resolves to the tonic?',
 57:'Sing the bass from C to F, then from C to G. A perfect fifth spans seven semitones, two more than a perfect fourth.',
 62:'Compare notes 4 and 5. A major third signals a repeat of the first motif. A descending whole step begins the return to the tonic.'
}

function startListeningLesson({id,lesson,task,listen,makeClip,pause,pianoKeys,playKey,setupMidi,keyMode}){
 const [,title,intro,,...examples]=lesson
 const [topic,cue]=listeningTopics[id]
 const recall=[55,56,62].includes(id)
 // Keep one chosen keyboard across redraws, including retries and key changes.
 const midi=recall&&typeof navigator.requestMIDIAccess==='function'?document.createElement('div'):null
 let disconnectMidi
 if(midi){
  midi.className='guideMidi'
  midi.innerHTML='<button id="guideConnect">Connect MIDI</button><select hidden aria-label="MIDI input"></select><small role="status"></small>'
  const status=midi.querySelector('small')
  disconnectMidi=setupMidi({
   connect:midi.querySelector('button'),picker:midi.querySelector('select'),status,
   onNote(note){
    if(!dialog.open||!midi.isConnected)return
    const piano=$('guidePiano')
    if(!piano.querySelector('button:enabled'))return
    // Transcription tests the exact octave. Never fold an off-screen note.
    const key=piano.querySelector('[data-guide-key="'+note+'"]')
    status.textContent=key?'':'Play within the octave range shown.'
    key?.click()
   }
  })
 }
 const applyOnKeys=$('melodyToggle')&&id!==60
 const pick=()=>Math.floor(Math.random()*examples.length)
 const secondRoot=keyMode==='all'?rootMidi([2,5,7,10][Math.floor(Math.random()*4)]):rootMidi(+keyMode)
 const rounds=[60,secondRoot].map(root=>({root,target:pick(),heard:false,correct:false,answer:[]}))
 const captions=['Listen','Compare',recall?'Transcribe':'Identify','Apply']
 let step=0,comparison=1,bass=false
 const clips=examples.map(item=>makeClip(item[1],60,0,[1]))
 const chord=clips[0].isChord
 const unit=chord?'chord':'note'
 const canBass=chord&&clips.some(clip=>clip.events.some(e=>e.pitches[0]!==clip.events[0].pitches[0]))
 const compareTitle=recall?'Compare the motifs':chord?(canBass?'Compare the changes':'Compare the chord tones'):'Compare the intervals'
 // Keep the range fixed across answers, including during blind transcription.
 const pitches=clips.flatMap(clip=>clip.events.flatMap(e=>chord?[e.pitches[0]-12,...e.pitches]:e.pitches))
 function keyboard(root){
  return pianoKeys(Math.min(60,...pitches)+root-60,Math.max(72,...pitches)+root-60,true)
 }
 function sequence(events){
  return `<div class="guideSequence ${events.length>6?'longSequence':''}" role="group" aria-label="Play individual ${unit}s">${events.map(({name,symbol},n)=>
   `<button data-beat="${n}" aria-label="Play ${unit} ${n+1}, ${name}">
    <b>${name}</b><small>${symbol}</small></button>`).join('')}</div>`
 }
 function bindAnswer(round,target,keys){
  const answer=round.answer
  const spellings=new Map(examples.flatMap(example=>makeClip(example[1],round.root,0,[1]).events.map(e=>[e.pitches[0],e.name])))
  const label=n=>(spellings.get(n)||names[n%12])+(Math.floor(n/12)-1)
  function update(){
   const full=answer.length===target.length
   const miss=full?answer.findIndex((n,k)=>n!==target[k]):-1
   if(full&&miss<0){
    round.correct=true
    draw()
    return
   }
   $('guideEntry').textContent=target.map((_,k)=>k<answer.length?label(answer[k]):'—').join('  ')
   $('guideUndo').disabled=$('guideReset').disabled=!answer.length
   keys.forEach(b=>b.disabled=!round.heard||full)
   const hint=$('guideHint')
   hint.replaceChildren()
   if(full){
    const distance=answer[miss]-target[miss]
    const steps=Math.abs(distance)
    const amount=steps===1?'a semitone':steps===2?'a whole step':steps===12?'an octave':steps+' semitones'
    hint.innerHTML=`<p class="guideNote">Note ${miss+1} is ${amount} too ${distance>0?'high':'low'}. Replay the phrase to check that interval.</p>
     <button id="guideRepair">Retry from note ${miss+1}</button>`
    $('guideRepair').onclick=()=>{
     answer.length=miss
     update()
     $('guidePlay').focus()
    }
   }
  }
  keys.forEach(b=>b.onclick=()=>{
   const midi=+b.dataset.guideKey
   answer.push(midi)
   update()
   playKey($('guidePiano').querySelector('[data-guide-key="'+midi+'"]'),midi)
  })
  $('guideUndo').onclick=()=>{answer.pop();update()}
  $('guideReset').onclick=()=>{answer.length=0;update()}
  update()
 }

 function play(index,button,single){
  const root=step<2?60:rounds[step-2].root
  const seq=examples[index][1]
  const cells=single===undefined?$('lessonGuide').querySelectorAll('[data-beat]'):[button]
  if(single!==undefined)pause()
  listen(single===undefined?seq:seq.split(' ')[single],root,button,step<2&&bass,cells)
 }
 function draw(focus='#guideTitle'){
  pause()
  const round=rounds[step-2]
  const index=round?round.target:step===0?0:comparison
  const [name,,explanation]=examples[index]
  const revealed=!round||round.correct
  const root=round?.root??60
  const tonic=names[root%12]
  const {events}=makeClip(examples[index][1],root,0,[1])
  const target=events.map(e=>e.pitches[0])
  const question=round?.correct?(recall?'Phrase matched':name):
   step===0?topic:step===1?compareTitle:
   recall?(step===2?'Play it from memory':'Transcribe in '+tonic):
   step===3&&secondRoot!==60?'Recognize it in '+tonic:
   chord?'Which pattern fits the clip?':'Which example matches?'
  const details=round?.correct?(step===3?task:explanation):
   step===0?(firstListen[id]||intro):step===1?(comparePrompts[id]||cue):
   recall?`Use the sustained ${tonic} as your reference. Play the ${{3:"three",5:"five",6:"six"}[target.length]} melody notes in the octave you hear.`:
   step===2?(chord?(canBass?'Sing the bass line, then listen again for the individual chord tones.':'Listen for the pitch that changes while the bass stays fixed.'):'Sing the phrase back before choosing an answer.'):
   secondRoot===60?'Listen again in C. Identify the pattern without the keyboard.':
   `The tonic is now ${tonic}. Listen for the intervals you heard in C.`
  $('lessonGuide').innerHTML=`
   <div class="slideSteps" aria-hidden="true">${captions.map((_,k)=>`<span class="${k<=step?'filled':''}"></span>`).join('')}</div>
   <div class="slideBody">
   <h3 id="guideTitle" tabindex="-1"><small>${step+1} / 4 · ${captions[step]}</small>${question}</h3>
   <p>${details}</p>
   ${step===1?`<div class="soundChoices">${examples.map(([label],k)=>`<button data-compare="${k}" aria-pressed="${index===k}">${icon('play',14)} ${label}</button>`).join('')}</div>`:''}
   ${+$('level').value?'':`<button id="guideUnmute">${icon('mute',16)} Sound is off · Unmute</button>`}
   <div class="slidePlayer">
    <button id="guidePlay">${icon('play',18)}${icon('stop',18)}<span>${round?'Play clip':step===1?'Replay':'Play example'}</span><span>Stop</span></button>
    ${canBass&&!round?`<label><input type="checkbox" id="guideBass" ${bass?'checked':''}>Bass only</label>`:''}
   </div>
   ${revealed?`${keyboard(root)}${sequence(events)}
    ${round?'':'<details class="listenTip"><summary>Listening tip</summary>'}<p class="guideNote" role="status"><b>${round?'Correct · '+name:name}</b> ${round&&step===2?'Replay the example and follow the highlighted keys.':explanation}</p>${round?'':'</details>'}`:
    recall?`${keyboard(root)}
     <div class="recallAnswer"><output id="guideEntry"></output><button id="guideUndo">Undo</button><button id="guideReset">Clear</button></div>
     <div id="guideHint" role="status"></div>`:
    `<div class="soundChoices">${examples.map(([label],k)=>`<button data-pick="${k}" ${round.heard?'':'disabled'}>${label}</button>`).join('')}</div>
     <div id="guideHint" role="status"></div>`}
   ${step===3&&round.correct?`<button id="guideApply">${icon('headphones',16)} ${applyOnKeys?'Play by ear':'Open song examples'}</button>`:''}
   ${round?.correct?`<button id="guideAnother">${icon('loop',16)} Try another</button>`:''}
   </div>
   <div class="slideActions">
    <button id="guideBack">${step?icon('prev',16)+' Back':'Exit'}</button>
    <button class="primary" id="guideNext" ${revealed?'':'disabled'}>${['Compare',recall?'Transcribe':'Test your ear',secondRoot===60?'Repeat':'Change key','Finish guide'][step]} ${icon(step===3?'check':'next',17)}</button>
   </div>`
  if($('guideUnmute'))$('guideUnmute').onclick=()=>{
   $('mute').click()
   $('guideUnmute').remove()
   $('guidePlay').focus()
  }
  if(midi)$('guidePiano').after(midi)
  const keys=$('lessonGuide').querySelectorAll('[data-guide-key]')
  if(!revealed&&recall)bindAnswer(round,target,keys)
  else keys.forEach(b=>b.onclick=()=>playKey(b,+b.dataset.guideKey))
  $('guidePlay').onclick=()=>{
   if(round&&!round.heard){
    round.heard=true
    keys.forEach(b=>b.disabled=false)
    $('lessonGuide').querySelectorAll('[data-pick]').forEach(b=>b.disabled=false)
   }
   play(index,$('guidePlay'))
  }
  if($('guideBass'))$('guideBass').onchange=()=>{
   bass=$('guideBass').checked
   pause()
   play(index,$('guidePlay'))
  }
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
   if(applyOnKeys){$('jumpPractice').click();$('melodyToggle').click()}
   else $('browseSongs').click()
  }
  if($('guideAnother'))$('guideAnother').onclick=()=>{
   round.answer=[]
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
    $('openQuiz').click()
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
 function suspend(){pause();disconnectMidi?.()}
 function onHidden(){if(document.hidden)suspend()}
 function closeGuide(){
  suspend()
  window.removeEventListener('pagehide',suspend)
  document.removeEventListener('visibilitychange',onHidden)
  dialog.removeEventListener('close',closeGuide)
 }
 show(title,'<section id="lessonGuide"></section>')
 window.addEventListener('pagehide',suspend)
 dialog.addEventListener('close',closeGuide)
 document.addEventListener('visibilitychange',onHidden)
 draw()
}
