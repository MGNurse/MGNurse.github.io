/* Hero heart monitor + night-shift mini-game */
{
  const t = k => (window.I18N[document.documentElement.lang] || window.I18N.en)[k] || k;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Live ECG monitor ---------- */
  const cv = document.getElementById("ecg");
  if (cv) {
    const ctx = cv.getContext("2d");
    let w = 0, h = 70, x = 0, last = null, phase = 0, bpm = 72;
    const size = () => {
      const r = window.devicePixelRatio || 1;
      w = cv.clientWidth; cv.width = w * r; cv.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      ctx.fillStyle = "#0f1d38"; ctx.fillRect(0, 0, w, h); x = 0; last = null;
    };
    const wave = p => { // p: 0..1 position within one beat
      if (p < .10) return -Math.sin(p / .10 * Math.PI) * 4;          // P wave
      if (p < .16) return 0;
      if (p < .18) return 6;                                          // Q
      if (p < .22) return -30;                                        // R spike
      if (p < .25) return 10;                                         // S
      if (p < .38) return 0;
      if (p < .52) return -Math.sin((p - .38) / .14 * Math.PI) * 7;   // T wave
      return 0;
    };
    const ro = new ResizeObserver(size); ro.observe(cv);
    const step = () => {
      const speed = 2.2;
      for (let i = 0; i < speed; i++) {
        phase += bpm / 60 / 60 / speed * 1.0;
        if (phase >= 1) { phase -= 1; bpm = 68 + Math.round(Math.random() * 8); document.getElementById("bpm").textContent = bpm;
          if (Math.random() < .2) document.getElementById("spo2").textContent = 97 + Math.round(Math.random() * 2); }
        const y = h / 2 + wave(phase);
        ctx.fillStyle = "#0f1d38"; ctx.fillRect(x, 0, 14, h);
        ctx.strokeStyle = "#6fe3ff"; ctx.lineWidth = 2; ctx.lineCap = "round";
        if (last) { ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(x, y); ctx.stroke(); }
        last = [x, y]; x += 1;
        if (x > w) { x = 0; last = null; }
      }
      requestAnimationFrame(step);
    };
    if (reduce) { // static trace
      size(); for (let i = 0; i < w; i++) { phase = (i / 90) % 1; const y = h / 2 + wave(phase);
        ctx.strokeStyle = "#6fe3ff"; ctx.lineWidth = 2; if (last) { ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(i, y); ctx.stroke(); } last = [i, y]; }
    } else requestAnimationFrame(step);
  }

  /* ---------- Night-shift game ---------- */
  const TOOLS = [
    { id: "med", icon: "💊" }, { id: "iv", icon: "💧" }, { id: "wound", icon: "🩹" }, { id: "vitals", icon: "🩺" }
  ];
  const PATIENTS = ["👵", "👴", "🧔", "👩", "🧑", "👶"];
  const ward = document.getElementById("g-ward"), toolsEl = document.getElementById("g-tools");
  if (ward && toolsEl) {
    const $ = id => document.getElementById(id);
    const S = { running: false, score: 0, time: 45, tool: null, beds: [], timer: null, spawn: null, best: 0 };
    try { S.best = +localStorage.getItem("nightShiftBest") || 0; } catch (e) {}
    $("g-best").textContent = S.best;

    const renderTools = () => {
      toolsEl.innerHTML = TOOLS.map(x =>
        `<button type="button" class="tool" data-tool="${x.id}" aria-pressed="${S.tool === x.id}"><span>${x.icon}</span>${t("g." + x.id)}</button>`).join("");
    };
    const renderBeds = () => {
      ward.innerHTML = PATIENTS.map((p, i) =>
        `<button type="button" class="bed" data-bed="${i}"><span class="pt">${p}</span><span class="rm">${t("g.room")} ${101 + i}</span><span class="need"></span><span class="bar"><i></i></span></button>`).join("");
      S.beds = PATIENTS.map(() => ({ need: null, start: 0, life: 0 }));
    };
    const msg = s => { $("g-msg").textContent = s; };
    const pop = (el, text, neg) => {
      const p = document.createElement("span"); p.className = "pop" + (neg ? " neg" : ""); p.textContent = text;
      el.appendChild(p); setTimeout(() => p.remove(), 800);
    };
    const bedEl = i => ward.querySelector(`[data-bed="${i}"]`);
    const clearBed = i => { S.beds[i].need = null; const el = bedEl(i); el.classList.remove("calling"); };
    const addScore = n => { S.score = Math.max(0, S.score + n); $("g-score").textContent = S.score; };

    const spawn = () => {
      if (!S.running) return;
      const free = S.beds.map((b, i) => b.need ? -1 : i).filter(i => i >= 0);
      if (free.length) {
        const i = free[Math.floor(Math.random() * free.length)];
        const tool = TOOLS[Math.floor(Math.random() * TOOLS.length)];
        const elapsed = 45 - S.time;
        S.beds[i] = { need: tool.id, start: performance.now(), life: Math.max(2600, 6000 - elapsed * 70) };
        const el = bedEl(i); el.querySelector(".need").textContent = tool.icon; el.classList.add("calling");
      }
      S.spawn = setTimeout(spawn, Math.max(550, 1400 - (45 - S.time) * 18));
    };
    const tick = () => {
      if (!S.running) return;
      const now = performance.now();
      S.beds.forEach((b, i) => {
        if (!b.need) return;
        const left = 1 - (now - b.start) / b.life;
        const el = bedEl(i);
        el.querySelector(".bar i").style.transform = `scaleX(${Math.max(0, left)})`;
        if (left <= 0) { clearBed(i); addScore(-5); pop(el, "−5", true); msg(t("g.miss")); }
      });
      requestAnimationFrame(tick);
    };
    const end = () => {
      S.running = false; clearInterval(S.timer); clearTimeout(S.spawn);
      S.beds.forEach((b, i) => b.need && clearBed(i));
      let m = t("g.end").replace("{s}", S.score) + " " + (S.score >= 250 ? t("g.r3") : S.score >= 120 ? t("g.r2") : t("g.r1"));
      if (S.score > S.best) { S.best = S.score; $("g-best").textContent = S.best; m += " " + t("g.record");
        try { localStorage.setItem("nightShiftBest", S.best); } catch (e) {} }
      msg(m); $("g-start").textContent = t("game.again"); $("g-start").dataset.i18n = "game.again";
    };
    const start = () => {
      S.running = true; S.score = 0; S.time = 45; S.tool = S.tool || "med";
      $("g-score").textContent = 0; $("g-time").textContent = 45;
      renderTools(); renderBeds(); msg(t("g.ready"));
      clearInterval(S.timer); clearTimeout(S.spawn);
      S.timer = setInterval(() => { S.time--; $("g-time").textContent = S.time; if (S.time <= 0) end(); }, 1000);
      spawn(); requestAnimationFrame(tick);
    };

    toolsEl.addEventListener("click", e => {
      const b = e.target.closest(".tool"); if (!b) return;
      S.tool = b.dataset.tool;
      toolsEl.querySelectorAll(".tool").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    });
    ward.addEventListener("click", e => {
      const el = e.target.closest(".bed"); if (!el || !S.running) return;
      const i = +el.dataset.bed, b = S.beds[i];
      if (!b.need) return;
      if (!S.tool) { msg(t("g.pick")); return; }
      if (b.need === S.tool) {
        const fast = performance.now() - b.start < b.life * .4;
        addScore(fast ? 15 : 10); pop(el, fast ? "+15" : "+10"); msg(t(fast ? "g.fast" : "g.good"));
        clearBed(i); el.classList.add("ok"); setTimeout(() => el.classList.remove("ok"), 400);
      } else {
        addScore(-5); pop(el, "−5", true); msg(t("g.wrong"));
        el.classList.add("bad"); setTimeout(() => el.classList.remove("bad"), 400);
      }
    });
    // keyboard: 1-4 choose tool
    document.addEventListener("keydown", e => {
      if (!S.running || !/^[1-4]$/.test(e.key)) return;
      S.tool = TOOLS[+e.key - 1].id;
      toolsEl.querySelectorAll(".tool").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.tool === S.tool)));
    });
    $("g-start").addEventListener("click", start);
    document.addEventListener("langchange", () => {
      const pressed = S.tool; renderTools(); S.tool = pressed;
      ward.querySelectorAll(".rm").forEach((r, i) => r.textContent = `${t("g.room")} ${101 + i}`);
      if (!S.running) msg("");
    });
    renderTools(); renderBeds();
  }
}
