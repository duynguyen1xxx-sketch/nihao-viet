# Đọc tiếng Việt bằng VieNeu-TTS chạy trên máy (không cần mạng). Gọi bởi tools/video-code.py.
# Chạy bằng Python của G:/Nhatviet/Repo/vi-tts/.venv: python vieneu-doc.py jobs.json
# jobs.json: [{"text": "...", "out": "đường/dẫn.wav"}, ...]; file đã có thì bỏ qua.
# Mô hình đã chép ra thư mục thường (model-onnx, model-codec) vì onnxruntime mới
# không chấp nhận file nằm trong bộ nhớ đệm Hugging Face dạng liên kết.
import sys, json, time
from pathlib import Path
from vieneu import Vieneu
from vieneu._v3_turbo_engine import onnx_runtime_lite as orl

VT = Path('G:/Nhatviet/Repo/vi-tts')
REF = str(VT / 'refs' / 'narrator.wav')
_goc = orl.OnnxV3LiteEngine.__init__
def _init(self, *a, **k):
    k['codec_dir'] = k.get('codec_dir') or str(VT / 'model-codec'); _goc(self, *a, **k)
orl.OnnxV3LiteEngine.__init__ = _init

sys.stdout.reconfigure(encoding='utf-8')
viec = [j for j in json.loads(Path(sys.argv[1]).read_text(encoding='utf-8')) if not Path(j['out']).exists()]
if viec:
    t0 = time.time(); tts = Vieneu(onnx_dir=str(VT / 'model-onnx'))
    print(f'  VieNeu nap {time.time() - t0:.0f}s, {len(viec)} cau', flush=True)
    for i, j in enumerate(viec, 1):
        out = Path(j['out']); tam = out.with_suffix('.part.wav')
        tts.save(tts.infer(j['text'], ref_audio=REF, denoise=True), str(tam)); tam.replace(out)
        print(f'  [{i}/{len(viec)}] {j["text"][:50]}', flush=True)
