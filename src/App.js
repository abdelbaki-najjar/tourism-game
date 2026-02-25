import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── DATA ──────────────────────────────────────────────────────────
const quizQuestions = [
  { question: "تعتمد السياحة التونسية أساساً على السياحة الشاطئية.", answer: true },
  { question: "ترتفع نسبة النشاط السياحي في فصل الشتاء.", answer: false },
  { question: "توفر السياحة مواطن شغل وتدعم الصناعات التقليدية.", answer: true },
  { question: "جربة جزيرة تونسية مشهورة بالسياحة.", answer: true },
  { question: "تونس لا تمتلك مواقع أثرية رومانية.", answer: false },
];

const mcqQuestions = [
  { q: "أيّ من المدن التالية تُعدّ من أبرز مراكز السياحة الصحراوية في تونس؟", options: ["سوسة", "توزر", "بنزرت", "سليانة"], correct: 1 },
  { q: "ما اسم المدرّج الروماني الشهير في تونس؟", options: ["قرطاج", "دقة", "الجم", "سبيطلة"], correct: 2 },
  { q: "ما الفصل الذي يرتفع فيه النشاط السياحي الشاطئي في تونس؟", options: ["الشتاء", "الخريف", "الربيع", "الصيف"], correct: 3 },
  { q: "أيّ منطقة تشتهر بالسياحة الجبلية والغابية؟", options: ["قبلي", "طبرقة", "المنستير", "المهدية"], correct: 1 },
];

const cities = [
  { name: "سوسة", type: "شاطئية" }, { name: "دوز", type: "صحراوية" },
  { name: "الجم", type: "أثرية" }, { name: "طبرقة", type: "جبلية" },
  { name: "نابل", type: "شاطئية" }, { name: "توزر", type: "صحراوية" },
  { name: "القيروان", type: "أثرية" }, { name: "عين دراهم", type: "جبلية" },
];

const matchPairs = [
  { left: "جربة", right: "سياحة شاطئية وثقافية" },
  { left: "توزر", right: "واحات النخيل" },
  { left: "القيروان", right: "أول عاصمة إسلامية في أفريقيا" },
  { left: "طبرقة", right: "سياحة جبلية وغوص" },
  { left: "الجم", right: "مدرّج روماني عملاق" },
];

const orderItems = [
  { id: 1, text: "وصول السائح إلى المطار" },
  { id: 2, text: "الإقامة في الفندق" },
  { id: 3, text: "زيارة المعالم السياحية" },
  { id: 4, text: "شراء المنتجات التقليدية" },
  { id: 5, text: "مغادرة البلاد" },
];

const wordSearchGrid = [
  ["س","ي","ا","ح","ة","ب","ن","ز","ر","ت"],
  ["و","ط","ب","ر","ق","ة","م","ق","و","ل"],
  ["س","ا","ح","ل","ف","ن","د","ق","ج","ا"],
  ["ت","و","ز","ر","ص","ح","ر","ا","ء","ص"],
  ["ج","ر","ب","ة","ش","ا","ط","ئ","ي","ن"],
  ["ق","ي","ر","و","ا","ن","ث","ق","ف","ر"],
  ["أ","ث","ر","ي","ة","م","ع","ل","م","ع"],
  ["ج","ب","ل","ي","ة","غ","ا","ب","ة","ت"],
  ["ا","ق","ت","ص","ا","د","د","خ","ل","ف"],
  ["ش","غ","ل","ت","ن","م","ي","ة","ب","ن"],
];
const hiddenWords = ["سياحة","طبرقة","توزر","جربة","قيروان","أثرية","جبلية","اقتصاد"];

