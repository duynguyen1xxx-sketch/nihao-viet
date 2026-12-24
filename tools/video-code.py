# Dựng video bài học hoàn toàn bằng code, có chuyển động: các phần hiện dần (trượt lên + rõ dần) đúng lúc giọng đọc tới.
# Pillow vẽ khung hình, ffmpeg ghép. Giọng: tiếng Việt do VieNeu đọc trên máy (tools/vieneu-doc.py);
# từ vựng tiếng Trung lấy file thu sẵn ở data/am; câu tiếng Trung khác gọi edge-tts.
# Chạy: python tools/video-code.py hsk1-03 [--out video/code] [--hinh]
#   --hinh: chỉ xuất ảnh trạng thái cuối mỗi cảnh để xem thử, không gọi giọng đọc.
# Ra: <out>/<id>.mp4 và <id>.jpg (ảnh bìa). Tiếng đọc lưu chung ở <out>/_tts (dùng lại giữa các lần chạy).
import sys, os, json, asyncio, subprocess, wave, re, shutil, hashlib
from PIL import Image, ImageDraw, ImageFont
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1280, 720, 25
C = dict(red='#C8261C', red2='#E8473C', soft='#FCE9E6', gold='#E9A800', ink='#1F1A17', ink2='#5B524C', line='#EADFD6',
         paper='#FFF9F2', card='#FFFFFF', ok='#1E9E5A', oksoft='#E7F5EC', faint='#F6EADF')
FD = 'C:/Windows/Fonts/'
_fc = {}
def F(name, size):
    k = (name, size)
    if k not in _fc: _fc[k] = ImageFont.truetype(FD + name, size)
    return _fc[k]
ZH, ZHB = lambda s: F('msyh.ttc', s), lambda s: F('msyhbd.ttc', s)
VI, VIB = lambda s: F('segoeui.ttf', s), lambda s: F('segoeuib.ttf', s)
VN_PY = 'G:/Nhatviet/Repo/vi-tts/.venv/Scripts/python.exe'
VO = dict(vi='vi-VN-HoaiMyNeural', zh='zh-CN-XiaoxiaoNeural', zh2='zh-CN-YunxiNeural', kid='zh-CN-XiaoyiNeural')

def lay_bai(lid):
    js = 'global.window={};const fs=require("fs");for(const f of fs.readdirSync("data"))if(f.endsWith(".js"))require("./data/"+f);' \
         'for(const l of window.ZH.levels)for(const s of l.lessons)if(s.id===process.argv[1])console.log(JSON.stringify({lv:l.title||l.id,s}));'
    r = subprocess.run(['node', '-e', js, lid], cwd=ROOT, capture_output=True, text=True, encoding='utf8')
    if not r.stdout.strip(): sys.exit('Khong thay bai ' + lid)
    return json.loads(r.stdout)

# ---------- chữ (chữ Hán trong câu Việt vẽ bằng YaHei, chữ Việt bằng Segoe) ----------
CJK = re.compile(r'([\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]+)')
def _alt(font):
    p = getattr(font, 'path', '').lower()
    if 'segoe' not in p: return None
    return F('msyhbd.ttc' if p.endswith('b.ttf') else 'msyh.ttc', font.size)
def runs(text, font):
    a = _alt(font)
    if not a: return [(text, font)]
    return [(t, a if CJK.fullmatch(t) else font) for t in CJK.split(text) if t]
_m = ImageDraw.Draw(Image.new('RGB', (8, 8)))
def tl(text, font): return sum(_m.textlength(t, font=f) for t, f in runs(text, font))
def dt(d, xy, text, font, fill):
    x, y = xy
    for t, f in runs(text, font):
        d.text((x, y), t, font=f, fill=fill); x += _m.textlength(t, font=f)
def wrap(text, font, maxw):
    out, line = [], ''
    toks = re.findall(r'[\u4e00-\u9fff，。？！、；：“”（）]|[^\s\u4e00-\u9fff，。？！、；：“”（）]+\s*|\s+', text)
    for t in toks:
        if tl(line + t, font) <= maxw or not line: line += t
        else: out.append(line.rstrip()); line = t.lstrip()
    if line.strip(): out.append(line.rstrip())
    return out
def text_c(d, y, text, font, fill, maxw=W - 160, gap=8, cx=W / 2):
    for ln in wrap(text, font, maxw):
        dt(d, (cx - tl(ln, font) / 2, y), ln, font, fill); y += font.size + gap
    return y
def h_text(text, font, maxw, gap=8): return len(wrap(text, font, maxw)) * (font.size + gap)

