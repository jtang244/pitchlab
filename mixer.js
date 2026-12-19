const studioEnabled=location.origin==='http://127.0.0.1:18746'
const partNames=['Drums','Bass','Other instruments','Vocals','Guitar','Piano']
const decode64=data=>ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
const keyName=i=>names[references[i].root%12]+(references[i].minor?' minor':' major')
let favorites=[]
try{favorites=JSON.parse(localStorage.pitchlabStars||'[]')}catch{}
function browse(){
 const credits=catalog.slice(2).map(c=>`<a href="https://commons.wikimedia.org/wiki/File:${c.file}" target="_blank">${c.title}</a> · ${c.artist} · <a href="https://creativecommons.org/licenses/${c.license}/" target="_blank">CC ${c.license.toUpperCase()}</a> · from ${c.start}s`).join('<br>')
 show('Song catalog',`<div class="search"><input id="query" type="search" placeholder="Search songs or artists" aria-label="Search catalog"><select id="filter" aria-label="Filter songs"><option>All songs</option><option>Favorites</option><option>Major</option><option>Minor</option><option>Imported</option><option>ZUTOMAYO</option></select></div>
 <button id="zBanner"><span><small>ARTIST COLLECTION &nbsp; / &nbsp; 09</small>ZUTOMAYO</span><span>ずっと真夜中でいいのに。 &nbsp; →</span></button>
 <p id="zInfo" hidden>Choose Practice to play an Apple Music preview and try chords by ear.</p>
 <div id="tracks"></div><button class="primary" id="add">${icon('add')} Import audio</button>
 <p>Imports stay in this tab. ${studioEnabled?'Choose a song to practice, then open Stem mixer to solo parts.':'The built-in tracks include short passages you can solo in Stem mixer. Separating imported audio requires local Studio.'} Reference chords are estimates you can edit.</p>
 <details><summary>Music & model credits</summary><small><a href="https://github.com/Tonejs/audio/tree/master/salamander">Salamander Grand Piano V2</a> by Alexander Holm · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · samples transposed and mixed for exercises.<br>Mono excerpts and separated stems. Adaptations of CC BY-SA songs retain their license.<br>
 <a href="https://commons.wikimedia.org/wiki/File:Josh_Woodward_-_Here_Today_-_13_-_Sleepy_Thought.ogg" target="_blank">Sleepy Thought</a> · Josh Woodward · <a href="https://creativecommons.org/licenses/by/3.0/us/">CC BY 3.0 US</a> · from 25s<br>
 <a href="https://commons.wikimedia.org/wiki/File:Pop_rock.ogg" target="_blank">Pop Rock</a> · Wiki Learning Tec de Monterrey · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · from 25s<br>${credits}<br>
 <a href="https://huggingface.co/smank/htdemucs-onnx">HTDemucs 6s</a> · Meta FAIR, Mixxx, smank · MIT</small></details>`)
 function list(){
  $('tracks').replaceChildren()
  const q=$('query').value.trim().toLowerCase(),z=$('filter').selectedIndex===5
  $('zBanner').hidden=z
  $('zInfo').hidden=!(z||(!$('filter').selectedIndex&&q))
  if(!$('zInfo').hidden)zutoCards(q)
  if(!$('tracks').children.length&&!z)$('zInfo').hidden=true
  tracks.forEach(([title,artist,file],i)=>{
   const id=artist+' / '+title,star=favorites.includes(id),filter=$('filter').selectedIndex
   if(![true,star,!references[i].minor,references[i].minor,!!file][filter]||!id.toLowerCase().includes($('query').value.toLowerCase()))return
   const row=document.createElement('div')
   row.className='option'+(i===track?' selected':'')
   row.innerHTML='<button class="pick"><canvas class="mini" width="150" height="150"></canvas><span></span></button><button class="star" aria-label="Favorite" aria-pressed="'+star+'">'+(star?'★':'☆')+'</button>'
   art(row.querySelector('canvas'),i)
   const text=row.querySelector('span');text.textContent=title
   const by=document.createElement('small');by.textContent=artist+' · '+keyName(i);text.append(by)
   row.firstChild.onclick=()=>{dialog.close();if(file&&harmony())chooseKey(i);else if(i!==track||!buffer)loadTrack(i);else $('practice').click()}
   row.lastChild.onclick=()=>{
    favorites=star?favorites.filter(s=>s!==id):favorites.concat(id)
    try{localStorage.pitchlabStars=JSON.stringify(favorites)}catch{}
    list()
   }
   $('tracks').append(row)
  })
  if(!$('tracks').children.length)$('tracks').textContent='No matching songs.'
 }
 $('zBanner').onclick=()=>{$('filter').selectedIndex=5;$('query').value='';list()}
 $('query').oninput=$('filter').onchange=list
 $('add').onclick=()=>$('file').click()
 list()
}
let mixerId=0,mixSources=[],mixGains=[],mixCache=null
function haltMix(){
 mixSources.forEach(s=>s.stop());mixSources=[]
 if($('listen'))$('listen').textContent='Play loop'
}
async function extract(song,start){
 const count=343980
 const renderer=new OfflineAudioContext(2,count,44100)
 const src=renderer.createBufferSource();src.buffer=song;src.connect(renderer.destination);src.start(0,start)
 const audio=await renderer.startRendering(),bytes=new Float32Array(count*2)
 for(let i=0;i<2;i++)bytes.set(audio.getChannelData(i),i*count)
 const res=await fetch('/split',{method:'POST',body:bytes,headers:{'Content-Type':'application/octet-stream'}})
 if(!res.ok)throw Error()
 const data=new Float32Array(await res.arrayBuffer())
 if(data.length!==count*6)throw Error()
 const parts=partNames.map((_,i)=>{
  const b=ctx.createBuffer(1,count,44100)
  b.copyToChannel(data.subarray(i*count,(i+1)*count),0)
  return b
 })
 return parts
}
function mixer(){
 if(!buffer)return
 const bundled=catalog[track],limit=Math.max(0,buffer.duration-7.8)
 show('Stem mixer',`<h3 id="mixName"></h3><audio controls id="songPlayer" aria-label="Preview recording"></audio><p id="passage"></p>
 ${studioEnabled?'<label>Passage start (seconds) <input type="number" min="0" step="0.01" id="startAt"></label> <button class="pill" id="split">Separate</button><button class="pill" id="here">Use playhead</button>':'<p>For imports and other passages, use <a href="https://github.com/jtang244/pitchlab#run-locally" target="_blank" rel="noopener">local Studio</a>.</p>'}
 <p id="state" role="status"></p><div id="channels"></div>
 <div class="mixActions"><button class="primary" id="listen" disabled>Play loop</button><button class="pill" id="resetMix">Full mix</button><select id="speed" aria-label="Loop speed"><option value="1">1×</option><option value=".85">0.85×</option><option value=".7">0.7×</option></select></div>
 <p>Solo a part or mute it and sing along. Bars show each part’s signal strength. Vocals include all singers. Separation can leave some bleed. Slower playback lowers pitch.</p>`)
 $('mixName').textContent=tracks[track][0]
 const player=$('songPlayer')
 const fileURL=bundled?null:URL.createObjectURL(tracks[track][2])
 player.src=bundled?'data:audio/mpeg;base64,'+bundled.audio:fileURL
 player.volume=+$('level').value/100
 player.onplay=haltMix
 dialog.addEventListener('close',()=>{player.pause();if(fileURL)URL.revokeObjectURL(fileURL)},{once:true})
 let parts=[],solo=-1,muted=new Set(),from=bundled?.time??Math.min(references[track].time,limit)
 if(mixCache?.track===track)from=mixCache.from
 function refresh(){
  document.querySelectorAll('.channel').forEach(row=>{
   const i=+row.dataset.part,on=solo<0?!muted.has(i):solo===i
   row.classList.toggle('quiet',!on)
   row.querySelector('.solo').setAttribute('aria-pressed',solo===i)
   row.querySelector('.mute').setAttribute('aria-pressed',muted.has(i))
   mixGains[i]?.gain.setTargetAtTime(on?1:0,ctx.currentTime,.012)
  })
 }
 function resetMix(){solo=-1;muted.clear();refresh()}
 async function populate(position){
  player.pause();haltMix();mixGains=[];resetMix()
  const id=++mixerId
  $('listen').disabled=true;$('channels').replaceChildren()
  $('passage').textContent=position.toFixed(2)+'s – '+Math.min(buffer.duration,position+7.8).toFixed(2)+'s · repeating passage'
  if(!studioEnabled&&!bundled){$('state').textContent='This import needs the local Studio launcher.';return}
  $('state').textContent='Preparing six parts locally…'
  if(studioEnabled)$('split').disabled=true
  try{
   const result=mixCache?.track===track&&mixCache.from===position?mixCache.parts:
    bundled&&bundled.time===position?await Promise.all(bundled.stems.map(decode64)):await extract(buffer,position)
   if(id!==mixerId)return
   parts=result;mixCache={track,from:position,parts}
   $('state').textContent='';$('listen').disabled=false
   for(const i of [3,1,0,4,5,2]){
    const row=document.createElement('div')
    row.dataset.part=i;row.className='channel'
    const samples=parts[i].getChannelData(0)
    const rms=Math.sqrt(samples.reduce((sum,v)=>sum+v*v,0)/samples.length)
    row.innerHTML=`<span>${partNames[i]}<i style="width:${Math.min(100,230*Math.sqrt(rms))}%"></i></span><button class="pill solo">Solo</button><button class="pill mute">Mute</button>`
    row.querySelector('.solo').onclick=()=>{solo=solo===i?-1:i;muted.delete(i);refresh();if(!mixSources.length)$('listen').click()}
    row.querySelector('.mute').onclick=()=>{solo=-1;if(muted.has(i))muted.delete(i);else muted.add(i);refresh()}
    $('channels').append(row)
   }
   refresh()
  }catch{if(id===mixerId)$('state').textContent='Separation failed. Keep the Studio window open and try again.'}
  finally{if(id===mixerId&&studioEnabled)$('split').disabled=false}
 }
 $('listen').onclick=()=>{
  if(mixSources.length){haltMix();return}
  player.pause();ctx.resume()
  const when=ctx.currentTime+.05
  mixSources=parts.map((part,i)=>{
   const src=ctx.createBufferSource(),gain=ctx.createGain()
   gain.gain.value=0;mixGains[i]=gain
   src.buffer=part;src.loop=true;src.loopEnd=Math.min(7.8,buffer.duration)
   src.playbackRate.value=+$('speed').value
   src.connect(gain).connect(master);src.start(when);return src
  })
  refresh();$('listen').textContent='Stop loop'
 }
 $('resetMix').onclick=resetMix
 $('speed').onchange=()=>mixSources.forEach(s=>s.playbackRate.value=+$('speed').value)
 if(studioEnabled){
  $('here').onclick=()=>{$('startAt').value=player.currentTime.toFixed(2);$('split').click()}
  $('startAt').max=limit;$('startAt').value=from
  $('split').onclick=()=>{const pos=Math.min(limit,Math.max(0,+$('startAt').value));$('startAt').value=pos;populate(pos)}
 }
 dialog.addEventListener('close',()=>{mixerId++;haltMix();mixGains=[]},{once:true})
 populate(from)
}