const typeColors = {
  شاطئية: { bg: "#1e40af", light: "#dbeafe", emoji: "🏖️" },
  صحراوية: { bg: "#b45309", light: "#fef3c7", emoji: "🏜️" },
  أثرية: { bg: "#7c3aed", light: "#ede9fe", emoji: "🏛️" },
  جبلية: { bg: "#166534", light: "#dcfce7", emoji: "🏔️" },
  "ثقافية وعمرانية": { bg: "#7c3aed", light: "#ede9fe", emoji: "🏛️" },
  "ثقافية وصناعية": { bg: "#7c3aed", light: "#ede9fe", emoji: "🏛️" },
  "شاطئية وواحات": { bg: "#1e40af", light: "#dbeafe", emoji: "🌴" },
  "صحراوية وجربة": { bg: "#b45309", light: "#fef3c7", emoji: "🏜️" },
  "جبلية وأثرية": { bg: "#166534", light: "#dcfce7", emoji: "🏔️" },
  "جبلية وصحراوية": { bg: "#166534", light: "#dcfce7", emoji: "🏔️" },
  "أثرية ودينية": { bg: "#7c3aed", light: "#ede9fe", emoji: "🕌" },
  "جبلية وغابية": { bg: "#166534", light: "#dcfce7", emoji: "🌲" },
  "جبلية وفلاحية": { bg: "#166534", light: "#dcfce7", emoji: "🌾" },
  "صحراوية وواحات": { bg: "#b45309", light: "#fef3c7", emoji: "🌴" },
  "ساحلية واقتصادية": { bg: "#1e40af", light: "#dbeafe", emoji: "⚓" },
  "أثرية وثقافية": { bg: "#7c3aed", light: "#ede9fe", emoji: "🏛️" },
};

const getTypeColor = (info) => {
  if (typeColors[info]) return typeColors[info];
  if (info.includes("شاط")) return typeColors["شاطئية"];
  if (info.includes("صحرا")) return typeColors["صحراوية"];
  if (info.includes("جبل")) return typeColors["جبلية"];
  return typeColors["أثرية"];
};

const governorates = [
  { name: "بنزرت", info: "شاطئية" }, { name: "أريانة", info: "أثرية وثقافية" },
  { name: "تونس", info: "ثقافية وعمرانية" }, { name: "منوبة", info: "ثقافية وصناعية" },
  { name: "نابل", info: "شاطئية" }, { name: "زغوان", info: "جبلية" },
  { name: "جندوبة", info: "جبلية وغابية" }, { name: "باجة", info: "جبلية وفلاحية" },
  { name: "الكاف", info: "جبلية وأثرية" }, { name: "سليانة", info: "جبلية" },
  { name: "سوسة", info: "شاطئية" }, { name: "المنستير", info: "شاطئية" },
  { name: "المهدية", info: "شاطئية" }, { name: "القيروان", info: "أثرية ودينية" },
  { name: "القصرين", info: "جبلية" }, { name: "سيدي بوزيد", info: "أثرية" },
  { name: "صفاقس", info: "ساحلية واقتصادية" }, { name: "قفصة", info: "جبلية وصحراوية" },
  { name: "توزر", info: "صحراوية وواحات" }, { name: "قبلي", info: "صحراوية" },
  { name: "قابس", info: "شاطئية وواحات" }, { name: "مدنين", info: "صحراوية وجربة" },
  { name: "تطاوين", info: "صحراوية" }, { name: "بن عروس", info: "ثقافية وصناعية" },
];

// ── SHARED STYLES ─────────────────────────────────────────────────
const cardStyle = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "20px",
  padding: "28px",
};

function SectionHeader({ num, color, children }) {
  return (
    <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
      <span style={{ background: color, color: "#0f172a", borderRadius: "8px", padding: "4px 10px", fontSize: "14px", fontWeight: "800" }}>{num}</span>
      {children}
    </h2>
  );
}

function GhostBtn({ onClick, color, children, style = {} }) {
  return (
    <button onClick={onClick} style={{ background: `${color}22`, border: `1px solid ${color}55`, borderRadius: "12px", padding: "10px 22px", color, fontSize: "15px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit", transition: "all .2s", ...style }}>
      {children}
    </button>
  );
}