# ---------- nền cảnh ----------
def nen(lv, title, phan, tien_do):
    im = Image.new('RGBA', (W, H), C['paper']); d = ImageDraw.Draw(im)
    d.ellipse([-160, 420, 200, 780], fill=C['faint']); d.ellipse([1080, 80, 1400, 400], fill=C['faint'])
    d.rectangle([0, 0, W, 64], fill=C['red'])
    d.text((32, 14), 'NiHao Việt', font=VIB(28), fill='white')
    t = f'{lv} · {title}'; dt(d, (W - 32 - tl(t, VI(22)), 20), t, VI(22), '#FFE7E3')
    if phan:
        w = tl(phan, VIB(22)) + 36
        d.rounded_rectangle([32, 88, 32 + w, 126], 19, fill=C['soft']); dt(d, (50, 92), phan, VIB(22), C['red'])
    d.rectangle([0, H - 8, W, H], fill=C['line']); d.rectangle([0, H - 8, int(W * tien_do), H], fill=C['gold'])
    return im

def the(d, box, fill=None, outline=None):
    d.rounded_rectangle(box, 28, fill=fill or C['card'], outline=outline or C['line'], width=2)

# ---------- kịch bản: cảnh -> các bước (hàm vẽ lớp mới, chuỗi đọc) ----------
def kich_ban(s):
    canh = []
    def mo(phan): canh.append(dict(phan=phan, buoc=[])); return canh[-1]['buoc']
    # Mở đầu
    b = mo('')
    b.append((lambda d: text_c(d, 200, s['titleZh'], ZHB(84), C['red']), [('vi', 'Bài học: ' + s['title'] + '.', '+0%'), 0.3, ('zh', s['titleZh'], '-10%'), 0.3]))
    def ve_dau(d):
        y = 200 + h_text(s['titleZh'], ZHB(84), W - 160)
        y = text_c(d, y + 10, s['title'], VIB(46), C['ink']); text_c(d, y + 24, s['goal'], VI(28), C['ink2'], maxw=900)
    b.append((ve_dau, [('vi', s['goal'], '+0%'), 0.6]))
    # Từ vựng: chữ + pinyin → nghĩa → ví dụ
    voc = s['vocab']
    for i, v in enumerate(voc):
        b = mo(f'Từ vựng {i + 1}/{len(voc)}')
        fh = ZHB(150 if len(v['hz']) <= 2 else 112 if len(v['hz']) <= 3 else 88)
        y1 = 170 + h_text(v['hz'], fh, W - 360)
        def ve1(d, v=v, fh=fh, y1=y1):
            the(d, [140, 150, W - 140, 640]); text_c(d, 170, v['hz'], fh, C['ink'], maxw=W - 360)
            text_c(d, y1 + 10, v['py'], VIB(44), C['red2'])
        y2 = y1 + 10 + 52
        def ve2(d, v=v, y2=y2):
            y = text_c(d, y2 + 4, v['vi'], VI(36), C['ink'], maxw=900)
            if v.get('hv'): text_c(d, y + 2, 'Hán Việt: ' + v['hv'].upper(), VI(22), C['ink2'])
        b.append((ve1, [('zh', v['hz'], '-25%'), 0.6, ('zh', v['hz'], '-25%'), 0.4]))
        b.append((ve2, [('vi', v['vi'], '+0%'), 0.5]))
        ex = v.get('ex') or {}
        if ex.get('zh'):
            y3 = y2 + 4 + h_text(v['vi'], VI(36), 900) + (30 if v.get('hv') else 0)
            def ve3(d, ex=ex, y3=y3):
                d.line([220, y3 + 14, W - 220, y3 + 14], fill=C['line'], width=2)
                y = text_c(d, y3 + 30, ex['zh'], ZH(34), C['ink'], maxw=900, gap=4)
                y = text_c(d, y, ex['py'], VI(22), C['red2'], maxw=900, gap=2); text_c(d, y, ex['vi'], VI(22), C['ink2'], maxw=900, gap=2)
            b.append((ve3, [('zh', ex['zh'], '-15%'), 0.4, ('vi', ex['vi'], '+0%'), 0.8]))
    # Ngữ pháp: điểm + giải thích → từng ví dụ
    for i, g in enumerate(s.get('grammar') or []):
        b = mo(f'Ngữ pháp {i + 1}')
        def ve_g(d, g=g):
            y = text_c(d, 150, g['point'], ZHB(48), C['red']); text_c(d, y + 6, g['explain'], VI(26), C['ink2'], maxw=1040, gap=6)
        y = 150 + h_text(g['point'], ZHB(48), W - 160) + 6 + h_text(g['explain'], VI(26), 1040, 6)
        b.append((ve_g, [('vi', 'Ngữ pháp.', '+0%'), 0.5]))
        for e in (g.get('examples') or [])[:2]:
            def ve_e(d, e=e, y=y):
                the(d, [140, y + 18, W - 140, y + 150]); yy = text_c(d, y + 30, e['zh'], ZH(34), C['ink'], maxw=940, gap=4)
                yy = text_c(d, yy, e['py'], VI(22), C['red2'], maxw=940, gap=2); text_c(d, yy, e['vi'], VI(22), C['ink2'], maxw=940, gap=2)
            b.append((ve_e, [('zh', e['zh'], '-15%'), 0.4, ('vi', e['vi'], '+0%'), 0.7]))
            y += 150
    # Hội thoại: bong bóng chat trái/phải, hết chỗ thì sang trang
    dl = s.get('dialogue') or []; ai = []
    for x in dl:
        if x['who'] not in ai: ai.append(x['who'])
    giong = {w: ('kid' if re.search(r'Bé|小', w) else ('zh' if k % 2 == 0 else 'zh2')) for k, w in enumerate(ai)}
    MAXW = 760; y = 10 ** 9; b = None
    for x in dl:
        hz_l, py_l, vi_l = wrap(x['zh'], ZHB(40), MAXW), wrap(x['py'], VI(24), MAXW), wrap(x['vi'], VI(24), MAXW)
        h = 20 + 34 + len(hz_l) * 52 + len(py_l) * 32 + len(vi_l) * 32 + 18
        if y + h > 690: b = mo('Hội thoại'); y = 145
        trai = ai.index(x['who']) % 2 == 0
        bw = max([tl(t, ZHB(40)) for t in hz_l] + [tl(t, VI(24)) for t in py_l + vi_l] + [tl(x['who'], VIB(24))]) + 56
        x0 = 60 if trai else W - 60 - bw
        def ve_x(d, x=x, x0=x0, y=y, h=h, bw=bw, trai=trai, hz_l=hz_l, py_l=py_l, vi_l=vi_l):
            col = C['red'] if trai else C['ok']
            the(d, [x0, y, x0 + bw, y + h], fill=C['card'] if trai else C['oksoft'], outline=C['line'])
            dt(d, (x0 + 28, y + 16), x['who'], VIB(24), col); yy = y + 54
            for t in hz_l: dt(d, (x0 + 28, yy), t, ZHB(40), C['ink']); yy += 52
            for t in py_l: dt(d, (x0 + 28, yy), t, VI(24), C['red2']); yy += 32
            for t in vi_l: dt(d, (x0 + 28, yy), t, VI(24), C['ink2']); yy += 32
        b.append((ve_x, [(giong[x['who']], x['zh'], '-10%'), 0.9]))
        y += h + 14
    # Kết
    b = mo('')
    b.append((lambda d: text_c(d, 230, '你真棒！', ZHB(90), C['red']), [('zh', '你真棒！', '+0%'), 0.3]))
    b.append((lambda d: text_c(d, 360, 'Xong bài! Giờ làm bài kiểm tra để nhớ lâu nhé.', VIB(36), C['ink']),
              [('vi', 'Xong bài rồi! Giờ làm bài kiểm tra để nhớ lâu nhé.', '+0%'), 1.2]))
    return canh

