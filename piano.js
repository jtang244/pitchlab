const pianoBank={}
const pianoReady=Promise.all(Object.entries(sampleData).map(async([note,encoded])=>{
 const audio=await decode64(encoded)
 let peak=0
 for(const x of audio.getChannelData(0))peak=Math.max(peak,Math.abs(x))
 pianoBank[note]={audio,peak:Math.max(peak,.03)}
}))
function pianoNote(midi,at,duration,level,sources,bus=master){
 const pitch=Math.max(33,Math.min(84,Math.round(midi/3)*3))
 const sample=pianoBank[pitch]
 if(!sample)return false
 const voice=ctx.createBufferSource(),g=ctx.createGain()
 voice.buffer=sample.audio
 voice.playbackRate.value=2**((midi-pitch)/12)
 g.gain.setValueAtTime(level/sample.peak,at)
 g.gain.setValueAtTime(level/sample.peak,at+duration*.86)
 g.gain.linearRampToValueAtTime(0,at+duration)
 voice.connect(g).connect(bus);voice.start(at);voice.stop(at+duration+.01);sources.push(voice)
 return true
}
function progressionKey(){
 const sequence=lesson[answer][1]
 const scale=(reference.minor?minorModes:majorModes)[0][1]
 const beats=sequence.map((degree,j)=>{
  const root=reference.root+scale[degree],minor=reference.minor?[0,3].includes(degree):degree===5
  return {label:lesson[answer][0].split(' – ')[j],name:spelling(degree,scale[degree])+(minor?'m':''),pitches:[root,root+(minor?3:4),root+7]}
 })
 const box=document.createElement('div');box.className='practiceKey'
 box.innerHTML='<button class="pill" id="hearKey">'+icon('play',15)+' Replay with piano</button><div class="chordStrip">'+beats.map(x=>'<button>'+x.label+'<small>'+x.name+'</small></button>').join('')+'</div>'
 $('bottom').before(box)
 function replay(index){
  ctx.resume();stop()
  const t=ctx.currentTime+.06
  source=[];playing=true
  const s=ctx.createBufferSource()
  s.buffer=examples[answer];s.connect(master)
  s.start(t,index??0,index===undefined?4:1);source.push(s)
  const buttons=box.querySelectorAll('.chordStrip button')
  beats.forEach(({pitches},i)=>{
   if(index===undefined||i===index)pitches.forEach(p=>pianoNote(p,t+(index===undefined?i:0),.98,.185,source))
  })
  $('play').innerHTML=icon('stop',18)+'Stop';$('play').ariaLabel='Stop'
  function follow(){
   const pos=ctx.currentTime-t
   if(pos>=(index===undefined?4:1)){stop();return}
   buttons.forEach((b,i)=>b.classList.toggle('now',i===(index??Math.floor(pos))))
   draw(((index??0)+pos)/4);frame=requestAnimationFrame(follow)
  }
  follow()
 }
 box.querySelector('#hearKey').onclick=()=>replay()
 box.querySelectorAll('.chordStrip button').forEach((el,i)=>el.onclick=()=>replay(i))
}
