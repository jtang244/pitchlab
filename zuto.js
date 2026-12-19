const zuto=[
 ['Time Left','残機','6OC92oxs4gA','Bass motion','Hum the bass through four chord changes. Try singing the same line under the next vocal phrase.'],
 ['Study Me','お勉強しといてよ','Atvsg_zogxo','Chord color','Pause after a chord change. Sing the root, then test a major and minor third against it. Which one fits?'],
 ['Byoushinwo Kamu','秒針を噛む','GJI4Gv7NbmE','Tonal center','Pause before the chorus and sing the note that feels like home. Check it against the chorus bass.'],
 ['Kira Killer feat. Mori Calliope','綺羅キラー','e5LaKxJVeVI','Vocal layers','Follow one vocal line for two bars. Replay the passage and follow a different voice while tapping the beat.'],
 ['MILABO','ミラボ','I88PrE-KUPk','Inversions','Pick a chord and sing its lowest note. Does it sound like the root, third or fifth? Check by singing the triad.'],
 ['Hunch Gray','勘ぐれい','ugpywe34_30','Modal color','Find a minor passage. Sing the sixth above the tonic and listen for a natural or flat sixth.'],
 ['Darken','暗く黒く','dcOwj-QE_ZE','Resolution','Stop just before a phrase ends. Predict the next bass note, then play on to check your prediction.'],
 ['Hanaichi Monnme','花一匁','H88kps8X4Mk','Progressions','Write down the first four bass notes of the chorus. Listen again for which chords sound major or minor.'],
 ['Ham','ハム','ouLndhBRL4w','Inner voices','Hold a note from one chord as the harmony changes. Does it stay in the new chord or move by a step?']
]
function zutoCards(query){
 const container=$('tracks')
 zuto.forEach(([name,jp,id,topic,task],n)=>{
  if(!('ZUTOMAYO ずっと真夜中でいいのに '+name+jp+topic).toLowerCase().includes(query))return
  const card=document.createElement('section')
  card.className='zcard'
  card.style.setProperty('--tint',String((255+n*39)%360))
  card.innerHTML=`<small>${String(n+1).padStart(2,'0')} &nbsp; / &nbsp; ${topic}</small><h3>${name}</h3><div lang="ja">${jp}</div><p>${task}</p><footer><button class="primary streamBtn">${icon("play",15)} Practice</button><button class="pill"></button></footer>`
  card.querySelector('.streamBtn').onclick=()=>streamLesson(zuto[n])
  const attach=card.querySelector('.pill')
  const index=tracks.findIndex(t=>t[3]===id)
  attach.textContent=index<0?'Local file':'Local drills'
  attach.onclick=()=>{
   if(index>=0){dialog.close();if(harmony())chooseKey(index);else loadTrack(index);return}
   const input=document.createElement('input')
   input.type='file';input.accept='audio/*'
   input.onchange=async()=>{
    const file=input.files[0]
    if(!file)return
    attach.disabled=true;attach.textContent='Checking…'
    try{
     const audio=await ctx.decodeAudioData(await file.arrayBuffer())
     if(audio.duration<4)throw Error()
    }catch{attach.disabled=false;attach.textContent='Try another file';card.querySelector('p').textContent='Choose a playable audio file at least four seconds long.';return}
    if(!card.isConnected||!dialog.open)return
    const i=tracks.length
    tracks.push([name,'ZUTOMAYO',file,id])
    references.push({root:60,minor:false,time:0})
    dialog.close()
    if(harmony())chooseKey(i);else loadTrack(i)
   }
   input.click()
  }
  container.append(card)
 })
}
const appleIds=[1649264715,1522244021,1428083880,1657388658,1522244028,1540258079,1548835927,1688968528,1522244022]
function streamLesson(song,activity){
 const [name,jp,id,topic,task]=song
 const record=activity?.record
 const apple='music.apple.com/us/song/'+(record?.apple??appleIds[zuto.indexOf(song)])
 const link='https://www.youtube.com/watch?v='+id
 let voices=[]
 show(name,`<div id="stream">
 <div class="streamTop"><span>${record?.artist||'ZUTOMAYO'}${jp?' · '+jp:''}</span>${id?'<a target="_blank" rel="noopener" href="'+link+'">Official YouTube video ↗</a>':''}</div>
 <iframe id="applePlayer" title="Apple Music song preview" allow="autoplay; encrypted-media; fullscreen" src="https://embed.${apple}?theme=dark"></iframe>
 <small>Press play for an Apple Music preview. Availability varies by region. <a href="https://${apple}" target="_blank" rel="noopener">Open in Apple Music ↗</a></small>
 ${record?'<div class="recordNav"><button class="pill" id="prevSong" aria-label="Previous song">'+icon('prev',16)+'</button><strong>'+activity.position+' / '+activity.count+'</strong><button class="pill" id="nextSong">Next song '+icon('next',16)+'</button><button class="pill" id="studied"></button></div>':''}
 <p><b>${activity?.title??topic}</b>${record?' · '+activity.focus+'<br>':' · '}${activity?.task??task} ${record?.source?'<a href="'+record.source+'" target="_blank" rel="noopener">Read analysis ↗</a>':''}</p>
 <div class="streamControls"><label>Try a <select aria-label="Chord type" id="voicing"><option>Single note</option><option>Major</option><option>Minor</option><option>Major 7</option><option>Minor 7</option><option>Dominant 7</option><option>Sus2</option><option>Sus4</option><option>Add9</option><option>Major 6</option><option>Augmented</option><option>Diminished</option><option>Half-diminished 7</option></select></label><span id="played" aria-live="polite"></span></div>
 <div id="keys"></div>
 <small>Play along by ear. The keys sound your selected chord from each root.</small>
 <button id="backSongs" class="pill">← All ZUTOMAYO songs</button></div>`)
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
  stopNotes()
  $('applePlayer')?.remove()
  dialog.removeEventListener('close',cleanup)
 }
 if(record){
  $('backSongs').textContent='← Lesson recordings'
  $('backSongs').onclick=()=>{cleanup();activity.back()}
  $('prevSong').onclick=()=>{cleanup();activity.previous()}
  $('nextSong').onclick=()=>{cleanup();activity.next()}
  const mark=()=>{
   $('studied').textContent=activity.studied()?'✓ Studied':'Mark studied'
   $('studied').setAttribute('aria-pressed',activity.studied())
  }
  $('studied').onclick=()=>{activity.toggle();mark()}
  mark()
 }else $('backSongs').onclick=()=>{cleanup();browse();$('zBanner').click()}
 dialog.addEventListener('close',cleanup)
}
