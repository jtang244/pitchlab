function drawKey(queue,startOnC=false){
 if(!queue.length){
  const last=queue.previous
  const pool=Array.from({length:12},(_,i)=>i)
  for(let i=11;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[pool[i],pool[j]]=[pool[j],pool[i]]
  }
  if(startOnC){
   const index=pool.indexOf(0)
   ;[pool[0],pool[index]]=[pool[index],pool[0]]
  }else if(pool[0]===last)[pool[0],pool[1]]=[pool[1],pool[0]]
  queue.push(...pool)
 }
 queue.previous=queue.shift()
 return queue.previous
}
function rootMidi(pc){return pc<=6?60+pc:48+pc}
function quizKeyMenu(id,selection,song=false){
 const opts=[['all','All 12 keys'],...names.map((name,i)=>[String(i),name])]
 if(song)opts.unshift(['song','Song key'])
 return '<label class="keyMenu">Quiz key <select id="'+id+'">'+opts.map(([id,name])=>'<option value="'+id+'" '+(id===String(selection)?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'
}
let freeKey='song',freeQueue=[]
function setPracticeKey(){
 const original=references[track]
 if(freeKey==='song')return original
 const pc=freeKey==='all'?drawKey(freeQueue):Number(freeKey)
 return {...original,root:rootMidi(pc),shift:((pc-original.root%12+18)%12)-6}
}
