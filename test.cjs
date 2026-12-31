// Run the single-page application with a deterministic clock.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const html = fs.readFileSync(__dirname + '/index.html','utf8')
const els = Object.fromEntries([...html.matchAll(/id="(.*?)"/g)].map(m=>[m[1],{classList:{toggle(){}}}]))
let now=0, tick
const ctx=vm.createContext({document:{getElementById:id=>els[id]},performance:{now:()=>now},setInterval:f=>tick=f})
els.sets.valueAsNumber=10
els.meters.valueAsNumber=100
els.swim.value='2:20'
els.rest.valueAsNumber=40
for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))vm.runInContext(m[1],ctx)
const {build,phaseAt,clock}=ctx
assert.equal(els.active.textContent,'23:20')
assert.equal(els.total.textContent,'29:20')
assert.equal(els.pace.textContent,'2:20')
assert.equal(clock(3661),'1:01:01')
assert.equal(build(1,50,'0:40',99).total,40)
assert.equal(build(2,25,'0:20',0).pace,80)
for(const t of ['0:00','0:60','abc','-1:00'])assert.throws(()=>build(1,25,t,0))
for(const n of [1,2,10,100])for(const r of [0,1,40,3600]){
  const a=build(n,25,'0:35',r)
  assert.equal(a.total,35*n+(n-1)*r)
  assert.equal(a.phases.length,r?2*n-1:n)
  assert.equal(phaseAt(a,a.total),undefined)
  for(const p of a.phases)assert.equal(phaseAt(a,p.start),p)
}
els.toggle.onclick()
now=140000;tick()
assert.match(els.phase.textContent,/休息/)
els.toggle.onclick()
now+=30000;tick()
assert.equal(els.time.textContent,'0:40')
els.skip.onclick()
assert.match(els.phase.textContent,/暂停.*第 2 /)
els.toggle.onclick()
now+=1580000;tick()
assert.equal(els.phase.textContent,'训练结束')
els.reset.onclick()
assert.equal(els.time.textContent,'2:20')
els.swim.value='1:72'
els.params.oninput()
assert.ok(els.toggle.disabled && els.plan.hidden)
// Capture the actual download payload without touching the filesystem.
els.swim.value='2:20'
els.params.oninput()
let csvBlob,download
ctx.Blob=Blob
ctx.URL={createObjectURL(blob){csvBlob=blob;return 'blob:local-test'}}
ctx.setTimeout=()=>{}
ctx.document.createElement=()=>({click(){download=this.download}})
els.save.onclick()
assert.equal(download,'pool-set.csv')
csvBlob.text().then(text=>{
  const rows=text.split('\r\n')
  assert.equal(rows.length,11)
  assert.equal(rows[0],'组次,出发,到边,累计米数')
  assert.equal(rows[1],'1,0:00,2:20,100')
  assert.equal(rows[10],'10,27:00,29:20,1000')
  console.log('All checks passed')
}).catch(error=>{console.error(error);process.exitCode=1})
