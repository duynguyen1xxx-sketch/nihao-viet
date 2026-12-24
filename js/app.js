/* NiHao Việt – phần điều khiển app (không cần build, mở index.html là chạy) */
(() => {
'use strict';
const ZH = window.ZH || { levels: [] };
const LEVELS = ZH.levels.slice().sort((a, b) => a.order - b.order);
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);

/* ---------- lưu tiến độ ---------- */
const KEY = 'nihaoviet.v1';
const S = Object.assign({ done: {}, cards: {}, days: [], settings: { rate: 0.8 } }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const today = () => new Date().toISOString().slice(0, 10);
function touchDay() { if (!S.days.includes(today())) { S.days.push(today()); S.days = S.days.slice(-400); save(); } }
function streak() {
  let n = 0; const d = new Date();
  if (!S.days.includes(today())) d.setDate(d.getDate() - 1);
  while (S.days.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
S.settings = Object.assign({ rate: 0.8, goal: 20, trad: false }, S.settings);
S.xp = S.xp || 0; S.xpDay = S.xpDay || {}; S.badges = S.badges || [];

/* ---------- điểm kinh nghiệm, mục tiêu ngày, huy hiệu ---------- */
const xpToday = () => S.xpDay[today()] || 0;
function addXP(n) {
  if (!n) return;
  const before = xpToday();
  S.xp += n; S.xpDay[today()] = before + n;
  const ks = Object.keys(S.xpDay).sort(); while (ks.length > 120) delete S.xpDay[ks.shift()];
  touchDay();
  if (before < S.settings.goal && before + n >= S.settings.goal) setTimeout(() => toast('🎯 Đạt mục tiêu hôm nay! 加油!'), 400);
  checkBadges(); save(); headerStat();
}
const levelDone = id => { const l = level(id); return l && l.lessons.length && l.lessons.every(s => S.done[s.id]); };
const BADGES = [
  ['first', '🌱', 'Bài đầu tiên', 'Học xong 1 bài', () => Object.keys(S.done).length >= 1],
  ['l10', '📗', 'Chăm chỉ', 'Học xong 10 bài', () => Object.keys(S.done).length >= 10],
  ['l50', '📚', 'Mọt sách', 'Học xong 50 bài', () => Object.keys(S.done).length >= 50],
  ['l150', '🏯', 'Bền bỉ', 'Học xong 150 bài', () => Object.keys(S.done).length >= 150],
  ['l300', '🐉', 'Rồng con', 'Học xong 300 bài', () => Object.keys(S.done).length >= 300],
  ['w100', '🔤', '100 từ', 'Đã gặp 100 từ', () => Object.keys(S.cards).length >= 100],
  ['w500', '🧠', '500 từ', 'Đã gặp 500 từ', () => Object.keys(S.cards).length >= 500],
  ['w1500', '💡', '1500 từ', 'Đã gặp 1500 từ', () => Object.keys(S.cards).length >= 1500],
  ['w5000', '🏆', '5000 từ', 'Đã gặp 5000 từ', () => Object.keys(S.cards).length >= 5000],
  ['s3', '🔥', '3 ngày liền', 'Chuỗi 3 ngày', () => streak() >= 3],
  ['s7', '🔥', '1 tuần liền', 'Chuỗi 7 ngày', () => streak() >= 7],
  ['s30', '🌟', '1 tháng liền', 'Chuỗi 30 ngày', () => streak() >= 30],
  ['s100', '👑', '100 ngày', 'Chuỗi 100 ngày', () => streak() >= 100],
  ['x1000', '⭐', '1000 điểm', 'Tổng 1000 điểm', () => S.xp >= 1000],
  ['x10000', '💎', '10.000 điểm', 'Tổng 10.000 điểm', () => S.xp >= 10000],
  ...[1, 2, 3, 4, 5, 6].map(n => ['hsk' + n, '🎓', 'Xong HSK ' + n, 'Học xong mọi bài HSK ' + n, () => levelDone('hsk' + n)]),
];
function checkBadges() {
  for (const [id, ic, name, , ok] of BADGES) if (!S.badges.includes(id) && ok()) {
    S.badges.push(id); setTimeout(() => toast(`${ic} Huy hiệu mới: ${name}`), 1200);
  }
}
function headerStat() {
  const el = document.getElementById('streak'); if (!el) return;
  el.textContent = `🔥 ${streak()} · ⭐ ${xpToday()}/${S.settings.goal}`;
}

/* ---------- phát âm (giọng đọc tiếng Trung có sẵn trên máy) ---------- */
let zhVoice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => /^zh[-_](CN|Hans)/i.test(v.lang) || /Chinese.*Mainland|Xiaoxiao|Huihui|Yunxi|Tingting/i.test(v.name));
  zhVoice = vs.find(v => /Xiaoxiao|Natural|Online/i.test(v.name)) || vs[0] || null;
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
let warned = false;
/* tiếng thu sẵn (tools/thu-am.py): data/am/<fnv1a>.mp3, danh sách mã ở data/am/ds.js */
const amMa = s => { let h = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) h = Math.imul(h ^ b, 0x01000193) >>> 0; return h.toString(16).padStart(8, '0'); };
let amCur = null;
function stopSay() { if (amCur) { amCur.onended = amCur.onerror = null; amCur.pause(); amCur = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); }
function say(text, rate, onend) {
  stopSay();
  const ma = window.ZH_AM && amMa(String(text).trim());
  if (ma && window.ZH_AM.has(ma)) {
    const a = amCur = new Audio('data/am/' + ma + '.mp3');
    a.playbackRate = Math.max(0.5, Math.min(2, (rate || S.settings.rate) / 0.9)); // file thu ở tốc độ 0.9
    a.onended = () => { if (amCur === a) amCur = null; onend && onend(); };
    a.onerror = () => { if (amCur === a) { amCur = null; sayTTS(text, rate, onend); } };
    a.play().catch(() => { if (amCur === a) { amCur = null; sayTTS(text, rate, onend); } });
    return;
  }
  sayTTS(text, rate, onend);
}
function sayTTS(text, rate, onend) {
  if (!('speechSynthesis' in window)) return toast('Trình duyệt này không có giọng đọc.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN'; u.rate = rate || S.settings.rate; if (zhVoice) u.voice = zhVoice;
  if (!zhVoice && !warned) { warned = true; toast('Máy chưa có giọng tiếng Trung. Mở bằng Chrome/Edge để nghe chuẩn hơn.'); }
  if (onend) u.onend = onend;
  speechSynthesis.speak(u);
}
/* video: trong APK không đóng gói video cho nhẹ, lấy từ trang web */
const WEB = 'https://nihao-viet.nguyenquang9989.workers.dev/';
const vidSrc = v => window.__APP && !/^https?:/.test(v) ? WEB + v : v;
const vidTag = v => `<video class="lesson-video" src="${esc(vidSrc(v))}" controls playsinline preload="none" poster="${esc(vidSrc(v.replace(/\.mp4$/, '.jpg')))}"></video>`;
const spk = t => `<button class="spk" data-say="${esc(t)}" aria-label="Nghe">🔊</button>`;

function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- tra cứu dữ liệu ---------- */
const level = id => LEVELS.find(l => l.id === id);
function findLesson(id) { for (const l of LEVELS) { const x = (l.lessons || []).find(s => s.id === id); if (x) return [l, x]; } return []; }
function allVocab() {
  const out = [];
  for (const l of LEVELS) for (const s of l.lessons || []) for (const v of s.vocab || []) out.push({ ...v, lesson: s.id, level: l.id });
  return out;
}
const levelPct = l => { const ls = l.lessons || []; return ls.length ? Math.round(100 * ls.filter(s => S.done[s.id]).length / ls.length) : 0; };
const stripTone = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'u').replace(/[\s']/g, '').toLowerCase();

/* ---------- điều hướng ---------- */
const routes = [
  [/^\/$/, home], [/^\/level\/([\w-]+)$/, viewLevel], [/^\/lesson\/([\w-]+)(?:\/(\w+))?$/, viewLesson],
  [/^\/quiz\/([\w-]+)$/, viewQuiz], [/^\/review$/, viewReview], [/^\/write(?:\/(.+))?$/, viewWrite], [/^\/search$/, viewSearch],
  [/^\/me$/, viewMe],
];
function render() {
  const h = decodeURIComponent(location.hash.slice(1)) || '/';
  stopSay();
  for (const [re, fn] of routes) { const m = h.match(re); if (m) { fn(...m.slice(1)); break; } }
  document.getElementById('backBtn').hidden = h === '/' || ['/review', '/search', '/me'].includes(h) || h.startsWith('/write');
  const tab = h.startsWith('/review') ? 'review' : h.startsWith('/write') ? 'write' : h.startsWith('/search') ? 'search' : h === '/me' ? 'me' : 'home';
  document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  headerStat();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', render);
document.getElementById('backBtn').onclick = () => history.length > 1 ? history.back() : (location.hash = '#/');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); say(b.dataset.say); }
});

/* ---------- trang chủ ---------- */
function home() {
  const vocab = allVocab(), learned = Object.keys(S.cards).length;
  const total = LEVELS.reduce((s, l) => s + (l.lessons || []).length, 0);
  const doneN = Object.keys(S.done).length;
  const next = (() => { for (const l of LEVELS) for (const s of l.lessons || []) if (!S.done[s.id]) return [l, s]; return []; })();
  $app.innerHTML = `
  <section class="hero">
    <div class="big">你好</div>
    <div class="small" style="opacity:.85">Học tiếng Trung từ số 0</div>
    <h1>${doneN ? 'Học tiếp nào! 加油!' : 'Chào bạn! 你好!'}</h1>
    <div class="small">${doneN}/${total} bài · ${learned}/${vocab.length} từ đã học</div>
    <div class="bar"><i style="width:${total ? 100 * doneN / total : 0}%"></i></div>
    <a class="small goal-line" href="#/me">🎯 Hôm nay ${xpToday()}/${S.settings.goal} điểm${xpToday() >= S.settings.goal ? ' ✓' : ''} · 🔥 ${streak()} ngày liền</a>
    ${next[1] ? `<a class="btn" style="margin-top:14px;background:#fff;color:var(--red);box-shadow:0 3px 0 #F0C2BC" href="#/lesson/${next[1].id}">▶ ${esc(next[1].title)}</a>` : ''}
  </section>
  <h2>Lộ trình học</h2>
  <div class="levels">${LEVELS.map(l => `
    <a class="card level" href="#/level/${l.id}">
      <div class="badge" style="background:${l.color}">${esc(l.icon || (l.title.match(/\d/) || ['学'])[0])}</div>
      <div style="flex:1;min-width:0">
        <h3>${esc(l.title)}</h3><p>${esc(l.desc || '')}</p>
        <div class="prog"><i style="width:${levelPct(l)}%;background:${l.color}"></i></div>
      </div>
    </a>`).join('')}
  </div>
  ${LEVELS.length < 7 ? '<p class="muted small" style="text-align:center;margin-top:18px">Các cấp độ khác đang được soạn thêm.</p>' : ''}`;
}

/* ---------- danh sách bài ---------- */
function viewLevel(id) {
  const l = level(id); if (!l) return home();
  $app.innerHTML = `
  <h1>${esc(l.title)}</h1><p class="muted">${esc(l.desc || '')}</p>
  <div class="lessons">${l.lessons.map((s, i) => `
    <a class="card lesson-item ${S.done[s.id] ? 'done' : ''}" href="#/lesson/${s.id}">
      <div class="num">${S.done[s.id] ? '✓' : i + 1}</div>
      <div><h3>${esc(s.title)}</h3><div class="zh">${esc(s.titleZh || '')}</div></div>
      <div class="stars">${S.done[s.id] ? '★'.repeat(S.done[s.id].stars) + '☆'.repeat(3 - S.done[s.id].stars) : ''}</div>
    </a>`).join('')}</div>`;
}

/* ---------- trong bài ---------- */
function viewLesson(id, tab) {
  const [l, s] = findLesson(id); if (!s) return home();
  touchDay();
  if (s.items || s.groups) return viewBasics(l, s);
  const tabs = [['vocab', 'Từ vựng', s.vocab], ['grammar', 'Ngữ pháp', s.grammar], ['dialogue', 'Hội thoại', s.dialogue], ['write', 'Luyện viết', s.write], ['speak', 'Luyện nói', s.vocab], ['quiz', 'Kiểm tra', s.vocab]]
    .filter(t => t[2] && t[2].length);
  tab = tab && tabs.some(t => t[0] === tab) ? tab : tabs[0][0];
  const body = { vocab: lessonVocab, grammar: lessonGrammar, dialogue: lessonDialogue, write: lessonWrite, speak: lessonSpeak, quiz: lessonQuizIntro }[tab];
  $app.innerHTML = `
    <div class="pill" style="background:${l.color};color:#fff">${esc(l.title)}</div>
    <h1 style="margin-top:8px">${esc(s.title)} <span class="zh muted" style="font-weight:400">${esc(s.titleZh || '')}</span></h1>
    ${s.goal ? `<div class="goal">🎯 ${esc(s.goal)}</div>` : ''}
    ${s.video ? vidTag(s.video) : ''}
    <div class="tabs">${tabs.map(t => `<button class="${t[0] === tab ? 'on' : ''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
    <div id="body"></div>`;
  $app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => history.replaceState(null, '', `#/lesson/${id}/${b.dataset.tab}`) || viewLesson(id, b.dataset.tab));
  body(s, document.getElementById('body'), l);
}

function sentence(x) {
  return `<div class="sent">${spk(x.zh)}<div><div class="zh">${esc(x.zh)}</div><div class="sent-py">${esc(x.py)}</div><div class="vi small">${esc(x.vi)}</div></div></div>`;
}
function lessonVocab(s, el) {
  el.innerHTML = `<div class="row" style="margin-bottom:10px"><button class="btn ghost" id="playAll">▶ Nghe cả bài</button>
    <span class="muted small">Chạm vào chữ để xem cách viết</span></div>
    <div class="vocab">${s.vocab.map((v, i) => `
    <div class="card word ${[...v.hz].length > 4 ? 'long' : ''}">
      <div class="hz zh" data-i="${i}">${esc(v.hz)}</div>
      <div><div class="py">${esc(v.py)}</div><div>${esc(v.vi)}</div>${v.hv ? `<div class="hv">Hán Việt: ${esc(v.hv)}</div>` : ''}</div>
      ${spk(v.hz)}
      ${v.ex ? `<div class="ex">${spk(v.ex.zh).replace('spk"', 'spk" style="width:30px;height:30px;font-size:13px;float:left;margin-right:8px"')}<span class="zh">${esc(v.ex.zh)}</span><div class="sent-py">${esc(v.ex.py)}</div><div class="muted">${esc(v.ex.vi)}</div></div>` : ''}
    </div>`).join('')}</div>`;
  el.querySelectorAll('.hz').forEach(h => h.onclick = () => strokeModal(s.vocab[h.dataset.i].hz, s.vocab[h.dataset.i]));
  document.getElementById('playAll').onclick = () => {
    let i = 0; const next = () => { if (i < s.vocab.length) say(s.vocab[i++].hz, null, () => setTimeout(next, 500)); }; next();
  };
  s.vocab.forEach(v => { if (!S.cards[v.hz]) S.cards[v.hz] = { box: 0, due: 0 }; }); save();
}
function lessonGrammar(s, el) {
  el.innerHTML = `<div class="stack">${s.grammar.map(g => `
    <div class="card gram"><h3>${esc(g.point)}</h3><div>${esc(g.explain)}</div>
    ${(g.examples || []).map(sentence).join('')}</div>`).join('')}</div>`;
}
function lessonDialogue(s, el) {
  const who = [...new Set(s.dialogue.map(d => d.who))];
  el.innerHTML = `<div class="row" style="margin-bottom:12px">
      <button class="btn" id="play">▶ Nghe hội thoại</button>
      <button class="btn ghost" id="tpy">Ẩn pinyin</button><button class="btn ghost" id="tvi">Ẩn nghĩa</button></div>
    <div class="dlg" id="dlg">${s.dialogue.map((d, i) => `
      <div class="bubble ${who.indexOf(d.who) % 2 ? 'b' : ''}" data-i="${i}">
        <div class="who">${esc(d.who)}</div>
        <div class="zh">${esc(d.zh)}</div><div class="sent-py">${esc(d.py)}</div><div class="vi small muted">${esc(d.vi)}</div>
      </div>`).join('')}</div>`;
  const dlg = document.getElementById('dlg');
  dlg.querySelectorAll('.bubble').forEach(b => b.onclick = () => say(s.dialogue[b.dataset.i].zh));
  document.getElementById('tpy').onclick = e => { dlg.classList.toggle('hide-py'); e.target.textContent = dlg.classList.contains('hide-py') ? 'Hiện pinyin' : 'Ẩn pinyin'; };
  document.getElementById('tvi').onclick = e => { dlg.classList.toggle('hide-vi'); e.target.textContent = dlg.classList.contains('hide-vi') ? 'Hiện nghĩa' : 'Ẩn nghĩa'; };
  document.getElementById('play').onclick = () => {
    let i = 0; const bs = dlg.querySelectorAll('.bubble');
    const next = () => {
      bs.forEach(b => b.classList.remove('playing'));
      if (i >= s.dialogue.length) return;
      bs[i].classList.add('playing'); bs[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      say(s.dialogue[i++].zh, null, () => setTimeout(next, 600));
    }; next();
  };
}
function lessonWrite(s, el) { writerPanel(el, s.write, s.vocab); }

/* ---------- luyện nói: nhận giọng nói của trình duyệt, so từng chữ ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function lcsMarks(target, heard) { // đánh dấu chữ nào của câu mẫu đã nói đúng (theo thứ tự)
  const a = [...target], b = [...heard], dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(a.length).fill(false);
  for (let i = 0, j = 0; i < a.length && j < b.length;) { if (a[i] === b[j]) { ok[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
  return ok;
}
function lessonSpeak(s, el) {
  const items = [...s.vocab.filter(isWord).slice(0, 6).map(v => ({ zh: v.hz, py: v.py, vi: v.vi })), ...(s.dialogue || [])];
  el.innerHTML = `<div class="goal" style="margin-bottom:12px">🎤 Nghe mẫu 🔊, rồi bấm micro và đọc to. Chữ xanh là máy nghe đúng, chữ đỏ cần đọc lại.
      ${SR ? '' : (window.__APP ? '<br><b>Máy này chưa có dịch vụ nhận giọng nói.</b>' : '<br><b>Trình duyệt này chưa nhận giọng nói. Mở bằng Chrome hoặc Edge để luyện nói.</b>')}</div>
    <div class="stack">${items.map((x, i) => `<div class="card speak-row" data-i="${i}">
      <div class="row" style="flex-wrap:nowrap;align-items:flex-start">${spk(x.zh)}
        <div style="flex:1"><div class="zh target" style="font-size:20px">${esc(x.zh)}</div><div class="sent-py">${esc(x.py)}</div><div class="small muted">${esc(x.vi)}</div>
          <div class="heard small"></div></div>
        <button class="mic" ${SR ? '' : 'disabled'} aria-label="Ghi âm">🎤</button></div></div>`).join('')}</div>`;
  let rec = null;
  el.querySelectorAll('.speak-row').forEach(row => row.querySelector('.mic').onclick = () => {
    const x = items[row.dataset.i], mic = row.querySelector('.mic'), heard = row.querySelector('.heard'), tg = row.querySelector('.target');
    if (rec) { rec.abort(); rec = null; el.querySelectorAll('.mic').forEach(m => m.classList.remove('on')); return; }
    stopSay();
    rec = new SR(); rec.lang = 'zh-CN'; rec.interimResults = false; rec.maxAlternatives = 3;
    mic.classList.add('on'); heard.textContent = 'Đang nghe… đọc to rõ nhé';
    rec.onresult = e => {
      const alts = [...e.results[0]].map(r => r.transcript);
      const clean = z => z.replace(PUNCT, '');
      const target = clean(x.zh);
      let best = alts[0], marks = lcsMarks(target, clean(best));
      for (const a of alts.slice(1)) { const m = lcsMarks(target, clean(a)); if (m.filter(Boolean).length > marks.filter(Boolean).length) { best = a; marks = m; } }
      const pct = Math.round(100 * marks.filter(Boolean).length / Math.max(1, marks.length));
      let k = 0;
      tg.innerHTML = [...x.zh].map(c => PUNCT.test(c) ? (PUNCT.lastIndex = 0, esc(c)) : `<span class="${marks[k++] ? 'say-ok' : 'say-no'}">${esc(c)}</span>`).join('');
      heard.innerHTML = `Máy nghe được: <span class="zh">${esc(best)}</span> · <b style="color:${pct >= 80 ? 'var(--ok)' : pct >= 50 ? '#B07800' : 'var(--bad)'}">${pct}%</b> ${pct >= 80 ? '🎉' : pct >= 50 ? '👍 gần đúng' : '💪 thử lại'}`;
      if (pct >= 80) addXP(2);
    };
    rec.onerror = e => { heard.textContent = e.error === 'not-allowed' ? (window.__APP ? 'Chưa cho phép dùng micro. Vào Cài đặt > Ứng dụng > NiHao Việt > Quyền để bật micro.' : 'Chưa cho phép dùng micro. Bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép.') : e.error === 'no-speech' ? 'Chưa nghe thấy gì, thử lại nhé.' : 'Không nhận được giọng (' + e.error + '). Cần mạng để nhận giọng.'; };
    rec.onend = () => { mic.classList.remove('on'); rec = null; };
    rec.start();
  });
}
function lessonQuizIntro(s, el) {
  const d = S.done[s.id];
  el.innerHTML = `<div class="card" style="text-align:center">
    <div style="font-size:46px">📝</div><h2 style="margin-top:4px">Kiểm tra cuối bài</h2>
    <p class="muted">10 câu trộn 8 dạng: chọn nghĩa, chọn chữ, chọn pinyin, nghe chọn từ, điền từ, sắp xếp câu, nghe câu, nối từ. Đúng từ 7 câu là qua bài.</p>
    ${d ? `<p>Điểm cao nhất: <b>${d.best}/10</b> ${'★'.repeat(d.stars)}</p>` : ''}
    <a class="btn block" href="#/quiz/${s.id}">Bắt đầu</a></div>`;
}

/* ---------- bảng chữ hiện cách viết ---------- */
function strokeModal(word, info) {
  const chars = [...word].filter(c => /\p{Script=Han}/u.test(c));
  if (!chars.length) return;
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card"><div id="mw"></div><button class="btn ghost block" style="margin-top:12px" id="mclose">Đóng</button></div>`;
  document.body.appendChild(m);
  m.onclick = e => { if (e.target === m || e.target.id === 'mclose') m.remove(); };
  writerPanel(m.querySelector('#mw'), chars, info ? [info] : []);
}

/* ---------- khung luyện viết (Hanzi Writer) ---------- */
function writerPanel(el, chars, vocab = []) {
  chars = [...new Set(chars.flatMap(c => [...c]).filter(c => /\p{Script=Han}/u.test(c)))];
  if (!chars.length) { el.innerHTML = '<p class="muted">Bài này chưa có chữ luyện viết.</p>'; return; }
  const all = allVocab();
  const info = c => vocab.find(v => v.hz === c) || all.find(v => v.hz === c) || all.find(v => v.hz.includes(c));
  let cur = 0, writer = null;
  el.innerHTML = `<div class="writer-wrap no-pt">
    <div class="chars">${chars.map((c, i) => `<button class="zh" data-i="${i}">${c}</button>`).join('')}</div>
    <div class="write-info" id="winfo"></div>
    <div class="writer" id="wbox"></div>
    <div class="row" style="justify-content:center">
      <button class="btn ghost" id="wanim">▶ Xem mẫu</button>
      <button class="btn" id="wquiz">✍️ Tự viết</button>
      <button class="btn ghost" id="wnext">Chữ sau ›</button>
    </div>
    <div class="muted small" id="wmsg" style="text-align:center;min-height:20px"></div></div>`;
  const box = el.querySelector('#wbox'), msg = el.querySelector('#wmsg');
  if (!window.HanziWriter) { box.innerHTML = '<p class="muted small" style="padding:20px;text-align:center">Không mở được bộ vẽ nét chữ. Tải lại trang thử nhé.</p>'; }
  function load(i) {
    cur = i; const c = chars[i], v = info(c);
    el.querySelectorAll('.chars button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    el.querySelector('#winfo').innerHTML = `<span class="zh" style="font-size:20px">${c}</span> ${v ? `<span class="py">${esc(v.hz === c ? v.py : '')}</span> · ${esc(v.hz === c ? v.vi : 'có trong “' + v.hz + '”')}` : ''} ${spk(c).replace('spk"', 'spk" style="width:30px;height:30px;font-size:13px;vertical-align:middle"')}`;
    msg.textContent = '';
    if (!window.HanziWriter) return;
    box.querySelector('svg')?.remove();
    writer = HanziWriter.create(box, c, {
      width: 280, height: 280, padding: 18, showOutline: true, strokeColor: '#1F1A17', radicalColor: '#C8261C',
      outlineColor: '#E9DCD4', drawingColor: '#1F1A17', drawingWidth: 22, highlightColor: '#E9A800',
      strokeAnimationSpeed: 1, delayBetweenStrokes: 260,
      charDataLoader: (ch, onLoad, onErr) => fetch('data/hanzi/' + ch.codePointAt(0).toString(16) + '.json')
        .then(r => r.ok ? r.json() : Promise.reject())
        .catch(() => fetch('https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/' + ch + '.json').then(r => r.json()))
        .then(onLoad, onErr),
      onLoadCharDataError: () => { msg.textContent = 'Không tải được nét chữ (kiểm tra mạng).'; }
    });
    writer.animateCharacter();
  }
  el.querySelector('.chars').onclick = e => { const b = e.target.closest('button'); if (b) load(+b.dataset.i); };
  el.querySelector('#wanim').onclick = () => { writer && writer.animateCharacter(); msg.textContent = 'Nét màu đỏ là bộ thủ.'; };
  el.querySelector('#wnext').onclick = () => load((cur + 1) % chars.length);
  el.querySelector('#wquiz').onclick = () => {
    if (!writer) return; let miss = 0;
    msg.textContent = 'Viết từng nét lên ô. Sai 3 lần sẽ được gợi ý.';
    writer.quiz({
      showHintAfterMisses: 3, highlightOnComplete: true,
      onMistake: () => { miss++; },
      onComplete: d => { msg.textContent = d.totalMistakes ? `Xong! Sai ${d.totalMistakes} nét. Viết lại cho nhớ nhé.` : 'Tuyệt vời! Không sai nét nào 🎉'; say(chars[cur]); addXP(2); }
    });
  };
  load(0);
}

/* ---------- bài Phát âm / Nét cơ bản ---------- */
function viewBasics(l, s) {
  $app.innerHTML = `
    <div class="pill" style="background:${l.color};color:#fff">${esc(l.title)}</div>
    <h1 style="margin-top:8px">${esc(s.title)} <span class="zh muted" style="font-weight:400">${esc(s.titleZh || '')}</span></h1>
    ${s.goal ? `<div class="goal">🎯 ${esc(s.goal)}</div>` : ''}
    ${s.video ? vidTag(s.video) : ''}
    ${s.kind === 'tones' ? toneChart() : ''}
    ${(s.notes || []).map(n => `<div class="card" style="margin-top:12px"><b>${esc(n.t)}</b><div class="muted">${esc(n.d)}</div>${(n.ex || []).map(sentence).join('')}</div>`).join('')}
    ${(s.groups || [{ items: s.items }]).map(g => `${g.name ? `<h2>${esc(g.name)}</h2>` : '<div style="height:14px"></div>'}
      <div class="grid-items">${g.items.map(it => `
        <div class="item" data-say="${esc(it.say || it.ex || it.k)}" data-char="${esc(it.char || '')}">
          <div class="k ${/\p{Script=Han}/u.test(it.k) ? 'zh' : ''}">${esc(it.k)}</div>
          ${it.ex ? `<div class="e">${esc(it.ex)}</div>` : ''}${it.py && it.py !== it.k ? `<div class="sent-py">${esc(it.py)}</div>` : ''}
          <div class="h">${esc(it.h || '')}</div></div>`).join('')}</div>`).join('')}
    <div style="margin-top:22px">${s.kind === 'tones' || s.kind === 'pinyin'
      ? `<a class="btn block" href="#/quiz/${s.id}">🎧 Luyện nghe thanh điệu</a>`
      : `<button class="btn block" id="doneBtn">${S.done[s.id] ? '✓ Đã học xong' : 'Đánh dấu đã học xong'}</button>`}</div>`;
  $app.querySelectorAll('.item[data-char]').forEach(it => {
    if (it.dataset.char) it.addEventListener('click', () => strokeModal(it.dataset.char));
  });
  const d = document.getElementById('doneBtn');
  if (d) d.onclick = () => { const moi = !S.done[s.id]; S.done[s.id] = { stars: 3, best: 10 }; save(); d.textContent = '✓ Đã học xong'; toast('Đã lưu tiến độ!'); if (moi) addXP(5); };
}
function toneChart() {
  const tones = [['ā', 'Thanh 1', 'Cao, đều, kéo dài', 'M10 30 H110', '妈'], ['á', 'Thanh 2', 'Đi lên, như dấu sắc', 'M10 70 L110 25', '麻'],
    ['ǎ', 'Thanh 3', 'Xuống thấp rồi lên, như dấu hỏi', 'M10 55 Q55 115 110 40', '马'], ['à', 'Thanh 4', 'Từ cao rơi mạnh xuống', 'M10 25 L110 95', '骂']];
  return `<div class="grid-items" style="grid-template-columns:repeat(2,1fr);margin-top:14px">${tones.map(t => `
    <div class="item" data-say="${t[4]}"><svg viewBox="0 0 120 110" class="tone-svg" style="height:80px">
      <g stroke="#EADFD6">${[10, 32, 55, 78, 100].map(y => `<line x1="0" x2="120" y1="${y}" y2="${y}"/>`).join('')}</g>
      <path d="${t[3]}" stroke="#C8261C" stroke-width="7" fill="none" stroke-linecap="round"/></svg>
      <div class="k">m${t[0]} <span class="zh" style="color:var(--ink)">${t[4]}</span></div><div><b>${t[1]}</b></div><div class="h">${t[2]}</div></div>`).join('')}</div>`;
}

/* ---------- kiểm tra ---------- */
const PUNCT = /[，。？！、：；“”‘’（）《》…—,.?!:;"'()\s]/g;
const isWord = v => v && v.hz && !/[，。？！…]/.test(v.hz) && [...v.hz].length <= 4;
let DICT = null;
function tokenize(zh) { // tách câu thành cụm từ để xếp lại: ưu tiên từ dài có trong app
  if (!DICT) { DICT = new Set(allVocab().filter(isWord).map(v => v.hz)); ['我们', '你们', '他们', '她们', '什么', '怎么', '这个', '那个', '一下', '一点儿', '可以', '没有', '不是', '已经', '因为', '所以', '但是', '如果', '的话', '时候', '现在', '今天', '明天', '我的', '你的'].forEach(w => DICT.add(w)); }
  const s = [...zh.replace(PUNCT, '')]; const out = [];
  for (let i = 0; i < s.length;) {
    let n = Math.min(4, s.length - i);
    while (n > 1 && !DICT.has(s.slice(i, i + n).join(''))) n--;
    out.push(s.slice(i, i + n).join('')); i += n;
  }
  while (out.length > 7) { // gộp chữ đơn liền nhau cho đỡ vụn
    let k = out.findIndex((x, j) => j < out.length - 1 && [...x].length + [...out[j + 1]].length <= 3);
    if (k < 0) k = 0;
    out.splice(k, 2, out[k] + out[k + 1]);
  }
  return out;
}
function makeQuestions(s) {
  if (s.items || s.groups) { // luyện nghe phát âm: nghe rồi chọn pinyin
    const pool = (s.groups || [{ items: s.items }]).flatMap(g => g.items).filter(i => i.py && i.say);
    return sample(pool, Math.min(10, pool.length)).map(it => {
      const others = (it.alt || sample(pool.filter(p => p.py !== it.py), 3).map(p => p.py)).filter(p => p !== it.py).slice(0, 3);
      return { type: 'listen', say: it.say, answer: it.py, options: shuffle([it.py, ...others]), zh: false };
    });
  }
  const pool = s.vocab, all = allVocab();
  const distract = (v, key, filt = () => true) => {
    const near = shuffle(pool.filter(x => x[key] !== v[key] && filt(x))).map(x => x[key]);
    const far = shuffle(all.filter(x => x[key] !== v[key] && filt(x) && !near.includes(x[key]))).map(x => x[key]);
    return [...new Set([...near, ...far])].slice(0, 3);
  };
  const choice = (v, t) => {
    if (t === 'hz2vi') return { type: t, v, prompt: v.hz, answer: v.vi, options: shuffle([v.vi, ...distract(v, 'vi')]) };
    if (t === 'vi2hz') return { type: t, v, prompt: v.vi, answer: v.hz, options: shuffle([v.hz, ...distract(v, 'hz')]), zh: true };
    if (t === 'hz2py') return { type: t, v, prompt: v.hz, answer: v.py, options: shuffle([v.py, ...distract(v, 'py')]) };
    return { type: 'listen', v, say: v.hz, answer: v.hz, options: shuffle([v.hz, ...distract(v, 'hz')]), zh: true };
  };
  // nguồn câu: hội thoại, ví dụ ngữ pháp, câu ví dụ của từ
  const sents = [...(s.dialogue || []), ...(s.grammar || []).flatMap(g => g.examples || []), ...pool.map(v => v.ex).filter(Boolean)]
    .filter(x => x && x.zh && x.vi);
  const qs = [];
  // điền từ vào chỗ trống
  sample(pool.filter(v => isWord(v) && v.ex && v.ex.zh.includes(v.hz) && v.ex.zh.replace(PUNCT, '') !== v.hz), 2).forEach(v =>
    qs.push({ type: 'fill', v, zh: true, prompt: v.ex.zh.replace(v.hz, '＿＿'), vi: v.ex.vi, full: v.ex, answer: v.hz, options: shuffle([v.hz, ...distract(v, 'hz', isWord)]) }));
  // sắp xếp câu
  sample(sents.filter(x => { const n = [...x.zh.replace(PUNCT, '')].length; return n >= 4 && n <= 16; }), 2).forEach(x => {
    const tiles = tokenize(x.zh); if (tiles.length >= 3 && new Set(tiles).size > 1) qs.push({ type: 'order', full: x, tiles, answer: tiles.join('') });
  });
  // nghe câu, chọn nghĩa
  const dl = (s.dialogue || []).filter(d => d.vi);
  if (dl.length >= 4) { const d = sample(dl, 1)[0]; qs.push({ type: 'listenSent', full: d, say: d.zh, answer: d.vi, options: shuffle([d.vi, ...sample(dl.filter(x => x.vi !== d.vi), 3).map(x => x.vi)]) }); }
  // nối từ
  const mp = sample(pool.filter(isWord), 4);
  if (mp.length === 4 && new Set(mp.map(v => v.vi)).size === 4) qs.push({ type: 'match', pairs: mp });
  // phần còn lại là trắc nghiệm từ, xoay vòng 4 kiểu
  const kinds = shuffle(['hz2vi', 'vi2hz', 'listen', 'hz2py']); let k = 0;
  const picks = []; while (picks.length < 10) picks.push(...shuffle(pool));
  for (const v of picks) { if (qs.length >= 10) break; qs.push(choice(v, kinds[k++ % 4])); }
  return qs;
}
const HEAD = { hz2vi: 'Chữ này nghĩa là gì?', vi2hz: 'Chọn chữ Hán đúng', hz2py: 'Chọn pinyin đúng', listen: 'Nghe và chọn đáp án',
  fill: 'Điền từ vào chỗ trống', order: 'Sắp xếp thành câu đúng', listenSent: 'Nghe câu và chọn nghĩa', match: 'Nối chữ Hán với nghĩa' };
function viewQuiz(id) {
  const [l, s] = findLesson(id); if (!s) return home();
  const qs = shuffle(makeQuestions(s)); let i = 0, right = 0;
  if (!qs.length) { location.hash = '#/lesson/' + id; return; }
  const wrongs = [];
  const next = (ok, q, wait) => {
    if (ok) right++; else wrongs.push(q);
    if (q.v) { const c = S.cards[q.v.hz] || (S.cards[q.v.hz] = { box: 0, due: 0 }); c.box = ok ? Math.min(5, c.box + 1) : 0; }
    setTimeout(() => { i++; show(); }, wait ?? (ok ? 900 : 1700));
  };
  const show = () => {
    if (i >= qs.length) return finish();
    const q = qs[i];
    const top = `<div class="q-top"><a href="#/lesson/${id}" class="muted" style="font-size:24px">✕</a>
        <div class="prog"><i style="width:${100 * i / qs.length}%;background:var(--ok)"></i></div><b>${i + 1}/${qs.length}</b></div>`;
    const big = `width:96px;height:96px;font-size:40px;margin-top:14px`;
    if (q.type === 'order') return showOrder(q, top);
    if (q.type === 'match') return showMatch(q, top);
    let prompt;
    if (q.type === 'listen' || q.type === 'listenSent') prompt = `<button class="spk" style="${big}" data-say="${esc(q.say)}">🔊</button>${q.type === 'listenSent' ? '<div class="muted small" style="margin-top:8px">Chạm loa để nghe lại</div>' : ''}`;
    else if (q.type === 'vi2hz') prompt = `<div class="vi-big" style="margin-top:12px">${esc(q.prompt)}</div>`;
    else if (q.type === 'fill') prompt = `<div class="zh fill-sent">${esc(q.prompt).replace('＿＿', '<span class="blank">？</span>')}</div><div class="muted" style="margin-top:6px">${esc(q.vi)}</div>`;
    else prompt = `<div class="zh" style="margin-top:8px;${[...q.prompt].length > 4 ? 'font-size:30px' : ''}">${esc(q.prompt)}</div>`;
    $app.innerHTML = `${top}<div class="q-prompt"><div class="muted">${HEAD[q.type]}</div>${prompt}</div>
      <div class="opts">${q.options.map((o, k) => `<button class="opt ${q.zh ? 'zh' : ''}" data-o="${k}">${esc(o)}</button>`).join('')}</div>`;
    if (q.say) setTimeout(() => say(q.say), 250);
    $app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const ok = q.options[b.dataset.o] === q.answer;
      $app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (q.options[x.dataset.o] === q.answer) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      if (q.type === 'fill') { const bl = $app.querySelector('.blank'); bl.textContent = q.answer; bl.classList.add(ok ? 'ok' : 'no'); say(q.full.zh); }
      else if (q.v && q.type !== 'listen') say(q.v.hz);
      next(ok, q, q.type === 'fill' ? (ok ? 1800 : 2600) : undefined);
    });
  };
  const showOrder = (q, top) => {
    const pool = shuffle(q.tiles.map((t, k) => ({ t, k }))); let built = [];
    if (pool.map(p => p.t).join('') === q.answer && pool.length > 1) pool.push(pool.shift());
    const draw = () => {
      $app.innerHTML = `${top}<div class="q-prompt" style="padding-bottom:6px"><div class="muted">${HEAD.order}</div>
        <div style="font-size:19px;font-weight:600;margin-top:10px">${esc(q.full.vi)}</div></div>
        <div class="answer-line zh">${built.map((p, j) => `<button class="tile" data-b="${j}">${esc(p.t)}</button>`).join('') || '<span class="muted small" style="font-family:inherit">Chạm các ô bên dưới theo đúng thứ tự</span>'}</div>
        <div class="tile-pool zh">${pool.map((p, j) => `<button class="tile ${built.includes(p) ? 'used' : ''}" data-p="${j}">${esc(p.t)}</button>`).join('')}</div>
        <button class="btn block" id="chk" ${built.length === pool.length ? '' : 'disabled'}>Kiểm tra</button>`;
      $app.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = pool[b.dataset.p]; if (!built.includes(p)) { built.push(p); draw(); } });
      $app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { built.splice(+b.dataset.b, 1); draw(); });
      document.getElementById('chk').onclick = () => {
        const ok = built.map(p => p.t).join('') === q.answer;
        const line = $app.querySelector('.answer-line'); line.classList.add(ok ? 'ok' : 'no');
        line.insertAdjacentHTML('afterend', `<div class="card" style="margin-top:10px">${ok ? '✅ Chính xác!' : '❌ Câu đúng:'} <div class="zh" style="font-size:20px">${esc(q.full.zh)}</div><div class="sent-py">${esc(q.full.py || '')}</div></div>`);
        $app.querySelectorAll('.tile,#chk').forEach(x => x.disabled = true);
        say(q.full.zh); next(ok, q, ok ? 2000 : 3200);
      };
    };
    draw();
  };
  const showMatch = (q, top) => {
    const L = shuffle(q.pairs), R = shuffle(q.pairs); let sel = null, done = 0, miss = 0;
    $app.innerHTML = `${top}<div class="q-prompt" style="padding-bottom:10px"><div class="muted">${HEAD.match}</div></div>
      <div class="match"><div>${L.map(v => `<button class="mt zh" data-hz="${esc(v.hz)}">${esc(v.hz)}</button>`).join('')}</div>
      <div>${R.map(v => `<button class="mt" data-vi="${esc(v.hz)}">${esc(v.vi)}</button>`).join('')}</div></div>
      <p class="muted small" style="text-align:center">Chạm một chữ bên trái rồi chạm nghĩa bên phải.</p>`;
    $app.querySelectorAll('.mt').forEach(b => b.onclick = () => {
      if (b.classList.contains('ok')) return;
      if (b.dataset.hz) { $app.querySelectorAll('[data-hz]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; say(b.dataset.hz); return; }
      if (!sel) return toast('Chọn chữ Hán bên trái trước');
      if (b.dataset.vi === sel.dataset.hz) {
        b.classList.add('ok'); sel.classList.add('ok'); sel.classList.remove('sel'); sel = null;
        if (++done === 4) next(miss <= 1, q, 900);
      } else { miss++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); }
    });
  };
  const wrongHtml = q => q.pairs ? q.pairs.map(v => `<div class="sent">${spk(v.hz)}<div><span class="zh" style="font-size:20px">${esc(v.hz)}</span> <span class="sent-py">${esc(v.py)}</span><div class="small">${esc(v.vi)}</div></div></div>`).join('')
    : q.full ? sentence(q.full)
    : q.v ? `<div class="sent">${spk(q.v.hz)}<div><span class="zh" style="font-size:20px">${esc(q.v.hz)}</span> <span class="sent-py">${esc(q.v.py)}</span><div class="small">${esc(q.v.vi)}</div></div></div>`
    : `<div class="sent">${spk(q.say)}<div>${esc(q.answer)}</div></div>`;
  const finish = () => {
    const score = Math.round(10 * right / qs.length), stars = score >= 10 ? 3 : score >= 8 ? 2 : score >= 7 ? 1 : 0;
    const lanDau = stars && !S.done[id];
    if (stars) { const d = S.done[id]; S.done[id] = { stars: Math.max(stars, d?.stars || 0), best: Math.max(score, d?.best || 0) }; }
    touchDay(); save();
    const xp = right * 2 + (lanDau ? 10 : 0); addXP(xp);
    const nextLesson = l.lessons[l.lessons.indexOf(s) + 1];
    $app.innerHTML = `<div class="result card">
      <div style="font-size:52px">${stars ? '🎉' : '💪'}</div>
      <div class="score">${score}/10</div>
      <div class="stars" style="font-size:30px;margin:6px 0">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
      <p>${stars ? 'Qua bài rồi! Giỏi lắm.' : 'Chưa đạt 7/10. Ôn lại bài rồi thử lần nữa nhé.'}</p>
      <p class="pill" style="background:#FFF0D6;color:#8A5A00">⭐ +${xp} điểm · hôm nay ${xpToday()}/${S.settings.goal}</p>
      ${wrongs.length ? `<div style="text-align:left;margin:14px 0"><b>Cần ôn lại:</b>${wrongs.map(wrongHtml).join('')}</div>` : ''}
      <div class="stack"><a class="btn block ghost" href="#/quiz/${id}">Làm lại</a>
      ${stars && nextLesson ? `<a class="btn block" href="#/lesson/${nextLesson.id}">Bài tiếp: ${esc(nextLesson.title)} ›</a>` : `<a class="btn block" href="#/level/${l.id}">Về danh sách bài</a>`}</div></div>`;
  };
  show();
}

