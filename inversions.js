// The highlighted chord changes bass while its upper voices stay fixed.
function inversionSet(mode,key,kind){
 function shuffle(values){
  for(let i=values.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[values[i],values[j]]=[values[j],values[i]]
  }
  return values
 }
 const patterns=shuffle([
  [0,5,3,4],[0,3,4,0],[0,4,5,3],[0,1,4,0],[3,4,0,5],
  [0,3,1,4],[0,5,1,4],[0,4,3,0],[3,0,4,0],[5,3,0,4]
 ])
 const keys=shuffle([...Array(12).keys()])
 const triads=[0,1,2],sevenths=[3,4,5,6]
 const pool=kind==='triads'?triads:kind==='sevenths'?sevenths:[...triads,...sevenths]
 const order=shuffle([...pool])
 while(order.length<7)order.push(...shuffle([...pool]))
 return patterns.slice(0,7).map((degrees,i)=>{
  const scale=mode==='mixed'?['major','natural','harmonic'][i%3]:mode
  const tonic=key<0?keys[i]:key
  const target=[1,2,1,3,2,1,2][i],answer=order[i]
  const options=answer<3?triads:sevenths
  const example=(d,index)=>figureExample(tonic,d,index,scale)
  const chords=degrees.map((d,j)=>example(d,j===target?options[0]:0))
  const variants=options.map(index=>example(degrees[target],index))
  return {scale,tonic,target,chords,variants,answer:options.indexOf(answer)}
 })
}
function openInversionQuiz(mode='mixed',key=-1){
 let set=[],step=0,score=0,voices=[],timers=[],revision=0,missed=[]
 show('Inversions by ear',`<section id="invQuiz">
 <div class="figSelectors"><label>Scale<select id="invMode"><option value="mixed">All scales</option>${figModeOptions()}</select></label>
 <label>Key<select id="invKey"></select></label>
 <label>Chords<select id="invType"><option value="both">Mixed</option><option value="triads">Triads</option><option value="sevenths">Sevenths</option></select></label></div>
 <div id="invBody"></div></section>`)
 $('invMode').value=mode
 function keyOptions(){
  $('invKey').innerHTML='<option value="-1">All keys</option>'+figKeyOptions(mode)
  if(mode==='mixed'){
   for(let k=0;k<12;k++)if(names[k]!==minorTonics[k])$('invKey').options[k+1].textContent=names[k]+' / '+minorTonics[k]
  }
  $('invKey').value=key
 }
 function silence(){
  revision++;voices.forEach(s=>s.stop());voices=[]
  timers.forEach(clearTimeout);timers=[]
  document.querySelectorAll('#invPath .active').forEach(el=>el.classList.remove('active'))
 }
 dialog.addEventListener('close',silence,{once:true})
 function ready(){
  silence()
  $('invBody').innerHTML=`<h3>Follow the bass</h3><p>Hear four piano chords. Identify the position of the highlighted chord by listening for its lowest note. Each set has seven progressions.</p>
  <button class="primary" id="invStart">Play first progression</button>`
  $('invStart').onclick=()=>{
   set=inversionSet(mode,key,$('invType').value);step=score=0;missed=[];ask()
  }
 }
 $('invMode').onchange=e=>{mode=e.target.value;keyOptions();ready()}
 $('invKey').onchange=e=>{key=+e.target.value;ready()}
 $('invType').onchange=ready
 function ask(){
  const q=set[step],{scale,tonic,chords,target,variants,answer}=q
  const correct=variants[answer]
  let graded=false
  $('invBody').innerHTML=`<div class="invMeta"><b>${step+1} / ${set.length} · ${figTonics(scale)[tonic]} ${figScales[scale].title.toLowerCase()}</b><span>${score} correct</span></div>
  <div id="invPath">${chords.map((c,j)=>`<div class="${j===target?'target':''}"><small>${j===target?'Listen':'0'+(j+1)}</small><strong>${c.symbol}${j===target?' ?':''}</strong><span>${c.name}</span></div>`).join('')}</div>
  <div class="figActions"><button class="pill" id="invReplay">Replay progression</button><button class="pill" id="invBass">Bass only</button><button class="pill" id="invSlow">Play slowly</button></div>
  <h3>Which position is chord ${target+1} in?</h3>
  <div id="invOptions">${variants.map((v,i)=>`<button disabled data-inv="${i}"><b>${v.position}</b><span>${chordPair(v)}</span></button>`).join('')}</div>
  <div id="invFeedback" role="status"></div>`
  const cells=[...$('invPath').children],buttons=[...$('invOptions').children]
  async function play(layer='full',pick=answer){
   silence()
   const id=revision
   await Promise.all([ctx.resume(),pianoReady])
   if(id!==revision)return
   const beat=layer==='slow'?1.65:1.05,start=ctx.currentTime+.06
   chords.forEach((c,j)=>{
    const ex=j===target?variants[pick]:c
    const at=start+j*beat
    pianoNote(36+ex.notes[0].pitch%12,at,beat*.92,layer==='bass' ? .32 : .24,voices)
    if(layer!=='bass')c.notes.forEach(n=>pianoNote(55+(n.pitch+5)%12,at,beat*.9,.105,voices))
    const mark=(fn,t)=>timers.push(setTimeout(fn,Math.max(0,(t-ctx.currentTime)*1000)))
    mark(()=>{
     cells.forEach((el,k)=>el.classList.toggle('active',j===k))
     if(j===target&&!graded)buttons.forEach(b=>b.disabled=false)
    },at)
    mark(()=>cells[j].classList.remove('active'),at+beat)
   })
   if(graded){
    cells[target].querySelector('strong').textContent=variants[pick].symbol
    cells[target].querySelector('span').textContent=variants[pick].name
    $('invPlaying').textContent=pick===answer?'Answer playback':'Your choice · '+chordPair(variants[pick])
   }
  }
  $('invReplay').onclick=()=>play()
  $('invBass').onclick=()=>play('bass')
  $('invSlow').onclick=()=>play('slow')
  buttons.forEach((b,i)=>b.onclick=()=>{
   if(graded)return
   graded=true
   const ok=i===answer
   if(ok)score++
   else missed.push(q)
   $('invBody').querySelector('.invMeta span').textContent=score+' correct'
   buttons.forEach(btn=>btn.disabled=true)
   buttons[answer].classList.add('right')
   if(!ok)b.classList.add('miss')
   $('invFeedback').innerHTML=`<p><b>${ok?'Correct':'Answer'} · ${chordPair(correct)}</b><br>${correct.bass} is the ${['root','third','fifth','seventh'][answer]} of ${chords[target].name}. ${ok?'': 'You chose '+variants[i].bass+' in the bass.'}</p>
   <div class="figActions"><button class="primary" id="invNext">${step+1===set.length?'See score':'Next progression'}</button>${ok?'':'<button class="pill" id="invCompare">Hear your choice</button>'}</div><small id="invPlaying"></small>`
   if(!ok)$('invCompare').onclick=()=>play('full',i)
   $('invNext').onclick=()=>{silence();if(++step<set.length)ask();else finish()}
   play()
  })
  play()
 }
 function finish(){
  $('invBody').innerHTML=`<h3>${score} / ${set.length} correct</h3><p>${missed.length?'Try the same progressions again and sing the bass before answering.':'Try another key or a different chord type.'}</p><div class="figActions">${missed.length?'<button class="primary" id="invRetry">Retry missed</button>':''}<button class="pill" id="invAgain">New set</button></div>`
  if(missed.length)$('invRetry').onclick=()=>{set=missed;missed=[];step=score=0;ask()}
  $('invAgain').onclick=()=>{ready();$('invStart').click()}
 }
 keyOptions();ready()
}