// ── 01 صح أم خطأ ──────────────────────────────────────────────────
function TrueFalse() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  const answer = (v) => {
    if (fb) return;
    const ok = v === quizQuestions[i].answer;
    setFb(ok ? "correct" : "wrong");
    if (ok) setScore(s => s + 1);
    setTimeout(() => {
      setFb(null);
      if (i + 1 < quizQuestions.length) setI(q => q + 1);
      else setDone(true);
    }, 900);
  };

  const reset = () => { setI(0); setScore(0); setFb(null); setDone(false); setStarted(false); };

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} style={cardStyle}>
      <SectionHeader num="01" color="#38bdf8">🎯 صح أم خطأ</SectionHeader>
      {!started ? (
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#94a3b8", marginBottom: "16px" }}>اختبر معلوماتك في 5 أسئلة</p>
          <button onClick={() => setStarted(true)} style={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)", border: "none", borderRadius: "12px", padding: "12px 32px", color: "white", fontSize: "16px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }}>ابدأ اللعبة 🎮</button>
        </div>
      ) : !done ? (
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <div style={{ background: "rgba(255,255,255,.06)", borderRadius: "12px", padding: "20px", marginBottom: "16px", border: fb === "correct" ? "1px solid #22c55e" : fb === "wrong" ? "1px solid #ef4444" : "1px solid transparent", transition: "border .3s" }}>
              <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px" }}>السؤال {i + 1} / {quizQuestions.length}</p>
              <p style={{ fontSize: "17px", lineHeight: "1.7" }}>{quizQuestions[i].question}</p>
              {fb && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: fb === "correct" ? "#22c55e" : "#ef4444", marginTop: "10px", fontWeight: "700" }}>{fb === "correct" ? "✅ صحيح!" : "❌ خطأ"}</motion.p>}
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => answer(v)} style={{ flex: 1, maxWidth: 160, padding: "13px", borderRadius: "12px", border: v ? "1px solid rgba(34,197,94,.4)" : "1px solid rgba(239,68,68,.4)", background: v ? "rgba(34,197,94,.12)" : "rgba(239,68,68,.12)", color: v ? "#22c55e" : "#ef4444", fontSize: "16px", fontWeight: "700", cursor: "pointer", fontFamily: "inherit" }}>
                  {v ? "صح ✅" : "خطأ ❌"}
                </button>
              ))}
            </div>
            <div style={{ marginTop: "16px", background: "rgba(255,255,255,.1)", borderRadius: "99px", height: "5px" }}>
              <motion.div style={{ background: "#38bdf8", borderRadius: "99px", height: "5px" }} animate={{ width: `${(i / quizQuestions.length) * 100}%` }} />
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center" }}>
          <div style={{ fontSize: "56px", marginBottom: "8px" }}>{score === quizQuestions.length ? "🏆" : score >= 3 ? "🌟" : "💪"}</div>
          <p style={{ fontSize: "22px", fontWeight: "800", marginBottom: "6px" }}>نتيجتك: {score} / {quizQuestions.length}</p>
          <p style={{ color: "#94a3b8", marginBottom: "20px" }}>{score === quizQuestions.length ? "ممتاز! أنت خبير سياحي!" : score >= 3 ? "جيد جداً، استمر!" : "حاول مرة أخرى!"}</p>
          <GhostBtn onClick={reset} color="#38bdf8">العب مجدداً 🔄</GhostBtn>
        </motion.div>
      )}
    </motion.div>
  );
}