/* ---------- ôn tập thẻ (lặp lại ngắt quãng) ---------- */
const GAP = [0, 1, 3, 7, 16, 35]; // ngày
function viewReview() {
  const all = allVocab(), byHz = new Map(all.map(v => [v.hz, v]));
  const now = Date.now();
  const due = shuffle(Object.entries(S.cards).filter(([hz, c]) => byHz.has(hz) && c.due <= now).map(([hz]) => byHz.get(hz))).slice(0, 20);
  if (!due.length) {
    $app.innerHTML = `<h1>Ôn tập</h1><div class="card" style="text-align:center"><div style="font-size:46px">🃏</div>
      <p>${Object.keys(S.cards).length ? 'Hôm nay đã ôn hết thẻ. Quay lại vào ngày mai nhé!' : 'Chưa có thẻ nào. Mở một bài học, xem phần Từ vựng là thẻ tự thêm vào đây.'}</p>
      <a class="btn" href="#/">Đi học bài</a></div>`; return;
  }
  let i = 0;
  const show = () => {
    if (i >= due.length) { save(); addXP(due.length); $app.innerHTML = `<h1>Ôn tập</h1><div class="card result"><div style="font-size:52px">✅</div><p>Ôn xong ${due.length} thẻ!</p><a class="btn" href="#/">Về trang chủ</a></div>`; return; }
    const v = due[i];
    $app.innerHTML = `<h1>Ôn tập <span class="muted small">${i + 1}/${due.length}</span></h1>
      <div class="flash" id="fc"><div class="in">
        <div class="face"><div class="zh" style="${[...v.hz].length > 4 ? 'font-size:34px' : ''}">${esc(v.hz)}</div><div class="muted small">Chạm để lật thẻ</div></div>
        <div class="face back"><div class="zh" style="font-size:${[...v.hz].length > 4 ? 28 : 44}px">${esc(v.hz)}</div><div class="sent-py" style="font-size:20px">${esc(v.py)}</div>
          <div style="font-size:20px;font-weight:600">${esc(v.vi)}</div>${v.hv ? `<div class="muted small">Hán Việt: ${esc(v.hv)}</div>` : ''}</div>
      </div></div>
      <div class="row" style="margin-top:16px;justify-content:center" id="grade" hidden>
        <button class="btn ghost" data-g="0">😵 Quên</button><button class="btn ghost" data-g="1">🤔 Hơi nhớ</button><button class="btn" data-g="2">😎 Nhớ rõ</button></div>`;
    const fc = document.getElementById('fc');
    fc.onclick = () => { fc.classList.add('flip'); say(v.hz); document.getElementById('grade').hidden = false; };
    document.getElementById('grade').onclick = e => {
      const g = e.target.closest('[data-g]'); if (!g) return;
      const c = S.cards[v.hz]; const n = +g.dataset.g;
      c.box = n === 0 ? 0 : Math.min(5, c.box + n);
      c.due = Date.now() + (n === 0 ? 10 * 60e3 : GAP[c.box] * 864e5);
      i++; show();
    };
  };
  show();
}

