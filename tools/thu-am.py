# Thu sẵn tiếng đọc từ vựng (edge-tts, giọng Xiaoxiao) để app không phụ thuộc giọng của máy.
# Chạy: python tools/thu-am.py [--gioi-han N]
# Ra: data/am/<fnv1a>.mp3 (mono 32 kbps, đã cắt khoảng lặng) + data/am/ds.js (danh sách mã đã có).
# Chạy lại được: file đã có thì bỏ qua.
import sys, os, json, asyncio, subprocess, tempfile
import edge_tts

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RA = os.path.join(GOC, 'data', 'am')
GIONG = 'zh-CN-XiaoxiaoNeural'


def fnv(s):  # FNV-1a 32 bit trên UTF-8, khớp hàm amMa() trong js/app.js
    h = 0x811c9dc5
    for b in s.encode('utf8'):
        h = ((h ^ b) * 0x01000193) & 0xffffffff
    return '%08x' % h


def lay_tu():
    js = ("global.window={ZH:{levels:[]}};const fs=require('fs');"
          "for(const f of fs.readdirSync('data').filter(f=>f.endsWith('.js')))require('./data/'+f);"
          "const o=new Set();for(const l of window.ZH.levels)for(const s of l.lessons||[])for(const v of s.vocab||[])if(v.hz)o.add(v.hz.trim());"
          "process.stdout.write(JSON.stringify([...o]))")
    r = subprocess.run(['node', '-e', js], cwd=GOC, capture_output=True, check=True)
    return json.loads(r.stdout.decode('utf8'))


async def thu(text, path):
    for lan in range(10):
        try:
            await edge_tts.Communicate(text, GIONG, rate='-10%').save(path); return True
        except Exception as e:
            print('  thu lai', lan + 1, type(e).__name__, flush=True); await asyncio.sleep(4 + 3 * lan)
    return False


async def chay(gioi_han):
    os.makedirs(RA, exist_ok=True)
    tu = lay_tu()
    if gioi_han: tu = tu[:gioi_han]
    tam = tempfile.mkdtemp()
    moi = loi = 0
    for i, t in enumerate(tu):
        dich = os.path.join(RA, fnv(t) + '.mp3')
        if os.path.exists(dich): continue
        goc = os.path.join(tam, 'a.mp3')
        if not await thu(t, goc): loi += 1; print('LOI', t, flush=True); continue
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', goc, '-af',
                        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.12',
                        '-ac', '1', '-ar', '24000', '-b:a', '32k', dich], check=True)
        moi += 1
        if moi % 100 == 0: print(f'{i + 1}/{len(tu)} xong, moi {moi}, loi {loi}', flush=True)
    co = sorted(f[:-4] for f in os.listdir(RA) if f.endswith('.mp3'))
    with open(os.path.join(RA, 'ds.js'), 'w', encoding='utf8') as f:
        f.write('window.ZH_AM=new Set(' + json.dumps(co) + ');\n')
    print(f'XONG: {len(co)}/{len(tu)} file, moi {moi}, loi {loi}', flush=True)


if __name__ == '__main__':
    n = int(sys.argv[sys.argv.index('--gioi-han') + 1]) if '--gioi-han' in sys.argv else 0
    asyncio.run(chay(n))
