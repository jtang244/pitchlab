// Each passage begins seven seconds into its local excerpt. Guide pitches
// are listening anchors, not full chord transcriptions or whole-song keys.
const catalog=[
 ['House of the Rising Sun','HoliznaCC0','house-of-the-rising-sun',41.25,'Am','0:A 1.48:C 2.91:D 4.38:F','Sing A at the start, then follow the harmony up to C, D and F. Try the vocal part on its own.'],
 ['Advertime','Rafael Krux','Upbeat',16.05,'C','0:C 4:A','Hold C over the guitar. About halfway through, try A under that same C and listen for the shift into minor.'],
 ['Motions','Rafael Krux','Upbeat',8.08,'Am','0:A 1.95:F 3.95:C 5.95:G','Sing A, F, C and G with the piano. Try hearing A as home, then C. The notes stay the same.'],
 ['Fireworks','Alexander Nakarada','Electronic',9.15,'Dm','0:D 3.83:F','Listen for the sustained low D moving up to F. Test how long you can hold A across the change.'],
 ['Love Love Love','HoliznaCC0','power-pop',39.7,'Bb','0:Bb 2:F 3.98:C 6:D','Follow the bass from B♭ to F, C and D. Notice the short pickup just before C.'],
 ['And Just Like That','Bryan Teoh','Upbeat',8,'C','0:C 3.9:A 5.9:F','Match the bright C chord, then listen for A minor followed by F. Try humming E through the first change.'],
 ['Arpent','Kevin MacLeod','Electronic',16,'C','0:C 2:Eb 4:Ab 6:G','Solo the bass. Trace C, E♭, A♭ and G, then listen to the half step at the end in the full mix.'],
 ['Day Dreams','HoliznaCC0','power-pop',11.2,'A','0:A 3.62:C 7.28:B','Listen for the change from an A sound to a C sound. Compare their major thirds on the keyboard.'],
 ['Favorite','Alexander Nakarada','Electronic',17.2,'Am','0:A 4.8:F','Start by humming A. Listen for the F harmony later in the phrase and try A over both.'],
 ['Be Chillin','Alexander Nakarada','Upbeat',23.15,'Db','0:Db 1.95:Ab 3:Eb 4:F','Start on D♭, then try A♭ and F against the next changes. Follow the long notes underneath the rhythm.'],
 ['Backbeat','Kevin MacLeod','Electronic',10,'D','0:D 2:D 4:D 6:D','Hold D against the beat. Listen for F♯ and A above it, then test how much the harmony moves.'],
 ['Limit 70','Kevin MacLeod','Upbeat',20,'F#','0:Gb 2:Gb 4:Gb 6:Gb','Keep F♯ in your head while the upper parts move. Compare the sound of C♯ with C natural above it.'],
 ['Chronos','Alexander Nakarada','Electronic',8,'Bm','0:B 2:B 4:B','Find B in the lower register. Compare D with D♯ over it and listen for the minor third.'],
 ['Ukulele Song','Rafael Krux','Upbeat',30,'F','0:F 2:F 4.7:C','Listen for F major turning to F minor before the return to C. Sing the inner line A, A♭, G.'],
 ['Earth','HoliznaCC0','interstellar-pop-songs',8,'Dm','0:D 1.5:F 6.55:D','Try D and F against the repeating figure. Sing the lower note while following the higher one.'],
 ['Inventing Flight','Bryan Teoh','Upbeat',33.35,'A','0:A 2:A 4:A 6.6:C','Sing the A under the long opening harmony. Near the end, listen for the change of color as C arrives.'],
 ['City Sunshine','Kevin MacLeod','Upbeat',16,'Cm','0:C 2:C 4:C 6:C','Hold C while the high notes shift. Test E♭ and E over the low part and compare the two colors.'],
 ['Retro Synths','HoliznaCC0','power-pop',16,'Em','0:E 4:G 6:D','Follow the low synth. Sing E through the opening pulse, then match G and D in the second half.'],
 ['Inspiration','Rafael Krux','Upbeat',10,'F','0:F 4:G 6:C','Listen to the F sound, then try G and C near the end. Sing the last note before the piano does.'],
 ['Funky Pop','HoliznaCC0','power-pop',16,'Em','0:E 1.25:A 4:E 5.5:A','Match the short E and A sounds. Tap the beat while you alternate between those notes.']
].map(([title,artist,collection,at,key,notes,cue])=>{
 const id=title.toLowerCase().replaceAll(' ','-')
 const pitch=n=>['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'].indexOf(n==='F#'?'Gb':n)
 const source=artist==='HoliznaCC0'
  ?'https://freemusicarchive.org/music/holiznacc0/'+collection+'/'+id+'/'
  :'https://github.com/0lhi/FreePD/blob/stream/'+collection+'/'+encodeURIComponent(title)+'.mp3'
 const guide=notes.split(' ').map(pair=>{const [t,n]=pair.split(':');return {at:+t,pc:pitch(n)}})
 return {id,title,artist,source,at,root:60+pitch(key.replace('m','')),minor:key.endsWith('m'),time:7,guide,cue}
})
const songData=new Map()
function getAudio(trackIndex){
 const song=catalog[trackIndex]
 if(!songData.has(song.id)){
  const request=fetch('audio/'+song.id+'.json').then(r=>{
   if(!r.ok)throw Error('Recording unavailable')
   return r.json()
  }).catch(e=>{songData.delete(song.id);throw e})
  songData.set(song.id,request)
 }
 return songData.get(song.id)
}
