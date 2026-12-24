// IDs are permanent storage keys and #lesson-N links. Only this list sets teaching order.
const learningPaths=[
 {name:'Foundations',ids:[52,0,63,53,54],goal:'Match a pitch, find home and measure the distance between notes.'},
 {name:'Melody by ear',ids:[55,56,62],goal:'Sing a short phrase, then play it back without looking at the keys.'},
 {name:'Chords',ids:[1,15,2,11,12,13,14,35,38],goal:'Identify one chord by its quality and its lowest note.'},
 {name:'Chord progressions',ids:[59,57,7,8,9,10,31,33,34,26,27,32,36,37,20,21,22,23,28,29,30],goal:'Follow the bass first, then hear how each chord leads to the next.'},
 {name:'Modes and scales',ids:[58,5,4,3,6,39,40,41,42,16,17,18,19],goal:'Compare scale degrees over a fixed home note. Finish by hearing those colors in harmony.'},
 {name:'Applied ear training',ids:[60,61,24,25,43,44,45,46,47,48,49,50,51],goal:'Work out a recording in layers, then play along with the original.'}
]
const courseOrder=learningPaths.flatMap(path=>path.ids)
const pathFor=id=>learningPaths.find(path=>path.ids.includes(id))
const pathStep=id=>pathFor(id).ids.indexOf(id)+1
const lessonCode=id=>(learningPaths.indexOf(pathFor(id))+1)+'.'+pathStep(id)

function addPathDrills(lessons,tasks){
 function drill(source,title,intro,task,...choices){
  const id=lessons.length
  songSets.push(songSets[source].slice())
  lessons.push([pathFor(id).name,title,intro,lessons[source][3],...choices])
  tasks.push(task)
 }
 drill(0,'Higher or lower?','Hum the first pitch. Keep humming as the second note sounds. Did it move up, down or stay put?',
  'Pause after two sung notes and copy their direction.',
  ['Higher','3 5','The second pitch rises.'],['Same','3 3','Both notes match.'],['Lower','3 1','The second pitch falls.'])
 drill(1,'Steps and leaps','Start on home. A major second moves one whole step. A major third skips a scale note. A perfect fifth reaches the fifth note of the scale.',
  'Find two pitches on the piano and count the semitones between them.',
  ['Major second','1 2','Two semitones.'],['Major third','1 3','Four semitones.'],['Perfect fifth','1 5','Seven semitones.'])
 drill(0,'Sing the scale degrees','Call home 1. Sing 1, 2, 3, 4, 5 slowly. Hum the last note of each example and find it on the piano before checking.',
  'Sing the home note, then try to find 2, 3 and 5 over the recording.',
  ['Second','1 2','One step above home.'],['Third','1 3','Skip the second to reach 3.'],['Fifth','1 5','The fifth is seven semitones above home.'])
 drill(0,'Copy three notes','Choose Play by ear. Let the home note pass, sing the next three notes, then enter them from memory. Start with the direction of each move.',
  'Copy the first three notes you can sing clearly. Check one note at a time.',
  ['Up then down','1 3 2','The third note steps back.'],['Keep climbing','1 2 3','Both moves are steps up.'],['Down to home','3 2 1','Two steps lead home.'])
 drill(4,'Hear the ending','Hold the first three pitches in memory. Listen for where the last two land. Use Play by ear to copy the whole phrase.',
  'Sing a short phrase without its final note. Predict the ending and check it.',
  ...lessons[0].slice(4))
 drill(7,'Two-chord changes','Start with I, the home chord. Sing its root. IV rises five semitones from home and V rises seven. Compare just these two destinations.',
  'Find home and hum the next bass note. Test IV and V on the piano.',
  ['To IV','I IV','The bass moves up a fourth.'],['To V','I V','The bass moves up a fifth.'])
 drill(5,'Major and natural minor','Keep the same tonic. Compare the third, then the sixth and seventh. Natural minor lowers all three by a semitone.',
  'Sing the first three scale degrees. Try both versions of the third.',
  ['Major','1 2 3 4 5 6 7 8','The seventh sits a half step below home.'],
  ['Natural minor','1 2 ♭3 4 5 ♭6 ♭7 8','The seventh sits a whole step below home.'])
 drill(7,'Trace the bass','Sing only the lowest pitch of each chord. Switch on Bass only to check your line, then switch it off and follow the same pitches in the full chords.',
  'Solo the bass. Write down its direction at each change before adding the other parts.',
  ...lessons[7].slice(4))
 drill(0,'Transcribe a melody','Open Song examples and loop a recording. Sing a short line, pause and find it on the piano. Write down the degrees. Repeat from memory before checking against the loop.',
  'Isolate the lead or vocals. Learn two notes at a time, then join the fragments and play the full line over the recording.',
  ...lessons[0].slice(4))
 drill(9,'Add accompaniment','Hum the tune over a loop. Play the bass with your left hand, then add the melody with your right. Replace each bass note with a chord when both lines feel steady.',
  'Alternate the bass stem and full mix. Try one chord per change, then sing or play the tune above it.',
  ...lessons[9].slice(4))
 drill(0,'Join two phrases','Use Play by ear. Copy the first three notes, then the last three. Replay once and enter all six without stopping.',
  'Learn two short phrases separately. Play them back to back without the recording, then listen again.',
  ['Repeat','1 3 2 1 3 2','The second group repeats the first.'],
  ['Return home','1 3 2 3 2 1','The last three notes descend to home.'])
 drill(1,'Major or minor?','Sing the first and last pitches. They stay put. Compare the middle pitch to hear how a single semitone changes major to minor.',
  'Find home with your voice. Try both thirds above it and listen for which one fits.',
  ['Major','1 3 5','The middle pitch is four semitones above home.'],
  ['Minor','1 ♭3 5','The middle pitch is three semitones above home.'])
}
