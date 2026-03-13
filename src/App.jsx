import { useState, useEffect, useRef, useCallback } from "react";

// ─── Theme ────────────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#0d1117",
  surface: "#161b22",
  surfaceAlt: "#1c2128",
  border: "#30363d",
  primary: "#58a6ff",
  primaryDark: "#1f6feb",
  text: "#e6edf3",
  textMuted: "#8b949e",
  success: "#3fb950",
  warning: "#d29922",
  danger: "#f85149",
  calm: "#79c0ff",
};

const MOODS = [
  { emoji: "😊", label: "Good", value: 5 },
  { emoji: "🙂", label: "Okay", value: 4 },
  { emoji: "😐", label: "Neutral", value: 3 },
  { emoji: "😔", label: "Low", value: 2 },
  { emoji: "😢", label: "Struggling", value: 1 },
];

const BREATHING_PATTERNS = [
  { name: "Box Breathing", inhale: 4, hold1: 4, exhale: 4, hold2: 4, description: "Calm the nervous system" },
  { name: "4-7-8 Breathing", inhale: 4, hold1: 7, exhale: 8, hold2: 0, description: "Promote relaxation" },
  { name: "Calm Breath", inhale: 4, hold1: 0, exhale: 6, hold2: 2, description: "Gentle stress relief" },
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "ar", label: "العربية", rtl: true },
  { code: "zh", label: "中文" },
  { code: "ja", label: "日本語" },
  { code: "pt", label: "Português" },
  { code: "hi", label: "हिन्दी" },
  { code: "ko", label: "한국어" },
  { code: "he", label: "עברית", rtl: true },
  { code: "ru", label: "Русский" },
  { code: "tr", label: "Türkçe" },
  { code: "nl", label: "Nederlands" },
  { code: "sv", label: "Svenska" },
];

// ─── Ambient Particle Canvas ─────────────────────────────────────────────────
function AmbientCanvas() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(88, 166, 255, ${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.4 }}
    />
  );
}

// ─── Breathing Exercise ───────────────────────────────────────────────────────
function BreathingExercise() {
  const [patternIdx, setPatternIdx] = useState(0);
  const [phase, setPhase] = useState("idle");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timerRef = useRef(null);
  const pattern = BREATHING_PATTERNS[patternIdx];

  const stop = useCallback(() => {
    clearInterval(timerRef.current);
    setPhase("idle");
    setSecondsLeft(0);
  }, []);

  const runPhase = useCallback((phases, idx = 0) => {
    if (idx >= phases.length) {
      setCycles((c) => c + 1);
      runPhase(phases, 0);
      return;
    }
    const [name, duration] = phases[idx];
    if (duration === 0) { runPhase(phases, idx + 1); return; }
    setPhase(name);
    setSecondsLeft(duration);
    let s = duration;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      s -= 1;
      setSecondsLeft(s);
      if (s <= 0) { clearInterval(timerRef.current); runPhase(phases, idx + 1); }
    }, 1000);
  }, []);

  const start = useCallback(() => {
    setCycles(0);
    const { inhale, hold1, exhale, hold2 } = pattern;
    runPhase([["inhale", inhale], ["hold1", hold1], ["exhale", exhale], ["hold2", hold2]]);
  }, [pattern, runPhase]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const phaseLabel = { idle: "Ready", inhale: "Inhale", hold1: "Hold", exhale: "Exhale", hold2: "Hold" };
  const scale = phase === "inhale" ? 1.4 : phase === "exhale" ? 0.8 : 1.1;

  return (
    <section aria-label="Breathing exercise" style={{ textAlign: "center" }}>
      <h2 style={{ color: COLORS.calm, marginBottom: 8 }}>Breathing Exercise</h2>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
        {BREATHING_PATTERNS.map((p, i) => (
          <button key={p.name} onClick={() => { stop(); setPatternIdx(i); }}
            aria-pressed={i === patternIdx}
            style={{ padding: "6px 14px", borderRadius: 20, border: `1px solid ${i === patternIdx ? COLORS.primary : COLORS.border}`, background: i === patternIdx ? COLORS.primaryDark : COLORS.surface, color: COLORS.text, cursor: "pointer", fontSize: 13 }}>
            {p.name}
          </button>
        ))}
      </div>
      <p style={{ color: COLORS.textMuted, marginBottom: 24 }}>{pattern.description}</p>
      <div role="status" aria-live="polite"
        aria-label={`${phaseLabel[phase]}${secondsLeft ? ` for ${secondsLeft} seconds` : ""}`}
        style={{ width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.primaryDark}, ${COLORS.bg})`, border: `3px solid ${COLORS.primary}`, margin: "0 auto 16px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${scale})`, transition: phase !== "idle" ? "transform 1s ease-in-out" : "none" }}>
        <span style={{ fontSize: 18, fontWeight: 600, color: COLORS.calm }}>{phaseLabel[phase]}</span>
        {secondsLeft > 0 && <span style={{ fontSize: 32, color: COLORS.text }}>{secondsLeft}</span>}
      </div>
      {cycles > 0 && <p style={{ color: COLORS.success, marginBottom: 8 }}>Cycles completed: {cycles}</p>}
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        {phase === "idle"
          ? <button onClick={start} style={btnStyle(COLORS.primaryDark)}>Start</button>
          : <button onClick={stop} style={btnStyle("#444")}>Stop</button>}
      </div>
    </section>
  );
}

