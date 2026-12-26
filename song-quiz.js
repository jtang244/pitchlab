// Times are in seconds within the decoded catalog excerpts, including the
// end of the last chord. These are triad reductions of specific passages.
const songQuestions=[
 ['3-am-west-end','Ab','I vi V I',[3.71,6.4,7.74,9.1,11.5],'Listen for the minor turn after the first chord. V is brief before the tonic returns.'],
 ['3-am-west-end','Ab','vi V I',[6.4,7.74,9.1,11.5],'The first root falls a step. The next leap resolves the dominant to home.'],
 ['a-small-town-on-pluto-1','G','I ♭VII I',[4.15,6.82,9.49,12.12],'The second root is a whole step below the first. Both chords have a major third.'],
 ['a-small-town-on-pluto-1','F','I II I',[12.15,14.82,17.49,20.12],'Taking F as home, the chord a step above it is major. Its third gives this phrase a raised fourth.'],
 ['americana-1','E','I IV I',[.15,3.64,7.33,10.13],'Match the guitar bass as it rises a fourth and returns. Listen for the note that both chords share.'],
 ['bouncing','C','I V I',[0,3.99,7.99,11.95],'Listen for the bass leap to scale degree five. The opening and closing major chords match.'],
 ['bouncing','G','I IV I',[3.99,7.99,11.99,15.95],'Use G as the reference. The middle root is a fourth above it and the last chord returns to G.'],
 ['drama','Abm','i ♭VII ♭VI i',[15.4,17.48,19.56,21.65,23.65],'The first three roots walk down in whole steps before the leap back into minor.'],
 ['funshine','D','I V I',[2.4,3.67,5.52,6.18],'Listen for the short change to the dominant underneath the moving melody.'],
 ['happy-whistling-ukulele','C','I IV I V',[2.87,4.72,6.57,8.42,10.2],'Follow the accompaniment. The tonic returns in position three before the dominant.'],
 ['happy-whistling-ukulele','C','I V I',[21.39,23.24,25.09,26.84],'Sing the first root and keep it in mind through the middle chord. The last chord returns to the first.'],
 ['happy-whistling-ukulele','C','I IV I',[25.09,26.94,28.79,30.53],'The middle chord moves to IV. Listen for its third resolving down to the fifth of the tonic.'],
 ['happy-dance-2','Am','V i V',[7.99,11.99,15.99,19.95],'Listen for the raised leading tone in the E chord pulling into A minor.'],
 ['hippety-hop','F#m','i ♭VII ♭VI V',[27.7,28.46,29.41,30.35,31.22],'Two major chords a whole step apart lead to the dominant by a half step.'],
 ['jams','Em','i IV i',[3.07,4.33,5.59,6.82],'The minor tonic gives way to major IV. The raised sixth is the third of that middle chord.'],
 ['relaxing-ballad','F','I IV V I',[5.38,6.71,8.04,9.37,10.61],'IV and V climb by a step before V resolves. The final tonic sounds like the first chord.'],
 ['relaxing-ballad','F','IV V I',[17.3,18.62,19.95,21.15],'Listen for the rising whole step and the cadence to home.'],
 ['punk','F#','I ♭III I',[6.09,10.08,14.08,17.86],'Follow the distorted guitar as the root jumps up a minor third and comes back.'],
 ['uranus-1','Ab','I ii I',[.44,1.81,3.17,4.45],'Hear the major tonic shift up a whole step and back. The middle chord has a darker quality.'],
 ['venus-2','Abm','i ♭VI ♭VII v',[10.65,13.49,16.31,19.12,20.18],'The middle roots climb a whole step before the minor dominant.'],
 ['venus-2','B','IV V iii vi',[13.49,16.31,19.12,20.53,22.45],'The bass drops a minor third from V to iii and then jumps to vi. Listen for the short iii.'],
 ['advertime','C','I vi IV V',[7.17,11.16,15.16,19.16,23.09],'The second chord turns minor. The final pair of major chords rises by a whole step.'],
 ['motions','C','vi IV I V',[7.12,8.62,11.12,12.62,15.08],'The first change comes early. Hold the minor chord’s root while the bass drops to IV, then listen for the two major chords I and V.'],
 ['motions','C','I V vi IV',[11.12,12.62,15.12,16.62,19.08],'After V, the bass rises one step to minor vi. The last chord shares two notes with vi.'],
 ['motions','C','IV I V vi',[16.62,19.12,20.62,23.12,24.58],'The first three chords are major. The only minor chord arrives when V rises to vi.'],
 ['advertime','C','I vi IV',[7.16,11.16,15.16,19.1],'The guitar holds each harmony for four seconds. Listen for the two shared notes between I and vi, then the new low note under IV.'],
 ['advertime','C','vi IV V I',[11.16,15.16,19.16,23.16,26.96],'Start on a minor chord. The next two roots rise a whole step from IV to V before the return home.'],
 ['advertime','C','IV V I',[15.16,19.16,23.16,27.06],'Follow the rise from IV to V. The last chord is the major tonic, where the phrase settles.'],
 ['and-just-like-that','C','I vi IV I',[7.24,11.11,13.04,14.98,18.8],'The first chord lasts twice as long as the middle two. The sixth degree supports the minor chord, then IV leads directly home.'],
 ['and-just-like-that','C','vi IV I',[11.11,13.04,14.98,18.8],'The opening minor triad shares two notes with IV. The bass then moves from IV back to I without a V chord.'],
 ['ukulele-song','C','IV iv I',[6.35,9.02,11.68,14.29],'The first two chords have the same root. Listen for the major third dropping a half step to minor, then another half step into the fifth of I.'],
 ['ukulele-song','C','I iii IV iv',[1.02,3.69,6.35,9.02,11.6],'The bass climbs from 1 to 3 to 4. The last change is inside the chord, where the third drops over the same bass.'],
 ['ukulele-song','C','iii IV V I',[14.35,17.02,19.69,22.35,24.96],'Listen for three rising roots, 3, 4 and 5. Only the first chord is minor. The last change resolves V to I.'],
 ['favorite','C','IV V vi',[1.41,5.91,6.67,9.85],'The middle chord is short. Its root is a whole step above IV and a whole step below the minor landing on vi.'],
 ['favorite','C','vi V I IV',[6.67,9.91,10.72,11.58,15.6],'The opening minor chord lasts longer than either of the next two. Listen for the brief V to I before the longer IV.'],
 ['love-love-love','F','I V vi IV',[.68,2.46,4.85,6.94,8.99],'Follow the low synth. It jumps to V, then climbs one whole step to the only minor chord before dropping to IV.'],
 ['love-love-love','F','IV I V vi',[6.94,9.03,11.1,13.2,15.24],'The tonic is the second chord. Listen for V moving up to the minor sixth degree at the end.'],
 ['love-love-love','F','V vi IV I',[11.1,13.2,15.29,17.4,19.42],'The first change takes V to vi. The last two chords sound more settled as IV returns to I.'],
 ['fireworks','Am','iv ♭VI i ♭VII',[6.65,10.75,14.85,18.96,23.01],'The chords alternate minor and major. The tonic comes third, followed by a major chord one whole step below it.'],
 ['fireworks','Am','iv ♭VI ♭VII i',[23.06,27.16,29.21,31.26,35.18],'The two shorter major chords climb in whole steps into the final minor tonic.'],
 ['fireworks','Am','i ♭VII iv',[14.85,18.96,23.06,27.08],'Listen for a whole step down out of minor, then a leap to another minor chord.'],
 ['arpent','C','I ♭III ♭VI V',[7,9,11,13,14.98],'The bass jumps up a minor third, then a fourth. The last root drops only a half step from flat six to five.'],
 ['arpent','C','♭III ♭VI V I',[9,11,13,15,16.94],'The middle change falls a half step. The major dominant then pulls back to the tonic.'],
 ['day-dreams','A','♭II I ♭III',[3.18,6.87,10.56,14.2],'Hear the first root fall just a half step to the tonic. The third root is a minor third above it. All three triads are major.'],
 ['day-dreams','A','I ♭III ii ♭II',[6.87,10.56,14.25,17.94,21.57],'The bass jumps up a minor third, then falls by two half steps. The first of those steps lands on a minor chord.'],
 ['be-chillin','Ab','IV I V vi',[7.07,8.99,9.96,10.92,12.8],'The tonic and dominant pass quickly between two longer chords. The bass rises a whole step into the minor ending.'],
 ['house-of-the-rising-sun','C','I ii IV',[8.39,9.98,11.59,13.1],'Follow the accompaniment under the voice. The first root rises one step to minor ii, then jumps a minor third to IV.'],
 ['retro-synths','Em','i ♭III ♭VII',[6.99,10.99,12.99,14.97],'The first root lasts four seconds. The synth then rises a minor third, followed by a leap to the flat seventh.']
].map(([id,key,sequence,times,tip])=>({
 id,key,symbols:sequence.split(' '),times,tip,track:catalog.findIndex(c=>c.id===id)
}))


