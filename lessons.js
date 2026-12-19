function extendCourse(lessons,triads,spelling,tasks){
 const colors={
  'Isus2':['Csus2',0,2,7],'Isus4':['Csus4',0,5,7],
  'Iadd9':['Cadd9',0,4,7,14],'Imaj7':['Cmaj7',0,4,7,11],
  'I7':['C7',0,4,7,10],'i7':['Cm7',0,3,7,10],
  'I6':['C6',0,4,7,9],'i6':['Cm6',0,3,7,9],
  'iv':['Fm',5,8,12],'♭II':['D♭',1,5,8],
  'II':['D',2,6,9],'ii':['Dm',2,5,9],'iii':['Em',4,7,11],
  'ii7':['Dm7',2,5,9,12],'iii7':['Em7',4,7,11,14],
  'IVmaj7':['Fmaj7',5,9,12,16],'V7':['G7',7,11,14,17],
  'vi7':['Am7',9,12,16,19],'V/vi':['E',4,8,11],
  'V7/vi':['E7',4,8,11,14],'V7/V':['D7',2,6,9,12],
  'V7/ii':['A7',9,13,16,19],'V/3':['G/B',-1,2,7],
  'vi↓':['Am',-3,0,4],'IV↓':['F',-7,-3,0],
  '♭III':['E♭',3,7,10],'♭VI↑':['A♭',8,12,15],
  '♭VII↑':['B♭',10,14,17],'iiø7':['Dm7♭5',2,5,8,12],
  'V7↓':['G7',-5,-1,2,5],'I/5':['C/G',-5,0,4],
  'iv/1':['Fm/C',0,5,8],'IV/1':['F/C',0,5,9],
  'V/1':['G/C',0,7,11,14],'♭VII/1':['B♭/C',0,5,10,14],
  '♯iv°':['F♯dim',6,9,12],'♭II7':['D♭7',1,5,8,11],
  'I+':['Caug',0,4,8],'i°':['Cdim',0,3,6]
 }
 for(const [id,[name,...notes]] of Object.entries(colors)){triads[id]=notes;spelling[id]=name}
 const add=(group,title,intro,song,task,...choices)=>{
  lessons.push([group,title,intro,song,...choices]);tasks.push(task)
 }
 const color='Chord colors'
 add(color,'Suspended chords','Remove the third and listen to what takes its place. In Csus2, D rises to E. In Csus4, F falls to E. Hum the moving note as the chord settles.',1,
 'Hold a melody note in your head. When the chord changes, does the note step up, down or stay put?',
 ['Sus2','Isus2 I','The second rises a whole step to the major third.'],
 ['Sus4','Isus4 I','The fourth falls a half step to the major third.'])
 add(color,'Major or dominant 7th?','Sing the root an octave up. The top note of a major seventh chord sits just below it. Lower that note one more semitone to make a dominant seventh.',4,
 'Try major 7 and dominant 7 on the same root. Listen for which top note agrees with the recording.',
 ['Major 7','I Imaj7','The major seventh is one semitone below the upper root.'],
 ['Dominant 7','I I7','The flat seventh is a whole step below the upper root.'])
 add(color,'Sixths and sevenths','I(add6) adds a sixth to the triad. I⁶ puts the third in the bass. Follow the added note at the top, moving from A to B♭ to B across the examples. Compare the smallest change first.',8,
 'Find a major chord. Sing the sixth and seventh in turn over the bass, then match the top note by ear.',
 ['Major 6','I I6','The sixth is a whole step above the fifth.'],
 ['Dominant 7','I I7','The flat seventh is three semitones above the fifth.'],
 ['Major 7','I Imaj7','The top note is a major third above the fifth.'])
 add(color,'Keep the third','An added ninth is a second played an octave higher. Listen for the third inside the chord. Sus2 replaces it, while add9 keeps it and adds a high note.',2,
 'Match a major chord with the keyboard. Sing a ninth above its root and listen for that note in the melody.',
 ['Sus2','I Isus2','The middle note drops from the third to the second.'],
 ['Add9','I Iadd9','The original major triad remains under a new high note.'])
 add(color,'Alter the fifth','Start with the fifth of a plain major triad. In the second chord, listen for it to rise, stay still or fall. When it falls here, the third drops too.',6,
 'Find a bass note and sing a perfect fifth above it. Listen for a neighboring note a semitone away.',
 ['Augmented','I I+','Only the fifth rises, giving the chord two stacked major thirds.'],
 ['Minor','I i','The fifth stays put as the third drops.'],
 ['Diminished','I i°','The third and fifth both drop a semitone.'])
 const modal='Modes in harmony'
 add(modal,'Dorian in two chords','Keep a minor tonic. The fourth chord of Dorian is major because its third is the natural sixth of the key. Compare F minor and F major against C minor.',5,
 'Find a minor passage. Try a major chord and a minor chord a fourth above home. Which fits better?',
 ['Aeolian','i iv i','Minor iv contains the flat sixth.'],
 ['Dorian','i IV i','Major IV contains the natural sixth.'])
 add(modal,'The Mixolydian pull','Hold a major tonic in your ear. A major chord a whole step below it gives a Mixolydian sound. Compare the bass movement with the familiar V to I cadence.',0,
 'Sing a whole step below home. Check whether that note becomes a bass root before the return.',
 ['Major dominant','I V↓ I','The bass returns from the fifth. Listen for the leading tone inside V.'],
 ['Mixolydian color','I ♭VII I','Both outer chords are major and the bass falls a whole step, then comes back.'])
 add(modal,'Lydian in chords','Both examples move from C to a chord rooted on D. Only the third of that D chord changes. F♯ is the raised fourth of C and the major third of D.',1,
 'Over a major tonic, compare a major and a minor chord built one whole step above it.',
 ['Ionian','I ii I','The minor ii uses the natural fourth of the key.'],
 ['Lydian color','I II I','The major II uses the raised fourth. Listen to the inner note rising a whole step from the opening third.'])
 add(modal,'Phrygian neighbors','Start on minor i. The Phrygian neighbor is a major chord just a semitone above home. Compare it with a major chord a whole step below home.',3,
 'Match the tonic, then check the closest bass note above it. Is it one or two semitones away?',
 ['Flat two','i ♭II i','The neighboring root is a half step above home.'],
 ['Flat seven','i ♭VII i','The neighboring root is a whole step below home.'])
 const turn='Borrowing & cadences'
 add(turn,'Borrow the minor four','A major key can borrow its iv chord from parallel minor. Listen for the line A, A♭, G in the last three chords. The bass stays on F during the change to minor.',8,
 'Listen for a major chord turning minor on the same root. Try matching the moving third on the keyboard.',
 ['Plain return','I IV IV I','The third of IV repeats before the return.'],
 ['Borrowed iv','I IV iv I','The sixth lowers a semitone and falls again to the fifth of the tonic.'])
 add(turn,'A dominant for the dominant','In C major, G is the dominant. D7 pushes toward G with F♯ rising to G. The symbol V7/V means the dominant seventh of the V chord.',6,
 'Stop just before a strong chord change. Sing a half step below the destination root and listen for it in the preceding chord.',
 ['Diatonic ii7','I ii7 V I','The second chord contains the natural fourth.'],
 ['Secondary dominant','I V7/V V I','The raised fourth inside the second chord points toward V.'])
 add(turn,'Aim for relative minor','Major and its relative minor share a key signature. In C, A minor is vi. Compare E minor with E7 just before Am. G♯ pulls up to A.',7,
 'Find a move into a minor chord. Try a dominant seventh a fifth above that minor root.',
 ['Minor iii','I iii vi','The middle chord has a minor third.'],
 ['Dominant of vi','I V7/vi vi','The raised fifth of the home key leads into vi.'])
 add(turn,'Two kinds of ii–V–I','Listen to the beginning and end of the cadence. For the minor version, the ii chord has a lowered fifth and the final chord has a minor third. The dominant is shared.',4,
 'Identify a chord that feels like home. Try the minor and major versions after the same dominant seventh.',
 ['Major cadence','ii7 V7 Imaj7','The opening minor seventh resolves through V7 to a major seventh.'],
 ['Minor cadence','iiø7 V7 i7','A half-diminished chord opens the phrase. The tonic is minor.'])
 const pop='Pop arrangements'
 add(pop,'The royal road','The IV–V–iii–vi loop is common in Japanese pop. The third chord lands on iii, one step below IV. Compare that detour with going straight home to I.',7,
 'Count the changes in the loop. Try IV–V–iii–vi in the key you hear and check the third bass note.',
 ['Royal road','IV V iii vi','After V, the bass drops a minor third to iii, then jumps up to vi.'],
 ['Tonic detour','IV V I vi','Chord three returns to major I before vi.'])
 add(pop,'Color the royal road','Keep the same bass line. Hear the extra top notes in the seventh chords. In the last example, the third chord becomes a dominant that points toward vi.',1,
 'Play a four-chord loop on the keyboard, then add sevenths. Listen for which version fits the recording.',
 ['Triads','IV V iii vi','Each chord has three distinct notes.'],
 ['Sevenths','IVmaj7 V7 iii7 vi7','The chord on degree three has a minor third and a flat seventh.'],
 ['Dominant turn','IVmaj7 V7 V7/vi vi7','The third chord has a major third that leads into vi.'])
 add(pop,'Walk down the bass','V⁶ means first inversion. In C, that’s G/B with B at the bottom. I⁶₄ is C/G with G at the bottom. Listen for a smooth line from C down through B and A to G.',0,
 'Hum the bass without the vocal melody. Test whether each step is a chord root or another note from the chord.',
 ['Stepwise','I V/3 vi↓ I/5','The bass falls one scale degree at a time.'],
 ['Root leap','I V vi↓ I/5','The second bass note leaps up to the root of V.'])
 add(pop,'Hold a pedal tone','A pedal tone stays under changing chords. Listen for a repeated low C while the upper notes move. Use the bass switch to check your prediction.',3,
 'Listen for a bass pitch that continues through two or more changes above it.',
 ['Moving roots','I IV V I','The bass travels to the roots of IV and V.'],
 ['Tonic pedal','I IV/1 V/1 I','The same low tonic sounds under every chord.'])
 add(pop,'Connect IV to V','A passing diminished chord can fill the gap between IV and V. Trace the bass F–F♯–G, then compare that with a held IV and a jump to ii.',2,
 'Listen for a short bass note between two longer ones. Test whether it divides a whole step into two half steps.',
 ['Held IV','IV IV V I','The opening chord repeats.'],
 ['Passing diminished','IV ♯iv° V I','The bass climbs in two half steps. The passing chord contains a diminished fifth.'],
 ['Via ii','IV ii V I','The bass drops a minor third before moving to V.'])
 add(pop,'Swap the dominant','G7 and D♭7 share two pitches, B and F, with B spelled C♭ in D♭7. Swap the dominant and listen for the chromatic bass line D–D♭–C.',5,
 'Find a cadence. Compare approaching home from the fifth with sliding down from a half step above.',
 ['Standard ii–V–I','ii7 V7 Imaj7','The bass moves from the second degree to the fifth before resolving.'],
 ['Tritone substitution','ii7 ♭II7 Imaj7','The bass descends in two half steps while the middle chord keeps the dominant tension.'])
 add(pop,'Three routes home','Listen through six chords. The opening and ending match. Catch the two chords in the middle by singing the bass first, then listen for the third of the chord before vi.',7,
 'Write down the roots you hear in the loop. Play it twice, switching just the middle chord on the second pass. Which version is closer?',
 ['Via iii','I IV V iii vi I','The third chord is V. It drops to minor iii before vi.'],
 ['Via V7/vi','I IV V V7/vi vi I','The same bass line now has a dominant seventh pointing to vi.'],
 ['Via ii7','I IV ii7 V7 vi I','The bass drops to ii before V7 resolves deceptively to vi.'])

 const titles=[
 'The tonic','Major and minor triads','Triad inversions',
 'Ionian and Lydian','Ionian and Mixolydian','Aeolian and Dorian','Phrygian and Locrian',
 'V–I and V–vi cadences','Four-chord pop loops','Minor v and major V',
 'Sus2 and sus4','Major 7 and dominant 7','Sixth and seventh chords','Sus2 and add9','Altered triads',
 'Dorian i–IV','Mixolydian ♭VII','Lydian II','Phrygian ♭II',
 'Borrowed minor iv','Secondary dominant of V','Secondary dominant of vi','Major and minor ii–V–I',
 'IV–V–iii–vi in J-pop','Sevenths in IV–V–iii–vi','Descending bass lines','Tonic pedal tones',
 'Passing diminished chords','Tritone substitution','Six-chord progressions']
 lessons.forEach((l,i)=>l[1]=titles[i])
 lessons.splice(7,0,['Progressions','I, IV and V chords','I, IV and V mean 1, 4 and 5. In C, those chords are C, F and G. Listen for 1–5–4 (C–G–F). The bass jumps up to G, then steps down to F.',7,
  ['I – V – IV','I V IV','The second bass note jumps a fifth, then drops one whole step. Listen for the change from V to IV.'],
  ['I – IV – V','I IV V','The second bass note rises a fourth, then climbs one whole step from IV to V.'],
  ['I – V – I','I V I','The bass jumps to the fifth and returns all the way home. The first and last chords match.']])
 tasks.splice(7,0,'Find the home chord. Play the chords a fourth and a fifth above it. Listen to which comes first in a three-chord passage.')
}