// ─── Mood Tracker ─────────────────────────────────────────────────────────────
function MoodTracker() {
  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sh_moods") || "[]"); } catch { return []; }
  });

  const log = () => {
    if (!selected) return;
    const updated = [{ mood: selected, date: new Date().toISOString() }, ...history].slice(0, 30);
    setHistory(updated);
    localStorage.setItem("sh_moods", JSON.stringify(updated));
    setSelected(null);
  };

  return (
    <section aria-label="Mood tracker">
      <h2 style={{ color: COLORS.calm, marginBottom: 8 }}>How are you feeling?</h2>
      <div role="radiogroup" aria-label="Select your mood" style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 16, flexWrap: "wrap" }}>
        {MOODS.map((m) => (
          <button key={m.value} role="radio" aria-checked={selected?.value === m.value} onClick={() => setSelected(m)}
            style={{ background: selected?.value === m.value ? COLORS.primaryDark : COLORS.surface, border: `2px solid ${selected?.value === m.value ? COLORS.primary : COLORS.border}`, borderRadius: 12, padding: "12px 16px", cursor: "pointer", fontSize: 28, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, minWidth: 64 }}>
            <span aria-hidden="true">{m.emoji}</span>
            <span style={{ fontSize: 12, color: COLORS.textMuted }}>{m.label}</span>
          </button>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <button onClick={log} disabled={!selected} style={btnStyle(COLORS.primaryDark, !selected)}>Log Mood</button>
      </div>
      {history.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <h3 style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 8 }}>Recent moods</h3>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {history.slice(0, 10).map((e, i) => {
              const m = MOODS.find((x) => x.value === e.mood.value);
              return <div key={i} title={new Date(e.date).toLocaleDateString()} style={{ fontSize: 22 }} aria-label={`${m?.label} on ${new Date(e.date).toLocaleDateString()}`}>{m?.emoji}</div>;
            })}
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Journal ──────────────────────────────────────────────────────────────────
function Journal() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sh_journal") || "[]"); } catch { return []; }
  });
  const MAX = 500;

  const save = () => {
    if (!text.trim()) return;
    const updated = [{ text: text.trim(), date: new Date().toISOString() }, ...entries].slice(0, 50);
    setEntries(updated);
    localStorage.setItem("sh_journal", JSON.stringify(updated));
    setText("");
  };

  return (
    <section aria-label="Journal">
      <h2 style={{ color: COLORS.calm, marginBottom: 8 }}>Journal</h2>
      <label htmlFor="journal-input" style={{ color: COLORS.textMuted, fontSize: 13, display: "block", marginBottom: 6 }}>
        Express your thoughts freely. Nothing is judged here.
      </label>
      <textarea id="journal-input" value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))}
        placeholder="What's on your mind today?" rows={5}
        style={{ width: "100%", background: COLORS.surfaceAlt, border: `1px solid ${COLORS.border}`, borderRadius: 8, color: COLORS.text, padding: 12, fontSize: 15, resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }}
        aria-describedby="journal-count" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <span id="journal-count" style={{ color: COLORS.textMuted, fontSize: 12 }} aria-live="polite">{text.length}/{MAX}</span>
        <button onClick={save} disabled={!text.trim()} style={btnStyle(COLORS.primaryDark, !text.trim())}>Save Entry</button>
      </div>
      {entries.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h3 style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 8 }}>Past entries ({entries.length})</h3>
          {entries.slice(0, 3).map((e, i) => (
            <div key={i} style={{ background: COLORS.surfaceAlt, borderRadius: 8, padding: 12, marginBottom: 8, border: `1px solid ${COLORS.border}` }}>
              <p style={{ color: COLORS.textMuted, fontSize: 11, marginBottom: 4 }}>{new Date(e.date).toLocaleString()}</p>
              <p style={{ color: COLORS.text, margin: 0, fontSize: 14, whiteSpace: "pre-wrap" }}>{e.text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ─── AI Motivational Card ─────────────────────────────────────────────────────
function AIMotivation({ language }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastCalled, setLastCalled] = useState(0);
  const COOLDOWN = 30000;

  const getMotivation = async () => {
    const now = Date.now();
    if (now - lastCalled < COOLDOWN) {
      setError(`Please wait ${Math.ceil((COOLDOWN - (now - lastCalled)) / 1000)}s before requesting another message.`);
      return;
    }
    setLoading(true);
    setError("");
    setLastCalled(now);
    try {
      const res = await fetch("/api/motivate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language }),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setMessage(data.message || "");
    } catch {
      setError("Could not load a message right now. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-label="AI motivational message">
      <h2 style={{ color: COLORS.calm, marginBottom: 8 }}>Daily Affirmation</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 16 }}>A compassionate message, just for you.</p>
      {message && (
        <blockquote role="status" aria-live="polite"
          style={{ background: COLORS.surfaceAlt, border: `1px solid ${COLORS.primaryDark}`, borderLeft: `4px solid ${COLORS.primary}`, borderRadius: 8, padding: 16, marginBottom: 16, color: COLORS.text, fontStyle: "italic", fontSize: 15, lineHeight: 1.6 }}>
          {message}
        </blockquote>
      )}
      {error && <p role="alert" style={{ color: COLORS.warning, fontSize: 13, marginBottom: 12 }}>{error}</p>}
      <button onClick={getMotivation} disabled={loading} style={btnStyle(COLORS.primaryDark, loading)}>
        {loading ? "Loading…" : message ? "New Message" : "Get Message"}
      </button>
    </section>
  );
}

// ─── Crisis Resources ─────────────────────────────────────────────────────────
function CrisisResources() {
  const resources = [
    { name: "Crisis Text Line", detail: "Text HOME to 741741 (US)", url: "https://www.crisistextline.org" },
    { name: "International Association for Suicide Prevention", detail: "Find a crisis centre near you", url: "https://www.iasp.info/resources/Crisis_Centres/" },
    { name: "SAMHSA Helpline", detail: "1-800-662-4357 (US) — 24/7 free, confidential", url: "https://www.samhsa.gov/find-help/national-helpline" },
    { name: "Mind (UK)", detail: "0300 123 3393", url: "https://www.mind.org.uk/need-urgent-help/" },
  ];
  return (
    <section aria-label="Crisis resources" style={{ borderTop: `1px solid ${COLORS.border}`, paddingTop: 24 }}>
      <h2 style={{ color: COLORS.danger, marginBottom: 8, fontSize: 16 }}>If you need immediate help</h2>
      <p style={{ color: COLORS.textMuted, fontSize: 13, marginBottom: 12 }}>You are not alone. Trained people are ready to listen.</p>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
        {resources.map((r) => (
          <li key={r.name}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: COLORS.primary, textDecoration: "none", fontSize: 14 }}>
              <strong>{r.name}</strong>
            </a>
            <span style={{ color: COLORS.textMuted, fontSize: 13 }}> — {r.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function btnStyle(bg, disabled = false) {
  return {
    background: disabled ? COLORS.surfaceAlt : bg,
    color: disabled ? COLORS.textMuted : COLORS.text,
    border: `1px solid ${disabled ? COLORS.border : COLORS.primary}`,
    borderRadius: 8,
    padding: "10px 20px",
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 14,
    fontWeight: 500,
  };
}

function Card({ children }) {
  return (
    <div style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 24, marginBottom: 20 }}>
      {children}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [language, setLanguage] = useState("en");
  const lang = LANGUAGES.find((l) => l.code === language);
  const isRtl = lang?.rtl ?? false;

  const clearData = () => {
    if (window.confirm("Delete all your local data? This cannot be undone.")) {
      localStorage.removeItem("sh_moods");
      localStorage.removeItem("sh_journal");
      window.location.reload();
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} lang={language}
      style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.text, fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", position: "relative" }}>
      <AmbientCanvas />
      <div style={{ position: "relative", zIndex: 1, maxWidth: 680, margin: "0 auto", padding: "24px 16px" }}>
        <header style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: COLORS.calm, margin: 0 }}>Safe Harbor</h1>
          <p style={{ color: COLORS.textMuted, marginTop: 6, marginBottom: 16, fontSize: 15 }}>A calm space for your mind</p>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8 }}>
            <label htmlFor="lang-select" style={{ color: COLORS.textMuted, fontSize: 13 }}>Language:</label>
            <select id="lang-select" value={language} onChange={(e) => setLanguage(e.target.value)}
              style={{ background: COLORS.surface, color: COLORS.text, border: `1px solid ${COLORS.border}`, borderRadius: 6, padding: "4px 8px", fontSize: 13 }}>
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </div>
        </header>
        <main>
          <Card><BreathingExercise /></Card>
          <Card><MoodTracker /></Card>
          <Card><Journal /></Card>
          <Card><AIMotivation language={language} /></Card>
          <Card><CrisisResources /></Card>
        </main>
        <footer style={{ textAlign: "center", marginTop: 32, paddingTop: 16, borderTop: `1px solid ${COLORS.border}` }}>
          <p style={{ color: COLORS.textMuted, fontSize: 12, marginBottom: 8 }}>
            Your data stays on your device. Nothing is sent to any server except when you request an AI message.
          </p>
          <button onClick={clearData} style={{ background: "none", border: "none", color: COLORS.danger, cursor: "pointer", fontSize: 12, textDecoration: "underline" }}>
            Delete all my data
          </button>
          <p style={{ color: COLORS.textMuted, fontSize: 11, marginTop: 8 }}>
            Safe Harbor is open-source and free forever.{" "}
            <a href="https://github.com/safe-harbor/safe-harbor" style={{ color: COLORS.primary }} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </footer>
      </div>
    </div>
  );
}
