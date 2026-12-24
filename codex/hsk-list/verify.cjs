const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const lines = p => read('codex/hsk-list/' + p + '.txt').trim().split(/\r?\n/);
const sha = text => crypto.createHash('sha256').update(text).digest('hex');
const baseline = JSON.parse(read('codex/hsk-list/baseline.json'));
const ctx = {window: {}};
for (const f of fs.readdirSync(path.join(root, 'data'))) vm.runInNewContext(read('data/' + f), ctx, {filename:f});
const levels = ctx.window.ZH.levels.filter(l => /^hsk/.test(l.id));
const previous = levels.flatMap(l => l.lessons.slice(0, baseline.oldLessons[l.id].count));
const oldWords = new Set(previous.flatMap(s => s.vocab.map(v => v.hz)));
const finalWords = new Set(levels.flatMap(l => l.lessons.flatMap(s => s.vocab.map(v => v.hz))));
for (const [f, hash] of Object.entries(baseline.unchangedFiles)) assert.equal(sha(read('data/' + f)), hash, 'File ngoài phạm vi: ' + f);
for (const l of levels) assert.equal(sha(JSON.stringify(l.lessons.slice(0, baseline.oldLessons[l.id].count))), baseline.oldLessons[l.id].sha256, 'Bài cũ đã đổi: ' + l.id);
const seen = new Set(), points = new Set();
for (const l of levels) for (const s of l.lessons) {
  for (const v of s.vocab) { assert(!seen.has(v.hz), 'Trùng từ: ' + v.hz); seen.add(v.hz); }
  for (const g of s.grammar || []) { assert(!points.has(g.point), 'Trùng point: ' + g.point); points.add(g.point); }
}
const oldExamples = new Set(ctx.window.ZH.levels.flatMap(l => l.lessons.filter(s => !/^hsk[12]-1[1-4]$/.test(s.id)).flatMap(s => (s.vocab || []).filter(v => v.ex).map(v => v.ex.zh))));
for (const id of ['hsk1','hsk2']) {
  const standard = lines(id), missing = lines('thieu-' + id);
  assert.equal(standard.length, 150);
  assert.deepEqual(missing, [...new Set(standard)].filter(w => !oldWords.has(w)));
  assert(standard.every(w => finalWords.has(w)), 'Chưa phủ hết ' + id);
  const level = levels.find(l => l.id === id);
  const added = level.lessons.slice(baseline.oldLessons[id].count);
  assert.equal(JSON.stringify(added.flatMap(s => s.vocab.map(v => v.hz)).sort()), JSON.stringify([...missing].sort()));
  for (const [index,s] of added.entries()) {
    assert.equal(s.id, id + '-' + (11 + index));
    for (const key of ['title','titleZh','goal']) assert(s[key] && typeof s[key] === 'string');
    assert.equal(s.video, null);
    // 39 không thể chia thành các bài đều 10–12: ghi rõ ngoại lệ cuối HSK1.
    assert(s.vocab.length >= (s.id === 'hsk1-14' ? 9 : 10) && s.vocab.length <= 12);
    assert.equal(s.grammar.length, 2);
    for (const g of s.grammar) { assert(g.explain); assert.equal(g.examples.length, 2); }
    assert.equal(s.dialogue.length, 8);
    assert(s.dialogue.some(d => d.who.includes('Việt Nam')) && s.dialogue.some(d => d.who.includes('Trung Quốc')));
    assert(s.write.length >= 5 && s.write.length <= 6);
    for (const c of s.write) assert([...c].length === 1 && s.vocab.some(v => v.hz.includes(c)));
    for (const v of s.vocab) {
      for (const key of ['hz','py','vi','hv']) assert(v[key] && typeof v[key] === 'string');
      assert(v.hz.split('……').filter(Boolean).every(part => v.ex.zh.includes(part)), 'Ví dụ thiếu từ: ' + v.hz);
      assert(!oldExamples.has(v.ex.zh), 'Ví dụ chép lại: ' + v.hz);
    }
    for (const e of [...s.vocab.map(v => v.ex), ...s.grammar.flatMap(g => g.examples), ...s.dialogue]) for (const key of ['zh','py','vi']) assert(e[key] && typeof e[key] === 'string');
  }
  console.log(id + ': bù ' + missing.length + ' mục; ' + added.length + ' bài mới; phủ ' + standard.length + '/150 mục chuẩn.');
}
console.log('PASS: bài cũ, phạm vi file, phủ từ, trùng từ/point, schema và ví dụ mới.');
console.log('Ngoại lệ đã ghi: hsk1-14 có 9 từ; lệnh gốc vẫn báo VD 他 / 她 từ bài cũ.');
