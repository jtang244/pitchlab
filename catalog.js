// Each passage begins seven seconds into its local excerpt. Guide pitches
// are listening anchors, not full chord transcriptions or whole-song keys.
const catalog=[
 ['House of the Rising Sun','HoliznaCC0','house-of-the-rising-sun',41.25,'Am','0:A 1.39:C 2.98:D 4.59:F 6.2:A','Sing A at the start, then follow the harmony up to C, D and F. Try the vocal part on its own.'],
 ['Advertime','Rafael Krux','Upbeat',16.05,'C','0.16:C 4.16:A','Hold C over the guitar. About halfway through, try A under that same C and listen for the shift into minor.'],
 ['Motions','Rafael Krux','Upbeat',8.08,'Am','0.12:A 1.62:F 4.12:C 5.62:G','Sing A, F, C and G with the piano. Try hearing A as home, then C. The notes stay the same.'],
 ['Fireworks','Alexander Nakarada','Electronic',9.15,'Dm','0:D 3.83:F','Listen for the sustained low D moving up to F. Test how long you can hold A across the change.'],
 ['Love Love Love','HoliznaCC0','power-pop',39.7,'Bb','0:Bb 2.03:F 4.1:C 6.2:D','Follow the bass from B♭ to F, C and D. Notice the short pickup just before C.'],
 ['And Just Like That','Bryan Teoh','Upbeat',8,'C','0.24:C 4.11:A 6.04:F','Match the bright C chord, then listen for A minor followed by F. Try humming E through the first change.'],
 ['Arpent','Kevin MacLeod','Electronic',16,'C','0:C 2:Eb 4:Ab 6:G','Solo the bass. Trace C, E♭, A♭ and G, then listen to the half step at the end in the full mix.'],
 ['Day Dreams','HoliznaCC0','power-pop',11.2,'A','0:A 3.62:C 7.28:B','Listen for the change from an A sound to a C sound. Compare their major thirds on the keyboard.'],
 ['Favorite','Alexander Nakarada','Electronic',17.2,'Am','0:A 2.91:G 3.72:C 4.58:F','Hum A, then follow the quick G and C changes before the longer F.'],
 ['Be Chillin','Alexander Nakarada','Upbeat',23.15,'Db','0.07:Db 1.99:Ab 2.96:Eb 3.92:F 5.85:Eb 6.82:Ab','Start on D♭, then try A♭ and F against the next changes. Follow the long notes underneath the rhythm.'],
 ['Backbeat','Kevin MacLeod','Electronic',10,'D','0:D 2:D 4:D 6:D','Hold D against the beat. Listen for F♯ and A above it, then test how much the harmony moves.'],
 ['Limit 70','Kevin MacLeod','Upbeat',20,'F#','0:Gb 2:Gb 4:Gb 6:Gb','Keep F♯ in your head while the upper parts move. Compare the sound of C♯ with C natural above it.'],
 ['Chronos','Alexander Nakarada','Electronic',8,'Bm','0:B 2:B 4:B','Find B in the lower register. Compare D with D♯ over it and listen for the minor third.'],
 ['Ukulele Song','Rafael Krux','Upbeat',30,'F','0:F 2:F 4.7:C','Listen for F major turning to F minor before the return to C. Sing the inner line A, A♭, G.'],
 ['Earth','HoliznaCC0','interstellar-pop-songs',8,'Dm','0:D 1.5:F 6.55:D','Try D and F against the repeating figure. Sing the lower note while following the higher one.'],
 ['Inventing Flight','Bryan Teoh','Upbeat',33.35,'A','0:A 2:A 4:A 6.6:C','Sing the A under the long opening harmony. Near the end, listen for the change of color as C arrives.'],
 ['City Sunshine','Kevin MacLeod','Upbeat',16,'Cm','0:C 2:C 4:C 6:C','Hold C while the high notes shift. Test E♭ and E over the low part and compare the two colors.'],
 ['Retro Synths','HoliznaCC0','power-pop',16,'Em','0:E 4:G 6:D','Follow the low synth. Sing E through the opening pulse, then match G and D in the second half.'],
 ['Inspiration','Rafael Krux','Upbeat',10,'F','0:F 4:G 6:C','Listen to the F sound, then try G and C near the end. Sing the last note before the piano does.'],
 ['Funky Pop','HoliznaCC0','power-pop',16,'Em','0:E 1.25:A 4:E 5.5:A','Match the short E and A sounds. Tap the beat while you alternate between those notes.'],
 ["3 am West End", "statusq", "Electronic", 19, "Fm", "0:F 0.74:Eb 2.1:Ab 4.68:F 6.1:Eb 7.32:Ab", "Try following F down to E♭ and then up to A♭. Check where the figure starts again.", "3-am-west-end"],
 ["50 Over The Speed Limit", "HoliznaCC0", "power-pop", 19, "Em", "0:E 2:E 4:G 6:C", "Sing E against the synth, then try G. Listen for the short C sound near the end.", "50-over-the-speed-limit"],
 ["A Small Town On Pluto", "HoliznaCC0", "power-pop", 19, "F", "0:F 2.49:G 5.15:F", "Track the back and forth movement between F and G. Compare the thirds of the two chords.", "a-small-town-on-pluto-1"],
 ["Americana", "HoliznaCC0", "rock-montage", 19, "E", "0:E 3:Gb 4:E", "Hold E under the guitar. Listen for the brief F♯ sound and the return to E.", "americana-1"],
 ["Back In The 80s", "HoliznaCC0", "power-pop", 19, "G", "0:G 1:C 4:G", "Hum G under the whole loop. Listen for C above it while the bass changes.", "back-in-the-80s"],
 ["Bouncing", "HoliznaCC0", "power-pop", 19, "G", "0:G 0.99:C 4.99:G", "Match the G chord and follow the shift to C. Hear how the third changes on the way back.", "bouncing"],
 ["Classic", "HoliznaCC0", "rock-montage", 19, "E", "0:E 2:E 4:E 6:E", "Keep E steady while the guitar changes color. Compare G and G♯ near the end.", "classic"],
 ["Dear Mr Super Computer", "HoliznaCC0", "power-pop", 19, "Em", "0:E 2:E 4:C 6:D", "Test E and G together before the synth shifts. Try C and D over the second half.", "dear-mr-super-computer"],
 ["Drama", "HoliznaCC0", "power-pop", 19, "Abm", "0:Ab 2:Db 4:Ab", "Check A♭ against the low part. Try D♭ when the harmony moves away, then sing the return.", "drama"],
 ["From Page to Practice", "Bryan Teoh", "Upbeat", 19, "A", "0:A 2:A 4:A", "Play A and E. Add C, then C♯, and listen for the third over that open fifth.", "from-page-to-practice"],
 ["Funshine", "Kevin MacLeod", "Upbeat", 19, "D", "0:D 2:D 5:G 6:D", "Sing the open fifth D to A. Listen for a change under the melody around the G sound.", "funshine"],
 ["Grunge", "HoliznaCC0", "rock-montage", 19, "Bm", "0:B 2:F 4:E 5:B", "Hum B, then try the distant F sound against the distorted guitar. Follow its step down to E.", "grunge"],
 ["Happy Whistling Ukulele", "Rafael Krux", "Upbeat", 19, "C", "0:C 2:E 3:C 5:F", "Pick out C underneath the whistle, then check E and F against the moving line.", "happy-whistling-ukulele"],
 ["Happy Dance", "HoliznaCC0", "power-pop", 19, "E", "0:A 0.99:E 4.99:A", "Try G♯ over E and C over the A minor chords. Which note makes the second chord sound minor?", "happy-dance-2"],
 ["Hear What They Say", "Kevin MacLeod", "Electronic", 19, "B", "0:B 2:Gb 3:B 5:B", "Check the B and F♯ relationship. Hum the fifth under the beat while tracking the lower part.", "hear-what-they-say"],
 ["Hippety Hop", "Alexander Nakarada", "Electronic", 19, "Bm", "0:B 1:D 4:Db 7:Gb", "Try B and D over the opening figure. Sing the move from D to C♯ before playing the second half.", "hippety-hop"],
 ["Jams", "HoliznaCC0", "rock-montage", 19, "Am", "0:A 1:E 3:A 4:E", "Follow the A and E sounds under the riff. Test G against both.", "jams"],
 ["Jupiter", "HoliznaCC0", "interstellar-pop-songs", 19, "Abm", "0:Ab 2:Ab 4:B", "Find the repeating A♭. Try B a minor third above it and listen for that shape.", "jupiter"],
 ["Mars", "HoliznaCC0", "interstellar-pop-songs", 19, "Em", "0:E 1:B 2:E 5:B", "Follow E down to B and back. Compare the two minor thirds G and D on the keyboard.", "mars-4"],
 ["Mercury", "HoliznaCC0", "interstellar-pop-songs", 19, "Bb", "0:Bb 1:C 3:Bb 4:C", "Contrast B♭ with C. Listen for the difference between a chord root and a melody note over it.", "mercury-1"],
 ["Mutant Club", "HoliznaCC0", "power-pop", 19, "Abm", "0:Ab 1:B 2:Ab 5:Ab", "Hold A♭ under the electronic pulse. Match the B sound before it drops back.", "mutant-club"],
 ["Pickled Pink", "Kevin MacLeod", "Upbeat", 19, "G", "0:G 2:C 5:G", "Sing G, then C, then G. Listen for the common note when the harmony changes.", "pickled-pink"],
 ["Pluto (yes Pluto too)", "HoliznaCC0", "interstellar-pop-songs", 19, "Abm", "0:Ab 1:A 2:Ab 3:Gb", "Compare A♭ and A over the synth. Check whether the half step sounds stable or passing.", "pluto-yes-pluto-too"],
 ["Punk", "HoliznaCC0", "rock-montage", 19, "Gb", "0:Gb 3:A 7:Gb", "Listen for the jump from F♯ to A. Try humming the guitar roots without the beat.", "punk"],
 ["Relaxing Ballad", "Alexander Nakarada", "Upbeat", 19, "F", "0:Bb 1:C 2:F 5:D", "Follow B♭ and C toward F. Try D minor when the phrase moves away again.", "relaxing-ballad"],
 ["Retro Soundtrack", "HoliznaCC0", "power-pop", 19, "C", "0:C 2:E 5:D", "Start with C and test E against the synth. Listen for the change toward D near the end.", "retro-soundtrack"],
 ["Saturn", "HoliznaCC0", "interstellar-pop-songs", 19, "Cm", "0:C 2:C 4:Ab 5:C", "Try holding C through the low A♭ sound. Follow the shared notes back into C minor.", "saturn-1"],
 ["Screen Saver", "Kevin MacLeod", "Upbeat", 19, "Bb", "0:Bb 2:Bb 4:Bb", "Sing B♭, D and F in turn. Which is easiest to keep steady through the changing texture?", "screen-saver"],
 ["Still Pickin", "Kevin MacLeod", "Upbeat", 19, "G", "0:G 1:D 4:G 6:D", "Sing G and D under the picking. Try B and B♭ to test the chord quality.", "still-pickin"],
 ["transcendental earth people", "HoliznaCC0", "power-pop", 19, "D", "0:D 2:D 4:D 7:A", "Hum D against the guitar. Listen for the fifth A and match it as the harmony shifts.", "transcendental-earth-people"],
 ["Uranus", "HoliznaCC0", "interstellar-pop-songs", 19, "Fm", "0:F 1:Ab 3:Db 4:Ab 5:Bb", "Try F then A♭. Listen for D♭ and test how long A♭ fits across the following change.", "uranus-1"],
 ["Venus", "HoliznaCC0", "interstellar-pop-songs", 19, "Gb", "0:Gb 1:Eb 2:Ab 6:E", "Follow the change into A♭ minor. Check where E takes over underneath the upper notes.", "venus-2"]
].map(([title,artist,collection,at,key,notes,cue,slug])=>{
 const id=slug||title.toLowerCase().replaceAll(' ','-')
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
  const request=fetch('audio/'+song.id+'.json?v=stems3').then(r=>{
   if(!r.ok)throw Error('Recording unavailable')
   return r.json()
  }).catch(e=>{songData.delete(song.id);throw e})
  songData.set(song.id,request)
 }
 return songData.get(song.id)
}