# ---------- tiếng ----------
async def tts(text, voice, rate, path):
    for lan in range(10):
        try:
            await edge_tts.Communicate(text, VO[voice], rate=rate).save(path); return
        except Exception as e:
            if os.path.exists(path): os.remove(path)
            print('  thu lai', lan + 1, type(e).__name__, flush=True); await asyncio.sleep(4 + 3 * lan)
    raise RuntimeError('TTS hong: ' + text)

def fnv(s):  # giống tools/thu-am.py và amMa() trong app
    h = 0x811c9dc5
    for b in s.encode('utf8'): h = ((h ^ b) * 0x01000193) & 0xffffffff
    return f'{h:08x}'

def wav_cua(cache, p):
    key = hashlib.md5(('vieneu|' if p[0] == 'vi' else '').encode('utf8') + '|'.join(p).encode('utf8')).hexdigest()[:16]
    return os.path.join(cache, key + '.mp3'), os.path.join(cache, key + '-c.wav')

def doc_wav(p):
    with wave.open(p) as w: return w.readframes(w.getnframes())

def ease(t): return 1 - (1 - t) ** 3

def main():
    lid = sys.argv[1]; out = os.path.join(ROOT, sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else 'video/code')
    tam = os.path.join(out, '_tam', lid); cache = os.path.join(out, '_tts')
    shutil.rmtree(tam, ignore_errors=True); os.makedirs(tam); os.makedirs(cache, exist_ok=True)
    data = lay_bai(lid); s = data['s']; lv = data['lv'].split('–')[0].strip()
    canh = kich_ban(s); n = len(canh)

    if '--hinh' in sys.argv:
        for ci, c in enumerate(canh):
            im = nen(lv, s['title'], c['phan'], (ci + 1) / n)
            for ve, _ in c['buoc']: ve(ImageDraw.Draw(im))
            im.convert('RGB').save(os.path.join(tam, f'c{ci:03d}.png'))
        print('Da luu', n, 'khung hinh o', tam); return

    # 1) tiếng đọc (dùng lại cache)
    can = {}
    for c in canh:
        for _, seq in c['buoc']:
            for p in seq:
                if isinstance(p, tuple): can[p] = wav_cua(cache, p)
    CAT = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.08'
    def ra_wav(src, wav, them=''):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', them + CAT, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', wav], check=True)
    # tiếng Việt: VieNeu, một lượt cho cả bài
    viec = [{'text': p[1], 'out': mp3[:-4] + '-vn.wav'} for p, (mp3, wav) in can.items() if p[0] == 'vi' and not os.path.exists(wav)]
    if viec:
        jf = os.path.join(tam, 'vieneu.json'); json.dump(viec, open(jf, 'w', encoding='utf8'), ensure_ascii=False)
        subprocess.run([VN_PY, os.path.join(ROOT, 'tools', 'vieneu-doc.py'), jf], check=True)
    async def chay():
        for p, (mp3, wav) in can.items():
            if os.path.exists(wav): continue
            if p[0] == 'vi': ra_wav(mp3[:-4] + '-vn.wav', wav); continue
            am = os.path.join(ROOT, 'data', 'am', fnv(p[1]) + '.mp3')
            if p[0] == 'zh' and os.path.exists(am):  # file thu sẵn đọc ở -10%, chỉnh về tốc độ cảnh cần
                r = (100 + int(p[2].rstrip('%'))) / 90
                ra_wav(am, wav, f'atempo={r:.3f},' if abs(r - 1) > 0.01 else ''); continue
            if not (os.path.exists(mp3) and os.path.getsize(mp3) > 0): await tts(p[1], p[0], p[2], mp3)
            ra_wav(mp3, wav)
    asyncio.run(chay())

    # 2) khung hình + tiếng theo từng bước
    lst, audio, fi = [], bytearray(), [0]
    def luu(im, dur):
        p = os.path.join(tam, f'f{fi[0]:05d}.jpg'); fi[0] += 1
        im.convert('RGB').save(p, quality=90); lst.append((p, dur))
    truoc, bia = None, None
    for ci, c in enumerate(canh):
        base = nen(lv, s['title'], c['phan'], (ci + 1) / n)
        for bi, (ve, seq) in enumerate(c['buoc']):
            pcm = bytearray(b'\0\0' * int(24000 * 0.25))
            for p in seq:
                pcm += doc_wav(can[p][1]) if isinstance(p, tuple) else b'\0\0' * int(24000 * p)
            dur = len(pcm) / 2 / 24000; audio += pcm
            lop = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ve(ImageDraw.Draw(lop))
            khung = []
            if bi == 0 and truoc is not None:  # chuyển cảnh: hòa dần sang nền mới
                for k in range(1, 6): khung.append(Image.blend(truoc, base, k / 6))
            for k in range(1, 9):  # lớp mới trượt lên + rõ dần
                e = ease(k / 8); sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sh.paste(lop, (0, int((1 - e) * 28)))
                sh.putalpha(sh.getchannel('A').point(lambda a, e=e: int(a * e)))
                f = base.copy(); f.alpha_composite(sh); khung.append(f)
            base = khung[-1]
            for f in khung[:-1]: luu(f, 1 / FPS)
            luu(base, max(dur - (len(khung) - 1) / FPS, 1 / FPS))
        truoc = base
        if ci == 0: bia = base.copy()

    # 3) ghép
    wav = os.path.join(tam, 'audio.wav')
    with wave.open(wav, 'wb') as o:
        o.setnchannels(1); o.setsampwidth(2); o.setframerate(24000); o.writeframes(bytes(audio))
    with open(os.path.join(tam, 'list.txt'), 'w') as f:
        for p, d in lst: f.write(f"file '{p.replace(chr(92), '/')}'\nduration {d:.4f}\n")
        f.write(f"file '{lst[-1][0].replace(chr(92), '/')}'\n")
    dst = os.path.join(out, lid + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', os.path.join(tam, 'list.txt'), '-i', wav,
                    '-vf', f'fps={FPS},format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23',
                    '-c:a', 'aac', '-b:a', '96k', '-ar', '48000', '-shortest', '-movflags', '+faststart', dst], check=True)
    bia.convert('RGB').save(os.path.join(out, lid + '.jpg'), quality=85)
    shutil.rmtree(tam, ignore_errors=True)
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dst], capture_output=True, text=True)
    print(f'{dst}  {float(r.stdout):.1f}s  {os.path.getsize(dst) / 1e6:.1f} MB  {n} canh')

main()