// ── 02 اختيار من متعدد ────────────────────────────────────────────
function MCQ() {
  const [i, setI] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const choose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === mcqQuestions[i].correct) setScore(s => s + 1);
    setTimeout(() => {
      setSelected(null);
      if (i + 1 < mcqQuestions.length) setI(q => q + 1);
      else setDone(true);
    }, 1100);
  };

  const reset = () => { setI(0); setSelected(null); setScore(0); setDone(false); };
  const q = mcqQuestions[i];

  return (
    <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} style={cardStyle}>
      <SectionHeader num="02" color="#fb7185">❓ اختيار من متعدد</SectionHeader>
      {!done ? (
        <>
          <div style={{ background: "rgba(255,255,255,.06)", borderRadius: "12px", padding: "18px", marginBottom: "16px" }}>
            <p style={{ fontSize: "13px", color: "#94a3b8", marginBottom: "8px" }}>السؤال {i + 1} / {mcqQuestions.length}</p>
            <p style={{ fontSize: "16px", lineHeight: "1.7" }}>{q.q}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {q.options.map((opt, idx) => {
              let bg = "rgba(255,255,255,.06)";
              let border = "1px solid rgba(255,255,255,.1)";
              let color = "#f1f5f9";
              if (selected !== null) {
                if (idx === q.correct) { bg = "rgba(34,197,94,.2)"; border = "1px solid #22c55e"; color = "#22c55e"; }
                else if (idx === selected) { bg = "rgba(239,68,68,.2)"; border = "1px solid #ef4444"; color = "#ef4444"; }
              }
              return (
                <motion.button key={idx} whileHover={selected === null ? { scale: 1.02 } : {}} onClick={() => choose(idx)}
                  style={{ padding: "12px 16px", borderRadius: "12px", border, background: bg, color, fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: "inherit", textAlign: "right", transition: "all .2s" }}>
                  {["أ", "ب", "ج", "د"][idx]}. {opt}
                </motion.button>
              );
            })}
          </div>
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: "center" }}>
          <div style={{ fontSize: "56px", marginBottom: "8px" }}>{score >= 3 ? "🎉" : "📚"}</div>
          <p style={{ fontSize: "22px", fontWeight: "800", marginBottom: "6px" }}>نتيجتك: {score} / {mcqQuestions.length}</p>
          <GhostBtn onClick={reset} color="#fb7185" style={{ marginTop: "12px" }}>أعد المحاولة 🔄</GhostBtn>
        </motion.div>
      )}
    </motion.div>
  );
}

