// Kiểm tra khóa chủ đề: trùng từ, chữ luyện viết, số âm tiết pinyin / Hán Việt
global.window = {}; const fs = require('fs');
for (const f of fs.readdirSync('data').filter(f => f.endsWith('.js'))) require('../data/' + f);
const syl = p => (p.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|er|in|un|vn|ia|ie|iu|ua|uo|ui|ue|ve|a|o|e|i|u|v|ü)(?![aeiouv])(r(?![aeiouv]))?/g) || []).length;
const hz = s => [...s.replace(/[^一-鿿]/g, '')].length;
const er = s => (s.match(/儿/g) || []).length;
const seen = {}, iss = [];
for (const l of window.ZH.levels) for (const s of l.lessons) {
  for (const v of s.vocab || []) {
    if (/[，。？！]/.test(v.hz)) continue;
    if (seen[v.hz] && !/^hsk/.test(l.id) && !seen[v.hz].startsWith('hsk') && (l.id === 'chude' || seen[v.hz].startsWith('chude'))) iss.push('TRUNG ' + v.hz + ' ' + seen[v.hz] + ' ' + s.id);
    seen[v.hz] = s.id;
    if (l.id !== 'chude') continue;
    if (!v.ex.zh.includes(v.hz[0])) iss.push('vd thieu tu ' + v.hz);
    if (hz(v.hz) !== syl(v.py)) iss.push('py ' + v.hz + ' ' + v.py);
    if (hz(v.hz) !== v.hv.split(' ').length) iss.push('hv ' + v.hz + ' ' + v.hv);
    const d = hz(v.ex.zh) - syl(v.ex.py.replace(/'/g, ' ')); if (d && d !== er(v.ex.zh)) iss.push('vd ' + v.ex.zh + ' | ' + v.ex.py);
  }
  for (const c of s.write || []) if (s.vocab && !s.vocab.some(v => v.hz.includes(c))) iss.push('write ' + c + ' ' + s.id);
  if (l.id === 'chude') for (const d of s.dialogue) { const k = hz(d.zh) - syl(d.py.replace(/"[^"]*"/g, '')); if (k && k !== er(d.zh)) iss.push('thoai ' + d.zh + ' | ' + d.py); }
}
const c = window.ZH.levels.find(l => l.id === 'chude');
console.log('chude', c.lessons.length, 'bai,', c.lessons.reduce((a, s) => a + s.vocab.length, 0), 'tu');
console.log(iss.join('\n') || 'KHONG LOI');