/* ---------- luyện viết tự do ---------- */
function viewWrite(q) {
  const learned = Object.keys(S.cards);
  const pool = q ? [...q] : (learned.length ? learned.join('') : '你好我是中国人谢谢再见');
  $app.innerHTML = `<h1>Luyện viết chữ Hán</h1>
    <div class="search row" style="flex-wrap:nowrap"><input id="wq" class="zh" placeholder="Gõ chữ Hán muốn luyện, vd: 学习" value="${esc(q || '')}"><button class="btn" id="wgo">Viết</button></div>
    <p class="muted small">${q ? '' : learned.length ? 'Đang dùng các chữ bạn đã học.' : 'Gợi ý vài chữ cơ bản.'} Ô kẻ chữ 米 giúp canh cân đối.</p>
    <div id="wp"></div>`;
  writerPanel(document.getElementById('wp'), [...pool].slice(0, 40));
  const go = () => { const v = document.getElementById('wq').value.trim(); location.hash = '#/write' + (v ? '/' + encodeURIComponent(v) : ''); };
  document.getElementById('wgo').onclick = go;
  document.getElementById('wq').onkeydown = e => e.key === 'Enter' && go();
}

/* ---------- tra từ ---------- */
/* từ điển CC-CEDICT (data/tudien/cedict.txt): chỉ tải khi mở Tra từ */
let CED = null, CEDP = null;
function loadDict() {
  if (!CEDP) CEDP = fetch('data/tudien/cedict.txt').then(r => r.ok ? r.text() : Promise.reject())
    .then(t => (CED = t.split('\n').filter(l => l && l[0] !== '#').map(l => { const [w, p, e] = l.split('\t'); return { w, p, e, k: stripTone(p) }; })))
    .catch(() => { CEDP = null; return null; });
  return CEDP;
}
let HVM = null;
function hvOf(w) { // âm Hán Việt ghép từ các chữ đã có trong bài học
  if (!HVM) { HVM = {}; for (const v of allVocab()) { const cs = [...v.hz], hs = (v.hv || '').trim().split(/\s+/); if (cs.length === hs.length) cs.forEach((c, i) => { if (!HVM[c]) HVM[c] = hs[i].toLowerCase(); }); } }
  const r = [...w].map(c => HVM[c]); return r.every(Boolean) ? r.join(' ') : '';
}
function viewSearch() {
  const all = allVocab();
  const base = `${all.length} từ trong bài học · hơn 120.000 từ trong từ điển`;
  $app.innerHTML = `<h1>Tra từ</h1><div class="search"><input id="sq" placeholder="Gõ chữ Hán, pinyin (nihao), tiếng Việt, Hán Việt hoặc tiếng Anh" autofocus></div>
    <p class="muted small" id="scount">${base}</p><div class="vocab" id="sres"></div><div class="vocab" id="dres" style="margin-top:12px"></div>
    <p class="muted small" id="dsrc" hidden style="margin-top:14px">Từ điển: CC-CEDICT (MDBG, giấy phép CC BY-SA 4.0). Nghĩa tiếng Anh; từ có trong bài học thì có nghĩa tiếng Việt.</p>`;
  loadDict();
  let timer = 0;
  const run = () => {
    const q = document.getElementById('sq').value.trim().toLowerCase(), qp = stripTone(q);
    const res = !q ? [] : all.filter(v => v.hz.includes(q) || stripTone(v.py).includes(qp) || (v.vi || '').toLowerCase().includes(q) || (v.hv || '').toLowerCase().includes(q)).slice(0, 60);
    document.getElementById('sres').innerHTML = res.map(v => `<div class="card word">
      <a class="hz zh" href="#/write/${encodeURIComponent(v.hz)}">${esc(v.hz)}</a>
      <div><div class="py">${esc(v.py)}</div><div>${esc(v.vi)}</div><a class="hv" href="#/lesson/${v.lesson}">${esc(v.hv ? 'Hán Việt: ' + v.hv + ' · ' : '')}${esc((findLesson(v.lesson)[0] || {}).title || '')}</a></div>
      ${spk(v.hz)}</div>`).join('');
    const dres = document.getElementById('dres'), src = document.getElementById('dsrc');
    const show = dict => {
      if (!q || !dict) { dres.innerHTML = q && !dict ? '<p class="muted small">Đang mở từ điển…</p>' : ''; src.hidden = true;
        document.getElementById('scount').textContent = q ? `${res.length} kết quả trong bài học` : base; return; }
      const have = new Set(res.map(v => v.hz)), han = /\p{Script=Han}/u.test(q), en = !han && q.length >= 3 && /^[a-z][a-z \-']*$/.test(q);
      const enRe = en ? new RegExp('(^|[^a-z])' + q.replace(/-/g, '\\-') + '($|[^a-z])', 'i') : null;
      const tiers = [[], [], [], []];
      for (const d of dict) {
        if (have.has(d.w)) continue;
        if (han) { if (d.w === q) tiers[0].push(d); else if (d.w.startsWith(q)) tiers[2].push(d); else if (d.w.includes(q)) tiers[3].push(d); }
        else { if (d.k === qp) tiers[0].push(d); else if (en && enRe.test(d.e)) tiers[1].push(d); else if (qp.length >= 2 && d.k.startsWith(qp)) tiers[2].push(d); }
        if (tiers[0].length + tiers[1].length + tiers[2].length >= 80) break;
      }
      tiers[1].sort((x, y) => x.e.length - y.e.length); // nghĩa tiếng Anh ngắn, sát nghĩa lên trước
      const out = tiers.flat().slice(0, 40);
      document.getElementById('scount').textContent = `${res.length} kết quả trong bài học · ${out.length}${out.length === 40 ? '+' : ''} trong từ điển`;
      dres.innerHTML = out.length ? '<h2 style="grid-column:1/-1;margin:4px 0 0">Trong từ điển</h2>' + out.map(d => { const hv = hvOf(d.w); return `<div class="card word">
        <a class="hz zh" href="#/write/${encodeURIComponent(d.w)}">${esc(d.w)}</a>
        <div><div class="py">${esc(d.p)}</div><div class="small">${esc(d.e.length > 160 ? d.e.slice(0, 157) + '…' : d.e)}</div>${hv ? `<div class="hv">Hán Việt: ${esc(hv)}</div>` : ''}</div>
        ${spk(d.w)}</div>`; }).join('') : '';
      src.hidden = !out.length;
    };
    show(CED);
    if (q && !CED) loadDict().then(d => d && document.getElementById('sq') && show(d));
  };
  document.getElementById('sq').oninput = () => { clearTimeout(timer); timer = setTimeout(run, 120); };
}

/* ---------- trang Của tôi: thành tích, cài đặt, sao lưu ---------- */
function viewMe() {
  checkBadges(); save();
  const days7 = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); const key = d.toISOString().slice(0, 10); return [key, S.xpDay[key] || 0, 'CN T2 T3 T4 T5 T6 T7'.split(' ')[d.getDay()]]; });
  const mx = Math.max(S.settings.goal, ...days7.map(d => d[1]));
  const opt = (vals, cur, lab) => vals.map(v => `<option value="${v}" ${+cur === v ? 'selected' : ''}>${lab(v)}</option>`).join('');
  $app.innerHTML = `<h1>Của tôi</h1>
    <div class="card me-stats">
      <div><b>${S.xp}</b><span>tổng điểm</span></div><div><b>🔥 ${streak()}</b><span>ngày liền</span></div>
      <div><b>${Object.keys(S.done).length}</b><span>bài xong</span></div><div><b>${Object.keys(S.cards).length}</b><span>từ đã gặp</span></div></div>
    <h2>Mục tiêu mỗi ngày</h2>
    <div class="card">
      <div class="week">${days7.map(([k, v, t]) => `<div><i style="height:${Math.round(70 * v / mx)}px;background:${v >= S.settings.goal ? 'var(--ok)' : 'var(--gold)'}"></i><span>${t}</span><small>${v}</small></div>`).join('')}</div>
      <p class="small muted" style="margin:8px 0 0">Điểm: mỗi câu kiểm tra đúng +2, qua bài lần đầu +10, mỗi thẻ ôn +1, đọc đúng +2, viết xong một chữ +2.</p></div>
    <h2>Huy hiệu <span class="muted small">${S.badges.length}/${BADGES.length}</span></h2>
    <div class="badges">${BADGES.map(([id, ic, name, how]) => `<div class="bdg ${S.badges.includes(id) ? 'on' : ''}" title="${esc(how)}"><div class="ic">${ic}</div><b>${esc(name)}</b><small>${esc(how)}</small></div>`).join('')}</div>
    <h2>Cài đặt</h2>
    <div class="card stack set">
      <label>Mục tiêu mỗi ngày <select id="sGoal">${opt([10, 20, 30, 50, 80], S.settings.goal, v => v + ' điểm')}</select></label>
      <label>Tốc độ đọc <select id="sRate">${opt([0.6, 0.8, 1], S.settings.rate, v => ({ 0.6: 'Chậm', 0.8: 'Vừa', 1: 'Bình thường' })[v])}</select></label>
      <label>Chữ phồn thể (Đài Loan, Hồng Kông) <input type="checkbox" id="sTrad" ${S.settings.trad ? 'checked' : ''}></label>
      <p class="small muted" style="margin:0">Phồn thể đổi cách hiện chữ trong bài học, kiểm tra và tra từ. Luyện viết vẫn dùng nét giản thể.</p></div>
    <h2>Sao lưu tiến độ</h2>
    <div class="card stack">
      <p class="small muted" style="margin:0">Tiến độ chỉ lưu trên máy này. Lưu lại trước khi đổi máy, xóa dữ liệu hoặc gỡ app.</p>
      <div class="row"><button class="btn" id="bExport">⬇ Tải file tiến độ</button><button class="btn ghost" id="bCopy">📋 Sao chép mã</button></div>
      <div class="row"><label class="btn ghost" style="cursor:pointer">⬆ Nhập từ file<input type="file" id="bFile" accept=".json,application/json,text/plain" hidden></label></div>
      <textarea id="bCode" rows="3" placeholder="Hoặc dán mã tiến độ vào đây rồi bấm Nhập mã"></textarea>
      <button class="btn ghost" id="bImport">Nhập mã</button></div>`;
  document.getElementById('sGoal').onchange = e => { S.settings.goal = +e.target.value; save(); viewMe(); headerStat(); };
  document.getElementById('sRate').onchange = e => { S.settings.rate = +e.target.value; save(); say('你好，欢迎你'); };
  document.getElementById('sTrad').onchange = e => { S.settings.trad = e.target.checked; save(); location.reload(); };
  const dump = () => JSON.stringify({ app: 'nihaoviet', ver: 1, at: new Date().toISOString(), data: S });
  document.getElementById('bExport').onclick = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dump()], { type: 'application/json' }));
    a.download = 'nihaoviet-tien-do-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove();
    if (window.__APP) toast('Nếu máy không tải được file, dùng nút Sao chép mã rồi dán vào ghi chú hoặc tin nhắn.');
  };
  document.getElementById('bCopy').onclick = () => {
    const t = dump();
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Đã chép mã tiến độ. Dán vào ghi chú hoặc gửi cho chính mình.'),
      () => { const ta = document.getElementById('bCode'); ta.value = t; ta.select(); toast('Chọn toàn bộ chữ trong ô rồi chép.'); });
  };
  const restore = txt => {
    let o; try { o = JSON.parse(txt.trim()); } catch { return toast('Mã không đúng định dạng.'); }
    const d = o && o.app === 'nihaoviet' ? o.data : o;
    if (!d || typeof d !== 'object' || !d.done || !d.cards) return toast('Không phải file tiến độ NiHao Việt.');
    if (!confirm(`Thay tiến độ hiện tại bằng bản sao lưu (${Object.keys(d.done).length} bài, ${Object.keys(d.cards).length} từ)?`)) return;
    localStorage.setItem(KEY, JSON.stringify(d)); location.hash = '#/'; location.reload();
  };
  document.getElementById('bImport').onclick = () => restore(document.getElementById('bCode').value);
  document.getElementById('bFile').onchange = e => { const f = e.target.files[0]; if (f) f.text().then(restore); };
}

