const majorModes=[
 ['Ionian',[0,2,4,5,7,9,11,12],'Listen for the natural 4 and the leading tone 7 pulling up to 1.'],
 ['Lydian',[0,2,4,6,7,9,11,12],'The raised 4 sits a half step below 5. Hear how it climbs into 5.'],
 ['Mixolydian',[0,2,4,5,7,9,10,12],'The flat 7 sits a whole step below the tonic, softening the return home.']
]
const minorModes=[
 ['Aeolian',[0,2,3,5,7,8,10,12],'Natural 2 and flat 6 mark natural minor. Listen for the half step from 5 to flat 6.'],
 ['Dorian',[0,2,3,5,7,9,10,12],'The natural 6 brightens the minor third. It sits a whole step above 5.'],
 ['Phrygian',[0,1,3,5,7,8,10,12],'The flat 2 leans into 1 from just a half step above. The fifth stays perfect.'],
 ['Locrian',[0,1,3,5,6,8,10,12],'Hear the flat 2 and the flat 5. The diminished fifth makes the tonic sound unstable.']
]
const majorLoops=[
 ['I – V – vi – IV',[0,4,5,3],'The bass rises from 5 to 6 as the harmony turns minor on chord three.'],
 ['I – vi – IV – V',[0,5,3,4],'The minor chord comes second. The final V points back to I.'],
 ['I – IV – V – vi',[0,3,4,5],'Listen for the climb 4–5–6. The V lands on minor vi instead of I.']
]
const minorLoops=[
 ['i – ♭VI – ♭III – ♭VII',[0,5,2,6],'The second root drops a third. The final chord sits a whole step below home.'],
 ['i – ♭VII – ♭VI – V',[0,6,5,4],'Follow the descending bass 1–♭7–♭6–5. The major V pulls strongly home.'],
 ['i – ♭III – ♭VII – iv',[0,2,6,3],'The first move rises a minor third. Listen for the minor iv at the end.']
]
const names=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B']
const references=catalog.map(({root,minor,time})=>({root,minor,time}))
let examples=[],lesson,pattern,reference,preview=-1
const harmony=()=>mode>=2
function setupLesson(){
 reference=setPracticeKey()
 const {minor,root}=reference
 lesson=mode===2?(minor?minorModes:majorModes):(minor?minorLoops:majorLoops)
 if(mode===4)lesson=[['Major',[0,4,7],'Major third below a minor third.'],['Minor',[0,3,7],'A lower third gives this triad its minor sound.'],['Diminished',[0,3,6],'Stack two minor thirds and listen for the flat fifth.'],['Augmented',[0,4,8],'Two major thirds create a raised fifth.']]
 if(mode===5){
  const third=minor?3:4
  lesson=[['Root position',[0,third,7],'The root is in the bass.'],['1st inversion',[third,7,12],'The third is in the bass.'],['2nd inversion',[7,12,third+12],'The fifth is in the bass.']]
 }
 modes[mode][2]=lesson.map(x=>x[0])
 pattern=[[0,2,1,3,4,5,6,7],[7,6,5,3,4,2,1,0],[0,1,2,5,6,3,4,0]][Math.floor(Math.random()*3)]
 $('artist').textContent=tracks[track][1]+'   ·   '+names[root%12]+(minor?' minor':' major')+' reference'
}
function renderLesson(index){
 const sr=ctx.sampleRate,out=ctx.createBuffer(1,sr*duration,sr),data=out.getChannelData(0)
 const {root,minor,time}=reference
 function note(key,t,len,volume,part=0){
  if(index>=0&&voice&&part!==voice)return
  const start=Math.round(t*sr),omega=2*Math.PI*440*2**((key-69)/12)/sr
  for(let i=0;i<len*sr&&i+start<data.length;i++){
   const u=i/sr,phase=omega*i
   const envelope=Math.min(1,u/.009,(len-u)/.07)*Math.exp(-1.55*u)
   data[start+i]+=volume*envelope*(Math.sin(phase)+.27*Math.sin(2*phase)+.14*Math.sin(3*phase)+.05*Math.sin(4.01*phase))
  }
 }
 if(index<0){
  const n=Math.floor(1.4*sr),start=Math.floor(time*sr)
  for(let c=0;c<buffer.numberOfChannels;c++){
   const x=buffer.getChannelData(c)
   const speed=2**((reference.shift||0)/12)
   const from=Math.min(start,Math.max(0,x.length-Math.ceil(n*speed)-1))
   for(let j=0;j<n;j++){
    const pos=from+j*speed,left=Math.floor(pos),mix=pos-left
    const value=(x[left]||0)*(1-mix)+(x[left+1]||0)*mix
    data[j]+=value*Math.min(1,j/(sr*.025),(n-j)/(sr*.09))/buffer.numberOfChannels
   }
  }
  note(root-24,1.5,duration-1.5,.21)
  ;[0,minor?3:4,7,12].forEach((v,i)=>note(root+v,1.5+.12*i,duration-1.5-.12*i,.13))
 }else if(mode===2){
  const scale=lesson[index][1]
  for(let i=0;i<4;i++)note(root-24,i,1,.18,2)
  pattern.forEach((degree,i)=>note(root+scale[degree],i*.5,.5,.24,1))
 }else if(mode>=4){
  lesson[index][1].forEach((v,k)=>{
   note(root+v,0,1.7,.16,k+1)
   note(root+v,1.8+k*.65,.65,.2,k+1)
  })
 }else{
  const scale=(minor?minorModes:majorModes)[0][1]
  lesson[index][1].forEach((degree,i)=>{
   const base=root+scale[degree],isMinor=minor?[0,3].includes(degree):degree===5
   note(base-24-(minor&&index===1&&i>0?12:0),i,.98,.22,1)
   ;[0,isMinor?3:4,7].forEach((v,k)=>{
    const pitch=base+v
    note(pitch>=root+12?pitch-12:pitch,i+.018*k,.96,.115,k+2)
   })
  })
 }
 return out
}
function spelling(degree,semitones){
 const letters='CDEFGAB',natural=[0,2,4,5,7,9,11]
 const letter=(letters.indexOf(names[reference.root%12][0])+degree)%7
 const diff=(reference.root+semitones-natural[letter]+6)%12-6
 return letters[letter]+(diff<0?'♭':'♯').repeat(Math.abs(diff))
}
function chordPair(event){return event.symbol+' ('+event.name+')'}
function chordLine(events){return events.map(chordPair).join(' → ')}
function choiceText(label,clip){
 if(!clip.isChord)return label
 const line=chordLine(clip.events)
 return label===clip.events.map(e=>e.symbol).join(' – ')?line:label+' · '+line
}
function inversionText(i){
 const degree=[0,2,4][i],scale=(reference.minor?minorModes:majorModes)[0][1]
 const root=names[reference.root%12]
 const symbol=(reference.minor?'i':'I')+['','⁶','⁶₄'][i]
 return chordPair({symbol,name:root+(reference.minor?'m':'')+(i?'/'+spelling(degree,scale[degree]):'')})
}
function progressionText(i){
 const [label,degrees]=lesson[i],symbols=label.split(' – ')
 const scale=(reference.minor?minorModes:majorModes)[0][1]
 return chordLine(degrees.map((d,k)=>({symbol:symbols[k],name:spelling(d,scale[d])+((reference.minor?[0,3].includes(d):d===5)?'m':'')})))
}
function explain(i){
 const [label,degrees,tip]=lesson[i]
 const scale=(reference.minor?minorModes:majorModes)[0][1]
 const notes=mode>=4?degrees.map((v,k)=>spelling(2*(((mode===5?i:0)+k)%3),v)):mode===2?pattern.map(d=>spelling(d,degrees[d])):
 degrees.map(d=>spelling(d,scale[d])+((reference.minor?[0,3].includes(d):d===5)?'m':''))
 $('hint').textContent=(mode===3?progressionText(i):mode===5?inversionText(i)+' · '+label+' · '+notes.join(' – '):label+'  ·  '+notes.join(' – '))+'  ·  '+tip
}
function compare(i){
 stop();preview=i;explain(i);play(1,i)
}
function chooseKey(i){
 const ref=references[i]
 show('Song reference',`<p>Choose the home key and where to start the song excerpt. The app uses your selection to generate the exercise.</p>
 <label>Key <select id="root">${names.map((name,j)=>'<option '+(j===ref.root%12?'selected':'')+'>'+name+'</option>').join('')}</select>
 <select aria-label="Tonality" id="quality"><option>Major</option><option ${ref.minor?'selected':''}>Minor</option></select></label>
 <p><label>Start in seconds <input id="position" type="number" min="0" value="${ref.time}" /></label></p>
 <button id="use" class="primary">Use reference</button>`)
 $('use').onclick=()=>{
 references[i]={root:60+$('root').selectedIndex,minor:!!$('quality').selectedIndex,time:Math.max(0,Number($('position').value)||0)}
 dialog.close();loadTrack(i)
 }
}
let voice=0
function voiceOptions(){
 const box=$('parts');box.replaceChildren()
 if(!harmony())return
 const choices=mode===2?['Full sound','Melody','Drone']:mode===3?['Full sound','Bass','Root','Third','Fifth']:['Full sound','Low','Middle','High']
 $('focusParts').querySelector('summary').textContent=voice?'Listening to '+choices[voice].toLowerCase()+' only':'Isolate a part'
 choices.forEach((label,i)=>{
  const button=document.createElement('button')
  button.className='pill';button.textContent=label
  button.setAttribute('aria-pressed',voice===i)
  button.onclick=()=>{
   if(!buffer)return
   stop();voice=i;voiceOptions();prepare();play(1)
  }
  box.append(button)
 })
 const ref=document.createElement('button')
 ref.textContent='Edit key';ref.className='pill'
 ref.onclick=()=>chooseKey(track)
 box.append(ref)
 if(mode===3||mode===5){
  const guide=document.createElement('button')
  guide.className='pill';guide.textContent='Chord notation';guide.onclick=openNotation
  box.append(guide)
  const quiz=document.createElement('button')
  quiz.className='pill';quiz.textContent='Inversion quiz';quiz.onclick=()=>openInversionQuiz()
  box.append(quiz)
 }
}