// ── 03 تصنيف المدن ────────────────────────────────────────────────
function Classification() {
  const [selectedType, setSelectedType] = useState(null);
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={cardStyle}>
      <SectionHeader num="03" color="#a78bfa">🗂️ تصنيف المدن السياحية</SectionHeader>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "20px" }}>
        {["شاطئية", "صحراوية", "أثرية", "جبلية"].map((type) => {
          const col = typeColors[type];
          const active = selectedType === type;
          return (
            <button key={type} onClick={() => setSelectedType(active ? null : type)}
              style={{ padding: "10px 20px", borderRadius: "99px", border: `2px solid ${active ? col.bg : "rgba(255,255,255,.1)"}`, background: active ? col.bg : "transparent", color: active ? "white" : "#cbd5e1", cursor: "pointer", fontFamily: "inherit", fontSize: "15px", fontWeight: "600", transition: "all .2s" }}>
              {col.emoji} {type}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {selectedType && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            style={{ background: `${typeColors[selectedType].bg}22`, border: `1px solid ${typeColors[selectedType].bg}55`, borderRadius: "12px", padding: "16px" }}>
            <p style={{ fontWeight: "700", marginBottom: "10px" }}>المدن {selectedType}:</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {cities.filter(c => c.type === selectedType).map(c => (
                <span key={c.name} style={{ background: typeColors[selectedType].bg, color: "white", borderRadius: "8px", padding: "6px 16px", fontWeight: "600" }}>{c.name}</span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── 04 وصل الأعمدة ────────────────────────────────────────────────
function MatchingGame() {
  const [selected, setSelected] = useState(null);
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);

  const handleLeft = (i) => {
    if (matched.includes(i)) return;
    setSelected(i); setWrong(null);
  };

  const handleRight = (i) => {
    if (selected === null) return;
    if (matchPairs[selected].right === matchPairs[i].right) {
      setMatched(m => [...m, selected]);
      setSelected(null);
    } else {
      setWrong(i);
      setTimeout(() => { setWrong(null); setSelected(null); }, 700);
    }
  };

  const reset = () => { setSelected(null); setMatched([]); setWrong(null); };
  const done = matched.length === matchPairs.length;

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} style={cardStyle}>
      <SectionHeader num="04" color="#34d399">🔗 وصل الأعمدة</SectionHeader>
      <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>اضغط على اسم المكان ثم على وصفه المناسب</p>
      {!done ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ fontSize: "13px", color: "#34d399", fontWeight: "700", marginBottom: "4px", textAlign: "center" }}>الأماكن</p>
            {matchPairs.map((p, i) => {
              const isMatched = matched.includes(i);
              const isSelected = selected === i;
              return (
                <motion.button key={i} whileTap={{ scale: .95 }} onClick={() => handleLeft(i)}
                  style={{ padding: "12px 14px", borderRadius: "10px", border: isMatched ? "1px solid #22c55e" : isSelected ? "1px solid #38bdf8" : "1px solid rgba(255,255,255,.12)", background: isMatched ? "rgba(34,197,94,.15)" : isSelected ? "rgba(56,189,248,.15)" : "rgba(255,255,255,.05)", color: isMatched ? "#22c55e" : isSelected ? "#38bdf8" : "#f1f5f9", cursor: isMatched ? "default" : "pointer", fontFamily: "inherit", fontSize: "14px", fontWeight: "600", textAlign: "center", transition: "all .2s" }}>
                  {isMatched ? "✓ " : ""}{p.left}
                </motion.button>
              );
            })}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ fontSize: "13px", color: "#34d399", fontWeight: "700", marginBottom: "4px", textAlign: "center" }}>الأوصاف</p>
            {matchPairs.map((p, i) => {
              const isMatched = matched.some(mi => matchPairs[mi].right === p.right);
              return (
                <motion.button key={i} whileTap={{ scale: .95 }} onClick={() => handleRight(i)}
                  style={{ padding: "12px 14px", borderRadius: "10px", border: isMatched ? "1px solid #22c55e" : wrong === i ? "1px solid #ef4444" : "1px solid rgba(255,255,255,.12)", background: isMatched ? "rgba(34,197,94,.15)" : wrong === i ? "rgba(239,68,68,.15)" : "rgba(255,255,255,.05)", color: isMatched ? "#22c55e" : wrong === i ? "#ef4444" : "#94a3b8", cursor: isMatched ? "default" : "pointer", fontFamily: "inherit", fontSize: "12px", fontWeight: "600", textAlign: "center", transition: "all .2s" }}>
                  {p.right}
                </motion.button>
              );
            })}
          </div>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: "56px", marginBottom: "8px" }}>🎊</div>
          <p style={{ fontSize: "20px", fontWeight: "800", marginBottom: "16px" }}>أحسنت! ربطت جميع الأعمدة بشكل صحيح!</p>
          <GhostBtn onClick={reset} color="#34d399">العب مجدداً 🔄</GhostBtn>
        </motion.div>
      )}
    </motion.div>
  );
}

