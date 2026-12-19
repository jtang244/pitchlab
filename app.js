const $=id=>document.getElementById(id)
const paths={
 prev:'M20 12H4m6-6-6 6 6 6',chevron:'M9 6l6 6-6 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 headphones:'M3 15v-3a9 9 0 0118 0v3M3 14q0-1 1-1h3v8H5q-2 0-2-2zM21 14q0-1-1-1h-3v8h2q2 0 2-2z',
 library:'M4 4v16M9 4v16M14 5l5 15',chart:'M5 20v-7m7 7V4m7 16V9',
 gear:'M10 2h4l.8 2.5 2 .9 2.5-1.1 2 3.6-2 2v4l2 2-2 3.6-2.5-1-2 .9L14 22h-4l-.8-2.6-2-.9-2.5 1-2-3.6 2-2v-4l-2-2 2-3.6 2.5 1.1 2-.9z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 fire:'M12 2c1 6-7 8-7 13a7 7 0 0014 0q0-4-3-7l-1 4q0-7-3-10Z',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7z',
 shuffle:'M3 6h2c7 0 7 12 14 12h2m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q2-2 4-2h2m-3-3 3 3-3 3',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
 loop:'M4 11V9a4 4 0 014-4h12l-3-3m3 3-3 3M20 13v2a4 4 0 01-4 4H4l3 3m-3-3 3-3',
 close:'M6 6l12 12M18 6 6 18',pitch:'M2 10v4m5-9v14m5-17v20m5-15v10m5-7v4',down:'M6 9l6 6 6-6',
 play:'M7 4L20 12 7 20Z',stop:'M6 6h12v12H6Z',
 up:'M5 19 19 5M6 5h13v13',same:'M4 9h16M4 15h16',lower:'M5 5l14 14M6 19h13V6',
 next:'M4 12h16m-6-6 6 6-6 6',add:'M4 12h16M12 4v16',check:'M4 12l5 5L20 6'
}
function icon(name,size=20){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${['play','stop'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="${size>25?2.4:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`}
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
const tracks=catalog.map(c=>[c.title,c.artist])
const modes=[
 ['Pitch Shift','How did the pitch change?',['Higher','Same','Lower'],'Compare the pitch of two clips.'],
 ['Intervals','How far apart are the clips?',['Major 2nd','Major 3rd','Perfect 5th'],'Identify the distance in semitones.'],
 ['Dynamics','How did the volume change?',['Louder','Same','Softer'],'Listen for a difference in loudness.']
,
 ['Modes','Which mode do you hear? ',[],'Hear a melody against a tonic drone.'],
 ['Progressions','Which progression do you hear?',[],'Trace the roots of four chords by ear.']
]
modes.push(['Triads','Which triad do you hear?',[],'Compare major, minor, augmented and diminished chords.'],['Inversions','Which inversion do you hear?',[],'Find the chord tone in the bass.'])
let mode=3,track=1,difficulty=1,results=[],answer,delta,heard=0,graded=false,buffer,loading=0,offset=0
let currentPack
let stats={played:0,right:0,best:0,streak:0}
try{Object.assign(stats,JSON.parse(localStorage.pitchlab||'{}'))}catch{}
const ctx=new AudioContext(),master=ctx.createGain(),dialog=document.querySelector('dialog')
master.connect(ctx.destination)
function volume(){
 const n=+$('level').value
 master.gain.setTargetAtTime(n/100,ctx.currentTime,.01)
 $('mute').innerHTML=icon(n?'volume':'mute',22)
 $('mute').ariaLabel=n?'Mute':'Unmute';$('topVolume').innerHTML=icon(n?'volume':'mute');$('topVolume').ariaLabel=n?'Mute audio':'Unmute audio'
}
let saved=70
$('level').oninput=volume
$('mute').onclick=()=>{let e=$('level');if(+e.value){saved=e.value;e.value=0}else e.value=saved;volume()}
volume()
function art(canvas,index){
 canvas.classList.remove('pic0','pic1','pic2','pic3')
 canvas.classList.add('sleeve','pic'+([3,0,1,2,0,3,1][index]??index%4))
 canvas.style.filter=index>3?'hue-rotate('+((index-3)*63)+'deg)':''
}
// Match overlapping grains to keep the beat in place while transposing.
function shift(x,ratio,sr){
 if(ratio===1)return x.subarray(Math.round(sr*.05))
 const out=new Float32Array(x.length),hop=Math.floor(sr*.036),radius=Math.floor(sr*.012)
 for(let p=0;p<x.length;p+=hop){
 let start=Math.round(p+sr*.05-hop*(ratio-1)),best=-Infinity,chosen=start
 if(p)for(let j=start-radius;j<=start+radius;j+=3){
 let cross=0,power=.00001
 for(let i=0;i<hop;i+=12){
 const v=x[j+Math.floor(i*ratio)]||0
 cross+=v*(out[p+i]||0);power+=v*v
 }
 const score=cross/Math.sqrt(power)
 if(score>best){best=score;chosen=j}
 }
 for(let i=0;i<2*hop&&p+i<x.length;i++){
 const k=chosen+i*ratio,a=Math.floor(k),f=k-a
 const v=(x[a]||0)*(1-f)+(x[a+1]||0)*f
 const t=p&&i<hop?(.5-.5*Math.cos(Math.PI*i/hop)):1
 out[p+i]=out[p+i]*(1-t)+v*t
 }
 }
 return out
}
let clips=[],source,frame,playing=false,startTime,which,loop=false
let duration=3;const gap=.45
function prepare(){
 if(harmony()){
  examples=lesson.map((_,i)=>renderLesson(i))
  clips=[renderLesson(-1),examples[answer]]
  waveform();return
 }
 const sr=buffer.sampleRate,n=sr*duration
 offset=Math.floor((.08+Math.random()*.8)*(buffer.length-n-sr*.2))
 const x=new Float32Array(n+Math.ceil(sr*.2))
 for(let c=0;c<buffer.numberOfChannels;c++){
 const data=buffer.getChannelData(c)
 for(let j=0;j<x.length;j++)x[j]+=data[offset+j]/buffer.numberOfChannels
 }
 const y=shift(x,2**(delta/12),sr)
 clips=[shift(x,1,sr),y].map((v,i)=>{
 const b=ctx.createBuffer(1,n,sr),data=b.getChannelData(0)
 const amp=mode!==2?.9:(i===0?.65:[1,.65,.4225][answer])
 for(let j=0;j<n;j++)data[j]=v[j]*amp*Math.min(1,j/(sr*.018),(n-j)/(sr*.035))
 return b
 })
 waveform()
}
let peaks=[]
function waveform(){
 if(!clips.length||$('game').hidden)return
 const canvas=$('wave'),w=canvas.clientWidth,h=canvas.clientHeight
 canvas.width=w*2;canvas.height=h*2
 const samples=clips[0].getChannelData(0),num=Math.floor(w/5)
 peaks=Array.from({length:num},(_,i)=>{
 let sum=0
 const span=Math.floor(samples.length/num)
 for(let j=i*span;j<(i+1)*span;j++)sum+=samples[j]**2
 return Math.sqrt(sum/span)
 })
 const max=Math.max(...peaks,.001)
 peaks=peaks.map((v,i)=>Math.max(3,h*.85*(v/max)**.85*(.55+.45*Math.sin(i*.068+1)**2)*Math.min(1,i/14,(num-i-1)/14)))
 draw()
}
window.onresize=waveform
function draw(progress=-1){
 const c=$('wave'),g=c.getContext('2d'),w=c.width/2,h=c.height/2
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,w,h)
 const grad=g.createLinearGradient(0,0,w,0)
 ;['#e95a24','#ff793d','#ff9965','#ff934e','#fb6334'].forEach((s,i)=>grad.addColorStop(i/4,s))
 g.strokeStyle=grad;g.lineCap='round'
 function bars(){
 g.beginPath()
 peaks.forEach((v,i)=>{const x=(i+.5)*w/peaks.length;g.moveTo(x,(h-v)/2);g.lineTo(x,(h+v)/2)})
 g.stroke()
 }
 g.lineWidth=4;g.filter='blur(5px)';g.globalAlpha=.26;bars()
 g.filter='none';g.globalAlpha=1;g.lineWidth=2.9;bars()
 if(progress>=0){
 g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(progress*w,6);g.lineTo(progress*w,h-6);g.stroke()
 }
}
function stop(){
 document.querySelectorAll('.practiceKey .now').forEach(el=>el.classList.remove('now'))
 if(source)source.forEach(s=>s.stop())
 source=null;playing=false;cancelAnimationFrame(frame)
 $('play').innerHTML=icon('play',18)+'Play both';$('play').ariaLabel='Play both clips'
 $('a').className=$('b').className='';draw()
}
function play(part=2,choice=-1){
 if(!clips.length)return
 ctx.resume();stop();if(graded&&harmony())explain(choice<0?answer:choice);which=part;playing=true;source=[]
 $('play').innerHTML=icon('stop',18)+'Stop';$('play').ariaLabel='Stop'
 startTime=ctx.currentTime+.03
 clips.forEach((clip,i)=>{
 if(part!==2&&part!==i)return
 let s=ctx.createBufferSource();s.buffer=choice>=0?examples[choice]:clip;s.connect(master)
 s.start(startTime+(part===2?i*(duration+gap):0));source.push(s)
 })
 tick()
}
function tick(){
 const elapsed=ctx.currentTime-startTime
 const second=which===2&&elapsed>=duration+gap
 const local=elapsed-(second?duration+gap:0),idx=which===2?Number(second):which
 if(local>.35)heard|=1<<idx
 $('a').className=idx===0&&local<duration?'on':''
 $('b').className=idx===1?'on':''
 draw(local/duration)
 if(local>=duration&&(which!==2||second)){
 stop();if(loop&&which===2)play()
 }else frame=requestAnimationFrame(tick)
}
$('play').onclick=()=>playing?stop():play()
$('a').onclick=()=>play(0)
$('b').onclick=()=>play(1)
$('repeat').onclick=()=>{$('repeat').setAttribute('aria-pressed',loop=!loop)}
function score(){
 $('count').textContent=Math.min(10,results.length+Number(!graded))
 $('score').innerHTML=icon('bolt',18)+results.filter(Boolean).length*100+' pts'
 $('streak').innerHTML=icon('fire',18)+stats.streak
 $('steps').innerHTML=Array.from({length:10},(_,i)=>'<i class="'+(i<results.length?results[i]?'good':'bad':i===results.length&&!graded?'current':'')+'"></i>').join('')
}
function round(){
 document.querySelector('.practiceKey')?.remove()
 stop();heard=0;graded=false
 duration=harmony()?4:3
 if(harmony())setupLesson()
 else $('artist').textContent=tracks[track][1]
 document.body.classList.toggle('harmony',harmony())
 answer=Math.floor(Math.random()*modes[mode][2].length)
 delta=mode===0?(1-answer)*[5,3,1][difficulty]:mode===1?[2,4,7][answer]:0
 score()
 $('mode').innerHTML=icon('pitch',25)+modes[mode][0]+icon('down')
 $('freeKey')?.parentElement.remove()
 if(harmony()){
  $('steps').insertAdjacentHTML('afterend',quizKeyMenu('freeKey',freeKey,true))
  $('freeKey').onchange=()=>{
   freeKey=$('freeKey').value
   if(graded&&results.length===10)results=[]
   round()
  }
 }
 $('question').textContent=modes[mode][1]
 $('a').innerHTML=icon('play',14)+(harmony()?(reference.shift?'Transposed song':'Song + home chord'):'Original')
 $('b').innerHTML=icon('play',14)+['Pitch test','Interval test','Volume test','Mystery melody','Mystery chords','Mystery triad','Mystery inversion'][mode]
 $('focusParts').hidden=!harmony()
 $('focusParts').open=false
 $('hint').textContent=['Listen for a higher or lower version of the original.','How far did the recording move from its original pitch?','Compare the loudness of the two recordings.','Hum the home note, then listen for the notes that give the melody its color.','Follow the lowest note of each chord. Listen for where the minor chords land.','Listen to the chord, then hear its three notes separately.','Which chord tone is lowest? Listen for the root, third or fifth.'][mode]
 $('answers').innerHTML=modes[mode][2].map((name,i)=>`<button class="answer">${mode===1||harmony()?'':icon(['up','same','lower'][i],32)}${mode===4?progressionText(i):mode===6?name+' · '+inversionText(i):name}<kbd>${i+1}</kbd></button>`).join('')
 Array.from($('answers').children).forEach((el,i)=>el.onclick=()=>guess(i))
 $('bottom').innerHTML='<kbd>Space</kbd> Play both clips'
 voice=0;voiceOptions();if(buffer)prepare()
}
function guess(i){
 if(graded){if(harmony()&&lesson[i])compare(i);return}
 if(heard!==3){$('hint').textContent='Play both clips before choosing an answer.';if(!playing)play();return}
 stop();graded=true
 const ok=i===answer
 stats.played++;stats.right+=Number(ok);stats.streak=ok?stats.streak+1:0
 stats.best=Math.max(stats.best,stats.streak)
 try{localStorage.pitchlab=JSON.stringify(stats)}catch{}
 results.push(ok);score()
 Array.from($('answers').children).forEach((el,j)=>{
 el.disabled=!harmony()
 if(harmony()){el.querySelector('kbd').innerHTML=icon('play',13);el.title='Hear this alternative'}
 if(j===answer)el.classList.add('correct')
 else if(j===i)el.classList.add('wrong')
 })
 $('question').textContent=harmony()?(ok?'Correct! +100 pts':'Answer · '+(mode===4?progressionText(answer):mode===6?inversionText(answer):lesson[answer][0])):ok?'Correct! +100 pts':'The answer was '+modes[mode][2][answer].toLowerCase()+'.'
 $('hint').textContent=mode===2?['The second clip was louder by 3.7 dB.','Both clips had the same volume.','The second clip was softer by 3.7 dB.'][answer]:delta?'The second clip was '+Math.abs(delta)+' semitone'+(Math.abs(delta)>1?'s':'')+(delta>0?' higher.':' lower.'):'Both clips had the same pitch.'
 if(harmony())explain(answer)
 if(mode===4)progressionKey()
 $('bottom').innerHTML=(harmony()?'<span>Tap any answer to hear it</span>':'')+'<button class="primary" id="next">'+(results.length===10?'View results':'Next round')+icon('next')+'</button>'
 $('next').onclick=()=>results.length===10?summary():round()
}
function show(title,body){
 document.dispatchEvent(new Event('pauseLesson'))
 stop();$('heading').textContent=title;$('content').innerHTML=body;dialog.showModal()
}
function summary(){
 let n=results.filter(Boolean).length
 show('Session complete',`<h2>${n*100} pts</h2><p>You got ${n} out of 10 right in ${modes[mode][0]}.</p><button class="primary" id="again">Play again</button>`)
 $('again').onclick=()=>{dialog.close();results=[];round()}
}
$('close').onclick=()=>dialog.close()
$('practice').onclick=()=>{dialog.close();$('play').focus()}
$('progress').onclick=()=>show('Progress',`<h2>${stats.played?Math.round(100*stats.right/stats.played)+'% accuracy':'No answers yet'}</h2><p>${stats.right} correct out of ${stats.played} attempts across all exercises.</p><p>Best streak &nbsp; ${stats.best} &nbsp; · &nbsp; Current streak &nbsp; ${stats.streak}</p><p>Current session &nbsp; ${results.filter(Boolean).length} correct in ${results.length} rounds</p>`)
function options(title,items,current,select,note){
 show(title,items.map(([label,description],i)=>`<button class="option ${current===i?'selected':''}"><span>${label}<small>${description}</small></span></button>`).join('')+'<p>'+note+'</p>')
 document.querySelectorAll('.option').forEach((el,i)=>el.onclick=()=>{dialog.close();if(current!==i)select(i)})
}
$('mode').onclick=()=>options('Exercise',[3,4,5,6,0,1,2].map(i=>[modes[i][0],modes[i][3]]),[3,4,5,6,0,1,2].indexOf(mode),i=>{mode=[3,4,5,6,0,1,2][i];results=[];if(harmony()&&tracks[track][2]){round();chooseKey(track)}else round()},'Changing exercises starts a new session. Change songs to switch between major and minor references.')
$('settings').onclick=()=>harmony()?show('Practice guide','<p>Choose Modes, Progressions, Triads or Inversions from the exercise menu. Open Isolate a part to hear a single voice in the exercise. Stem mixer opens the recorded song. Try Advertime for major or Motions for minor.</p><p>The song excerpt and home chord establish the key. The mystery exercise is generated in that key. Sing the home note, then follow the melody or bass.</p><p>After answering, tap each choice to hear the difference. Select Play both to hear the pair.</p>'):options('Pitch Shift difficulty',[['Easy','5 semitones'],['Medium','3 semitones'],['Hard','1 semitone']],difficulty,i=>{difficulty=i;if(mode===0&&!graded)round()},'Applies to Pitch Shift only. Use Space to play, the named playback buttons to replay one clip, 1–3 to answer and Enter to advance.')
$('library').onclick=$('change').onclick=browse
$('mixer').onclick=mixer
$('file').onchange=e=>{
 const files=Array.from(e.target.files)
 if(!files.length)return
 const first=tracks.length
 files.forEach(f=>{tracks.push([f.name.replace(/\.[^.]+$/,''),'Local audio',f]);references.push({root:60,minor:false,time:0})})
 e.target.value='';dialog.close();if(harmony())chooseKey(first);else loadTrack(first)
}
async function loadTrack(i){
 if($('game').hidden)$('practice').click()
 const id=++loading
 $('mixer').disabled=true;track=i;buffer=null;clips=[];peaks=[];heard=0;stop()
 if(graded&&results.length===10)results=[]
 graded=false
 document.querySelector('.practiceKey')?.remove()
 const [name,artist,file]=tracks[i]
 $('song').textContent=name;$('artist').textContent=artist;art($('cover'),i)
 $('hint').textContent='Loading audio…'
 try{
 const pack=file?null:await getAudio(i)
 const bytes=file?await file.arrayBuffer():Uint8Array.from(atob(pack.audio),c=>c.charCodeAt(0)).buffer
 const audio=await ctx.decodeAudioData(bytes)
 if(id!==loading)return
 if(audio.duration<4)throw Error()
 references[i].time=Math.min(references[i].time,audio.duration-1.5);currentPack=pack;buffer=audio;$('mixer').disabled=false;round()
 }catch{
 if(id===loading)$('hint').textContent='Couldn’t read this track. Choose another song of at least 4 seconds.'
 }
}
document.addEventListener('keydown',e=>{
 if($('game').hidden||dialog.open||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.matches?.('select,input'))return
 let key=e.key.toLowerCase()
 if(key===' '&&!e.target.matches('summary,input,select')){e.preventDefault();$('play').click()}
 if(key==='a'||key==='b')$(key).click()
 if(/^[1-4]$/.test(key)&&+key<=modes[mode][2].length)guess(+key-1)
 if(key==='enter'&&graded&&(!document.activeElement.matches('button')||document.activeElement.id==='next')){e.preventDefault();$('next').click()}
})
round();loadTrack(1)
