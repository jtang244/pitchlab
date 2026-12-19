/* Each list is in course order. A source key links to a discussion of the passage. */
const reading={
 modes:'https://www.ethanhein.com/wp/2024/identifying-the-diatonic-modes/',
 lyd:'https://wp.nyu.edu/musedlab/tag/lydian-mode/',
 jp:'https://chromaticdreamers.com/analyzing-jpop-song-chord-progressions/',
 road:'https://en.wikipedia.org/wiki/Royal_road_progression',
 sub:'https://www.hooktheory.com/blog/tritone-substitutions/',
 iv:'https://www.studybass.com/lessons/harmony/the-minor-iv-chord/',
 sus:'https://blog.discmakers.com/2021/09/suspended-chords-in-your-songs/',
 sixth:'https://blog.discmakers.com/2021/01/sixth-chords/',
 ninth:'https://aquifermusic.co.uk/wp/wp-content/uploads/2020/04/Every-Breath-You-Take-new.pdf#page=3',
 aug:'https://blog.discmakers.com/2019/05/using-augmented-chords-in-your-songs/',
 cad:'https://www.aaronkrerowicz.com/beatles-blog/the-beatles-use-of-deceptive-cadences',
 jazz:'https://sites.google.com/nyu.edu/nyu-theory-anthology/pop-harmony/ii-v-i',
 dim:'https://www.dummies.com/article/academics-the-arts/music/instruments/guitar/how-to-use-diminished-7ths-as-passing-chords-on-the-guitar-155164'
}
const listeningSets=[
// Tonic, triads, inversions
[
 [0,'G as home','Sing G over the groove. Pause on a different bass note and keep the G going.','modes'],
 [1,'C as home','Use the gaps between vocal phrases to hum C. Check it against the horns.','modes'],
 [9,'Minor tonic','Match the low D. Listen for the return to D minor after the saxophone phrase.','modes'],
 [12,'A as home','Keep singing A as the band moves between Am7 and D7.','modes'],
 [7,'Repeated bass','Try holding D as the groove repeats. Does a changing vocal note move your sense of home?','modes'],
 [22,'Home in the chorus','Find D as the chorus starts. Hear the phrase close with G, A and D.','jp']],
[
 [22,'Major to minor','Follow D to A to Bm in the chorus. Hear how the third chord changes quality.','jp'],
 [41,'Major to minor','Listen to the first three verse chords. Sing the third of the minor chord.'],
 [40,'Same root','Listen for the F chord turning into F minor. The root stays put.','iv'],
 [21,'Minor arrival','The move from C♯7 to F♯ minor is a good place to hear a minor third above a new bass note.','jp'],
 [32,'Piano triads','Play C and A minor. Listen for the notes they have in common as the piano changes.'],
 [25,'Minor to major','Find the repeated Am to Em and F to C pairs. Compare the two qualities.','jp']],
[
 [48,'Bass below the piano','In the opening piano pattern, track the bass from A to G♯. The second chord is E over G♯.'],
 [32,'Descending bass','Listen for a descending bass in the piano turnaround. Which chords keep their root on top?'],
 [92,'Moving bass','Follow the low notes separately from the vocal. Try fitting a major chord over a bass note other than its root.'],
 [90,'Organ and bass','Hum the falling bass under the organ, then listen higher for the chord that continues above it.'],
 [89,'Guitar voicings','Follow the opening descent one semitone at a time. Notice how the upper guitar notes move independently.'],
 [45,'Piano voicings','Choose two adjacent piano chords. Sing the lowest note first, then test a different note as the root.']],
// Modes
[
 [2,'F Lydian','In the opening groove, hear B natural over F. Compare B♭, the fourth in F major.','modes'],
 [3,'G Lydian','Hold G under the opening figure. Listen for C♯ rising into D.','modes'],
 [86,'Lydian melody','Hum the sustained home note under the guitar. Locate the raised fourth against it.'],
 [4,'Two-chord vamp','Treat F as home over F and G. Listen for B in G major. Try hearing the same loop from C.','lyd'],
 [5,'Two possible centers','Try hearing the lower chord of the repeating pair as I. Sing the raised fourth over it.','lyd'],
 [1,'Major comparison','Start on C. Sing F and F♯ against this Ionian example. Which one belongs to the melody?','modes']],
[
 [6,'Mixolydian ending','In the long ending, follow F to E♭ to B♭. E♭ is the flat seventh of F.','modes'],
 [7,'Mixolydian groove','Hold D while listening for C natural. Compare the stronger leading tone C♯.','modes'],
 [52,'Flat seventh','Track the move from E major down to D major in the verse.'],
 [54,'Chorus','Test D as home. Listen for the C chord before G and the return to D.'],
 [99,'Major with ♭VII','Compare the tonic major sound with the chord one whole step below it.'],
 [0,'Major comparison','Try F♯ over this G major groove and compare it with F natural.','modes']],
[
 [11,'Two Dorian centers','Start in D. Sing B natural over D minor. Follow the same color up a half step in the bridge.','modes'],
 [12,'Dorian sixth','Listen for F♯ in the D7 chord. Over A minor, that pitch is the natural sixth.','modes'],
 [13,'Minor to major IV','In the vocal groove, listen for a G minor sound alternating with C7. Sing E natural.','modes'],
 [9,'Aeolian sixth','Find B♭ above D in the saxophone hook. Contrast it with the B natural in D Dorian.','modes'],
 [8,'Natural minor','Follow the minor tonic to the minor fifth chord. Try a flat sixth over the loop.','modes'],
 [10,'D minor comparison','Sing D as the center. Try B♭ and B natural in turn over the repeating pattern.','modes']],
[
 [17,'Locrian comparison','Focus on the verse bass riff. Listen for the lowered fifth. The whole arrangement need not stay in one mode.','modes'],
 [15,'Phrygian riff','Use F as your anchor and listen for the close G♭ above it.','modes'],
 [14,'Phrygian chords','Listen for A minor moving to G minor. Its B♭ is a half step above A.','modes'],
 [16,'Opening section','Take D♯ as home. Try E directly above it, then test the fifth against the groove.','modes'],
 [83,'Flat second','In the main riff, listen for the tight E to F motion. Check the fifth separately.'],
 [11,'Dorian comparison','Hear a whole step above the tonic and a perfect fifth. Compare both with the Locrian example.','modes']],
// Progressions
[
 [20,'I–V–IV','Follow E♭ to B♭ to A♭ in the chorus. These are the same three roots as the 1–5–4 exercise.','jp'],
 [38,'I–IV–V','Sing the roots D, G and A with the repeating guitar figure.'],
 [21,'IV–V–I','The chorus moves D to E to A. Start counting at A to understand the same three chords in a different order.','jp'],
 [25,'IV–V–I','Find the F to G to C cadence at the end of the chorus.','jp'],
 [22,'Extra minor chord','Track D and A, then notice B minor before the later G and A.','jp'],
 [6,'Flat-seven comparison','The ending sounds like three familiar major chords. Compare the second root with V and then with ♭VII.','modes']],
[
 [96,'Deceptive arrival','Listen near the ending for a dominant that goes to a minor chord before the final return.','cad'],
 [59,'V to vi','Follow the rise from IV through V to vi in the verse. The bass keeps climbing instead of returning home.'],
 [32,'V to vi','In the opening progression, listen for G moving to Am instead of C.'],
 [20,'V to I','Find the F minor to B♭ to E♭ connection. Hear how firmly the last two chords resolve.','jp'],
 [21,'V to I','Listen for E resolving to A after D in the chorus. Pause after E and predict A.','jp'],
 [25,'Closing cadence','Hear the final G to C in the chorus. Compare this arrival with holding an A minor chord instead.','jp']],
[
 [51,'I–V–vi–IV','Follow the four evenly spaced bass notes. Sing the root of chord three before the bass gets there.'],
 [32,'Opening loop','Hear C, G, Am and F. Listen for the change in the second half of the phrase.'],
 [49,'Reggae phrasing','Track the bass through I–V–vi–IV while the guitar accents the offbeats.'],
 [50,'Longer loop','The opening piano starts with I–V–vi–IV. Catch the different third chord on the next pass.'],
 [22,'Variant','The chorus goes D, A, Bm, A. Spot the return to V where the exercise uses IV.','jp'],
 [81,'Different order','Listen for the minor chord immediately after the tonic in the verse. Compare I–vi–IV–V with I–V–vi–IV.']],
[
 [8,'Minor v','Use the shift from C♯ minor to G♯ minor to hear the unraised seventh.','modes'],
 [18,'Minor and dominant','In the chorus, compare Gm7 before Cm7 with the later G7 before Cm7. Listen for B♭ becoming B.','jp'],
 [19,'Major dominant','In the chorus, D♯ major points to G♯ minor. Sing the leading tone into the minor root.','jp'],
 [94,'Dominant in minor','Hear A major pulling back toward D minor. Sing C♯ up to D.'],
 [95,'Descending minor bass','Trace the descending four-chord figure. The major dominant sends it back to the top.'],
 [31,'Minor-key tension','Follow the sustained dominant tension in the verse. Try lowering the third of the dominant.','sub']],
// Chord colors
[
 [61,'Sus4 and sus2','Follow the repeating guitar shape. Listen for a note moving above and below the third.','sus'],
 [100,'Sus4 release','Catch the rapid acoustic guitar changes. Sing the fourth falling to the third.'],
 [62,'Sustained upper notes','Hum one of the high guitar notes as the bass changes. Test whether it becomes a suspended fourth.'],
 [37,'Guitar embellishments','Listen for upper notes resolving over the same bass in the opening guitar pattern.'],
 [99,'Opening chord','Try a plain major triad against the first chord. Listen for the extra suspended tension.'],
 [60,'Ninth comparison','The guitar outlines added notes. Test whether the third is still present when the ninth sounds.','ninth']],
[
 [33,'Major 7 to dominant 7','Follow the verse line C, B, B♭ against a C harmony. The seventh drops by one semitone.'],
 [12,'Dominant seventh','Hear the D7 in the vamp. Try replacing its C with C♯ to compare the two seventh colors.','modes'],
 [27,'Major seventh','Hold the opening root and listen for a pitch a half step below the octave. Compare the dominant that follows.','sub'],
 [18,'Dominant seventh','Listen for G7 moving to Cm7 in the chorus. Check the F above G.','jp'],
 [71,'Seventh chords','Pick out a dominant seventh before a major arrival. Sing its seventh down into the next chord.'],
 [21,'Dominant to minor','Test C♯7 before F♯ minor. Change B to B♯ to hear why a major seventh would sound different.','jp']],
[
 [103,'Major sixth','Hear the added sixth above the opening D chord. Try B and C♯ against D.','sixth'],
 [96,'Final sixth','At the final G chord, listen for E in the vocal harmony. It sits a whole step above D.'],
 [33,'Moving top voice','Follow the upper note from a major seventh to a flat seventh. Sing the next step down to a sixth.'],
 [27,'Jazz voicings','Try a sixth and a major seventh above the first stable major harmony. Listen to which one sits closer to the melody.'],
 [70,'Vocal and orchestra','Choose a long major chord underneath the vocal. Sing 5, 6, 7 and check which tone the accompaniment sustains.'],
 [12,'Seventh comparison','Listen for C in the D7 chord and try B over the same root to compare a sixth.','modes']],
[
 [60,'Added ninth','Trace the guitar arpeggio, listening for both the ninth and third over the same bass.','ninth'],
 [26,'IV with added ninth','Listen to the first chord of the royal-road figure. Compare it with a plain IV triad.','road'],
 [61,'Suspended comparison','Hum the changing pitch in the guitar hook. Test whether the third stays when the second appears.','sus'],
 [62,'Upper strings','Follow the notes held across the guitar shapes. Where do you hear a second against a changing root?'],
 [53,'Guitar melody','Treat the high guitar notes as a melody. Sing the ninth above the first root and compare it with the riff.'],
 [66,'Open strings','Hold the highest ringing guitar note across a chord change. Test whether it becomes a second, third or fifth.']],
[
 [39,'Augmented opening','Listen to the opening guitar chord. Sing the raised fifth as it leads into the next harmony.'],
 [34,'Augmented tension','Listen to the bridge. Follow a chromatic inner voice as the harmony pulls away from the tonic.'],
 [19,'Diminished chord','Catch the short diminished chord immediately before the major dominant in the chorus.','jp'],
 [97,'Diminished passing chord','In the bridge, isolate the short unstable chord in the climbing keyboard line.','dim'],
 [98,'Chromatic movement','Listen for a diminished passing sound in the moving accompaniment. Try singing the bass in half steps.'],
 [40,'Major-third comparison','The second chord is a major III. Test its perfect fifth before trying an augmented fifth.']]
,
// Modal harmony
[
 [12,'i7–IV7','Follow the bass from A to D. The F♯ above D is the note that gives the pair its Dorian sound.','modes'],
 [13,'G minor to C7','Listen under the vocal solo. The third of C7 is E, the natural sixth above G.','modes'],
 [58,'Minor vamp','Listen to the move from D minor toward G major. Hum the B natural over the bass change.'],
 [56,'Dorian reading','Try B as the center of the loop. Follow Bm to D to F♯m to E and sing G♯ over E.'],
 [11,'Melodic comparison','Find the sixth of D Dorian before the move up a semitone. Imagine that note as the third of a G chord.','modes'],
 [9,'Aeolian comparison','Compare the B♭ in D minor with the B natural you heard over G major.','modes']],
[
 [6,'Coda','Trace F, E♭, B♭ and F in the ending. The second chord starts one whole step below home.','modes'],
 [52,'Verse','Play E and D as major chords. Listen to the downward whole step in the guitar.'],
 [54,'Chorus roots','Hum D, C and G. Which chord follows the flat seventh?'],
 [63,'Ambiguous center','Treat D as I over D, C and G. Now hear G as I. Compare how C changes function.'],
 [53,'Verse riff','Listen for the root a whole step below home in the guitar loop. The recording is tuned down a semitone.'],
 [7,'Melody comparison','Find the flat seventh in the vocal line even when the bass stays still.','modes']],
[
 [4,'F and G','Give each chord a name before deciding what feels like home. Listen for B in the higher chord.','lyd'],
 [5,'Two-chord figure','Listen for the roots rising by a whole step. Treat the lower major chord as home and sing its raised fourth.','lyd'],
 [2,'Lydian opening','Listen for B natural over F and build a G major chord around that B.','modes'],
 [3,'Raised fourth','Over G, compare A major and A minor. Listen for C♯ as the deciding note.','modes'],
 [86,'Melody comparison','Sing the raised fourth in the guitar melody. Use it as the third of a major II chord.'],
 [102,'Secondary chord comparison','In D, listen for E major in the verse. Does it sound like a stable color or a push toward another chord?']],
[
 [84,'Opening vamp','The first two chord roots are a half step apart. Hear F♯ moving up to G.'],
 [83,'Guitar riff','Listen for E to F. Sing the bass alone, then test an F major chord over the higher note.'],
 [14,'Flat second inside a chord','The G minor chord contains B♭. Hear how close it sits to the A tonic.','modes'],
 [15,'Melodic flat second','Sing F, then G♭ over the repeating riff. Listen for the narrow gap between them.','modes'],
 [16,'Phrygian groove','Focus on the opening section. Match the center and try a major chord one semitone above it.','modes'],
 [30,'Major-key comparison','Listen for the E♭ chord against D. A flat-II chord can appear outside a Phrygian piece.','sub']],
// Borrowing and cadences
[
 [40,'IV–iv–I','In the last two chords of the loop, sing A down to A♭ and on to G as the loop starts again.','iv'],
 [41,'Pre-chorus','Listen for F major becoming F minor on its way back to C. Sing the inner note, not the root.'],
 [34,'Minor subdominant','Find the shift from D major to D minor. The upper note F♯ falls to F.'],
 [68,'Major and minor IV','Listen for the change of quality over F. Which note moves while the root holds?'],
 [33,'Descending line comparison','Follow the chromatic line over C. Compare that motion with the falling third of a borrowed iv.'],
 [21,'Major IV comparison','Hear D major in the D–E–A phrase. Try D minor in its place to test the borrowed sound.','jp']],
[
 [23,'Secondary dominant','Follow D♯7 to G♯ in the chorus. The first chord is the dominant of the second.','jp'],
 [44,'Dominant chain','Listen for F♯7 before the B harmony. Hear how the third of F♯7 leads to B.'],
 [59,'Dominant of vi comparison','Listen for the E major sound pulling toward A minor. Compare the destination with V.'],
 [102,'Major II','Hear the E major chord in D. Notice how the expected A arrival is delayed.'],
 [27,'Dominant with a detour','Listen to the second dominant sound and follow what happens before home returns.','sub'],
 [29,'Chromatic comparison','Follow the dominant chords in the chorus. Predict a resolution, then check where the bass actually goes.','sub']],
[
 [21,'C♯7 to F♯m','In A major, C♯7 pulls toward the relative minor. Sing E♯ rising to F♯.','jp'],
 [24,'D7 to Gm','In the chorus, listen for the major chord on degree three just before G minor.','jp'],
 [20,'G7 to Cm','Hear G7 introduce C minor in the E♭ major chorus. Sing B natural resolving upward.','jp'],
 [23,'F7 to B♭m','Listen for the dominant chord leading to the relative minor. Test its third against the destination root.','jp'],
 [19,'Major III to vi','Follow D♯ major into G♯ minor in the chorus. Sing the semitone that leads to G♯.','jp'],
 [18,'Relative-key comparison','Hear the change from G minor to G7 before C minor. In E♭ major that G7 targets vi.','jp']],
[
 [72,'Major and minor cadences','Follow the cycle of fifths. Find a major arrival, then listen for the half-diminished chord leading into a minor cadence.'],
 [71,'Circle of fifths','Listen for a minor seventh, dominant seventh and major seventh in succession. Sing only the roots.'],
 [78,'Repeating ii–V–I','Tap three separate chord attacks. Try Dm7, G7 and Cmaj7 on the keyboard.'],
 [20,'Major cadence','Find F minor to B♭ to E♭ in the chorus. Compare the simpler triads with the seventh-chord lesson.','jp'],
 [75,'Rapid changes','Choose one short stretch where the fast changes slow into a ii–V–I. Identify just the arrival first.'],
 [27,'Substitution comparison','Listen for the bass sliding toward home in place of the usual dominant jump.','sub']],
// Pop arrangements
[
 [18,'Chorus','Trace A♭, B♭, Gm7 and Cm7. From E♭ major the roots spell 4–5–3–6.','jp'],
 [26,'Added ninth','Listen for the added ninth on IV before V and the two minor sevenths. Sing the roots without the extra notes.','road'],
 [107,'IVmaj7 to V','Follow the move up from IV to V, then down to iii7. Listen for vi7 at the end.','road'],
 [24,'Dominant variation','Compare the D7 before Gm with a plain D minor. The root is the same, the third is higher.','jp'],
 [21,'Tonic variation','Listen for D and E landing on A. Compare the third root with iii in the exercise.','jp'],
 [23,'Related turnaround','Follow the second half of the chorus phrase and locate the dominant that leads back to vi.','jp']],
[
 [107,'Major seventh on IV','Focus on the top of IVmaj7 before V. The two following minor chords have sevenths too.','road'],
 [18,'Minor sevenths','Listen to the third and fourth chords of the chorus. Compare Gm and Cm triads with Gm7 and Cm7.','jp'],
 [26,'Added color','Hear the ninth in the opening chord of the figure and compare it with a major seventh.','road'],
 [24,'Dominant on degree three','Follow F to D7 to Gm. Sing F♯ resolving to G.','jp'],
 [20,'Dominant turn','Hear the bright third of G7 before C minor. Compare Gm7 against the same bass note.','jp'],
 [101,'Seventh-chord comparison','Follow the moving bass in the intro. Pick one chord and compare a plain triad with a seventh built on its root.']],
[
 [48,'A to E/G♯','Hum the falling bass under the opening pattern. Compare the first two notes with a root-position E chord.'],
 [89,'Chromatic descent','The guitar starts with a falling chromatic line. Trace the lowest note rather than the highest picked note.'],
 [90,'Stepwise descent','Hold the first bass note and sing each lower step in the organ introduction.'],
 [88,'Descending inner part','Track the descending notes above the low drone. Compare what the bass does with what the guitar suggests.'],
 [32,'Piano turnaround','Listen for the stepwise walk back to C. Try matching one low note at a time.'],
 [95,'Minor descent','Count four descending bass notes. Compare the final half step with the larger steps before it.']],
[
 [88,'Low D','Hold the low guitar D while the upper notes descend. Check whether the first bass note is still sounding.'],
 [61,'Sustained root','Hum F underneath the opening changes. Compare the movement above it with the repeated root.','sus'],
 [7,'Bass ostinato','Focus on the repeated low pattern. Is it a single pedal note or a short riff that keeps coming back?','modes'],
 [82,'Riff comparison','Sing the lowest repeated pitch. Notice when the whole riff moves to a new root.'],
 [55,'Bass comparison','Separate the repeating bass figure from the chords above it. Count how many pitches form the figure.'],
 [51,'Moving roots comparison','Try holding the first bass note across the loop, then follow the recording’s changing roots.']],
[
 [97,'Bridge','Follow the keyboard bass up two half steps. The diminished seventh sits on the middle step.','dim'],
 [98,'Passing harmony','Follow the short chromatic move in the backing. Compare its duration with the longer chords on either side.'],
 [19,'Diminished approach','In the chorus, listen for the diminished chord a half step below D♯ major.','jp'],
 [35,'Moving shapes','Follow the rising guitar shapes near the beginning. Locate a halfway bass pitch between two stable notes.'],
 [89,'Bass comparison','The intro descends chromatically. Check how much of each chord changes with the bass.'],
 [39,'Augmented comparison','Listen to the opening chord. Compare its raised fifth with the lowered fifth in a diminished chord.']],
[
 [27,'Flat-II dominant','Listen for the last bass note before home. It is a half step above the destination.','sub'],
 [29,'Chorus','Follow the line of descending dominant chords. Listen for the pull of each half step.','sub'],
 [28,'Intro variation','The opening uses a major flat-II triad. Compare its bass motion with a full dominant seventh.','sub'],
 [31,'Verse','Listen for the unexpected dominant movement in the minor-key verse. Try the conventional V chord as a comparison.','sub'],
 [30,'Flat-II triad','Hear E♭ above a D center. Compare its notes with E♭7 to hear what the extra seventh would add.','sub'],
 [105,'K-pop example','Follow the chromatic bass approach. Try singing the destination before the chord arrives.','sub']],
[
 [18,'Two linked phrases','Track the first four chorus chords, then hear A♭ and G7. Which chord points to C minor?','jp'],
 [24,'Six roots','Follow B♭, E♭, F, D, G and D in the chorus. Compare the two D chords.','jp'],
 [23,'Extended dominant chain','Follow the arrival on the major tonic, then listen for D♯7 leading to G♯ and F7 leading back to minor.','jp'],
 [20,'Alternating cadences','In the chorus, find a major arrival and a later move through G7 to Cm. Count the changes between them.','jp'],
 [22,'Repeated phrase','Count D, A, Bm, A, G and D. Sing the fourth root before it happens.','jp'],
 [21,'Relative minor','Listen for D, E and A followed by C♯7 and F♯m7. Which chord restarts the phrase?','jp']]
]
function lessonRecords(i,song,title,task){
 const playlist=listeningSets[i].map(([index,focus,cue,source])=>({
  ...recordings[index],focus,cue,source:reading[source]
 }))
 const [name,jp,id]=zuto[song]
 playlist.push({name,artist:'ZUTOMAYO',apple:appleIds[song],focus:'Try it by ear',cue:task,jp,id})
 const box=$('songExamples')
 const storage='pitchlabListening-'+title
 let heard=[]
 try{heard=JSON.parse(localStorage.getItem(storage)||'[]')}catch{}
 const renderList=()=>{
  box.innerHTML=`<div class="recordHeading"><h2>Song examples</h2><span>${heard.length} / ${playlist.length} studied</span></div>
  <p>Play an Apple Music preview or open the full track for the section named in the listening cue.</p>
  <div class="songRows">${playlist.map((item,k)=>`<button data-record="${k}"><b>${icon('play',13)}</b><span>${item.name}<small>${item.artist}</small></span><em>${item.focus}</em>${heard.includes(item.apple)?icon('check',18):icon('chevron',16)}</button>`).join('')}</div>`
  box.querySelectorAll('[data-record]').forEach((btn,k)=>btn.onclick=()=>openRecord(k))
 }
 function openRecord(k){
  const item=playlist[k]
  const activity={title,task:item.cue,record:item,focus:item.focus,count:playlist.length,position:k+1,
   next:()=>openRecord((k+1)%playlist.length),
   previous:()=>openRecord((k+playlist.length-1)%playlist.length),
   back:()=>{dialog.close();box.scrollIntoView({block:'nearest'});box.querySelectorAll('[data-record]')[k].focus({preventScroll:true})},
   studied:()=>heard.includes(item.apple),
   toggle:()=>{
    heard=heard.includes(item.apple)?heard.filter(v=>v!==item.apple):[...heard,item.apple]
    try{localStorage.setItem(storage,JSON.stringify(heard))}catch{}
    renderList()
   }}
  streamLesson([item.name,item.jp,item.id],activity)
 }
 renderList()
 $('openSongs').onclick=()=>{
  box.scrollIntoView({block:'start'})
  box.querySelector('button').focus({preventScroll:true})
 }
}
