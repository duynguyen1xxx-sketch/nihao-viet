/* Khi chạy trong app (Capacitor Android/iOS): WebView không có giọng đọc và nhận giọng nói của trình duyệt.
   File này dựng lại đúng hai API mà app.js dùng (speechSynthesis, SpeechRecognition) bằng plugin gốc của máy.
   Trên web thường thì file không làm gì. */
(function () {
  const C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  const P = C.Plugins || {};
  window.__APP = true;

  const tts = P.TextToSpeech;
  if (tts) {
    window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = 'zh-CN'; this.rate = 1; this.onend = null; };
    let seq = 0;
    const synth = {
      onvoiceschanged: null,
      getVoices: () => [{ lang: 'zh-CN', name: 'Máy (app)' }],
      cancel() { seq++; tts.stop().catch(() => {}); },
      speak(u) {
        const my = ++seq;
        tts.speak({ text: u.text, lang: u.lang || 'zh-CN', rate: u.rate || 1, pitch: 1, volume: 1, category: 'playback' })
          .catch(() => {})
          .then(() => { if (my === seq && u.onend) u.onend(); });
      },
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true, writable: true });
  }

  const sr = P.SpeechRecognition;
  if (sr) {
    class NativeSR {
      constructor() { this.lang = 'zh-CN'; this.maxAlternatives = 3; this.interimResults = false; this._stop = false; }
      async start() {
        const fail = code => { if (!this._stop && this.onerror) this.onerror({ error: code }); };
        try {
          const av = await sr.available();
          if (!av.available) fail('service-not-allowed');
          else {
            let p = await sr.checkPermissions();
            if (p.speechRecognition !== 'granted') p = await sr.requestPermissions();
            if (p.speechRecognition !== 'granted') fail('not-allowed');
            else {
              const r = await sr.start({ language: this.lang, maxResults: this.maxAlternatives, partialResults: false, popup: false });
              const m = (r && r.matches) || [];
              if (this._stop) { /* người dùng đã bấm dừng */ }
              else if (!m.length) fail('no-speech');
              else if (this.onresult) this.onresult({ results: [m.map(t => ({ transcript: t }))] });
            }
          }
        } catch (e) { fail(/no match|no speech|didn't understand/i.test(String(e && e.message)) ? 'no-speech' : 'network'); }
        if (this.onend) this.onend();
      }
      abort() { this._stop = true; sr.stop().catch(() => {}); }
      stop() { this.abort(); }
    }
    window.SpeechRecognition = NativeSR;
  }
})();