/* ---------- chữ phồn thể: đổi chữ hiện trên màn hình, dữ liệu vẫn là giản thể ---------- */
function toTrad(s) {
  const { c, w } = window.ZH_PT; const a = [...s]; let o = '';
  for (let i = 0; i < a.length;) {
    let n = Math.min(4, a.length - i), hit = null;
    for (; n >= 2; n--) { const k = a.slice(i, i + n).join(''); if (w[k]) { hit = w[k]; break; } }
    if (hit) { o += hit; i += n; } else { o += c[a[i]] || a[i]; i++; }
  }
  return o;
}
if (S.settings.trad && window.ZH_PT) {
  const HAN = /\p{Script=Han}/u;
  const fix = root => {
    if (!root) return;
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => HAN.test(n.nodeValue) && !n.parentElement?.closest('.no-pt,textarea,script,style') ? 1 : 2 });
    for (let n; (n = it.nextNode());) { const t = toTrad(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  };
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') fix(m.target.parentNode || m.target); else m.addedNodes.forEach(n => fix(n.nodeType === 3 ? n.parentNode : n)); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  fix(document.body);
  document.documentElement.lang = 'vi';
}

/* ---------- cài lên điện thoại ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !window.__APP) {
  navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {});
  // có bản mới thì tự tải lại trang một lần để thấy nội dung mới
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (!window.__nap) { window.__nap = 1; location.reload(); } });
}
render();
})();