;(()=>{
 const intervals={I:0,i:0,'♭II':1,ii:2,II:2,'♭III':3,iii:4,IV:5,iv:5,V:7,v:7,'♭VI':8,vi:9,'♭VII':10}
 const tonic=q=>q.tonic??names.indexOf(q.key.replace('m','').replace('b','♭').replace('#','♯'))
 const shuffle=values=>{
  const copy=values.slice()
  for(let i=copy.length-1;i>0;i--){
   const k=Math.floor(Math.random()*(i+1))
   ;[copy[i],copy[k]]=[copy[k],copy[i]]
  }
  return copy
 }
 function chord(symbol,pc){
  const minor=symbol===symbol.toLowerCase()
  const degree=intervals[symbol]
  const pitch=(pc+degree)%12
  const letters='CDEFGAB',natural=[0,2,4,5,7,9,11]
  const index=(letters.indexOf(names[pc][0])+[0,1,1,2,2,3,0,4,5,5,6][degree])%7
  const accidental=(pitch-natural[index]+18)%12-6
  const name=letters[index]+(accidental<0?'♭':'♯').repeat(Math.abs(accidental))+(minor?'m':'')
  const root=48+pitch
  return {symbol,name,notes:[root-12,root,root+(minor?3:4),root+7]}
 }
 function steps(q,seq,pc){
  return q.events?q.events(seq,pc):seq.map(s=>chord(s,pc))
 }
 let focus
 function choices(q){
  if(q.variants)return shuffle(q.variants.map(v=>v.symbols))
  const pool=q.key.endsWith('m')?['i','♭III','iv','V','♭VI','♭VII']:['I','ii','iii','IV','V','vi']
  const original=q.symbols
  // Sometimes test order with the very same chords. Otherwise change
  // the same position in both alternatives so majority voting won't work.
  const positions=shuffle(original.map((_,i)=>i+1).slice(0,-1))
  if(positions.length===3&&new Set(original).size===4&&Math.random()<.5){
   return shuffle([original,...[1,2].map(shift=>{
    const copy=original.slice()
    positions.forEach((n,i)=>copy[n]=original[positions[(i+shift)%3]])
    return copy
   })])
  }
  const i=positions[0]
  const alternatives=shuffle(pool.filter(v=>!original.includes(v)))
  return shuffle([original,...alternatives.slice(0,2).map(v=>{
   const copy=original.slice()
   copy[i]=v
   return copy
  })])
 }
 // Deal different songs within a set and work through the full bank before reshuffling.
 let remaining=[],queue=[],keyMode='song',keyQueue=[],current,history=[],session=0
 const shuffleSet=(first)=>{
  const set=first?[first]:[]
  while(set.length<5){
   if(!remaining.length)remaining=shuffle(songQuestions)
   let n=remaining.findIndex(q=>!set.some(x=>x.id===q.id))
   if(n<0){
    remaining.push(...shuffle(songQuestions))
    n=remaining.findIndex(q=>!set.some(x=>x.id===q.id))
   }
   set.push(...remaining.splice(n,1))
  }
  return set
 }
 let voices=[],frame,playingButton,decoded,volume=.82
 const pianoBus=ctx.createGain()
 pianoBus.connect(master);pianoBus.gain.value=volume
 function silence(){
  cancelAnimationFrame(frame)
  for(const s of voices){s.onended=null;s.stop()}
  voices=[]
  if(playingButton){
   playingButton.classList.remove('now')
   playingButton.removeAttribute('aria-pressed')
   if(playingButton.dataset.idle)playingButton.innerHTML=playingButton.dataset.idle
   playingButton=null
  }
  document.querySelectorAll('#songQuiz .now').forEach(el=>el.classList.remove('now'))
  if($('sqHead'))$('sqHead').style.left='0%'
 }
 function play(button,layer,first=0,last=current.q.symbols.length){
  const toggle=playingButton===button
  silence()
  if(toggle||!decoded)return
  ctx.resume()
  const {q,rate,pc,pick,options}=current
  const {times,symbols}=q
  const start=ctx.currentTime+.07,offset=times[first],end=times[last]
  const duration=(end-offset)/rate
  const notes=layer==='guess'?options[pick]:symbols
  if(layer==='mix'||layer==='song'){
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   src.buffer=decoded;src.playbackRate.value=rate
   const level=layer==='mix'?.76:1
   gain.gain.setValueAtTime(0,start)
   gain.gain.linearRampToValueAtTime(level,start+.008)
   gain.gain.setValueAtTime(level,start+duration-.04)
   gain.gain.linearRampToValueAtTime(0,start+duration)
   src.connect(gain).connect(master)
   src.start(start,offset,end-offset);voices.push(src)
  }
  if(layer!=='song'){
   const guide=steps(q,notes,pc)
   for(let i=first;i<last;i++){
    const at=start+(times[i]-offset)/rate
    const length=(times[i+1]-times[i])/rate
    const voicing=guide[i].notes
    const pitches=layer==='bass'?[Math.min(...voicing)]:voicing
    pitches.forEach((midi,n)=>{
     pianoNote(midi,at,length-.015,n===0?.16:.21,voices,pianoBus)
    })
   }
  }
  playingButton=button
  button.classList.add('now');button.setAttribute('aria-pressed','true')
  if(button.dataset.layer){
   button.dataset.idle=button.innerHTML
   button.innerHTML=icon('stop',14)+({song:'Stop song',mix:'Stop mix',piano:'Stop piano',bass:'Stop guide',guess:'Stop choice'})[layer]
  }
  const cells=[...document.querySelectorAll('#sqChords button')]
  const tick=()=>{
   const t=(ctx.currentTime-start)*rate+offset
   if(t>=end){silence();return}
   $('sqHead').style.left=100*(Math.max(t,offset)-times[0])/(times.at(-1)-times[0])+'%'
   cells.forEach((el,i)=>el.classList.toggle('now',layer!=='guess'&&t>=times[i]&&t<times[i+1]))
   frame=requestAnimationFrame(tick)
  }
  tick()
 }
 function wave(){
  const {times}=current.q,canvas=$('sqWave'),pen=canvas.getContext('2d')
  const x=decoded.getChannelData(0),from=Math.round(times[0]*decoded.sampleRate)
  const step=Math.floor((times.at(-1)-times[0])*decoded.sampleRate/144)
  const bars=Array.from({length:144},(_,i)=>{
   let energy=0
   for(let j=0;j<step;j+=8)energy+=x[from+i*step+j]**2
   return Math.sqrt(energy/step)
  })
  const max=Math.max(...bars)
  pen.fillStyle='#f8f3e9'
  bars.forEach((b,i)=>{const h=Math.max(2,39*b/max);pen.fillRect(i*6,41-h,4,h*2)})
 }
 function bindPlayback(){
  document.querySelectorAll('#songQuiz [data-layer]').forEach(button=>{
   button.onclick=()=>play(button,button.dataset.layer)
  })
 }
 function answer(index){
  if(current.pick!==undefined||!decoded)return
  silence()
  const {q,options,pc,rate}=current
  current.pick=index
  const ok=options[index]===q.symbols
  history.push({q,ok,pc})
  let record={right:0,played:0}
  try{
   record=JSON.parse(localStorage.pitchlabSongs||'null')||record
   record.right+=Number(ok);record.played++
   localStorage.pitchlabSongs=JSON.stringify(record)
  }catch{}
  if(focus)saveLessonScore(focus.index,ok)
  const cells=steps(q,q.symbols,pc)
  const diff=options[index].findIndex((s,k)=>s!==q.symbols[k])
  const correction=ok?'':`At ${((q.times[diff]-q.times[0])/rate).toFixed(1)}s, you chose ${steps(q,options[index],pc)[diff].name}. Listen for ${diff?cells[diff-1].name+' → ':''}${cells[diff].name}. `
  $('sqScore').textContent=history.filter(x=>x.ok).length+' correct'
  $('sqKey').parentElement.textContent=names[pc]+' reference'
  if(!focus){
   $('sqListen').insertAdjacentHTML('afterend',`<button class="pill" id="sqBass" data-layer="bass" aria-describedby="sqBassHint">${icon('play',14)} Piano bass guide</button>`)
   $('sqListen').parentElement.insertAdjacentHTML('beforeend','<small id="sqBassHint">Hum the lowest note of each piano chord, then compare with Song only.</small>')
  }
  $('sqPanel').innerHTML=`
   <h3 role="status" class="${ok?'sqRight':'sqMiss'}">${ok?'Correct':'Listen again'} · ${q.melody?q.answerLabel:chordLine(cells)}</h3>
   <div id="sqChords" class="chordStrip">${cells.map((c,i)=>`<button title="Replay this chord" data-step="${i}"><strong>${c.name}</strong><small>${c.symbol}</small><time>${((q.times[i]-q.times[0])/rate).toFixed(1)}s</time></button>`).join('')}</div>
   <div class="sqPlays">
   <button class="primary" data-layer="mix">${icon('play',14)} ${q.mix?'Mix':'Song'} + piano</button>
   <button class="pill" data-layer="piano">Piano only</button>
   ${ok?'':'<button class="pill" data-layer="guess">Your choice</button>'}
   </div>
   <label class="sqVolume">Piano volume <input type="range" id="sqVolume" min="0" max="140" value="${Math.round(volume*100)}"></label>
   <p>${correction}${q.tip}</p>
   <div class="sqPlays sqJoins"><b>Replay a change</b>${cells.slice(1).map((v,i)=>`<button class="pill ${i+1===diff?'sqFix':''}" data-transition="${i}">${q.melody?cells[i].name:chordPair(cells[i])} → ${q.melody?v.name:chordPair(v)}</button>`).join('')}</div>
   <div class="sqFoot"><small>Tap a chord to replay it with the song.</small><button class="primary" id="sqNext">${queue.length?'Next song':'See results'} ${icon('next',16)}</button></div>`
  $('sqVolume').oninput=e=>{
   volume=Number(e.target.value)/100
   pianoBus.gain.setTargetAtTime(volume,ctx.currentTime,.015)
  }
  bindPlayback()
  document.querySelectorAll('#sqChords button').forEach((b,i)=>b.onclick=()=>play(b,'mix',i,i+1))
  document.querySelectorAll('[data-transition]').forEach((b,i)=>b.onclick=()=>play(b,'mix',i,i+2))
  $('sqNext').onclick=()=>queue.length?ask(queue.shift()):finish()
  dialog.scrollTop=0
  play(document.querySelector('#songQuiz [data-layer="mix"]'),'mix')
 }
 function setKey(){
  const {q}=current
  const base=tonic(q)
  current.pc=keyMode==='song'?base:keyMode==='all'?drawKey(keyQueue):Number(keyMode)
  current.rate=2**((((current.pc-base+18)%12)-6)/12)
 }
 function question(){
  silence()
  const {q,pc,options,rate}=current
  const song=catalog[q.track]
  function option(seq){
   if(!q.variants)return seq.map(v=>`<span class="romanPair"><small>${v}</small>${chord(v,pc).name}</span>`).join('')
   const label=q.variants.find(v=>v.symbols===seq).label
   const pattern=q.melody?steps(q,seq,pc).map(n=>n.symbol).join(' – '):chordLine(steps(q,seq,pc))
   return `<span class="sqVariant"><b>${label}</b>${label===pattern?'':'<small>'+pattern+'</small>'}</span>`
  }
  $('sqBody').innerHTML=`
   <div class="sqBar"><b>Clip ${history.length+1} / ${history.length+1+queue.length}</b><span id="sqScore">${history.filter(x=>x.ok).length} correct</span>${quizKeyMenu('sqKey',keyMode,true)}</div>
   <div class="sqDeck"><canvas id="sqCover" width="180" height="180" aria-hidden="true"></canvas>
    <div><strong>${song.title}</strong><span>${song.artist} · ${q.mix?'Lesson mix':'Recording'}</span>
    <div class="sqWave"><canvas id="sqWave" width="864" height="82" aria-hidden="true"></canvas><i id="sqHead"></i></div></div>
    <div class="sqControls"><button id="sqListen" class="pill" data-layer="song">${icon('play',14)} ${q.mix?'Mix only':'Song only'}</button>
    <span>${names[pc]}${q.variants?' reference':q.key.endsWith('m')?' minor':' major'} · ${((q.times.at(-1)-q.times[0])/rate).toFixed(1)}s${rate===1?'':' · transposed'}</span></div>
   </div>
   <div id="sqPanel">
    <h3>${q.focus||"Which progression did you hear?"}</h3>
    <p>${q.mix?'Which example did you hear? This mix uses the song’s drums with a new '+(q.melody?'melody.':'chord part.'):q.variants?'Which lesson example matches the original recording?':'Choose the closest match.'}</p>
    <div class="sqChoices">${options.map((seq,i)=>`<button data-seq="${i}">${option(seq)}</button>`).join('')}</div>
    <small>Listen again with piano after you answer.</small>
   </div>`
  art($('sqCover'),q.track);wave()
  $('sqKey').onchange=e=>{keyMode=e.target.value;setKey();question()}
  bindPlayback()
  document.querySelectorAll('[data-seq]').forEach((el,i)=>el.onclick=()=>answer(i))
  dialog.scrollTop=0
  play($('sqListen'),'song')
 }
 async function ask(q){
  silence();ctx.resume()
  const id=++session
  decoded=null
  current={q,options:choices(q)}
  setKey()
  $('sqBody').innerHTML='<p role="status">Loading the recording…</p>'
  try{
   const pack=await getAudio(q.track)
   if(session!==id)return
   const [audio]=await Promise.all([q.mix?renderLessonMix(q,pack):decode64(pack.audio),pianoReady])
   if(id!==session||!dialog.open)return
   if(audio.duration<q.times.at(-1))throw Error('Short recording')
   decoded=audio
   question()
  }catch(error){
   if(id!==session)return
   $('sqBody').innerHTML='<p>Couldn’t load this recording. Check your connection and try again.</p><button id="sqRetry" class="primary">Try again</button>'
   $('sqRetry').onclick=()=>ask(q)
  }
 }
 function finish(){
  silence()
  const misses=history.filter(x=>!x.ok).map(x=>x.q)
  $('sqBody').innerHTML=`<h3>${history.length-misses.length} of ${history.length} correct</h3>
   ${history.map(({q,ok,pc})=>`<p class="sqResult"><strong>${catalog[q.track].title}</strong> ${ok?'Correct':'Review'} · ${q.melody?q.answerLabel:chordLine(steps(q,q.symbols,pc))}</p>`).join('')}
   <div class="sqPlays">${misses.length?'<button class="primary" id="sqRetry">Retry missed clips</button>':''}<button class="pill" id="sqAgain">${focus?'Practice this lesson again':'Five more songs'}</button></div>`
  if(misses.length)$('sqRetry').onclick=()=>{history=[];queue=shuffle(misses);ask(queue.shift())}
  $('sqAgain').onclick=()=>{history=[];queue=focus?lessonSongSet(focus):shuffleSet();ask(queue.shift())}
 }
 function open(trackIndex,course){
  focus=course
  show(focus?'Lesson song quiz':'Song quiz','<section id="songQuiz"><div id="sqBody"></div></section>')
  history=[]
  const selected=shuffle(songQuestions.filter(q=>q.track===trackIndex))[0]
  queue=focus?lessonSongSet(focus,trackIndex):shuffleSet(selected)
  dialog.addEventListener('close',()=>{
   session++;silence();decoded=null
   $('songQuiz')?.remove()
  },{once:true})
  ask(queue.shift())
 }
 $('songQuizStart').onclick=()=>open()
 document.addEventListener('startSongQuiz',event=>open(event.detail?.track,event.detail?.course))
})()

