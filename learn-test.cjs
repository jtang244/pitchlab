const {chromium}=require('playwright'),assert=require('node:assert')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:1366,height:900}})
p.setDefaultTimeout(5000)
const errors=[]
p.on('pageerror',e=>{console.error(e);errors.push(e)})
await p.addInitScript(()=>Math.random=()=>.05)
await p.route('https://**',r=>r.abort())
await p.goto(require('url').pathToFileURL(process.cwd()+'/Pitchlab.html').href)
await p.waitForSelector('#begin')
await p.evaluate(()=>pianoReady)
await p.screenshot({path:'learn.png',fullPage:true})
const select=async i=>p.evaluate(i=>document.querySelectorAll('[data-lesson]')[i].click(),i)
await select(7)
await p.evaluate(()=>{
 window.keyTimes=[]
 const start=AudioBufferSourceNode.prototype.start
 AudioBufferSourceNode.prototype.start=function(...params){window.keyTimes.push(params[0]);return start.apply(this,params)}
})
await p.click('#begin')
await p.click('[data-choice="1"]')
assert.match(await p.innerText('#checkpoint'),/Your choice/)
assert.deepEqual(await p.locator('#answerStrip strong').allTextContents(),['C','G','F'])
await p.waitForFunction(()=>document.querySelector('#answerStrip .sounding strong')?.textContent==='G')
assert.equal(await p.locator('#answerStrip .sounding strong').innerText(),'G')
await p.screenshot({path:'solution.png'})
const times=await p.evaluate(()=>[...new Set(window.keyTimes)])
assert.equal(times.length,3)
assert(Math.abs(times[1]-times[0]-1.325)<.001)
await p.click('#slower')
assert.deepEqual(await p.locator('#answerStrip time').allTextContents(),['0.0s','1.8s','3.7s'])
await p.click('[data-join="1"]')
await p.waitForFunction(()=>document.querySelector('#answerStrip .sounding strong')?.textContent==='G')
assert.equal(await p.innerText('#answerStrip .sounding strong'),'G')
await p.click('#pianoOnly')
await p.click('#answerStrip button:last-child')
await p.waitForFunction(()=>document.querySelector('#answerStrip .sounding strong')?.textContent==='F')
assert.equal(await p.innerText('#answerStrip .sounding strong'),'F')

await p.click('#continueCheck')
await p.evaluate(()=>{
 for(let j=0;j<24;j++){
  const index=j<4?j%3:j<8?(j-4)%3:j<13?(j-8)%3:j<18?(j-13)%3:(j-18)%3
  document.querySelector('[data-choice="'+index+'"]').click()
  document.querySelector('#continueCheck').click()
 }
})
console.log(await p.innerText('#checkpoint'))
await p.click('#advance');await p.reload()
assert.match(await p.innerText('#course article'),/V–I and V–vi cadences/)
for(let i=0;i<31;i++){
 await select(i)
 await p.evaluate(()=>{
 for(const btn of document.querySelectorAll('.example'))btn.click()
 if(document.getElementById('begin'))document.getElementById('begin').click()
 else document.getElementById('review').click()
 document.querySelector('[data-choice]').click()
 })
 assert(!/undefined|NaN/.test(await p.innerText('#course article')))
}
await p.click('[data-record="6"]')
assert.match(await p.innerText('#stream'),/Six-chord progressions/)
await p.click('#close')
await p.evaluate(()=>{const c=JSON.parse(localStorage.pitchlabCourse);c.due[7]=Date.now()-1;localStorage.pitchlabCourse=JSON.stringify(c)})
await p.reload()
await p.click('#due')
await p.waitForSelector('#againSound')
await p.click('#practice')
await p.screenshot({path:'game.png'})
await p.click('#mode')
await p.locator('#content .option').nth(1).click()
await p.evaluate(()=>{heard=3;guess(answer)})
await p.click('#hearKey')
await p.waitForTimeout(1200)
assert.equal(await p.locator('.practiceKey .now').count(),1)
await p.setViewportSize({width:390,height:844})
await p.click('#next');await p.screenshot({path:'smallgame.png'})
await p.click('#learn')
await p.selectOption('#lessonMenu','3');await p.screenshot({path:'smalllearn.png',fullPage:true})
for(let i=0;i<31;i++){
 await select(i)
 const overflow=await p.evaluate(()=>document.body.scrollWidth-window.innerWidth)
 if(overflow)console.log(i,overflow)
}
assert.equal(errors.length,0)
console.log('All passed')
}finally{await b.close()}
})()

