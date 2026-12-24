const fs=require('fs'),vm=require('vm'),crypto=require('crypto'),assert=require('assert/strict');
const base=JSON.parse(fs.readFileSync('codex/hsk-list/baseline-hsk4.json','utf8'));
const ctx={window:{}};for(const f of fs.readdirSync('data'))vm.runInNewContext(fs.readFileSync('data/'+f,'utf8'),ctx);
const levels=ctx.window.ZH.levels.filter(l=>/^hsk/.test(l.id)),L=levels.find(l=>l.id==='hsk4'),added=L.lessons.slice(base.level.lessons.length);
const lines=f=>fs.readFileSync('codex/hsk-list/'+f,'utf8').trim().split(/\r?\n/);
const official=lines('hsk4.txt'),missing=lines('thieu-hsk4.txt'),rest=lines('con-lai-hsk4.txt');
assert.equal(official.length,600);assert.equal(new Set(official).size,600);assert(official.every(w=>/^[\u3400-\u9fff]+$/.test(w)));
assert.equal(JSON.stringify(L.lessons.slice(0,10)),JSON.stringify(base.level.lessons));assert.equal(L.desc,base.level.desc);
for(const [f,hash] of Object.entries(base.hashes))if(f!=='hsk4.js')assert.equal(crypto.createHash('sha256').update(fs.readFileSync('data/'+f,'utf8')).digest('hex'),hash,f);
const oldWords=new Set(levels.flatMap(l=>(l.id==='hsk4'?base.level.lessons:l.lessons).flatMap(s=>s.vocab.map(v=>v.hz))));
assert.equal(JSON.stringify(missing),JSON.stringify(official.filter(w=>!oldWords.has(w))));assert.equal(JSON.stringify(missing),JSON.stringify(base.missing));
const first=missing.slice(0,Math.ceil(missing.length/2)),words=added.flatMap(s=>s.vocab.map(v=>v.hz));assert.equal(JSON.stringify(rest),JSON.stringify(missing.slice(first.length)));assert.equal(JSON.stringify([...words].sort()),JSON.stringify([...first].sort()));assert.equal(new Set(words).size,words.length);
const oldPoints=new Set(levels.flatMap(l=>(l.id==='hsk4'?base.level.lessons:l.lessons).flatMap(s=>s.grammar.map(g=>g.point))));
for(const [i,s] of added.entries()){assert.equal(s.id,'hsk4-'+(i+11));assert(s.title&&s.titleZh&&s.goal);assert.equal(s.video,null);assert(s.vocab.length>=11&&s.vocab.length<=12);assert.equal(s.grammar.length,2);for(const g of s.grammar){assert(!oldPoints.has(g.point),g.point);oldPoints.add(g.point);assert(g.explain);assert.equal(g.examples.length,2);for(const e of g.examples)assert(e.zh&&e.py&&e.vi);}assert.equal(s.dialogue.length,8);assert(s.dialogue.every(d=>d.who&&d.zh&&d.py&&d.vi));assert(s.write.length>=5&&s.write.length<=6);assert.equal(new Set(s.write).size,s.write.length);for(const c of s.write)assert([...c].length===1&&s.vocab.some(v=>v.hz.includes(c)));for(const v of s.vocab){assert(v.hz&&v.py&&v.vi&&v.hv&&v.ex.zh&&v.ex.py&&v.ex.vi);assert(!/\s/.test(v.py));assert(v.ex.zh.includes(v.hz[0]));}}
console.log('KHONG LOI: 600 tu chuan; '+missing.length+' tu thieu; '+added.length+' bai / '+words.length+' tu moi; '+rest.length+' tu con lai.');console.log('Bai cu, desc va cac file data khac giu nguyen.');
