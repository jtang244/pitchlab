// Internal tokens describe voicings. Display figures describe intervals above the bass.
function romanSymbol(token){
 const s=token.replace(/[↑↓]/g,'')
 const figures={'V/3':'V⁶','I/5':'I⁶₄','IV/1':'IV⁶₄','iv/1':'iv⁶₄',
  'V/1':'V over 1','♭VII/1':'♭VII over 1',I6:'I(add6)',i6:'i(add6)'}
 return figures[s]??s.replace(/^([♭♯]?[ivIV]+[ø°]?)(?:7)(?=\/|$)/,'$1⁷')
}
const bassFigures=[
 ['',0,'Root position','3 and 5','The root is lowest. Both figures are usually omitted.'],
 ['⁶',1,'First inversion','3 and 6','The chord’s third is lowest. The 3 is understood, so only the 6 is written.'],
 ['⁶₄',2,'Second inversion','4 and 6','The chord’s fifth is lowest. Both figures are shown.'],
 ['⁷',0,'Root position','3, 5 and 7','The root is lowest. Only the 7 is written.'],
 ['⁶₅',1,'First inversion','3, 5 and 6','The chord’s third is lowest. The 3 is understood.'],
 ['⁴₃',2,'Second inversion','3, 4 and 6','The chord’s fifth is lowest. The 6 is understood.'],
 ['⁴₂',3,'Third inversion','2, 4 and 6','The chord’s seventh is lowest. You may also see this written with just a 2.']
]
const minorTonics=['C','C♯','D','E♭','E','F','F♯','G','G♯','A','B♭','B']
const figScales={
 major:{title:'Major',scale:[0,2,4,5,7,9,11],symbols:['I','ii','iii','IV','V','vi','vii°'],
  triads:['','m','m','','','m','dim'],sevenths:['maj7','m7','m7','maj7','7','m7','m7♭5']},
 natural:{title:'Natural minor',scale:[0,2,3,5,7,8,10],symbols:['i','ii°','♭III','iv','v','♭VI','♭VII'],
  triads:['m','dim','','m','m','',''],sevenths:['m7','m7♭5','maj7','m7','m7','maj7','7']},
 harmonic:{title:'Harmonic minor',scale:[0,2,3,5,7,8,11],symbols:['i','ii°','♭III+','iv','V','♭VI','vii°'],
  triads:['m','dim','aug','m','','','dim'],sevenths:['m(maj7)','m7♭5','aug(maj7)','m7','7','maj7','dim7']}
}
function figTonics(mode){return mode==='major'?names:minorTonics}
function figKeyOptions(mode){
 return figTonics(mode).map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')
}
function figModeOptions(){
 return Object.entries(figScales).map(([m,s])=>'<option value="'+m+'">'+s.title+'</option>').join('')
}
function figureExample(key,degree,index,mode='major'){
 const {scale,symbols,triads,sevenths}=figScales[mode],letters='CDEFGAB',natural=figScales.major.scale
 const [suffix,inv,position,intervals,hint]=bassFigures[index]
 const note=d=>{
  const n=(letters.indexOf(figTonics(mode)[key][0])+d)%7
  const pitch=key+scale[d%7]+12*Math.floor(d/7)
  const diff=(pitch-natural[n]+6)%12-6
  return {name:letters[n]+(diff<0?'♭':'♯').repeat(Math.abs(diff)),pitch}
 }
 const seventh=index>=3
 const tones=Array.from({length:seventh?4:3},(_,k)=>note(degree+2*k))
 const root=tones[0].name,bass=tones[inv].name
 const notes=tones.slice(inv).concat(tones.slice(0,inv).map(t=>({...t,pitch:t.pitch+12})))
 const midi=notes.map(t=>48+t.pitch-12*Math.floor((notes[0].pitch-key)/12)-(key>6?12:0))
 const quality=(seventh?sevenths:triads)[degree]
 const symbol=(quality==='m7♭5'?symbols[degree].replace('°','ø'):symbols[degree])+suffix
 return {symbol,name:root+quality+(inv?'/'+bass:''),root,bass,notes,midi,position,intervals,hint}
}
function openNotation(){
 let mode='major',key=0,degree=4,index=1,voices=[],round=0,correct=0
 show('Chord notation',`<section id="notation">
 <p>Start with the Roman numeral. It tells you which scale degree the chord is built on. Uppercase means major, lowercase means minor and ° means diminished. Tap a numeral to hear it.</p>
 <div class="figTitle"><b>1 · Choose a root</b></div><div class="figSelectors"><label>Key <select id="figKey">${figKeyOptions(mode)}</select></label><label>Scale <select id="figMode">${figModeOptions()}</select></label></div><p id="figModeHint" hidden></p>
 <div id="figDegrees"></div>
 <div class="figTitle"><b>2 · Listen for the bass</b></div>
 <p>The small numbers count intervals above the lowest note. Count letter names starting with the bass as 1. A 6 means a sixth above the bass.</p>
 <div id="figRows"></div>
 <div id="figDemo" aria-live="polite"></div>
 <div class="figActions"><button class="pill" id="figPlay">Play chord</button><button class="pill" id="figBass">Bass only</button><button class="pill" id="figUp">Play note by note</button></div>
 <button class="pill" id="figQuiz">Hear inversions in a progression →</button>
 <details><summary>Added notes, accidentals and slashes</summary>
 <p>In C major, V⁶ means G/B. The G chord has B in the bass. A pop chord symbol like G6 means G–B–D–E. We write V(add6) for that added E.</p>
 <p>V⁷ is a dominant seventh. In C, G7 adds F to G–B–D. Gmaj7 adds F♯ instead. In a chord name, sus2 or sus4 replaces the third, while add9 keeps it.</p>
 <p>♭VII lowers the seventh scale degree by a semitone, giving B♭ major in C. ♯ raises a degree. + means augmented and ø means half-diminished.</p>
 <p>A slash between Roman numerals names a target. V⁷/vi means the dominant seventh of vi, E7 leading to Am in C. A slash in G/B names the bass note. “V over 1” means a G chord over a held C.</p></details>
 <div class="figTitle"><b>3 · Check yourself</b><span id="figScore"></span></div>
 <div id="figTest"></div></section>`)
 function stopFig(){voices.forEach(s=>s.stop());voices=[]}
 dialog.addEventListener('close',stopFig,{once:true})
 function play(ex,mode){
  stopFig();ctx.resume()
  const t=ctx.currentTime+.04
  ex.midi.forEach((n,k)=>{
   if(mode==='bass'&&k)return
   pianoNote(n,t+(mode==='up'?k*.46:0),1.25,k ? .13 : .22,voices)
  })
 }
 const example=i=>figureExample(key,degree,i,mode)
 function render(){
  $('figDegrees').innerHTML=Array.from({length:7},(_,d)=>{
   const ex=figureExample(key,d,0,mode)
   return `<button aria-pressed="${degree===d}" data-degree="${d}">${ex.symbol}<small>${d+1} ${ex.root}</small></button>`
  }).join('')
  $('figRows').innerHTML=bassFigures.map((f,i)=>`${i===0?'<b>Triads</b>':i===3?'<b>Sevenths</b>':''}<button data-figure="${i}" aria-pressed="${i===index}" aria-label="${example(i).name}, ${f[2]}">${example(i).symbol}</button>`).join('')
  const ex=example(index)
  const distances=ex.intervals.match(/\d/g).map(n=>['','','2nd','3rd','4th','5th','6th','7th'][n])
  $('figDemo').innerHTML=`<div><strong>${chordPair(ex)}</strong> · ${ex.position}</div>
  <div class="figNotes">${ex.notes.map(({name},k)=>`<span>${name}<small>${!k?'Bass':distances[k-1]}</small></span>`).join('')}</div>
  <div>Root ${ex.root} · Bass ${ex.bass} · ${ex.intervals} above bass</div><p>${ex.hint} ${index===1?ex.bass+' up to '+ex.root+' is a sixth.':''}</p>`
 }
 for(const id of ['figRows','figDegrees'])$(id).onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(id==='figRows')index=+b.dataset.figure
  else degree=+b.dataset.degree
  render();play(example(index));if(id==='figDegrees'){order=[];test()}$(id).querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 $('figKey').onchange=e=>{key=+e.target.value;render();play(example(index));order=[];test()}
 $('figMode').onchange=e=>{
  mode=e.target.value
  $('figKey').innerHTML=figKeyOptions(mode);$('figKey').value=key
  $('figModeHint').hidden=mode==='major'
  $('figModeHint').textContent='Flats show changes from the parallel major scale. '+(mode==='natural'?'Natural minor has a minor v. Switch to harmonic minor to hear V.':'Raising degree 7 turns v into V. Listen for the third of V leading up to the tonic.')
  render();play(example(index));order=[];test()
 }
 $('figQuiz').onclick=()=>{stopFig();openInversionQuiz(mode,key)}
 $('figPlay').onclick=()=>play(example(index))
 $('figBass').onclick=()=>play(example(index),'bass')
 $('figUp').onclick=()=>play(example(index),'up')
 let order=[]
 function test(){
  if(!order.length){
   order=bassFigures.map((_,i)=>i)
   for(let i=6;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
   round=correct=0
  }
  const i=order.pop(),ex=example(i)
  const choices=example(i<3?0:3).notes
  $('figScore').textContent=correct+' / '+round+' correct'
  $('figTest').innerHTML=`<p>In ${figTonics(mode)[key]} ${figScales[mode].title.toLowerCase()}, which note is in the bass of <b>${ex.symbol}</b>?</p><div class="figActions">${choices.map(n=>'<button class="pill">'+n.name+'</button>').join('')}</div><p role="status"></p>`
  $('figTest').querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const ok=b.textContent===ex.bass
   round++;correct+=Number(ok)
   $('figScore').textContent=correct+' / '+round+' correct'
   $('figTest').querySelectorAll('button').forEach(c=>{c.disabled=true;if(c.textContent===ex.bass)c.classList.add('figRight')})
   $('figTest').querySelector('[role=status]').textContent=(ok?'Correct. ':'')+chordPair(ex)+' has '+ex.bass+' in the bass. '+ex.hint
   play(ex,'up')
   const next=document.createElement('button')
   next.className='pill';next.textContent=order.length?'Next question':'Practice again';next.onclick=test
   $('figTest').append(next)
  })
 }
 render();test()
}
