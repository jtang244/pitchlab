// Ten contrasting recordings per lesson. An excerpt is a listening reference.
// The piano comparisons below it play the exact lesson examples in its reference key.
const songSets=[
 [2,0,10,1,6,13,17],[1,0,3,5,10,4,13],[6,4,9,17,2,12,13],
 [10,1,7,15,5,18,9],[1,10,6,11,15,18,7],[0,2,3,12,8,14,17],[6,0,12,3,16,17,2],
 [18,1,9,4,5,13,10],[1,5,13,2,0,18,9],[2,4,9,6,5,0,17],[0,3,8,12,16,2,19],
 [1,13,10,18,7,9,5],[5,15,7,1,10,13,4],[1,5,18,7,11,10,13],[10,5,1,13,15,9,18],[7,6,15,1,10,11,4],
 [19,17,12,0,2,3,8],[10,15,6,7,4,1,18],[7,15,1,10,13,9,18],[6,12,0,17,16,8,3],
 [13,6,7,5,1,10,18],[18,15,1,10,5,9,13],[1,5,2,4,9,0,7],[0,18,13,2,9,5,6],
 [4,9,2,1,5,6,17],[5,4,9,1,2,7,18],[6,4,17,9,13,19,0],[10,12,11,16,15,5,3],
 [6,4,19,13,9,0,17],[6,13,18,0,9,4,7],[4,0,6,9,2,17,19]
]
// Additional examples from Rock Montage, Power Pop, Interstellar Pop Songs and FreePD.
const additionalSongs=[
 [25,47,33],[20,44,23],[48,32,50],
 [22,45,51],[22,25,40],[36,33,28],[42,31,37],
 [25,30,32],[44,25,20],[32,44,51],[35,28,34],
 [26,23,49],[22,47,34],[49,38,41],[24,27,37],[31,43,39],
 [36,33,28],[22,20,40],[22,41,39],[42,31,43],
 [44,23,28],[30,34,35],[35,33,38],[44,50,51],
 [51,44,20],[51,28,45],[44,35,32],[26,47,46],
 [37,35,45],[43,34,31],[51,44,21]
]
// Minor harmony, bass motion and modal lines use contrasting listening references.
songSets.push(
 [2,0,6,16,17,19,28,31,36,44],[6,2,0,12,16,17,28,31,38,45],
 [0,2,17,19,3,28,36,42,46,51],[16,6,8,2,0,12,28,33,36,44],
 [2,6,0,4,17,19,28,36,45,48],[4,1,6,10,12,17,23,32,35,48],
 [1,5,9,13,18,20,25,30,32,44],[9,1,4,6,15,18,25,30,34,44],
 [0,2,6,12,16,19,28,31,36,42],[17,0,2,3,6,19,28,36,39,45],
 [6,0,12,17,19,28,31,35,42,43],[10,1,7,9,11,18,22,25,40,51]
)
additionalSongs.forEach((extra,i)=>songSets[i].push(...extra))
function lessonRecords(i,title,task,choices,listen,pause,course){
 const list=songSets[i],box=$('songExamples'),storage='pitchlabCC0-'+i
 let heard=[]
 try{
  const saved=JSON.parse(localStorage.getItem(storage)||'[]')
  heard=list.map(k=>catalog[k].id).filter(id=>saved.includes(id))
 }catch{}
 function renderList(){
  box.innerHTML=`<div class="recordHeading"><h2>Song examples</h2><span>${heard.length} / ${list.length} studied</span></div>
  <p>Loop a CC0 recording, check the notes with piano, then compare the lesson patterns in the same key.</p>
  <div class="songRows">${list.map((k,j)=>{
   const c=catalog[k]
   return `<button data-record="${j}"><b>${icon('play',13)}</b><span>${c.title}<small>${c.artist}</small></span><em>${names[c.root%12]} ${c.minor?'minor':'major'} · 7.8s</em>${heard.includes(c.id)?icon('check',18):icon('chevron',16)}</button>`
  }).join('')}</div>`
  box.querySelectorAll('[data-record]').forEach((btn,j)=>btn.onclick=()=>openRecord(j))
 }
 function openRecord(j){
  const k=list[j],song=catalog[k],id=song.id,root=rootMidi(song.root%12)
  const rootName=names[song.root%12]
  const notes=song.guide.map((n,a)=>`<button data-guide="${a}" aria-label="Play ${names[n.pc]} at ${n.at.toFixed(1)} seconds">${names[n.pc]}<small>${n.at.toFixed(1)}s</small></button>`).join('')
  show(song.title,`<div id="stream" data-track="${id}">
   <div class="streamTop"><span>${song.artist} · ${rootName} ${song.minor?'minor':'major'} reference</span>
   <a target="_blank" rel="noopener" href="${song.source}">CC0 source ↗</a></div>
   <div class="loopDeck">
    <canvas id="loopArt" width="180" height="180" aria-hidden="true"></canvas>
    <div class="loopMeter"><div><span id="loopState" role="status">Loading recording…</span><time id="elapsed"></time></div>
    <canvas id="loopWave" width="960" height="86" aria-hidden="true"></canvas></div>
    <div class="loopButtons"><button id="playPassage" class="primary" disabled>Play loop</button>
    <button id="guide" class="pill" aria-pressed="false" disabled>Add piano</button>
    <button id="excerpt" class="pill" disabled>Longer clip</button></div>
   </div>
   <div id="partsRow" class="partsRow" aria-label="Solo a part"></div>
   <p>${song.cue}</p>
   <div class="guideLine">${notes}</div>
   <small>Suggested notes for the loop. Tap a note to hear it.</small>
   <div class="compareLesson"><b>${title}</b><p>${task}</p>
   <div class="partsRow">${choices.map(([label],n)=>`<button class="pill" data-compare="${n}">${icon('play',12)}${label}</button>`).join('')}</div>
   <small>Piano examples on ${rootName} for comparison. The recording may use a different pattern.</small></div>
   <details class="playAlong"><summary>Play along on piano</summary>
   <div class="streamControls"><label>Try a <select aria-label="Chord type" id="voicing"><option>Single note</option><option>Major</option><option>Minor</option><option>Major 7</option><option>Minor 7</option><option>Dominant 7</option><option>Sus2</option><option>Sus4</option><option>Add9</option><option>Major 6</option><option>Augmented</option><option>Diminished</option><option>Half-diminished 7</option></select></label><span id="played"></span></div>
   <div id="keys"></div></details>
   <div class="recordNav"><button class="pill" id="prevSong" aria-label="Previous song">${icon('prev',16)}</button><strong>${j+1} / ${list.length}</strong><button class="pill" id="nextSong">Next song ${icon('next',16)}</button><button class="pill" id="studied"></button></div>
   <div class="sqLinks">${lessonSongSet(course,k,true)?'<button class="pill" id="quizRecording">Quiz this song</button>':''}
   <button id="backSongs">← Lesson recordings</button></div></div>`)
  const panel=$('stream'),wave=$('loopWave'),paint=wave.getContext('2d')
  const bars=[],cells=[...panel.querySelectorAll('[data-guide]')]
  art($('loopArt'),k)
  let full,parts=[],part=-1,playing='',start=0,length=7.8,guide=false
  let frame,timer,cycle=0,voices=[],sources=[],disposed=false
  function draw(t){
   paint.clearRect(0,0,wave.width,wave.height)
   bars.forEach((v,a)=>{
    paint.fillStyle=a/bars.length<t/length?'#ff5834':'#fffaed'
    paint.fillRect(a*10,43-v,6,v*2)
   })
   $('elapsed').textContent=t.toFixed(1)+' / '+length.toFixed(1)+'s'
   cells.forEach((cell,n)=>cell.classList.toggle('active',playing==='loop'&&t>=song.guide[n].at&&t<(song.guide[n+1]?.at??length)))
  }
  function progress(){
   draw(Math.max(0,ctx.currentTime-start)%length)
   frame=requestAnimationFrame(progress)
  }
  function halt(){
   cancelAnimationFrame(frame);clearInterval(timer)
   sources.forEach(s=>{s.onended=null;s.stop()});sources=[]
   playing='';length=7.8
   $('playPassage').innerHTML=icon('play',15)+'Play loop'
   $('excerpt').textContent='Longer clip'
   $('loopState').textContent='Practice loop'
   draw(0)
  }
  function schedule(){
   // Schedule the next pass on the audio clock, independent of animation frames.
   const elapsed=ctx.currentTime-start
   cycle=Math.max(cycle,Math.floor(elapsed/length))
   while(cycle*length<elapsed+.35){
    sources=sources.filter(s=>s===sources[0]||s.endTime>ctx.currentTime)
    for(const [i,n] of song.guide.entries()){
     const when=start+cycle*length+n.at
     if(when<ctx.currentTime-.05)continue
     const duration=Math.min(.95,(song.guide[i+1]?.at??length)-n.at)
     const v=[]
     pianoNote(rootMidi(n.pc),when,duration,.35,v)
     for(const s of v){s.endTime=when+duration;sources.push(s)}
    }
    cycle++
   }
  }
  function play(mode,switching=false){
   const keep=switching&&playing==='loop'
   const previous=keep?sources.shift():null
   const clock=keep?start:ctx.currentTime+.065
   if(keep)cancelAnimationFrame(frame)
   else {
   pause();halt();ctx.resume()
   }
   playing=mode
   const loop=mode==='loop',src=ctx.createBufferSource()
   src.buffer=loop&&part>=0?parts[part]:full
   length=loop?7.8:full.duration
   const from=loop&&part===-1?song.time:0
   const gain=ctx.createGain()
   gain.gain.value=loop&&part>=0?soloLevel(src.buffer):.91
   src.connect(gain).connect(master)
   src.loop=loop;src.loopStart=from;src.loopEnd=from+length
   start=clock
   if(keep){
    const when=Math.max(clock,ctx.currentTime+.018)
    previous.onended=null
    previous.fade.gain.setTargetAtTime(0,when,.006)
    previous.stop(when+.045)
    const level=gain.gain.value
    gain.gain.value=0;gain.gain.setTargetAtTime(level,when,.006)
    src.start(when,from+(when-clock)%length)
   }else src.start(start,from)
   src.fade=gain;src.onended=halt;sources.unshift(src)
   if(loop&&guide&&!keep){cycle=0;schedule();timer=setInterval(schedule,200)}
   if(loop)$('playPassage').innerHTML=icon('stop',15)+'Stop loop'
   else $('excerpt').textContent='Stop clip'
   $('loopState').textContent=loop?(part<0?'Full mix':partNames[part])+(guide?' + guide':''):'Longer clip'
   const samples=src.buffer.getChannelData(0),width=Math.floor(length*src.buffer.sampleRate/96)
   bars.length=0
   for(let a=0;a<96;a++){
    let sum=0
    for(let b=0;b<width;b+=8)sum+=(samples[Math.floor(from*src.buffer.sampleRate)+a*width+b]||0)**2
    bars.push(Math.sqrt(sum/width))
   }
   const peak=Math.max(...bars,.0001)
   bars.forEach((v,a)=>bars[a]=Math.max(2,41*v/peak))
   progress()
  }
  $('playPassage').onclick=()=>playing==='loop'?halt():play('loop')
  $('excerpt').onclick=()=>playing==='clip'?halt():play('clip')
  $('guide').onclick=()=>{
   guide=!guide
   $('guide').setAttribute('aria-pressed',guide)
   $('guide').textContent=guide?'Remove piano':'Add piano'
   play('loop')
  }
  cells.forEach((btn,n)=>btn.onclick=()=>{
   ctx.resume();stopNotes()
   pianoNote(rootMidi(song.guide[n].pc),ctx.currentTime+.01,1.2,.34,voices)
  })
  panel.querySelectorAll('[data-compare]').forEach((btn,n)=>btn.onclick=()=>{
   if(playing)halt()
   stopNotes()
   listen(choices[n][1],root,btn)
  })
  async function load(){
   ctx.resume()
   try{
    const data=await getAudio(k)
    if(disposed)return
    const [audio,...stems]=await Promise.all([data.audio,...data.stems].map(decode64))
    if(disposed)return
    full=audio;parts=stems
    for(const n of [-1,1,3,4,5,0,2]){
     if(n>=0&&partLevel(parts[n])<.003)continue
     const btn=document.createElement('button')
     btn.className='pill';btn.textContent=n===-1?'Full mix':partNames[n]
     btn.setAttribute('aria-pressed',n===part)
     btn.onclick=()=>{
      part=n
      for(const b of $('partsRow').children)b.setAttribute('aria-pressed',btn===b)
      play('loop',true)
     }
     $('partsRow').append(btn)
    }
    for(const name of ['playPassage','guide','excerpt'])$(name).disabled=false
    if(ctx.state==='running'&&!panel.querySelector('.sounding'))play('loop')
    else halt()
   }catch{
    if(disposed)return
    $('loopState').textContent='Audio unavailable'
    $('playPassage').disabled=false;$('playPassage').textContent='Retry'
    $('playPassage').onclick=()=>{cleanup();openRecord(j)}
   }
  }
 const stopNotes=()=>{voices.forEach(v=>v.stop());voices=[]}
 names.forEach((note,i)=>{
  const el=document.createElement('button')
  el.textContent=note;el.className='pill'
  el.onclick=()=>{
   ctx.resume();stopNotes()
   const type=$('voicing').selectedIndex,now=ctx.currentTime
   $('played').textContent=note+['','maj','m','maj7','m7','7','sus2','sus4','add9','6','aug','dim','ø7'][type]
   for(const n of [[0],[0,4,7],[0,3,7],[0,4,7,11],[0,3,7,10],[0,4,7,10],[0,2,7],[0,5,7],[0,4,7,14],[0,4,7,9],[0,4,8],[0,3,6],[0,3,6,10]][type]){
    if(pianoNote(48+i+n,now+.015,1.7,.23,voices))continue
    const v=ctx.createOscillator(),g=ctx.createGain()
    v.type='triangle';v.frequency.value=440*2**((i+n-21)/12)
    g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.14,now+.015);g.gain.exponentialRampToValueAtTime(.0001,now+1.6)
    v.connect(g).connect(master);v.start();v.stop(now+1.65);voices.push(v)
   }
  }
  $('keys').append(el)
 })


  function cleanup(){
   disposed=true;pause();halt();stopNotes()
   dialog.removeEventListener('close',cleanup)
  }
  dialog.addEventListener('close',cleanup)
  if($('quizRecording'))$('quizRecording').onclick=()=>{
   cleanup()
   document.dispatchEvent(new CustomEvent('startSongQuiz',{detail:{track:k,course}}))
  }
  $('backSongs').onclick=()=>{cleanup();dialog.close();box.querySelectorAll('[data-record]')[j].focus()}
  $('prevSong').onclick=()=>{cleanup();openRecord((j+list.length-1)%list.length)}
  $('nextSong').onclick=()=>{cleanup();openRecord((j+1)%list.length)}
  function mark(){
   $('studied').textContent=heard.includes(id)?'✓ Studied':'Mark studied'
   $('studied').setAttribute('aria-pressed',heard.includes(id))
  }
  $('studied').onclick=()=>{
   heard=heard.includes(id)?heard.filter(x=>x!==id):[...heard,id]
   try{localStorage.setItem(storage,JSON.stringify(heard))}catch{}
   mark();renderList()
  }
  mark()
  dialog.scrollTop=0
  load()
 }
 renderList()
 $('openSongs').onclick=()=>{
  box.scrollIntoView({block:'start'})
  box.querySelector('button').focus({preventScroll:true})
 }
}