// ── 05 ترتيب الخطوات ─────────────────────────────────────────────
function OrderGame() {
  const [items, setItems] = useState(() => [...orderItems].sort(() => Math.random() - .5));
  const [checked, setChecked] = useState(false);

  const move = (i, dir) => {
    const ni = i + dir;
    if (ni < 0 || ni >= items.length) return;
    const n = [...items];
    [n[i], n[ni]] = [n[ni], n[i]];
    setItems(n); setChecked(false);
  };

  const reset = () => { setItems([...orderItems].sort(() => Math.random() - .5)); setChecked(false); };
  const isCorrect = items.every((item, i) => item.id === i + 1);

  return (
    <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} style={cardStyle}>
      <SectionHeader num="05" color="#fbbf24">🔢 رتّب الخطوات</SectionHeader>
      <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>رتّب خطوات الرحلة السياحية بالترتيب الصحيح باستخدام الأسهم</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {items.map((item, i) => (
          <motion.div key={item.id} layout style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#fbbf24", fontSize: "14px", minWidth: "22px", textAlign: "center", fontWeight: "700" }}>{i + 1}</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "10px", padding: "12px 16px", fontSize: "14px", fontWeight: "600" }}>
              {item.text}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <button onClick={() => move(i, -1)} disabled={i === 0} style={{ background: i === 0 ? "rgba(255,255,255,.03)" : "rgba(251,191,36,.15)", border: "1px solid rgba(251,191,36,.3)", borderRadius: "6px", color: i === 0 ? "#475569" : "#fbbf24", width: "28px", height: "28px", cursor: i === 0 ? "default" : "pointer", fontSize: "12px" }}>▲</button>
              <button onClick={() => move(i, 1)} disabled={i === items.length - 1} style={{ background: i === items.length - 1 ? "rgba(255,255,255,.03)" : "rgba(251,191,36,.15)", border: "1px solid rgba(251,191,36,.3)", borderRadius: "6px", color: i === items.length - 1 ? "#475569" : "#fbbf24", width: "28px", height: "28px", cursor: i === items.length - 1 ? "default" : "pointer", fontSize: "12px" }}>▼</button>
            </div>
          </motion.div>
        ))}
      </div>
      <div style={{ marginTop: "16px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        <GhostBtn onClick={() => setChecked(true)} color="#fbbf24">تحقق من الترتيب ✅</GhostBtn>
        <GhostBtn onClick={reset} color="#94a3b8">إعادة الترتيب 🔀</GhostBtn>
      </div>
      {checked && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginTop: "12px", color: isCorrect ? "#22c55e" : "#ef4444", fontWeight: "700", textAlign: "center" }}>
          {isCorrect ? "🎉 ترتيب صحيح تماماً!" : "❌ الترتيب غير صحيح، حاول مجدداً"}
        </motion.p>
      )}
    </motion.div>
  );
}

// ── 06 الكلمات المخفية ───────────────────────────────────────────
function WordSearch() {
  const [found, setFound] = useState([]);
  const [selecting, setSelecting] = useState([]);
  const [isDown, setIsDown] = useState(false);

  const startSel = (r, c) => { setIsDown(true); setSelecting([[r, c]]); };
  const addSel = (r, c) => {
    if (!isDown) return;
    setSelecting(s => s.some(([sr, sc]) => sr === r && sc === c) ? s : [...s, [r, c]]);
  };
  const endSel = () => {
    setIsDown(false);
    const word = selecting.map(([r, c]) => wordSearchGrid[r][c]).join("");
    const rev = word.split("").reverse().join("");
    const match = hiddenWords.find(w => w === word || w === rev);
    if (match && !found.includes(match)) setFound(f => [...f, match]);
    setSelecting([]);
  };

  const isHighlighted = (r, c) => selecting.some(([sr, sc]) => sr === r && sc === c);

  // check if cell is part of a found word (horizontal or vertical)
  const isFoundCell = (r, c) => {
    for (const word of found) {
      // horizontal
      for (let row = 0; row < wordSearchGrid.length; row++) {
        for (let col = 0; col <= wordSearchGrid[row].length - word.length; col++) {
          const slice = wordSearchGrid[row].slice(col, col + word.length).join("");
          if (slice === word) {
            for (let k = 0; k < word.length; k++) if (row === r && col + k === c) return true;
          }
        }
      }
      // vertical
      for (let col = 0; col < 10; col++) {
        let colWord = "";
        for (let row = 0; row < wordSearchGrid.length && row < word.length; row++) colWord += wordSearchGrid[row][col];
        // check all starting rows
        for (let startRow = 0; startRow + word.length <= wordSearchGrid.length; startRow++) {
          let seg = "";
          for (let k = 0; k < word.length; k++) seg += wordSearchGrid[startRow + k][col];
          if (seg === word) {
            for (let k = 0; k < word.length; k++) if (startRow + k === r && col === c) return true;
          }
        }
      }
    }
    return false;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} style={cardStyle}>
      <SectionHeader num="06" color="#f472b6">🔍 الكلمات المخفية</SectionHeader>
      <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "16px" }}>ابحث عن الكلمات السياحية في الشبكة بالضغط والسحب ({found.length}/{hiddenWords.length})</p>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center", alignItems: "flex-start" }}>
        <div onMouseLeave={endSel} onMouseUp={endSel} style={{ display: "grid", gridTemplateColumns: "repeat(10,1fr)", gap: "3px", userSelect: "none" }}>
          {wordSearchGrid.map((row, r) =>
            row.map((cell, c) => (
              <div key={`${r}-${c}`} onMouseDown={() => startSel(r, c)} onMouseEnter={() => addSel(r, c)}
                style={{ width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "5px", fontSize: "13px", fontWeight: "700", cursor: "pointer", background: isHighlighted(r, c) ? "#f472b6" : isFoundCell(r, c) ? "rgba(244,114,182,.3)" : "rgba(255,255,255,.06)", color: isHighlighted(r, c) ? "white" : isFoundCell(r, c) ? "#f472b6" : "#94a3b8", border: isFoundCell(r, c) ? "1px solid rgba(244,114,182,.5)" : "1px solid transparent", transition: "background .1s" }}>
                {cell}
              </div>
            ))
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <p style={{ fontSize: "13px", color: "#f472b6", fontWeight: "700", marginBottom: "4px" }}>ابحث عن:</p>
          {hiddenWords.map(w => (
            <span key={w} style={{ fontSize: "13px", fontWeight: "600", color: found.includes(w) ? "#22c55e" : "#94a3b8", textDecoration: found.includes(w) ? "line-through" : "none", transition: "all .3s" }}>
              {found.includes(w) ? "✓ " : "○ "}{w}
            </span>
          ))}
        </div>
      </div>
      {found.length === hiddenWords.length && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: "center", marginTop: "16px" }}>
          <p style={{ color: "#22c55e", fontWeight: "800", fontSize: "18px" }}>🎊 وجدت جميع الكلمات! أحسنت!</p>
        </motion.div>
      )}
    </motion.div>
  );
}

