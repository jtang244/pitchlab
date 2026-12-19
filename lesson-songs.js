// Crop an original only when the marked changes match the lesson.
// Other questions use a two-bar drum stem and a new part in the lesson's harmony.
function lessonSongSet(course,firstTrack,checkOnly=false){
 const {index,lesson,makeClip}=course
 const examples=lesson.slice(4)
 const variants=examples.map(([label,seq,tip])=>({label,symbols:seq.split(' '),tip}))
 const clean=s=>s.replace(/[↑↓]/g,'')
 const keyOf=q=>names.indexOf(q.key.replace('m','').replace('b','♭').replace('#','♯'))
 const melody=/^\d/.test(variants[0].symbols[0])
 function prepare(track,pc,target,original,times,beat){
  const answer=variants[target]
  const events=(seq,root)=>{
   const clip=makeClip(seq.join(' '),rootMidi(root),0,[1])
   return clip.events.map(({pitches,name,symbol})=>({
    notes:melody?pitches:[pitches[0]-12,...pitches],name,symbol
   }))
  }
  return {track,id:catalog[track].id,tonic:pc,key:original?.key||'',symbols:answer.symbols,tip:answer.tip,
   variants,events,melody,times,beat,focus:lesson[1],mix:!original,answerLabel:answer.label}
 }
 const originals=[]
 for(const q of songQuestions){
  const pc=keyOf(q)
  if(index===1){
   // An isolated recorded triad, repeated in the piano drills.
   const j=q.symbols.findIndex((s,k)=>['I','i','vi','IV','ii'].includes(s)&&q.times[k+1]-q.times[k]>1)
   if(j<0)continue
   const s=q.symbols[j],root=(pc+({I:0,i:0,vi:9,IV:5,ii:2})[s])%12
   const n=Number(s===s.toLowerCase())
   const triad=prepare(q.track,root,n,q,[q.times[j],q.times[j+1]])
   triad.variants=variants.map(v=>({...v,symbols:v.symbols.slice(0,1)}))
   triad.symbols=triad.variants[n].symbols
   originals.push(triad)
   continue
  }
  variants.forEach(({symbols},n)=>{
   let wanted=symbols.map(clean)
   // Grade the cadence itself if the preceding context differs.
   if(index===8)wanted=wanted.slice(-2)
   if(index===20)wanted=wanted.slice(-3)
   for(let j=0;j<=q.symbols.length-wanted.length;j++){
    if(!wanted.every((s,k)=>q.symbols[j+k]===s))continue
    const item=prepare(q.track,pc,n,q,q.times.slice(j,j+wanted.length+1))
    if(wanted.length!==symbols.length){
     item.variants=variants.map(v=>({...v,symbols:v.symbols.slice(-wanted.length)}))
     item.symbols=item.variants[n].symbols
     if(index===8&&n===0)item.tip='The dominant resolves directly to the tonic. Sing the leading tone rising into home.'
    }
    originals.push(item)
    break
   }
  })
 }
 const selected=originals.find(q=>q.track===firstTrack)
 const groove=studioGrooves.find(([name])=>name===catalog[firstTrack]?.id)
 if(checkOnly)return Boolean(selected||groove)
 const set=[]
 const shuffle=values=>{
  const copy=values.slice()
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
  return copy
 }
 // Retain at least one chance to hear every alternative in each set.
 const order=shuffle(variants.map((_,i)=>i))
 if(selected)order.sort((a,b)=>Number(variants[b].label===selected.answerLabel)-Number(variants[a].label===selected.answerLabel))
 const pool=shuffle(originals)
 const tracks=shuffle(studioGrooves)
 for(let turn=0;turn<5;turn++){
  const target=order[turn%order.length]
  const free=item=>!set.some(v=>v.track===item.track)
  const match=turn===0&&(selected||groove)?selected:pool.find(v=>free(v)&&v.answerLabel===variants[target].label)
  if(match){set.push(match);continue}
  const unused=([name])=>set.every(v=>v.id!==name)
  const [id,offset,beat]=turn===0&&groove?groove:tracks.find(row=>unused(row)&&!pool.some(q=>q.id===row[0]))||tracks.find(unused)
  const track=catalog.findIndex(c=>c.id===id)
  const pc=catalog[track].root%12
  const beats=melody?1:variants[target].symbols.length===2?4:2
  const times=Array.from({length:variants[target].symbols.length+1},(_,k)=>k*beats*beat)
  const q=prepare(track,pc,target,null,times,beat)
  q.drumOffset=offset
  set.push(q)
 }
 return firstTrack===undefined?shuffle(set):[set[0],...shuffle(set.slice(1))]
}
// First clean downbeat and beat length in the separated drum passage.
const studioGrooves=[
 ['motions',.12,.5],
 ['back-in-the-80s',.489,.5],['bouncing',.494,.5],['chronos',.778,.5],['retro-synths',.993,.5],
 ['inspiration',.823,.5],['happy-dance-2',.494,.5],['saturn-1',.494,.5],['day-dreams',.793,.46154],
 ['happy-whistling-ukulele',.589,.46154],['drama',.299,.52174],['love-love-love',.469,.52174],
 ['50-over-the-speed-limit',.703,.42857],['mutant-club',.703,.42857],['retro-soundtrack',.274,.42857],
 ['3-am-west-end',.115,.65934],['a-small-town-on-pluto-1',.489,.66667],['jupiter',.324,.66667],
 ['ukulele-song',.02,.66667],['mars-4',.564,.44444],['mercury-1',.19,.4],
 ['limit-70',.474,.58537],['pluto-yes-pluto-too',.289,.71429],['jams',.574,.63158],
 ['funshine',.085,.625],['city-sunshine',.249,.70588],['hear-what-they-say',.693,.51724],
 ['grunge',.629,.57692],['dear-mr-super-computer',.838,.69231],['classic',.494,.5]
]
async function renderLessonMix(q,pack){
 const drums=await decode64(pack.stems[0])
 const duration=q.times.at(-1),sr=ctx.sampleRate
 const out=new OfflineAudioContext(1,Math.ceil(duration*sr)+1,sr)
 const rhythm=out.createBufferSource(),gain=out.createGain()
 rhythm.buffer=drums;rhythm.loop=true;rhythm.loopStart=q.drumOffset;rhythm.loopEnd=q.drumOffset+8*q.beat
 gain.gain.value=Math.min(1.4,.047/Math.max(.005,partLevel(drums)))
 rhythm.connect(gain).connect(out.destination);rhythm.start(0,q.drumOffset)
 // A plucked bass, sustained chord tones and a staggered upper voice.
 const style=q.track%3
 function part(midi,t,d,volume,type){
  const o=out.createOscillator(),g=out.createGain()
  o.frequency.value=440*2**((midi-69)/12);o.type=type
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.012)
  g.gain.exponentialRampToValueAtTime(volume*.4,t+d*.78)
  g.gain.linearRampToValueAtTime(0,t+d)
  o.connect(g).connect(out.destination);o.start(t);o.stop(t+d+.01)
 }
 const events=q.events(q.symbols,q.tonic)
 if(q.melody)part(rootMidi(q.tonic)-12,0,duration,.095,'triangle')
 events.forEach(({notes},i)=>{
  const t=q.times[i],d=q.times[i+1]-t
  if(q.melody){
   part(notes[0],t,d*.96,.19,style===1?'sine':'triangle')
   part(notes[0]+12,t,d*.65,.04,'sine')
  }else{
   const [bass,...upper]=notes
   part(bass-12,t,d*.92,.152,'triangle')
   part(bass,t,d*.82,.085,'sine')
   part(bass,t+d*.74,d*.23,.065,'triangle')
   upper.forEach((note,k)=>{
    const delay=k*(style===2?.037:.01)
    part(note,t+delay,d*.95-delay,.078,style===1?'sine':'triangle')
    part(note+12,t+d*.5+k*.017,d*.32,.035,'sine')
   })
  }
 })
 return out.startRendering()
}

