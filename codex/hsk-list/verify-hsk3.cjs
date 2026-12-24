const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict'), crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const sha=t=>crypto.createHash('sha256').update(t).digest('hex');
const lines=p=>read('codex/hsk-list/'+p+'.txt').trim().split(/\r?\n/);
const baseline=JSON.parse(read('codex/hsk-list/baseline-hsk3.json'));
const ctx={window:{}};
for(const f of fs.readdirSync(path.join(root,'data'))) vm.runInNewContext(read('data/'+f),ctx,{filename:f});
const levels=ctx.window.ZH.levels.filter(l=>/^hsk/.test(l.id));
for(const [f,hash] of Object.entries(baseline.unchangedFiles)) assert.equal(sha(read('data/'+f)),hash,'File ngoài phạm vi đổi: '+f);
for(const l of levels) assert.equal(sha(JSON.stringify(l.lessons.slice(0,baseline.oldLessons[l.id].count))),baseline.oldLessons[l.id].sha256,'Bài cũ đổi: '+l.id);
const before=levels.flatMap(l=>l.lessons.slice(0,baseline.oldLessons[l.id].count));
const oldWords=new Set(before.flatMap(s=>s.vocab.map(v=>v.hz)));
const standard=lines('hsk3'), missing=lines('thieu-hsk3');
assert.equal(standard.length,300);
assert.equal(new Set(standard).size,298);
assert.deepEqual(standard.filter((w,i)=>standard.indexOf(w)!==i),['花','只']);
assert.deepEqual(missing,[...new Set(standard)].filter(w=>!oldWords.has(w)));
const L=levels.find(l=>l.id==='hsk3');
const added=L.lessons.slice(10), words=added.flatMap(s=>s.vocab.map(v=>v.hz));
assert.equal(added.length,16); assert.equal(words.length,172);
assert.equal(JSON.stringify([...words].sort()),JSON.stringify([...missing].sort()));
const finalWords=new Set(levels.flatMap(l=>l.lessons.flatMap(s=>s.vocab.map(v=>v.hz))));
assert(standard.every(w=>finalWords.has(w)),'Chưa phủ hết bảng chuẩn');
const seen=new Set(),points=new Set();
for(const l of levels)for(const s of l.lessons){
 for(const v of s.vocab){assert(!seen.has(v.hz),'Trùng từ '+v.hz);seen.add(v.hz);}
 for(const g of s.grammar||[]){assert(!points.has(g.point),'Trùng ngữ pháp '+g.point);points.add(g.point);}
}
const oldExamples=new Set(ctx.window.ZH.levels.flatMap(l=>l.lessons.filter(s=>!added.some(a=>a.id===s.id)).flatMap(s=>(s.vocab||[]).filter(v=>v.ex).map(v=>v.ex.zh))));
for(const [i,s]of added.entries()){
 assert.equal(s.id,'hsk3-'+(11+i)); assert(s.title&&s.titleZh&&s.goal);assert.equal(s.video,null);
 assert(s.vocab.length>=10&&s.vocab.length<=12);assert.equal(s.grammar.length,2);assert.equal(s.dialogue.length,8);
 assert(s.dialogue.some(d=>d.who.includes('Việt Nam'))&&s.dialogue.some(d=>d.who.includes('Trung Quốc')));
 assert(s.write.length>=5&&s.write.length<=6);assert.equal(new Set(s.write).size,s.write.length);
 for(const c of s.write)assert([...c].length===1&&s.vocab.some(v=>v.hz.includes(c)),'WRITE '+s.id+' '+c);
 for(const v of s.vocab){for(const k of ['hz','py','vi','hv'])assert(v[k]&&typeof v[k]==='string');assert(v.hz.split('……').filter(Boolean).every(w=>v.ex.zh.includes(w)),'VD '+v.hz);assert(!oldExamples.has(v.ex.zh),'Ví dụ cũ '+v.hz);}
 for(const g of s.grammar){assert(g.explain);assert.equal(g.examples.length,2);}
 for(const e of [...s.vocab.map(v=>v.ex),...s.grammar.flatMap(g=>g.examples),...s.dialogue])for(const k of ['zh','py','vi'])assert(e[k]&&typeof e[k]==='string');
}
console.log('PASS: 300 mục chuẩn, 172 mục đã bù, 16 bài mới, mỗi bài 10–11 từ.');
console.log('PASS: không trùng hz/point, cấu trúc bài, ví dụ và chữ viết.');
console.log('PASS: bài cũ nguyên vẹn; ngoài data/hsk3.js không file data nào thay đổi.');