// ── 07 خريطة الولايات ─────────────────────────────────────────────
function MapGame() {
  const [selectedGov, setSelectedGov] = useState(null);
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={cardStyle}>
      <SectionHeader num="07" color="#818cf8">🗺️ خريطة تونس — 24 ولاية</SectionHeader>
      <p style={{ color: "#94a3b8", fontSize: "13px", marginBottom: "12px" }}>اضغط على ولاية لمعرفة نوع سياحتها</p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "14px", fontSize: "12px" }}>
        {[["شاطئية","#1e40af","🏖️"],["صحراوية","#b45309","🏜️"],["جبلية","#166534","🏔️"],["أثرية","#7c3aed","🏛️"]].map(([l,c,e]) => (
          <span key={l} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: c, display: "inline-block" }} />
            {e} {l}
          </span>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "7px" }}>
        {governorates.map((gov, i) => {
          const col = getTypeColor(gov.info);
          const isSel = selectedGov?.name === gov.name;
          return (
            <motion.button key={gov.name} whileHover={{ scale: 1.05 }} whileTap={{ scale: .95 }} onClick={() => setSelectedGov(isSel ? null : gov)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * .025 }}
              style={{ background: isSel ? col.bg : `${col.bg}55`, border: `1px solid ${isSel ? "white" : `${col.bg}99`}`, borderRadius: "9px", padding: "9px 4px", color: "white", fontSize: "11px", fontWeight: "600", cursor: "pointer", fontFamily: "inherit", textAlign: "center", transition: "all .2s" }}>
              {gov.name}
            </motion.button>
          );
        })}
      </div>
      <AnimatePresence>
        {selectedGov && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ marginTop: "14px", background: `${getTypeColor(selectedGov.info).bg}33`, border: `1px solid ${getTypeColor(selectedGov.info).bg}66`, borderRadius: "12px", padding: "12px 18px", display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "26px" }}>{getTypeColor(selectedGov.info).emoji}</span>
            <div>
              <p style={{ fontWeight: "800", fontSize: "16px" }}>{selectedGov.name}</p>
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>نوع السياحة: {selectedGov.info}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── 08 كن المستثمر ────────────────────────────────────────────────
function InvestorGame() {
  const [project, setProject] = useState(null);
  const [essay, setEssay] = useState("");
  const projects = [
    { id: "hotel", icon: "🏨", name: "نزل فاخر", hint: "يجذب السياح الأجانب ويوفر مواطن شغل ويدعم الخدمات المحيطة" },
    { id: "spa", icon: "💆", name: "محطة استشفائية", hint: "تستغل الموارد الطبيعية كالمياه المعدنية وتجذب سياحة العلاج" },
    { id: "camp", icon: "🏕️", name: "مخيم صحراوي", hint: "يروّج للتراث الصحراوي ويدعم سكان المناطق الداخلية" },
    { id: "museum", icon: "🏛️", name: "متحف أثري", hint: "يحافظ على التراث ويجذب الباحثين والمهتمين بالتاريخ" },
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} style={cardStyle}>
      <SectionHeader num="08" color="#fb923c">💡 كن المستثمر الصغير</SectionHeader>
      <p style={{ color: "#94a3b8", marginBottom: "16px" }}>اختر مشروعاً سياحياً واشرح كيف سيساهم في دعم الاقتصاد التونسي.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "10px", marginBottom: "16px" }}>
        {projects.map(p => (
          <motion.button key={p.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: .97 }} onClick={() => { setProject(p); setEssay(""); }}
            style={{ padding: "14px", borderRadius: "12px", border: project?.id === p.id ? "2px solid #fb923c" : "1px solid rgba(255,255,255,.1)", background: project?.id === p.id ? "rgba(251,146,60,.15)" : "rgba(255,255,255,.04)", color: "#f1f5f9", cursor: "pointer", fontFamily: "inherit", textAlign: "center", transition: "all .2s" }}>
            <div style={{ fontSize: "28px", marginBottom: "6px" }}>{p.icon}</div>
            <div style={{ fontSize: "14px", fontWeight: "700" }}>{p.name}</div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {project && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <p style={{ color: "#fb923c", fontSize: "13px", marginBottom: "10px", background: "rgba(251,146,60,.1)", borderRadius: "8px", padding: "10px" }}>💡 تلميح: {project.hint}</p>
            <textarea value={essay} onChange={e => setEssay(e.target.value)} placeholder={`اشرح كيف سيساهم ${project.name} في دعم الاقتصاد التونسي...`} rows={4}
              style={{ width: "100%", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.15)", borderRadius: "12px", padding: "14px", color: "#f1f5f9", fontSize: "14px", fontFamily: "inherit", lineHeight: "1.8", resize: "vertical", outline: "none", boxSizing: "border-box" }} />
            {essay.length > 30 && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: "#22c55e", fontSize: "13px", marginTop: "8px" }}>✅ إجابة رائعة! استمر في الكتابة...</motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── MAIN ──────────────────────────────────────────────────────────
export default function TourismGame() {
  return (
    <div dir="rtl" style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0f172a 100%)", fontFamily: "'Cairo','Amiri',serif", padding: "24px 16px", color: "#f1f5f9" }}>
      <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: "40px" }}>
        <div style={{ fontSize: "48px", marginBottom: "8px" }}>🇹🇳</div>
        <h1 style={{ fontSize: "clamp(22px,5vw,32px)", fontWeight: "800", background: "linear-gradient(90deg,#38bdf8,#818cf8,#fb7185)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "8px" }}>
          ألعاب تفاعلية: السياحة في تونس
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "14px", marginBottom: "14px" }}>8 تمرينات تفاعلية — تعلّم وانطلق في رحلة معرفية</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
          {["01 صح/خطأ","02 متعدد","03 تصنيف","04 وصل","05 رتّب","06 كلمات","07 خريطة","08 استثمار"].map(l => (
            <span key={l} style={{ background: "rgba(255,255,255,.07)", borderRadius: "99px", padding: "4px 12px", fontSize: "12px", color: "#94a3b8" }}>{l}</span>
          ))}
        </div>
      </motion.div>

      <div style={{ maxWidth: "820px", margin: "0 auto", display: "grid", gap: "24px" }}>
        <TrueFalse />
        <MCQ />
        <Classification />
        <MatchingGame />
        <OrderGame />
        <WordSearch />
        <MapGame />
        <InvestorGame />
      </div>
    </div>
  );
}