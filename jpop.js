// Keep the course append-only. Saved progress is keyed by lesson index.
const jpopRefs=new Map()
function addJpopLessons(add,lessons,triads,spelling){
 const bass=['Bass Note','https://bassnote.jp/blog/chord-progression/']
 const sound=['Sound House','https://www.soundhouse.co.jp/en/contents/staff-blog/index?post=3461']
 const wellen=['Wellen','https://wellen.jp/compose/byoshin-o-kamu-code/']
 const chordShapes={
  'vii°/vi':['G♯dim',8,11,14],
  'I7↑':['C7',12,16,19,22],
 }
 for(const [token,[name,...pitches]] of Object.entries(chordShapes)){
  triads[token]=pitches;spelling[token]=name
 }
 function lesson(title,intro,task,tracks,reference,source,...examples){
  jpopRefs.set(lessons.length,{reference,source})
  songSets.push(tracks)
  add('J-pop progressions',title,intro,tracks[0],task,...examples)
 }
 lesson('Komuro progression · 6451',
  'Read each digit as a chord root in the major key. In C, 6–4–5–1 gives Am–F–G–C. Both loops start on vi–IV. Sing the last two roots to hear which one ends on home.',
  'Find a minor opening chord. Does the phrase land on the tonic or leave you waiting on V?',
  [1,2,4,5,9,13,18,21,33,51],
  'TM NETWORK · Get Wild and LiSA · 炎 are examples of the Komuro family. Compare the closing V–I with the reversed ending in the second exercise.',bass,
  ['Komuro · 6451','vi IV V I','After IV, the bass steps up to V. The last chord is the major tonic.'],
  ['Pop punk · 6415','vi IV I V','I arrives one chord early. The loop ends on V, ready to go back to vi.'])
 lesson('IV to I · 4156',
  'Start on F in C major. The second chord tells you which loop you heard. In 4156 it drops to C. In the royal road it climbs to G. Both finish on A minor.',
  'Hum the second bass note and test whether it sounds like home. Then check which chord leads to vi.',
  [4,9,2,51,5,10,18,23,25,44],
  'Kenshi Yonezu · Lemon and Yorushika · ただ君に晴れ use the 4156 family. Listen for the move to I early in the phrase.',bass,
  ['4156','IV I V vi','I is second. V then rises a whole step to minor vi.'],
  ['Royal road · 4536','IV V iii vi','V is second. The last two chords are both minor.'])
 lesson('Rising bass · 6345',
  'In C, play Am–Em–F–G. The bass drops to E, then steps up through F to G. Compare that climb with the leap back to C in the Komuro progression.',
  'Listen just before a section changes. Try singing the last three roots as three consecutive scale degrees.',
  [2,1,6,10,17,20,24,31,36,45],
  'Masaki Suda · さよならエレジー is a listening reference for 6345. Follow the rising three-note line in the chorus.',sound,
  ['Rising 345','vi iii IV V','The second chord is minor. The bass rises a half step and then a whole step.'],
  ['Komuro','vi IV V I','The second chord is major. V resolves to I at the end.'])
 lesson('Canon opening · 1563',
  'The Canon progression opens C–G–Am–Em. Its first three chords also start the 1564 loop. Wait for chord four and listen for a minor chord on E or a major chord on F.',
  'Sing the third of the key, then the fourth. Which matches the fourth chord’s bass?',
  [2,4,1,9,13,15,20,25,32,44],
  'Listen for Canon-family motion in Aimyon · マリーゴールド and ZARD · 負けないで. The exercise isolates the opening four changes.',bass,
  ['Canon · 1563','I V vi iii','The last chord stays minor. The bass drops a fourth from vi to iii.'],
  ['Pop loop · 1564','I V vi IV','The last chord turns major. The bass drops a third from vi to IV.'])
 lesson('Canon and royal road endings',
  'Count two groups of four. Both begin I–V–vi–iii and reach IV on chord five. In the Canon ending, chord six is home. In the royal road ending it is V.',
  'Tap twice for each change. Reset the count at IV and focus on the second half of the phrase.',
  [51,1,4,5,9,13,18,23,34,44],
  'Kessoku Band · 忘れてやらない is a reference for joining a Canon opening to a royal road ending. Listen for the turn after IV.',bass,
  ['Canon','I V vi iii IV I IV V','The second half goes IV–I–IV–V. The dominant leaves space for the opening tonic.'],
  ['Royal road ending','I V vi iii IV V iii vi','The second half goes IV–V–iii–vi. It ends with two minor chords.'])
 lesson('Major III in the royal road',
  'The bass stays F–G–E–A in both versions. Listen inside chord three. Raising G to G♯ turns Em into E major. That chord acts as V of vi, pulling into Am.',
  'Compare the bass first, then turn the full harmony back on. Match the note a half step below the last chord’s root.',
  [51,4,2,5,10,17,21,28,35,44],
  'Compare the royal road in YOASOBI · 夜に駆ける with the major-III variant in Eito · 香水. Focus on the third chord.',sound,
  ['Minor iii','IV V iii vi','The third of iii is the same pitch as the root of V. It stays in the major scale.'],
  ['Major III','IV V V/vi vi','The raised fifth of the key is the third of V/vi. It leads up a semitone to vi.'])
 lesson('Marusa progression · 4361',
  'In C, play Fmaj7–E7–Am7–C7. The digits name the roots. E7 is V⁷/vi because it leads to Am7. C7 then pulls back toward Fmaj7 as the loop repeats.',
  'Listen for the bass falling a half step from IV to the chord on scale degree three. Sing the next root before it arrives.',
  [4,9,5,6,10,15,20,28,34,51],
  'Sheena Ringo · 丸ノ内サディスティック, YOASOBI · アイドル and ZUTOMAYO · あいつら全員同窓会 are references for the 436 family. The final chord varies between songs.',bass,
  ['Marusa · 4361','IVmaj7 V7/vi vi7 I7↑','The second chord is a dominant seventh. Its major third leads up a semitone into vi.'],
  ['Diatonic iii⁷','IVmaj7 iii7 vi7 I7↑','The second chord keeps the minor third. The bass motion is identical.'])
 lesson('Diminished approach to vi',
  'In C, compare F–G♯dim–Am7–C7 with F–E7–Am7–C7. The diminished triad contains the top three notes of E7. Its bass climbs a half step into Am7.',
  'Listen for the bass just before vi. Sing a semitone below its root, then check whether the bass plays that note.',
  [6,4,2,5,9,17,28,31,36,51],
  'ZUTOMAYO · 秒針を噛む uses a diminished approach in the verse. The piano example moves the pattern into C and spells the leading tone G♯ to show its pull to A.',wellen,
  ['Leading-tone triad','IV vii°/vi vi7 I7↑','The bass steps from the raised fifth to the sixth. The diminished triad resolves into minor vi.'],
  ['Dominant seventh','IV V7/vi vi7 I7↑','The bass jumps from scale degree three to six. The leading tone is inside the chord.'])
 lesson('J-pop loop review',
  'Start by identifying the first chord. If it is minor vi, track the second root. If it is major IV, listen for a move to I or V. Name the loop before the fourth chord ends.',
  'Choose a recording and hum its first two bass notes. Try the closest piano example and check whether the remaining changes fit.',
  [1,2,4,9,51,10,13,18,25,44],
  'Compare LiSA · 炎, Kenshi Yonezu · Lemon, YOASOBI · 夜に駆ける and Masaki Suda · さよならエレジー. Listen for the first two roots in each chorus.',sound,
  ['Komuro · 6451','vi IV V I','The minor opening moves down to major IV. Only this choice ends on the tonic.'],
  ['Rising · 6345','vi iii IV V','Two minor chords open the loop. The bass climbs through iii–IV–V.'],
  ['4156','IV I V vi','The second chord is home. V rises to vi at the end.'],
  ['Royal road · 4536','IV V iii vi','The first two roots rise a step. The last two chords are minor.'])
}
function jpopNote(i){
 const info=jpopRefs.get(i)
 if(!info)return ''
 const {reference,source}=info
 return `<div class="jpNote"><b>Listen for it</b> ${reference} <a href="${source[1]}" target="_blank" rel="noopener">${source[0]} ↗</a><small>Song references only. Practice uses piano, catalog recordings and lesson mixes.</small></div>`
}
