const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const samples={}
for(const f of fs.readdirSync('piano').filter(f=>f.endsWith('.mp3'))){
 const midi=12*(Number(f.at(-5))+1)+{C:0,Ds:3,Fs:6,A:9}[f.slice(0,-5)]
 samples[midi]=fs.readFileSync('piano/'+f).toString('base64')
}
fs.writeFileSync('samples.js','const sampleData='+JSON.stringify(samples)+';')
const css=(read('style.css')+'\n'+read('mobile.css')).replaceAll('url(sleeves.png)','url(data:image/png;base64,'+fs.readFileSync('sleeves.png').toString('base64')+')').replace('url(inter.ttf)','url(data:font/ttf;base64,'+fs.readFileSync('inter.ttf').toString('base64')+')')
// Pages fetches one recording at a time. The offline build includes every pack.
const packs=fs.readdirSync('audio').filter(f=>f.endsWith('.json')).map(f=>
 'songData.set('+JSON.stringify(f.slice(0,-5))+',Promise.resolve('+read('audio/'+f)+'));').join('\n')
const html=read('index.html').replace('<link rel="stylesheet" href="style.css?v=keys2"><link rel="stylesheet" href="mobile.css?v=jacket2">',()=>'<style>'+css+'</style>').replace(/<script defer.*<\/script>/,'').replace('</body>',()=>'<script>'+['catalog.js','key-tools.js','harmony.js','mixer.js','app.js','samples.js','piano.js','lessons.js','listening.js','lesson-songs.js','paths.js','placement.js','levels.js','song-quiz.js','notation.js','inversions.js','jpop.js','textbook.js','theory.js','progress-backup.js','guided-lessons.js','tutor.js','learn.js'].map(f=>f==='catalog.js'?read(f)+'\n'+packs:read(f)).join('\n')+'</script></body>')
fs.writeFileSync('Pitchlab.html',html+'\n<!-- Inter\n'+read('inter-OFL.txt')+'\n-->')
