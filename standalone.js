// Bản chạy ngoài Claude: giọng đọc và micro dùng sẵn của trình duyệt. Các phần cần Claude tự ẩn hoặc báo rõ.
(() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let mic = null;
  if (SR) {
    let onF = () => {}, onS = () => {}, rec = null;
    mic = {
      onFinal: f => { onF = f; }, onState: f => { onS = f; },
      start: () => new Promise((ok, no) => {
        rec = new SR(); rec.lang = "en-US"; rec.continuous = true;
        rec.onstart = () => { onS({ state: "listening" }); ok(); };
        rec.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) onF({ text: e.results[i][0].transcript.trim() }); };
        rec.onerror = e => no({ code: /not-allowed|service/.test(e.error) ? "not_granted" : e.error });
        rec.onend = () => onS({ state: "idle" });
        rec.start();
      }),
      stop: async () => { rec?.stop(); }
    };
  }
  window.claude = { use: async name => name === "dictation" ? mic : null };
})();
