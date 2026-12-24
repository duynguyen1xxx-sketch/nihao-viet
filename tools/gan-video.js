// Gắn video code (video/code/<id>.mp4) vào bài: chép mp4 + jpg sang assets/video và điền trường video trong data/<cap>.js.
// Chạy: node tools/gan-video.js hsk2 [hsk3 ...]   (thêm --thu để chỉ xem, không ghi)
// Bài có video Grok thì giữ nguyên, không chép đè (danh sách GIU).
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), GIU = new Set(['hsk1-01', 'hsk1-02', 'hsk1-06', 'hsk1-07']);
const thu = process.argv.includes('--thu');
for (const cap of process.argv.slice(2).filter(a => !a.startsWith('--'))) {
  const f = path.join(ROOT, 'data', cap + '.js');
  let s = fs.readFileSync(f, 'utf8');
  global.window = { ZH: { levels: [] } }; delete require.cache[f]; require(f);
  const bai = window.ZH.levels[0].lessons;
  let chep = 0, dien = 0, thieu = [];
  for (const b of bai) {
    if (GIU.has(b.id)) continue;
    const mp4 = path.join(ROOT, 'video/code', b.id + '.mp4');
    if (!fs.existsSync(mp4)) { thieu.push(b.id); continue; }
    if (!thu) for (const e of ['.mp4', '.jpg']) fs.copyFileSync(mp4.replace('.mp4', e), path.join(ROOT, 'assets/video', b.id + e));
    chep++;
    if (b.video) continue;
    // tìm chỗ khai báo id rồi thay "video": null / video: null đầu tiên phía sau
    const m = new RegExp(`["']?id["']?\\s*:\\s*["']${b.id}["']`).exec(s);
    const vt = s.slice(m.index).search(/["']?video["']?\s*:\s*null/);
    if (vt < 0) throw new Error('Khong thay truong video cua ' + b.id);
    const i = m.index + vt, cu = s.slice(i).match(/["']?video["']?\s*:\s*null/)[0];
    const moi = cu.startsWith('"') ? `"video": "assets/video/${b.id}.mp4"` : `video: 'assets/video/${b.id}.mp4'`;
    s = s.slice(0, i) + moi + s.slice(i + cu.length); dien++;
  }
  if (!thu && dien) fs.writeFileSync(f, s);
  console.log(`${cap}: chep ${chep}, dien ${dien}, chua co video: ${thieu.join(' ') || 'khong'}`);
}
