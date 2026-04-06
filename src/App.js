import React, { useState, useEffect, useCallback, useRef } from "react";
import "./App.css";

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "problem",     label: "Problem"     },
  { id: "description", label: "Description" },
  { id: "modules",     label: "Modules"     },
  { id: "workflow",    label: "Workflow"     },
  { id: "ui",          label: "UI Design"   },
  { id: "app",         label: "Live App"    },
  { id: "code",        label: "Source Code" },
  { id: "screenshots", label: "Screenshots" },
];

const MOODS = [
  { val: "happy",   emoji: "😄", label: "Happy"  },
  { val: "calm",    emoji: "😌", label: "Calm"   },
  { val: "tired",   emoji: "😴", label: "Tired"  },
  { val: "anxious", emoji: "😟", label: "Anxious"},
];


const CONTACTS = [
  { initials: "A",  name: "Ananya (Daughter)", role: "Primary caregiver · +91 98765 00001", red: false },
  { initials: "R",  name: "Dr. Ramesh (GP)",   role: "General Physician · +91 98765 00002", red: false },
  { initials: "🏥", name: "City Hospital",     role: "Emergency · 108",                     red: true  },
];

const WEEK = [
  { day: "Mon", score: 82 }, { day: "Tue", score: 75 },
  { day: "Wed", score: 90 }, { day: "Thu", score: 68 },
  { day: "Fri", score: 85 }, { day: "Sat", score: 72 },
  { day: "Sun", score: null },
];

const TIPS = [
  { icon: "💧", title: "Stay Hydrated",  body: "Drink 8–10 glasses of water daily. Dehydration worsens BP and energy levels." },
  { icon: "🚶", title: "Light Exercise", body: "A 20-min walk daily improves heart health and blood sugar regulation." },
  { icon: "🥗", title: "Balanced Diet",  body: "Include fruits and vegetables. Limit salt and processed foods." },
];

const MODULES_DATA = [
  { icon: "📊", color: "#0e5046", bg: "rgba(14,80,70,0.12)",   title: "Daily Check-in",        sub: "Vitals monitoring",         features: ["Heart rate, BP, temperature, blood sugar", "Mood selector with 4 states", "Sleep & energy sliders", "Health score (0–100)", "Issue detection with advice"] },
  { icon: "🎛️", color: "#d4a017", bg: "rgba(212,160,23,0.12)", title: "Family Dashboard",      sub: "Real-time vitals display",  features: ["Color-coded vital boxes", "Animated health score bar", "Status: GOOD / MODERATE / CRITICAL", "Weekly score trend chart", "Daily health tips"] },
  { icon: "💊", color: "#16a34a", bg: "rgba(22,163,74,0.12)",  title: "Medicine Tracker",      sub: "Medication adherence",      features: ["Toggle switch per medication", "Live adherence progress bar", "Refill reminders", "Time & instruction display", "3-medicine daily tracking"] },
  { icon: "🆘", color: "#dc2626", bg: "rgba(220,38,38,0.12)",  title: "Emergency SOS",         sub: "Crisis response system",    features: ["Animated pulsing SOS button", "Instant alert simulation", "Emergency contact list", "One-tap call simulation", "Doctor & hospital contacts"] },
  { icon: "🧬", color: "#2ec4b6", bg: "rgba(46,196,182,0.12)", title: "Behaviour Tracking",    sub: "Daily habit monitoring",    features: ["7-day habit grid with streaks", "Walk, water, sleep, diet, meds", "Activity log with timestamps", "Consistency score & patterns", "Tap-to-toggle habit cells"] },
  { icon: "🧠", color: "#7c3aed", bg: "rgba(124,58,237,0.12)", title: "Cognitive Detection",   sub: "Mental health assessment",  features: ["Word memory test (5 words / 5s)", "Reaction time measurement (ms)", "Time orientation quiz", "Digit span reverse recall", "Cognitive health index score"] },
  { icon: "💡", color: "#d4a017", bg: "rgba(212,160,23,0.12)", title: "Explainable Reasoning", sub: "Transparent AI decisions",  features: ["Step-by-step vital analysis", "Pass/fail threshold checks", "Risk classification logic", "Per-vital recommendations", "Expandable reasoning chains"] },
  { icon: "🔮", color: "#0ea5e9", bg: "rgba(14,165,233,0.12)", title: "AI Health Intelligence", sub: "Predictive & adaptive AI",  features: ["Personalised health baseline (past data)", "Multi-factor risk analysis (sleep+BP+mood)", "24–48 hr health prediction", "Cause–effect explanation engine", "Actionable specific suggestions", "Passive distress detection"] },
  { icon: "👤", color: "#5b21b6", bg: "rgba(91,33,182,0.12)",  title: "Portfolio",             sub: "Developer showcase",        features: ["Developer profile & details", "Project tech stack chips", "portfolio.html hyperlink", "Registration & institution info", "In-app exclusive portfolio"] },
];

const WORKFLOW_STEPS = [
  { icon: "📱", color: "#0e5046", bg: "#e8f8f6", title: "User Opens App",               desc: "Elder or caregiver launches ElderCare Connect on their mobile or desktop browser." },
  { icon: "✅", color: "#2ec4b6", bg: "#e0f9f7", title: "Daily Check-in Submitted",     desc: "User enters vitals: heart rate, BP, temperature, blood sugar, mood, sleep, and energy." },
  { icon: "🧠", color: "#d4a017", bg: "#fef9e7", title: "Analysis Engine Runs",         desc: "JavaScript logic evaluates each vital against clinical thresholds and computes a health score." },
  { icon: "🔮", color: "#0ea5e9", bg: "#e0f4ff", title: "AI Health Intelligence Active", desc: "Personalised baseline comparison, multi-factor risk analysis, cause–effect reasoning, and 24–48 hr predictions are generated automatically." },
  { icon: "📊", color: "#7c3aed", bg: "#f3f0ff", title: "Dashboard Updated",            desc: "Vital boxes turn green, amber, or red. Score bar animates. Status badge, insights, and AI predictions appear." },
  { icon: "🧬", color: "#2ec4b6", bg: "#e0f9f7", title: "Behaviour & Cognition Logged", desc: "Habit tracker records daily activities. Cognitive tests assess memory, reaction and orientation. Passive distress detection monitors inactivity." },
  { icon: "💊", color: "#16a34a", bg: "#f0fdf4", title: "Medication Tracked",           desc: "Caregiver toggles medicines. Adherence bar fills. Refill reminders are visible." },
  { icon: "🆘", color: "#dc2626", bg: "#fef2f2", title: "Emergency if Needed",          desc: "SOS button sends alert. Contacts list allows instant calling of caregiver, doctor, or hospital." },
];

const SCREENSHOTS_DATA = [
  { title: "Dashboard — All Vitals Normal",          status: "GOOD",     sColor: "#16a34a", sBg: "#f0fdf4", offsetMin: 7, desc: "Check-in submitted. All 4 vital boxes green. Health Score 100/100. Weekly trend chart updated. Status badge: GOOD." },
  { title: "Check-in — High BP Detected",            status: "CRITICAL", sColor: "#dc2626", sBg: "#fef2f2", offsetMin: 6, desc: "Systolic 155 / Diastolic 95 entered. Analysis engine flagged High BP. Score 70/100. Red alert shown with dietary advice." },
  { title: "Medicine Tracker — 2/3 Taken",           status: "PARTIAL",  sColor: "#ea580c", sBg: "#fff7ed", offsetMin: 5, desc: "Metformin ✓, Amlodipine ✓, Vitamin D pending. Adherence bar at 67%. Refill reminder visible." },
  { title: "Behaviour Tracking — 78% Consistency",   status: "ACTIVE",   sColor: "#2ec4b6", sBg: "#e0f9f7", offsetMin: 4, desc: "7-day habit grid updated. Walk ✓ Water ✓ Sleep ✓ Diet ✗ Meds ✓. Streak: Medication 5 days. Passive distress: no inactivity gap." },
  { title: "Cognitive Test — Word Memory 80%",        status: "PASS",     sColor: "#7c3aed", sBg: "#f3f0ff", offsetMin: 3, desc: "5 words displayed for 5 seconds. User recalled 4/5. Cognitive index updated to 80%. Reaction time and digit span pending." },
  { title: "Explainable Reasoning — BP Chain",       status: "WARN",     sColor: "#f59e0b", sBg: "#fff7ed", offsetMin: 2, desc: "BP reasoning chain expanded. Systolic check ✗ (155 ≥ 140). Root cause: high sodium + poor sleep. Risk: HIGH. Specific action: reduce sodium, consult doctor." },
  { title: "AI Health Intelligence — Prediction",    status: "ALERT",    sColor: "#0ea5e9", sBg: "#e0f4ff", offsetMin: 1, desc: "Personalised baseline compared. Multi-factor analysis: high BP + poor sleep → fatigue risk next 24h. Actionable suggestion: rest, hydrate, check meds." },
  { title: "SOS Emergency Screen — Alert Sent",      status: "READY",    sColor: "#0e5046", sBg: "#e8f8f6", offsetMin: 0, desc: "SOS tapped. Alert simulation sent. Ananya, Dr. Ramesh, City Hospital contacts visible with one-tap call buttons." },
];

const CODE_SAMPLES = {
  react: `import React, { useState, useEffect, useCallback, useRef } from "react";

export default function App() {
  const [activeNav, setActiveNav] = useState("problem");
  const [vitals,    setVitals]    = useState(null);
  const [result,    setResult]    = useState(null);
  const [toast,     setToast]     = useState({ msg: "", show: false });

  const showToast = useCallback((msg, dur = 2800) => {
    setToast({ msg, show: true });
    setTimeout(() => setToast(t => ({ ...t, show: false })), dur);
  }, []);

  const handleCheckin = (nums, res) => {
    setVitals(nums);
    setResult(res);
    showToast("✅ Check-in submitted! Dashboard updated.");
  };

  return (
    <div className="app-root">
      <AppTabs tab={tab} setTab={setTab} />
      {tab === "dashboard" && <Dashboard vitals={vitals} result={result} />}
      {tab === "checkin"   && <CheckIn onSubmit={handleCheckin} />}
      {tab === "meds"      && <Meds />}
      {tab === "behaviour" && <BehaviourTracking />}
      {tab === "cognitive" && <CognitiveDetection />}
      {tab === "explain"   && <ExplainableReasoning vitals={vitals} result={result} />}
      {tab === "aihealth"  && <AIHealthIntelligence vitals={vitals} result={result} />}
      {tab === "sos"       && <SOS showToast={showToast} />}
      {tab === "portfolio" && <PortfolioPage />}
      <Toast toast={toast} />
    </div>
  );
}`,
  aihealth: `// ── AI Health Intelligence Engine ──
// Personalised Baseline — compares current vitals with user's past data
function getBaselineComparison(vitals, history) {
  if (!history || history.length === 0) return null;
  const avgSys   = history.reduce((s, h) => s + h.sys,   0) / history.length;
  const avgDia   = history.reduce((s, h) => s + h.dia,   0) / history.length;
  const avgSugar = history.reduce((s, h) => s + h.sugar, 0) / history.length;
  return {
    sys:   { avg: Math.round(avgSys),   current: vitals.sys,   delta: vitals.sys   - Math.round(avgSys)   },
    dia:   { avg: Math.round(avgDia),   current: vitals.dia,   delta: vitals.dia   - Math.round(avgDia)   },
    sugar: { avg: Math.round(avgSugar), current: vitals.sugar, delta: vitals.sugar - Math.round(avgSugar) },
  };
}

// Multi-Factor Health Analysis — detects compounded risk
function multiFactorRisk(vitals) {
  const risks = [];
  if ((vitals.sys > 130 || vitals.dia > 85) && vitals.sleep < 6)
    risks.push({ icon:"😓", factor:"High BP + Poor Sleep", risk:"HIGH", reason:"Sleep deprivation worsens hypertension. Combined risk elevates cardiac strain." });
  if (vitals.sugar > 150 && vitals.mood === "tired")
    risks.push({ icon:"⚡", factor:"Elevated Sugar + Fatigue", risk:"MODERATE", reason:"High blood sugar causes cellular energy deficit, deepening fatigue cycle." });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    risks.push({ icon:"😰", factor:"Anxiety + Low Energy", risk:"MODERATE", reason:"Anxiety elevates cortisol which depletes energy reserves over time." });
  if (vitals.sleep < 5 && vitals.energy < 4)
    risks.push({ icon:"🌙", factor:"Sleep Deficit + Low Energy", risk:"HIGH", reason:"Severe fatigue risk. Cognitive and physical performance both impaired." });
  return risks;
}

// Short-Term Prediction — forecasts next 24–48 hours
function predictNextDay(vitals, result) {
  const preds = [];
  if (vitals.sys >= 140)
    preds.push({ time:"Next 6–12 hrs", icon:"🩸", event:"BP may remain elevated", action:"Avoid salt, rest, monitor hourly" });
  if (vitals.sleep < 5)
    preds.push({ time:"Next 24 hrs",   icon:"😴", event:"High fatigue & cognitive fog likely", action:"Plan a nap; avoid driving or heavy tasks" });
  if (vitals.sugar > 170)
    preds.push({ time:"Next 2–4 hrs",  icon:"🍬", event:"Post-meal sugar spike likely", action:"Avoid carbs; light walk after meals" });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    preds.push({ time:"Next 24–48 hrs",icon:"😟", event:"Stress escalation possible", action:"Practice 4-7-8 breathing; limit stimulants" });
  if (result && result.score === 100)
    preds.push({ time:"Next 24 hrs",   icon:"✅", event:"Vitals stable — low risk day predicted", action:"Maintain routine; light exercise recommended" });
  return preds;
}

// Cause–Effect Explanation
function causeEffect(vitals) {
  const chains = [];
  if (vitals.sleep < 6 && (vitals.sys >= 130 || vitals.dia >= 85))
    chains.push({ cause:"Poor sleep (< 6 hrs)", arrow:"→", effect:"Elevated blood pressure", why:"Sleep deprivation activates the sympathetic nervous system, raising vascular resistance." });
  if (vitals.mood === "anxious" && vitals.sys >= 130)
    chains.push({ cause:"Anxiety / stress", arrow:"→", effect:"High blood pressure", why:"Stress hormones (adrenaline, cortisol) constrict blood vessels and increase heart rate." });
  if (vitals.sugar > 150 && vitals.energy < 5)
    chains.push({ cause:"High blood sugar", arrow:"→", effect:"Low energy & fatigue", why:"Insulin resistance prevents glucose from entering cells, leaving them energy-starved." });
  if (vitals.sleep < 6 && vitals.mood === "anxious")
    chains.push({ cause:"Sleep deficit", arrow:"→", effect:"Increased anxiety", why:"Lack of REM sleep impairs amygdala regulation, amplifying stress responses." });
  return chains;
}

// Actionable Suggestions — specific, not generic
function actionableSuggestions(vitals, result) {
  const actions = [];
  if (vitals.sys >= 140)
    actions.push({ icon:"🧂", priority:"HIGH",   text:"Reduce sodium intake today — avoid pickles, papad, and processed snacks." });
  if (vitals.sleep < 6)
    actions.push({ icon:"🛏️", priority:"HIGH",   text:"Sleep by 9:30 PM tonight. Use a dim lamp and avoid screens 1 hr before bed." });
  if (vitals.sugar > 150)
    actions.push({ icon:"🚶", priority:"HIGH",   text:"Take a 15-minute walk within 30 minutes of your next meal to lower blood sugar." });
  if (vitals.energy < 4)
    actions.push({ icon:"🥜", priority:"MEDIUM", text:"Eat a small protein snack (boiled egg or handful of nuts) within the next 30 minutes." });
  if (vitals.mood === "anxious")
    actions.push({ icon:"🫁", priority:"MEDIUM", text:"Try box breathing: inhale 4s → hold 4s → exhale 4s → hold 4s. Repeat 4 times." });
  if (result && result.score === 100)
    actions.push({ icon:"🌟", priority:"LOW",    text:"Great vitals! Maintain your routine and consider a 20-minute evening walk." });
  return actions;
}

// Passive Distress Detection — flags unusual inactivity / pattern breaks
function passiveDistress(activityLog) {
  const alerts = [];
  const now = new Date();
  // Simulate inactivity detection based on log gaps
  if (!activityLog || activityLog.length === 0)
    alerts.push({ icon:"📵", level:"warn", text:"No activity logged today. Consider checking in manually." });
  else {
    const lastEntry = activityLog[0]; // most recent
    const lastTime  = lastEntry ? lastEntry.time : null;
    if (lastTime) {
      alerts.push({ icon:"✅", level:"ok", text:\`Last activity detected at \${lastTime}. No unusual inactivity.\` });
    }
  }
  return alerts;
}`,
  behaviour: `// ── Behaviour Tracking Component ──
const HABIT_META = {
  walk:  { icon:"🚶", label:"Daily Walk",       color:"#2ec4b6" },
  water: { icon:"💧", label:"Water Intake",     color:"#3b82f6" },
  sleep: { icon:"😴", label:"Sleep ≥ 7h",       color:"#7c3aed" },
  diet:  { icon:"🥗", label:"Balanced Diet",    color:"#16a34a" },
  meds:  { icon:"💊", label:"Medication Taken", color:"#d4a017" },
};

function BehaviourTracking() {
  const [habits, setHabits] = useState({
    walk:  [true, true, false, true, true, false, false],
    water: [true, false, true, true, false, true, false],
    sleep: [true, true, true, false, true, true, false],
    diet:  [false, true, true, true, false, false, false],
    meds:  [true, true, true, true, true, false, false],
  });

  // Toggle any habit cell for any day
  const toggleHabit = (key, idx) =>
    setHabits(prev => {
      const a = [...prev[key]];
      a[idx] = !a[idx];
      return { ...prev, [key]: a };
    });

  // Compute streak (consecutive days before today)
  const streak = arr => {
    let s = 0;
    for (let i = arr.length - 2; i >= 0; i--) {
      if (arr[i]) s++; else break;
    }
    return s;
  };

  // Overall weekly consistency %
  const weekPct = Math.round(
    Object.values(habits).flatMap(a => a.slice(0, 6))
      .filter(Boolean).length /
    (Object.keys(habits).length * 6) * 100
  );

  // Passive Distress Detection — detects inactivity gaps in log
  const [log] = useState([
    { time:"08:12 AM", text:"Morning walk completed — 25 min", type:"good" },
    { time:"09:30 AM", text:"Medication taken on time",        type:"good" },
  ]);
  const lastActivity = log.length > 0 ? log[0].time : null;
  const passiveAlert = !lastActivity
    ? { level:"warn", text:"No activity logged today — passive distress flag raised." }
    : { level:"ok",   text:\`Last activity at \${lastActivity}. No inactivity gap detected.\` };
}`,
  cognitive: `// ── Explainable Reasoning Engine ──
function ExplainableReasoning({ vitals, result }) {
  const [expanded, setExpanded] = useState({});
  const toggle = id => setExpanded(e => ({ ...e, [id]: !e[id] }));

  // Build transparent reasoning chains from check-in vitals
  const buildBPChain = () => {
    const st = vitals.sys >= 140 || vitals.dia >= 90 ? "warn"
             : vitals.sys < 100 ? "warn" : "good";
    return {
      id: "bp", icon: "🩸", title: "Blood Pressure Analysis",
      status: st,
      input: \`Systolic \${vitals.sys} / Diastolic \${vitals.dia} mmHg\`,
      steps: [
        { pass: true,
          label: "Normal range",
          detail: "Acceptable: 90–139 systolic, 60–89 diastolic mmHg" },
        { pass: vitals.sys < 140,
          label: "Systolic check",
          detail: vitals.sys >= 140
            ? \`\${vitals.sys} ≥ 140 → Hypertension Stage 1\`
            : \`\${vitals.sys} — within range\` },
        { pass: vitals.dia < 90,
          label: "Diastolic check",
          detail: vitals.dia >= 90
            ? \`\${vitals.dia} ≥ 90 → Elevated diastolic\`
            : \`\${vitals.dia} — within range\` },
        { pass: st === "good",
          label: "Risk classification",
          detail: st === "good" ? "NORMAL — continue healthy habits"
                : "HIGH RISK — intervention recommended" },
      ],
      // Cause–Effect: explains WHY this issue occurred
      causeEffect: vitals.sys >= 140 && vitals.sleep < 6
        ? "Root cause detected: Poor sleep (< 6 hrs) activates the sympathetic nervous system, raising BP."
        : "No compounding cause identified for this reading.",
      rec: vitals.sys >= 140
        ? "Reduce sodium, manage stress, consult your doctor."
        : "Blood pressure is healthy — maintain lifestyle.",
    };
  };

  // Score calculation chain
  const buildScoreChain = () => ({
    id: "score", icon: "📊",
    title: "Health Score Calculation",
    input: \`\${result.issues.length} issue(s) detected\`,
    steps: [
      { pass: true,  label: "Base score",      detail: "Starting: 100 / 100" },
      { pass: result.issues.length === 0,
        label: "Issue deduction",
        detail: \`\${result.issues.length} × 10 = −\${result.issues.length * 10} pts\` },
      { pass: result.score >= 80,
        label: "Final score",
        detail: \`100 − \${result.issues.length * 10} = \${result.score} / 100\` },
      { pass: result.score >= 80,
        label: "Status mapping",
        detail: result.score >= 80 ? "≥ 80 → GOOD"
              : result.score >= 60 ? "60–79 → MODERATE" : "< 60 → CRITICAL" },
    ],
  });
}`,
  js: `// Health Analysis Engine (Pure JavaScript)
function analyzeVitals({ hr, sys, dia, temp, sugar, mood, sleep, energy }) {
  const issues = [];

  if (hr && (hr < 60 || hr > 100))
    issues.push({ icon: "❤️", text: "Abnormal heart rate — monitor closely" });

  if (sys >= 140 || dia >= 90)
    issues.push({ icon: "🩸", text: "High BP — reduce salt and stress" });

  if (sys > 0 && sys < 100)
    issues.push({ icon: "🩸", text: "Low BP — stay hydrated and rest" });

  if (temp > 100)
    issues.push({ icon: "🌡️", text: "Fever — take rest and medication" });

  if (sugar > 180)
    issues.push({ icon: "🍬", text: "High sugar — avoid sweets, check diet" });

  if (sugar < 70)
    issues.push({ icon: "🍬", text: "Low sugar — take glucose immediately" });

  if (mood === "tired")
    issues.push({ icon: "😴", text: "Fatigue — ensure adequate rest" });

  if (mood === "anxious")
    issues.push({ icon: "😟", text: "Stress — try relaxation techniques" });

  if (sleep < 6)
    issues.push({ icon: "🌙", text: "Sleep deficit — aim for 7–8 hours" });

  if (energy < 4)
    issues.push({ icon: "⚡", text: "Low energy — review nutrition" });

  const score  = Math.max(0, 100 - issues.length * 10);
  const status = score >= 80 ? "GOOD" : score >= 60 ? "MODERATE" : "CRITICAL";
  return { issues, score, status };
}

// ── AI Health Intelligence Helpers ──

// Personalised Baseline Comparison
function getBaselineComparison(vitals, history) {
  if (!history || history.length === 0) return null;
  const avg = key => Math.round(history.reduce((s, h) => s + h[key], 0) / history.length);
  return {
    sys:   { avg: avg("sys"),   current: vitals.sys,   delta: vitals.sys   - avg("sys")   },
    dia:   { avg: avg("dia"),   current: vitals.dia,   delta: vitals.dia   - avg("dia")   },
    sugar: { avg: avg("sugar"), current: vitals.sugar, delta: vitals.sugar - avg("sugar") },
  };
}

// Multi-Factor Risk Analysis
function multiFactorRisk(vitals) {
  const risks = [];
  if ((vitals.sys > 130 || vitals.dia > 85) && vitals.sleep < 6)
    risks.push({ icon:"😓", factor:"High BP + Poor Sleep",       risk:"HIGH",     reason:"Sleep deprivation worsens hypertension." });
  if (vitals.sugar > 150 && vitals.mood === "tired")
    risks.push({ icon:"⚡", factor:"Elevated Sugar + Fatigue",   risk:"MODERATE", reason:"High sugar causes cellular energy deficit." });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    risks.push({ icon:"😰", factor:"Anxiety + Low Energy",       risk:"MODERATE", reason:"Cortisol depletes energy reserves over time." });
  if (vitals.sleep < 5 && vitals.energy < 4)
    risks.push({ icon:"🌙", factor:"Sleep Deficit + Low Energy", risk:"HIGH",     reason:"Severe fatigue — cognitive & physical impairment." });
  return risks;
}

// Short-Term Prediction (24–48 hrs)
function predictNextDay(vitals, result) {
  const preds = [];
  if (vitals.sys >= 140)
    preds.push({ time:"Next 6–12 hrs",  icon:"🩸", event:"BP may remain elevated",            action:"Avoid salt, rest, monitor hourly" });
  if (vitals.sleep < 5)
    preds.push({ time:"Next 24 hrs",    icon:"😴", event:"High fatigue & cognitive fog likely", action:"Plan a nap; avoid driving or heavy tasks" });
  if (vitals.sugar > 170)
    preds.push({ time:"Next 2–4 hrs",   icon:"🍬", event:"Post-meal sugar spike likely",        action:"Avoid carbs; light walk after meals" });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    preds.push({ time:"Next 24–48 hrs", icon:"😟", event:"Stress escalation possible",          action:"Box breathing; limit stimulants" });
  if (result && result.score === 100)
    preds.push({ time:"Next 24 hrs",    icon:"✅", event:"Vitals stable — low risk day",         action:"Maintain routine; light exercise recommended" });
  return preds;
}`,
  css: `/* ── CSS Custom Properties ── */
:root {
  --deep:   #062922;  --mid:    #0e5046;
  --bright: #2ec4b6;  --pale:   #e8f8f6;
  --cream:  #f7faf9;  --red:    #dc2626;
  --green:  #16a34a;  --orange: #ea580c;
  --blue:   #0ea5e9;  --blue-bg:#e0f4ff;
  --shadow: 0 4px 24px rgba(6,41,34,0.08);
}

/* ── Animated Health Score Bar ── */
.score-fill {
  height: 100%;
  border-radius: 99px;
  background: linear-gradient(90deg, #2ec4b6, #16a34a);
  transition: width 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}
.score-fill.s-low { background: linear-gradient(90deg, #dc2626, #ea580c); }
.score-fill.s-mid { background: linear-gradient(90deg, #ea580c, #f59e0b); }

/* ── AI Health Intelligence Cards ── */
.ai-prediction-card {
  background: linear-gradient(135deg, #e0f4ff, #f0f9ff);
  border: 1px solid rgba(14,165,233,0.25);
  border-radius: 13px;
  padding: 12px 14px;
  margin-bottom: 9px;
}
.ai-risk-badge {
  display: inline-block;
  padding: 2px 9px;
  border-radius: 99px;
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
}
.ai-risk-HIGH     { background:#fef2f2; color:#dc2626; }
.ai-risk-MODERATE { background:#fff7ed; color:#ea580c; }
.ai-risk-LOW      { background:#f0fdf4; color:#16a34a; }

/* ── Cause–Effect Chain ── */
.cause-chain {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 11px;
  background: var(--pale);
  border-left: 3px solid #0ea5e9;
  margin-bottom: 8px;
  font-size: 12px;
}
.cause-arrow { font-size: 16px; color: #0ea5e9; font-weight: 800; flex-shrink:0; margin-top:1px; }

/* ── Habit Grid Cell ── */
.habit-cell {
  width: 30px; height: 30px; border-radius: 8px;
  cursor: pointer; display: flex;
  align-items: center; justify-content: center;
  font-size: 13px; color: #fff; font-weight: 700;
  transition: transform 0.15s, box-shadow 0.15s;
}
.habit-cell:hover {
  transform: scale(1.18);
  box-shadow: 0 2px 10px rgba(0,0,0,0.18);
}

/* ── SOS Pulse Ring ── */
@keyframes sosring {
  0%, 100% { box-shadow: 0 0 0 0 rgba(220,38,38,0.2); }
  50%       { box-shadow: 0 0 0 20px rgba(220,38,38,0); }
}
.sos-ring { animation: sosring 2s infinite; }

/* ── Reasoning Step Dot ── */
.reason-dot {
  width: 22px; height: 22px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
}
.reason-dot.pass { background:#f0fdf4; border:1.5px solid #16a34a; color:#16a34a; }
.reason-dot.fail { background:#fef2f2; border:1.5px solid #dc2626; color:#dc2626; }`,
};

// ─────────────────────────────────────────────────────────────────────────────
// UTILITY FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

function analyzeVitals({ hr, sys, dia, temp, sugar, mood, sleep, energy }) {
  const issues = [];
  if (hr && (hr < 60 || hr > 100))  issues.push({ icon: "❤️", text: "Abnormal heart rate — monitor closely" });
  if (sys >= 140 || dia >= 90)       issues.push({ icon: "🩸", text: "High BP — reduce salt and stress" });
  if (sys > 0 && sys < 100)          issues.push({ icon: "🩸", text: "Low BP — stay hydrated and rest" });
  if (temp > 100)                    issues.push({ icon: "🌡️", text: "Fever — take rest and medication" });
  if (sugar > 180)                   issues.push({ icon: "🍬", text: "High sugar — avoid sweets, check diet" });
  if (sugar < 70)                    issues.push({ icon: "🍬", text: "Low sugar — take glucose immediately" });
  if (mood === "tired")              issues.push({ icon: "😴", text: "Fatigue — ensure adequate rest" });
  if (mood === "anxious")            issues.push({ icon: "😟", text: "Stress — try relaxation techniques" });
  if (sleep < 6)                     issues.push({ icon: "🌙", text: "Sleep deficit — aim for 7–8 hours" });
  if (energy < 4)                    issues.push({ icon: "⚡", text: "Low energy — review nutrition" });
  const score  = Math.max(0, 100 - issues.length * 10);
  const status = score >= 80 ? "GOOD" : score >= 60 ? "MODERATE" : "CRITICAL";
  return { issues, score, status };
}

// ── AI Health Intelligence Helpers ──
function getBaselineComparison(vitals, history) {
  if (!history || history.length === 0) return null;
  const avg = key => Math.round(history.reduce((s, h) => s + h[key], 0) / history.length);
  return {
    sys:   { avg: avg("sys"),   current: vitals.sys,   delta: vitals.sys   - avg("sys")   },
    dia:   { avg: avg("dia"),   current: vitals.dia,   delta: vitals.dia   - avg("dia")   },
    sugar: { avg: avg("sugar"), current: vitals.sugar, delta: vitals.sugar - avg("sugar") },
  };
}

function multiFactorRisk(vitals) {
  const risks = [];
  if ((vitals.sys > 130 || vitals.dia > 85) && vitals.sleep < 6)
    risks.push({ icon:"😓", factor:"High BP + Poor Sleep",       risk:"HIGH",     reason:"Sleep deprivation worsens hypertension. Combined risk elevates cardiac strain." });
  if (vitals.sugar > 150 && vitals.mood === "tired")
    risks.push({ icon:"⚡", factor:"Elevated Sugar + Fatigue",   risk:"MODERATE", reason:"High blood sugar causes cellular energy deficit, deepening fatigue cycle." });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    risks.push({ icon:"😰", factor:"Anxiety + Low Energy",       risk:"MODERATE", reason:"Anxiety elevates cortisol which depletes energy reserves over time." });
  if (vitals.sleep < 5 && vitals.energy < 4)
    risks.push({ icon:"🌙", factor:"Sleep Deficit + Low Energy", risk:"HIGH",     reason:"Severe fatigue risk. Cognitive and physical performance both impaired." });
  return risks;
}

function predictNextDay(vitals, result) {
  const preds = [];
  if (vitals.sys >= 140)
    preds.push({ time:"Next 6–12 hrs",  icon:"🩸", event:"BP may remain elevated",             action:"Avoid salt, rest, monitor hourly" });
  if (vitals.sleep < 5)
    preds.push({ time:"Next 24 hrs",    icon:"😴", event:"High fatigue & cognitive fog likely", action:"Plan a nap; avoid driving or heavy tasks" });
  if (vitals.sugar > 170)
    preds.push({ time:"Next 2–4 hrs",   icon:"🍬", event:"Post-meal sugar spike likely",         action:"Avoid carbs; light walk after meals" });
  if (vitals.mood === "anxious" && vitals.energy < 5)
    preds.push({ time:"Next 24–48 hrs", icon:"😟", event:"Stress escalation possible",           action:"Practice 4-7-8 breathing; limit stimulants" });
  if (result && result.score === 100)
    preds.push({ time:"Next 24 hrs",    icon:"✅", event:"Vitals stable — low risk day predicted", action:"Maintain routine; light exercise recommended" });
  return preds;
}

function causeEffectChains(vitals) {
  const chains = [];
  if (vitals.sleep < 6 && (vitals.sys >= 130 || vitals.dia >= 85))
    chains.push({ cause:"Poor sleep (< 6 hrs)", arrow:"→", effect:"Elevated blood pressure", why:"Sleep deprivation activates the sympathetic nervous system, raising vascular resistance." });
  if (vitals.mood === "anxious" && vitals.sys >= 130)
    chains.push({ cause:"Anxiety / stress", arrow:"→", effect:"High blood pressure", why:"Stress hormones (adrenaline, cortisol) constrict blood vessels and increase heart rate." });
  if (vitals.sugar > 150 && vitals.energy < 5)
    chains.push({ cause:"High blood sugar", arrow:"→", effect:"Low energy & fatigue", why:"Insulin resistance prevents glucose from entering cells, leaving them energy-starved." });
  if (vitals.sleep < 6 && vitals.mood === "anxious")
    chains.push({ cause:"Sleep deficit", arrow:"→", effect:"Increased anxiety", why:"Lack of REM sleep impairs amygdala regulation, amplifying stress responses." });
  return chains;
}

function actionableSuggestions(vitals, result) {
  const actions = [];
  if (vitals.sys >= 140)
    actions.push({ icon:"🧂", priority:"HIGH",   text:"Reduce sodium today — avoid pickles, papad, and processed snacks." });
  if (vitals.sleep < 6)
    actions.push({ icon:"🛏️", priority:"HIGH",   text:"Sleep by 9:30 PM tonight. Avoid screens 1 hr before bed." });
  if (vitals.sugar > 150)
    actions.push({ icon:"🚶", priority:"HIGH",   text:"Take a 15-min walk within 30 mins of your next meal to lower blood sugar." });
  if (vitals.energy < 4)
    actions.push({ icon:"🥜", priority:"MEDIUM", text:"Eat a small protein snack (boiled egg or handful of nuts) within 30 minutes." });
  if (vitals.mood === "anxious")
    actions.push({ icon:"🫁", priority:"MEDIUM", text:"Try box breathing: inhale 4s → hold 4s → exhale 4s → hold 4s. Repeat 4 times." });
  if (result && result.score === 100)
    actions.push({ icon:"🌟", priority:"LOW",    text:"Great vitals! Maintain your routine. A 20-minute evening walk would be ideal." });
  return actions;
}

function passiveDistressCheck(log) {
  if (!log || log.length === 0)
    return { level:"warn", text:"No activity logged today. Possible inactivity — caregiver should check in." };
  return { level:"ok", text:`Last activity at ${log[0].time}. No unusual inactivity detected.` };
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ─────────────────────────────────────────────────────────────────────────────
// SMALL REUSABLE COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function Toggle({ checked, onChange }) {
  return (
    <label className="tgl-wrap">
      <input className="tgl-input" type="checkbox" checked={checked} onChange={onChange} />
      <div className="tgl-track" />
      <div className="tgl-thumb" />
    </label>
  );
}

function Toast({ toast }) {
  return (
    <div className={`toast-popup${toast.show ? " show" : ""}`}>
      {toast.msg}
    </div>
  );
}

function SectionTag({ num, label }) {
  return <div className="section-tag">{num} · {label}</div>;
}

function SectionHeading({ children }) {
  return <h2 className="section-heading">{children}</h2>;
}

function SectionSub({ children }) {
  return <p className="section-sub">{children}</p>;
}

// ─────────────────────────────────────────────────────────────────────────────
// LIVE APP — INNER COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function VitalBox({ label, value, unit, state }) {
  const boxClass = state === "alert" ? "v-box alert-b"
    : state === "warn"  ? "v-box warn-b"
    : state === "good"  ? "v-box good-b"
    : "v-box";
  const valColor = state === "alert" ? "#dc2626"
    : state === "warn"  ? "#ea580c"
    : state === "good"  ? "#16a34a"
    : "var(--mid)";
  const barColor = state === "alert" ? "#dc2626"
    : state === "warn"  ? "#ea580c"
    : state === "good"  ? "#16a34a"
    : "var(--bright)";
  const hasData = value !== "—";
  return (
    <div className={boxClass}>
      <div className="v-topbar" style={{ background: hasData ? barColor : "transparent", transform: hasData ? "scaleX(1)" : "scaleX(0)" }} />
      <div className="v-lbl">{label}</div>
      <div className="v-val" style={{ color: hasData ? valColor : "var(--mid)" }}>{value}</div>
      <div className="v-unit">{unit}</div>
    </div>
  );
}

function AppHeader({ time, user }) {
  const ROLE_LABELS = { elder:"Patient", caregiver:"Caregiver", doctor:"Doctor" };
  const ROLE_ICONS  = { elder:"👴", caregiver:"👩‍⚕️", doctor:"🩺" };
  const fmt     = d => d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const fmtDate = d => d.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
  return (
    <div className="app-header">
      <div className="app-header-left">
        <div className="app-logo">🌿</div>
        <div>
          <div className="app-title">ElderCare Connect</div>
          {user ? (
            <div className="app-subtitle">
              {ROLE_ICONS[user.role]} {user.name} · {ROLE_LABELS[user.role]}
            </div>
          ) : (
            <div className="app-subtitle">Health monitoring & care</div>
          )}
        </div>
      </div>
      <div className="app-time-box">
        <div className="app-clock">{fmt(time)}</div>
        <div className="app-date">{fmtDate(time)}</div>
      </div>
    </div>
  );
}

function AppTabs({ tab, setTab }) {
  const TABS = [
    { id: "dashboard", icon: "📊", label: "Live Vitals"       },
    { id: "checkin",   icon: "✅", label: "Log Check-in"      },
    { id: "meds",      icon: "💊", label: "My Medicines"      },
    { id: "behaviour", icon: "🧬", label: "Daily Habits"      },
    { id: "cognitive", icon: "🧠", label: "Brain Tests"       },
    { id: "explain",   icon: "💡", label: "Why This?"         },
    { id: "aihealth",  icon: "🔮", label: "Predict & Advise"  },
    { id: "sos",       icon: "🆘", label: "Emergency SOS"     },
    { id: "portfolio", icon: "👤", label: "About Developer"   },
  ];
  return (
    <div className="app-tabs">
      {TABS.map(t => (
        <div key={t.id} className={`app-tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
          <span className="app-tab-icon">{t.icon}</span>
          {t.label}
        </div>
      ))}
    </div>
  );
}

function Dashboard({ vitals, result, user }) {
  const has = result !== null;
  const bpState    = !has ? null : (vitals.sys >= 140 || vitals.dia >= 90) ? "alert" : vitals.sys < 100 ? "warn" : "good";
  const sugarState = !has ? null : (vitals.sugar > 180 || vitals.sugar < 70) ? "alert" : vitals.sugar > 130 ? "warn" : "good";
  const hrState    = !has ? null : vitals.hr && (vitals.hr < 60 || vitals.hr > 100) ? "warn" : vitals.hr ? "good" : null;
  const moodState  = !has ? null : vitals.mood === "anxious" ? "warn" : ["happy","calm"].includes(vitals.mood) ? "good" : null;
  const moodEmoji  = { happy:"😄", calm:"😌", tired:"😴", anxious:"😟" };
  const fillClass  = !has ? "score-fill" : result.score < 60 ? "score-fill s-low" : result.score < 80 ? "score-fill s-mid" : "score-fill";

  // AI quick preview on dashboard
  const predictions = has ? predictNextDay(vitals, result) : [];
  const mfRisks     = has ? multiFactorRisk(vitals) : [];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="app-body">
      {/* Personalized Greeting */}
      {user && (
        <div style={{ padding:"14px 16px", borderRadius:14, background:"linear-gradient(135deg,rgba(46,196,182,0.12),rgba(14,80,70,0.08))", border:"1px solid var(--border)", marginBottom:4 }}>
          <div style={{ fontSize:14, fontWeight:700, color:"var(--mid)" }}>{greeting}, {user.name} 👋</div>
          <div style={{ fontSize:11.5, color:"var(--muted)", marginTop:2 }}>
            {result ? "Your latest vitals are shown below." : "Submit your daily check-in to see personalized health insights."}
          </div>
        </div>
      )}
      {/* Vitals Card */}
      <div className="app-card">
        <div className="app-card-head">📊 Live Vitals — Today's Reading</div>
        <div className="app-card-body">
          <div className="vitals-grid">
            <VitalBox label="Blood Pressure" unit="mmHg" state={bpState}    value={has ? `${vitals.sys}/${vitals.dia}` : "—"} />
            <VitalBox label="Blood Sugar"    unit="mg/dL" state={sugarState} value={has ? vitals.sugar : "—"} />
            <VitalBox label="Heart Rate"     unit="bpm"   state={hrState}    value={has && vitals.hr ? vitals.hr : "—"} />
            <VitalBox label="Mood"           unit="today" state={moodState}  value={has ? moodEmoji[vitals.mood] : "—"} />
          </div>
          {/* Score Bar */}
          <div className="score-wrap">
            <div className="score-top">
              <div className="score-lbl">Health Score</div>
              <div className="score-num">{has ? `${result.score}/100` : "—"}</div>
            </div>
            <div className="score-track">
              <div className={fillClass} style={{ width: has ? `${result.score}%` : "0%" }} />
            </div>
            {has && (
              <span className={`score-badge sb-${result.status}`}>
                {result.status === "GOOD" ? "✓ All Good" : result.status === "MODERATE" ? "⚠ Moderate" : "🚨 Critical"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* AI Quick Preview on Dashboard */}
      {has && (predictions.length > 0 || mfRisks.length > 0) && (
        <div className="app-card">
          <div className="app-card-head">🔮 AI Preview — What May Happen Next</div>
          <div className="app-card-body">
            {mfRisks.slice(0, 1).map((r, i) => (
              <div key={i} style={{ padding:"9px 11px", borderRadius:10, background:"#fef2f2", border:"1px solid rgba(220,38,38,0.2)", marginBottom:8 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#dc2626" }}>{r.icon} Multi-Factor Risk: {r.factor}</div>
                <div style={{ fontSize:11, color:"#5a7a76", marginTop:2 }}>{r.reason}</div>
              </div>
            ))}
            {predictions.slice(0, 1).map((p, i) => (
              <div key={i} style={{ padding:"9px 11px", borderRadius:10, background:"#e0f4ff", border:"1px solid rgba(14,165,233,0.2)", marginBottom:8 }}>
                <div style={{ fontSize:11, fontWeight:700, color:"#0ea5e9" }}>{p.icon} {p.time}: {p.event}</div>
                <div style={{ fontSize:11, color:"#5a7a76", marginTop:2 }}>💬 {p.action}</div>
              </div>
            ))}
            <div style={{ fontSize:10.5, color:"#5a7a76", textAlign:"center", marginTop:4 }}>
              → Full AI analysis in the <strong>AI Health</strong> tab
            </div>
          </div>
        </div>
      )}

      {/* Insights Card */}
      <div className="app-card">
        <div className="app-card-head">💡 What Your Vitals Are Saying</div>
        <div className="app-card-body">
          {!has ? (
            <div className="insight-empty">
              <span className="insight-icon">📋</span>
              Submit your daily check-in to see personalized insights.
            </div>
          ) : result.issues.length === 0 ? (
            <div className="issue-row ok">
              <span>✅</span>
              <span>All vitals normal. Keep up the great work!</span>
            </div>
          ) : (
            result.issues.map((iss, i) => (
              <div className="issue-row" key={i}>
                <span>{iss.icon}</span>
                <span>{iss.text}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="app-card">
        <div className="app-card-head">📈 Health Score — Last 7 Days</div>
        <div className="app-card-body">
          <div className="history-bars">
            {WEEK.map(d => (
              <div className="hb-wrap" key={d.day}>
                <div className="hb" style={{
                  height:     d.score ? `${(d.score / 100) * 58}px` : "4px",
                  background: d.score ? (d.score >= 80 ? "var(--bright)" : d.score >= 60 ? "#f59e0b" : "#dc2626") : "#e0e0e0",
                  opacity:    d.score ? 1 : 0.4,
                }} />
                <div className="hday">{d.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="app-card">
        <div className="app-card-head">🌿 Health Tips</div>
        <div className="app-card-body">
          {TIPS.map((t, i) => (
            <div className="tip-card" key={i}>
              <span className="tip-icon">{t.icon}</span>
              <div>
                <div className="tip-title">{t.title}</div>
                <div className="tip-body">{t.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CheckIn({ onSubmit }) {
  const [form, setForm] = useState({
    hr: "", sys: "", dia: "", temp: "", sugar: "",
    mood: "happy", sleep: 7, energy: 7,
  });
  const [output,  setOutput]  = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.sys || !form.dia || !form.sugar) {
      setOutput({ error: "Please enter at least Blood Pressure and Blood Sugar." });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const nums = {
        hr: +form.hr, sys: +form.sys, dia: +form.dia,
        temp: +form.temp, sugar: +form.sugar,
        mood: form.mood, sleep: +form.sleep, energy: +form.energy,
      };
      const res = analyzeVitals(nums);
      setOutput({ result: res, nums });
      onSubmit(nums, res);
      setLoading(false);
    }, 700);
  };

  return (
    <div className="app-body">
      <div className="app-card">
        <div className="app-card-head">✅ Daily Check-in</div>
        <div className="app-card-body">

          <div className="sec-lbl">Vital Signs</div>
          <div className="form-grid">
            <div className="fg">
              <label className="flbl">❤️ Heart Rate (bpm)</label>
              <input className="finput" type="number" placeholder="72" value={form.hr} onChange={e => set("hr", e.target.value)} />
            </div>
            <div className="fg">
              <label className="flbl">🌡️ Temperature (°F)</label>
              <input className="finput" type="number" step="0.1" placeholder="98.6" value={form.temp} onChange={e => set("temp", e.target.value)} />
            </div>
            <div className="fg full">
              <label className="flbl">🩸 Blood Pressure (sys / dia)</label>
              <div className="bp-row">
                <input className="finput" type="number" placeholder="120" value={form.sys} onChange={e => set("sys", e.target.value)} />
                <span className="bp-slash">/</span>
                <input className="finput" type="number" placeholder="80"  value={form.dia} onChange={e => set("dia", e.target.value)} />
              </div>
            </div>
            <div className="fg full">
              <label className="flbl">🍬 Blood Sugar (mg/dL)</label>
              <input className="finput" type="number" placeholder="90" value={form.sugar} onChange={e => set("sugar", e.target.value)} />
            </div>
          </div>

          <div className="sec-lbl">Wellness</div>
          <div className="fg" style={{ marginBottom: 14 }}>
            <label className="flbl">😊 How are you feeling?</label>
            <div className="mood-row">
              {MOODS.map(m => (
                <div key={m.val} className={`mood-btn${form.mood === m.val ? " sel" : ""}`} onClick={() => set("mood", m.val)}>
                  {m.emoji}<span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="fg" style={{ marginBottom: 14 }}>
            <label className="flbl">😴 Sleep — <strong style={{ color: "var(--mid)" }}>{form.sleep} hrs</strong></label>
            <div className="slider-row">
              <input className="fslider" type="range" min="1" max="12" value={form.sleep} onChange={e => set("sleep", +e.target.value)} />
              <span className="sval">{form.sleep}</span>
            </div>
          </div>

          <div className="fg" style={{ marginBottom: 20 }}>
            <label className="flbl">⚡ Energy Level — <strong style={{ color: "var(--mid)" }}>{form.energy}/10</strong></label>
            <div className="slider-row">
              <input className="fslider" type="range" min="1" max="10" value={form.energy} onChange={e => set("energy", +e.target.value)} />
              <span className="sval">{form.energy}</span>
            </div>
          </div>

          <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? "⏳ Analysing…" : <>Submit Check-in <span>→</span></>}
          </button>

          {output && (
            <div className="out-box">
              {output.error ? (
                <span style={{ color: "#dc2626", fontSize: 13 }}>⚠️ {output.error}</span>
              ) : output.result.issues.length === 0 ? (
                <div className="ok-msg"><span style={{ fontSize: 26 }}>🎉</span><span>All vitals look great! Dashboard updated.</span></div>
              ) : (
                <>
                  <strong style={{ color: "#dc2626", fontSize: 12 }}>
                    ⚠️ {output.result.issues.length} issue{output.result.issues.length > 1 ? "s" : ""} detected
                  </strong>
                  <div style={{ marginTop: 10 }}>
                    {output.result.issues.map((iss, i) => (
                      <div className="issue-row" key={i}>{iss.icon} {iss.text}</div>
                    ))}
                  </div>
                  {/* Quick actionable suggestion inline */}
                  {output.nums && actionableSuggestions(output.nums, output.result).slice(0, 1).map((a, i) => (
                    <div key={i} style={{ marginTop:10, padding:"8px 11px", borderRadius:9, background:"#e0f4ff", border:"1px solid rgba(14,165,233,0.25)", fontSize:12, color:"#0c4a6e" }}>
                      {a.icon} <strong>Action:</strong> {a.text}
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Meds() {
  const [meds, setMeds] = useState([
    { id: "m1", name: "Metformin 500mg", time: "8:00 AM · with breakfast",  notes: "For blood sugar control", category: "Diabetes"    },
    { id: "m2", name: "Amlodipine 5mg",  time: "2:00 PM · after lunch",     notes: "For blood pressure",      category: "BP"           },
  ]);

  const [chk,    setChk]    = useState({});
  const [newMed, setNewMed] = useState({ name: "", time: "", notes: "", category: "General" });
  const [adding, setAdding] = useState(false);
  const [refill, setRefill] = useState({});

  const CATEGORIES = ["General", "Diabetes", "BP", "Heart", "Thyroid", "Pain Relief", "Vitamin", "Other"];

  const toggle    = id => setChk(c => ({ ...c, [id]: !c[id] }));
  const toggleRefill = id => setRefill(r => ({ ...r, [id]: !r[id] }));

  const addMed = () => {
    if (!newMed.name.trim() || !newMed.time.trim()) return;
    setMeds(prev => [...prev, { id: "m" + Date.now(), ...newMed }]);
    setNewMed({ name: "", time: "", notes: "", category: "General" });
    setAdding(false);
  };

  const removeMed = id => {
    setMeds(prev => prev.filter(m => m.id !== id));
    setChk(c => { const n={...c}; delete n[id]; return n; });
  };

  const count = meds.filter(m => chk[m.id]).length;
  const pct   = meds.length ? Math.round((count / meds.length) * 100) : 0;
  const refillCount = Object.values(refill).filter(Boolean).length;

  const CATEGORY_COLORS = {
    General:"#0ea5e9", Diabetes:"#16a34a", BP:"#dc2626", Heart:"#e11d48",
    Thyroid:"#7c3aed", "Pain Relief":"#f59e0b", Vitamin:"#2ec4b6", Other:"#6b7280"
  };

  return (
    <div className="app-body">

      {/* ── ADHERENCE SUMMARY ── */}
      <div className="app-card">
        <div className="app-card-head">📊 Today's Medication Adherence</div>
        <div className="app-card-body">
          <div className="adh-wrap">
            <div className="adh-top">
              <span>Medicines taken today</span>
              <strong style={{ color: pct === 100 ? "var(--green)" : pct >= 50 ? "#f59e0b" : "#dc2626" }}>
                {count}/{meds.length} taken ({pct}%)
              </strong>
            </div>
            <div className="adh-track">
              <div className="adh-fill" style={{ width: `${pct}%`, background: pct === 100 ? "var(--green)" : pct >= 50 ? "#f59e0b" : "#dc2626" }} />
            </div>
            <span style={{ fontSize: 11, color: "var(--muted)", marginTop: 6, display: "block" }}>
              {pct === 100 ? "🎉 All medicines taken! Great adherence." : pct >= 50 ? "⚠️ Some medicines still pending." : "🚨 Low adherence — please take remaining medicines."}
            </span>
          </div>
          {refillCount > 0 && (
            <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 10, background: "#fff7ed", border: "1px solid rgba(234,88,12,0.25)", fontSize: 12, color: "#ea580c" }}>
              🔔 <strong>{refillCount} medicine{refillCount > 1 ? "s" : ""} need refill soon</strong> — flag set as reminder.
            </div>
          )}
        </div>
      </div>

      {/* ── MEDICINE LIST ── */}
      <div className="app-card">
        <div className="app-card-head">💊 My Medicine Schedule</div>
        <div className="app-card-body">
          {meds.length === 0 ? (
            <div className="insight-empty">No medicines added yet. Add your first medicine below.</div>
          ) : meds.map(m => (
            <div className="med-item" key={m.id} style={{ flexDirection: "column", alignItems: "stretch", gap: 8, padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Toggle checked={!!chk[m.id]} onChange={() => toggle(m.id)} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                    <div className="med-name" style={{ textDecoration: chk[m.id] ? "line-through" : "none", opacity: chk[m.id] ? 0.6 : 1 }}>{m.name}</div>
                    {m.category && (
                      <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 7px", borderRadius: 99, background: (CATEGORY_COLORS[m.category] || "#6b7280") + "22", color: CATEGORY_COLORS[m.category] || "#6b7280", border: `1px solid ${CATEGORY_COLORS[m.category] || "#6b7280"}33` }}>
                        {m.category}
                      </span>
                    )}
                  </div>
                  <div className="med-time">🕐 {m.time}</div>
                  {m.notes && <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>📝 {m.notes}</div>}
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <div className={`med-badge${chk[m.id] ? " taken" : ""}`}>{chk[m.id] ? "✓ Taken" : "Pending"}</div>
                  <button
                    onClick={() => toggleRefill(m.id)}
                    title="Flag for refill"
                    style={{ background: refill[m.id] ? "#fff7ed" : "var(--pale)", border: `1px solid ${refill[m.id] ? "#ea580c" : "var(--border)"}`, borderRadius: 8, padding: "4px 7px", cursor: "pointer", fontSize: 12 }}
                  >🔔</button>
                  <button
                    onClick={() => removeMed(m.id)}
                    title="Remove medicine"
                    style={{ background: "#fee2e2", border: "none", borderRadius: 8, padding: "4px 8px", cursor: "pointer", fontSize: 12 }}
                  >✕</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── ADD MEDICINE ── */}
      <div className="app-card">
        <div className="app-card-head">➕ Add a New Medicine</div>
        <div className="app-card-body">
          {!adding ? (
            <button className="submit-btn" onClick={() => setAdding(true)} style={{ background: "var(--mid)" }}>
              + Add Medicine to My List
            </button>
          ) : (
            <>
              <div className="fg" style={{ marginBottom: 10 }}>
                <label className="flbl">💊 Medicine Name & Dosage *</label>
                <input className="finput" placeholder="e.g. Paracetamol 500mg" value={newMed.name}
                  onChange={e => setNewMed({ ...newMed, name: e.target.value })} />
              </div>
              <div className="fg" style={{ marginBottom: 10 }}>
                <label className="flbl">🕐 When to Take *</label>
                <input className="finput" placeholder="e.g. 9:00 PM · after dinner" value={newMed.time}
                  onChange={e => setNewMed({ ...newMed, time: e.target.value })} />
              </div>
              <div className="fg" style={{ marginBottom: 10 }}>
                <label className="flbl">📝 Notes (optional)</label>
                <input className="finput" placeholder="e.g. Take with full glass of water" value={newMed.notes}
                  onChange={e => setNewMed({ ...newMed, notes: e.target.value })} />
              </div>
              <div className="fg" style={{ marginBottom: 12 }}>
                <label className="flbl">🏷️ Category</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setNewMed({ ...newMed, category: cat })}
                      style={{ padding: "5px 12px", borderRadius: 99, fontSize: 11, fontWeight: 700, cursor: "pointer", border: `1px solid ${newMed.category === cat ? CATEGORY_COLORS[cat] : "var(--border)"}`, background: newMed.category === cat ? (CATEGORY_COLORS[cat] + "22") : "var(--pale)", color: newMed.category === cat ? CATEGORY_COLORS[cat] : "var(--muted)" }}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="submit-btn" onClick={addMed} style={{ flex: 2 }}>
                  ✅ Save Medicine
                </button>
                <button onClick={() => { setAdding(false); setNewMed({ name: "", time: "", notes: "", category: "General" }); }}
                  style={{ flex: 1, padding: 12, borderRadius: 13, background: "var(--pale)", color: "var(--muted)", border: "1px solid var(--border)", fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

function SOS({ showToast }) {
  return (
    <div className="app-body">
      <div className="app-card">
        <div className="app-card-head">🆘 Emergency SOS</div>
        <div className="app-card-body">
          <div className="sos-section">
            <div className="sos-ring" onClick={() => showToast("🚨 Emergency alert sent to all contacts!")}>
              <button className="sos-btn">
                <span style={{ fontSize: 26 }}>🚨</span>SOS
              </button>
            </div>
            <p className="sos-hint">Press the SOS button to instantly alert caregivers and emergency services.</p>
          </div>
          <div className="sec-lbl" style={{ marginTop: 20 }}>Emergency Contacts</div>
          {CONTACTS.map((c, i) => (
            <div className="contact-card" key={i}>
              <div className="cav">{c.initials}</div>
              <div className="cinfo">
                <div className="cname">{c.name}</div>
                <div className="crole">{c.role}</div>
              </div>
              <button className={`call-btn${c.red ? " red-c" : ""}`} onClick={() => showToast(`📞 Calling ${c.name}…`)}>
                📞
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Passive distress note */}
      <div className="app-card">
        <div className="app-card-head">🔍 Passive Distress Monitor</div>
        <div className="app-card-body" style={{ fontSize:13, color:"var(--muted)", lineHeight:1.8 }}>
          <div style={{ padding:"9px 11px", borderRadius:10, background:"var(--green-bg)", border:"1px solid rgba(22,163,74,0.2)", fontSize:12.5 }}>
            ✅ <strong style={{ color:"var(--green)" }}>No distress detected.</strong> Activity logged within last 2 hours. System is monitoring for unusual inactivity, sudden vital changes, or missed check-ins.
          </div>
          <p style={{ marginTop:10, fontSize:11.5 }}>If no activity is detected for over 3 hours, an automatic alert will be sent to the primary caregiver.</p>
        </div>
      </div>
    </div>
  );
}

function PortfolioPage() {
  const [showFull, setShowFull] = useState(false);

  if (showFull) {
    return (
      <div className="app-body">
        <div style={{ background:"linear-gradient(135deg,#062922,#0e5046)", borderRadius:18, padding:"32px 24px", color:"#fff", textAlign:"center", marginBottom:14, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:"-40%", right:"-20%", width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
          <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(255,255,255,0.12)", border:"3px solid rgba(46,196,182,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, margin:"0 auto 14px", position:"relative", zIndex:1 }}>
            👩‍🎓
            <div style={{ position:"absolute", bottom:2, right:2, width:16, height:16, borderRadius:"50%", background:"#16a34a", border:"2.5px solid #fff" }} />
          </div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:30, letterSpacing:"-0.2px", position:"relative", zIndex:1 }}>Pranshi Gupta</div>
          <div style={{ color:"#2ec4b6", fontSize:12, fontWeight:600, marginTop:5, position:"relative", zIndex:1 }}>B.Tech Computer Engineering · VIT University</div>
          <div style={{ display:"inline-block", marginTop:12, padding:"5px 18px", borderRadius:99, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", fontSize:12, fontWeight:700, position:"relative", zIndex:1 }}>Reg. No: 24BCE2268</div>
        </div>

        <div className="app-card">
          <div className="app-card-head">🪪 Student Details</div>
          <div className="app-card-body" style={{ fontSize:13, lineHeight:2.4, color:"var(--muted)" }}>
            <div><strong style={{ color:"#0d1f1c" }}>Name:</strong> Pranshi Gupta</div>
            <div><strong style={{ color:"#0d1f1c" }}>Registration No:</strong> 24BCE2268</div>
            <div><strong style={{ color:"#0d1f1c" }}>Institution:</strong> VIT University</div>
            <div><strong style={{ color:"#0d1f1c" }}>Programme:</strong> B.Tech Computer Engineering</div>
          </div>
        </div>

        <div className="app-card">
          <div className="app-card-head">📄 Project Details</div>
          <div className="app-card-body" style={{ fontSize:13, lineHeight:2.4, color:"var(--muted)" }}>
            <div><strong style={{ color:"#0d1f1c" }}>Project:</strong> ElderCare Connect</div>
            <div><strong style={{ color:"#0d1f1c" }}>Stack:</strong> React JS, HTML5, CSS3, JavaScript</div>
            <div><strong style={{ color:"#0d1f1c" }}>Purpose:</strong> Real-time health monitoring for elderly</div>
          </div>
        </div>

        <div style={{ display:"flex", gap:10, marginTop:4 }}>
          <button onClick={() => setShowFull(false)} style={{ flex:1, padding:12, borderRadius:13, background:"var(--pale)", color:"var(--mid)", border:"1px solid var(--border)", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" }}>← Back</button>
          <button onClick={() => window.open("/portfolio.html","_blank")} style={{ flex:1, padding:12, borderRadius:13, background:"var(--mid)", color:"#fff", border:"none", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" }}>🌐 Full Portfolio ↗</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-body">
      <div className="port-hero-card">
        <div className="port-av">👩‍🎓<div className="port-dot" /></div>
        <div className="port-name">Pranshi Gupta</div>
        <div className="port-sub">B.Tech Computer Engineering · VIT University</div>
        <div className="port-reg">Reg. No: 24BCE2268</div>
        <div className="port-chips">
          {["React JS","HTML5","CSS3","JavaScript","Hooks","UI/UX"].map(s => (
            <span className="port-chip" key={s}>{s}</span>
          ))}
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">🔗 Portfolio</div>
        <div className="app-card-body" style={{ padding:"12px 14px" }}>
          <div onClick={() => window.open("/portfolio.html","_blank")} className="portfolio-hyperlink plink-web" style={{ cursor:"pointer" }}>
            <span className="phl-icon">🌐</span>
            <span className="phl-text">
              <span className="phl-label">Pranshi Gupta — Portfolio</span>
              <span className="phl-sub">24BCE2268 · Opens portfolio.html ↗</span>
            </span>
            <span className="phl-arrow">↗</span>
          </div>
          <div onClick={() => setShowFull(true)} className="portfolio-hyperlink plink-web" style={{ cursor:"pointer", marginTop:8 }}>
            <span className="phl-icon">📋</span>
            <span className="phl-text">
              <span className="phl-label">View Details In-App</span>
              <span className="phl-sub">Name, registration, project info →</span>
            </span>
            <span className="phl-arrow">↗</span>
          </div>
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">📄 Project Details</div>
        <div className="app-card-body" style={{ fontSize:13, lineHeight:2.2, color:"var(--muted)" }}>
          <div><strong style={{ color:"#0d1f1c" }}>Project:</strong> ElderCare Connect</div>
          <div><strong style={{ color:"#0d1f1c" }}>Stack:</strong> React JS, HTML5, CSS3, JavaScript</div>
          <div><strong style={{ color:"#0d1f1c" }}>Purpose:</strong> Real-time health monitoring for elderly</div>
          <div><strong style={{ color:"#0d1f1c" }}>Institution:</strong> VIT University</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BEHAVIOUR TRACKING
// ─────────────────────────────────────────────────────────────────────────────

const HABIT_META = {
  walk:  { icon:"🚶", label:"Daily Walk",       color:"#2ec4b6" },
  water: { icon:"💧", label:"Water Intake",     color:"#3b82f6" },
  sleep: { icon:"😴", label:"Sleep ≥ 7h",       color:"#7c3aed" },
  diet:  { icon:"🥗", label:"Balanced Diet",    color:"#16a34a" },
  meds:  { icon:"💊", label:"Medication Taken", color:"#d4a017" },
};

function BehaviourTracking() {
  const todayIdx   = new Date().getDay();
  const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const [habits, setHabits] = useState({
    walk:  [true,  true,  false, true,  true,  false, false],
    water: [true,  false, true,  true,  false, true,  false],
    sleep: [true,  true,  true,  false, true,  true,  false],
    diet:  [false, true,  true,  true,  false, false, false],
    meds:  [true,  true,  true,  true,  true,  false, false],
  });

  const [log, setLog] = useState([
    { time:"08:12 AM", text:"Morning walk completed — 25 min",       type:"good"  },
    { time:"09:30 AM", text:"Medication taken on time",              type:"good"  },
    { time:"01:45 PM", text:"Skipped afternoon water reminder",      type:"warn"  },
    { time:"03:00 PM", text:"Unusual inactivity detected (2h gap)",  type:"alert" },
    { time:"07:10 PM", text:"Dinner completed — balanced meal",      type:"good"  },
  ]);
  const [newEntry, setNewEntry] = useState("");

  const toggleHabit = (key, idx) =>
    setHabits(prev => { const a=[...prev[key]]; a[idx]=!a[idx]; return {...prev,[key]:a}; });

  const addLog = () => {
    if (!newEntry.trim()) return;
    const t = new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"});
    setLog(prev => [{time:t, text:newEntry.trim(), type:"good"}, ...prev]);
    setNewEntry("");
  };

  const streak  = arr => { let s=0; for(let i=arr.length-2;i>=0;i--){if(arr[i])s++;else break;} return s; };
  const weekPct = Math.round(Object.values(habits).flatMap(a=>a.slice(0,6)).filter(Boolean).length / (Object.keys(habits).length*6) * 100);

  // Passive Distress Detection
  const passiveAlert = passiveDistressCheck(log);

  return (
    <div className="app-body">

      <div className="app-card">
        <div className="app-card-head">🧬 Weekly Behaviour Score</div>
        <div className="app-card-body">
          <div className="score-wrap">
            <div className="score-top"><div className="score-lbl">Habit Consistency This Week</div><div className="score-num">{weekPct}%</div></div>
            <div className="score-track"><div className={`score-fill${weekPct<50?" s-low":weekPct<75?" s-mid":""}`} style={{width:`${weekPct}%`}} /></div>
            <span className={`score-badge ${weekPct>=75?"sb-GOOD":weekPct>=50?"sb-MODERATE":"sb-CRITICAL"}`}>
              {weekPct>=75?"✓ Excellent Consistency":weekPct>=50?"⚠ Needs Improvement":"🚨 Poor Adherence"}
            </span>
          </div>
        </div>
      </div>

      {/* Passive Distress Detection Card */}
      <div className="app-card">
        <div className="app-card-head">🔍 Passive Distress Detection</div>
        <div className="app-card-body">
          <div style={{ padding:"10px 12px", borderRadius:11, background: passiveAlert.level==="ok" ? "var(--green-bg)" : "#fff7ed", border:`1px solid ${passiveAlert.level==="ok"?"rgba(22,163,74,0.2)":"rgba(234,88,12,0.2)"}`, fontSize:12.5, marginBottom:10 }}>
            <span style={{ fontWeight:700, color: passiveAlert.level==="ok" ? "var(--green)" : "var(--orange)" }}>
              {passiveAlert.level==="ok" ? "✅" : "⚠️"} {passiveAlert.text}
            </span>
          </div>
          <div style={{ fontSize:11.5, color:"var(--muted)", lineHeight:1.7 }}>
            The system continuously monitors your activity log for unusual gaps (&gt; 2 hrs), sudden behaviour changes, and missed check-ins — even without manual input.
          </div>
          {log.some(l => l.type === "alert") && (
            <div style={{ marginTop:10, padding:"8px 11px", borderRadius:9, background:"#fef2f2", border:"1px solid rgba(220,38,38,0.2)", fontSize:12, color:"#dc2626" }}>
              🚨 <strong>Distress signal detected:</strong> Unusual inactivity gap found in today's log. Caregiver notified.
            </div>
          )}
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">📅 7-Day Habit Tracker</div>
        <div className="app-card-body" style={{overflowX:"auto"}}>
          <div style={{display:"flex",marginBottom:8,paddingLeft:112}}>
            {DAY_LABELS.map((d,i)=><div key={i} style={{width:30,textAlign:"center",fontSize:9,fontWeight:700,flexShrink:0,color:i===todayIdx?"var(--bright)":"var(--muted)"}}>{d}</div>)}
          </div>
          {Object.entries(HABIT_META).map(([key,meta])=>(
            <div key={key} style={{display:"flex",alignItems:"center",marginBottom:9}}>
              <div style={{width:112,display:"flex",alignItems:"center",gap:7,flexShrink:0}}>
                <span style={{fontSize:17}}>{meta.icon}</span>
                <div>
                  <div style={{fontSize:10.5,fontWeight:700,color:"var(--text)",lineHeight:1.2}}>{meta.label}</div>
                  <div style={{fontSize:8.5,color:"var(--muted)"}}>🔥 {streak(habits[key])}d streak</div>
                </div>
              </div>
              <div style={{display:"flex",gap:4}}>
                {habits[key].map((done,i)=>(
                  <div key={i} onClick={()=>toggleHabit(key,i)}
                    style={{width:30,height:30,borderRadius:8,cursor:"pointer",flexShrink:0,
                      background:done?meta.color:"rgba(0,0,0,0.05)",
                      border:`1.5px solid ${done?meta.color:"var(--border)"}`,
                      display:"flex",alignItems:"center",justifyContent:"center",
                      fontSize:13,color:"#fff",fontWeight:700,
                      opacity:i>todayIdx?0.3:1,transition:"all 0.18s"}}>
                    {done?"✓":""}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div style={{fontSize:10,color:"var(--muted)",marginTop:4}}>Tap any cell to toggle. Faded = future days.</div>
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">📋 Today's Activity Log</div>
        <div className="app-card-body">
          <div style={{display:"flex",gap:8,marginBottom:13}}>
            <input className="finput" placeholder="Log an activity…" value={newEntry}
              onChange={e=>setNewEntry(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addLog()}
              style={{flex:1,fontSize:12,padding:"8px 11px"}} />
            <button onClick={addLog} style={{padding:"8px 14px",borderRadius:11,background:"var(--mid)",color:"#fff",border:"none",fontWeight:700,fontSize:12,cursor:"pointer"}}>+ Add</button>
          </div>
          {log.map((l,i)=>(
            <div key={i} style={{display:"flex",gap:10,padding:"9px 12px",borderRadius:11,marginBottom:7,background:"var(--pale)",
              borderLeft:`3px solid ${l.type==="good"?"#16a34a":l.type==="warn"?"#f59e0b":"#dc2626"}`}}>
              <span style={{fontSize:15,flexShrink:0}}>{l.type==="good"?"✅":l.type==="warn"?"⚠️":"🚨"}</span>
              <div>
                <div style={{fontSize:12.5,fontWeight:600,color:"var(--text)"}}>{l.text}</div>
                <div style={{fontSize:10,color:"var(--muted)",marginTop:2}}>🕐 {l.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="app-card">
        <div className="app-card-head">📈 Behaviour Patterns</div>
        <div className="app-card-body">
          {[
            {label:"Best Day",         value:"Wednesday",           icon:"🏆", color:"#16a34a"},
            {label:"Weakest Habit",    value:"Balanced Diet",       icon:"⚠️", color:"#f59e0b"},
            {label:"Longest Streak",   value:"Medication — 5 days", icon:"🔥", color:"#dc2626"},
            {label:"Week Improvement", value:"+12% vs last week",   icon:"📈", color:"#2ec4b6"},
          ].map(p=>(
            <div key={p.label} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",borderRadius:12,background:"var(--pale)",border:"1px solid var(--border)",marginBottom:9}}>
              <span style={{fontSize:20}}>{p.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:9.5,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.9px",color:"var(--muted)"}}>{p.label}</div>
                <div style={{fontSize:13.5,fontWeight:700,color:p.color,marginTop:2}}>{p.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// COGNITIVE DETECTION
// ─────────────────────────────────────────────────────────────────────────────

const COG_TESTS = [
  {id:"memory",      icon:"🧩", label:"Word Memory",      desc:"Memorise 5 words shown for 5 seconds, then recall them."},
  {id:"reaction",    icon:"⚡", label:"Reaction Time",    desc:"Tap the green box as fast as you can."},
  {id:"orientation", icon:"🗓️", label:"Time Orientation", desc:"Answer 4 questions about today's date and season."},
  {id:"attention",   icon:"🔢", label:"Digit Span",       desc:"Memorise a 7-digit sequence, then type it in reverse."},
];
const WORD_BANK = ["Apple","River","Chair","Sunset","Pencil","Cloud","Music","Garden","Bridge","Candle","Eagle","Stone"];

function CognitiveDetection() {
  const [activeTest, setActiveTest] = useState(null);
  const [scores,     setScores]     = useState({memory:null,reaction:null,orientation:null,attention:null});
  const saveScore = (id,val) => setScores(s=>({...s,[id]:val}));

  const [memPhase, setMemPhase] = useState("idle");
  const [memWords, setMemWords] = useState([]);
  const [memInput, setMemInput] = useState("");
  const [memScore, setMemScore] = useState(null);

  const startMemory = () => {
    const words=[...WORD_BANK].sort(()=>Math.random()-0.5).slice(0,5);
    setMemWords(words); setMemPhase("show"); setMemInput(""); setMemScore(null);
    setTimeout(()=>setMemPhase("recall"),5000);
  };
  const submitMemory = () => {
    const got=memInput.split(",").map(w=>w.trim().toLowerCase());
    const n=memWords.filter(w=>got.includes(w.toLowerCase())).length;
    const sc=Math.round((n/memWords.length)*100);
    setMemScore(sc); setMemPhase("result"); saveScore("memory",sc);
  };

  const [reactPhase, setReactPhase] = useState("idle");
  const [reactStart, setReactStart] = useState(null);
  const [reactMs,    setReactMs]    = useState(null);
  const reactTimer = useRef(null);

  const startReaction = () => {
    setReactPhase("wait"); setReactMs(null);
    reactTimer.current=setTimeout(()=>{setReactPhase("go");setReactStart(Date.now());},2000+Math.random()*3000);
  };
  const tapReact = () => {
    if(reactPhase==="wait"){clearTimeout(reactTimer.current);setReactPhase("idle");return;}
    if(reactPhase==="go"){const ms=Date.now()-reactStart;setReactMs(ms);setReactPhase("done");saveScore("reaction",ms<300?100:ms<500?80:ms<700?60:ms<1000?40:20);}
  };

  const now2   = new Date();
  const DAYS   = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
  const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
  const seasonOf = m => m>=2&&m<=5?"summer":m>=6&&m<=8?"monsoon":m>=9&&m<=10?"autumn":"winter";
  const ORI_QS = [
    {id:"day",   q:"What day of the week is it?", correct:DAYS[now2.getDay()]},
    {id:"month", q:"What month are we in?",       correct:MONTHS[now2.getMonth()]},
    {id:"year",  q:"What year is it?",            correct:String(now2.getFullYear())},
    {id:"season",q:"What season is it? (India)",  correct:seasonOf(now2.getMonth())},
  ];
  const [oriAns,  setOriAns]  = useState({});
  const [oriDone, setOriDone] = useState(false);
  const submitOri = () => {
    const n=ORI_QS.filter(q=>(oriAns[q.id]||"").toLowerCase().trim()===q.correct).length;
    setOriDone(true); saveScore("orientation",Math.round((n/ORI_QS.length)*100));
  };

  const [attPhase, setAttPhase] = useState("idle");
  const [attSeq,   setAttSeq]   = useState([]);
  const [attInput, setAttInput] = useState("");
  const [attScore, setAttScore] = useState(null);
  const startAtt = () => {
    const seq=Array.from({length:7},()=>Math.floor(Math.random()*9)+1);
    setAttSeq(seq); setAttInput(""); setAttScore(null); setAttPhase("show");
    setTimeout(()=>setAttPhase("recall"),4000);
  };
  const submitAtt = () => {
    const entered=attInput.replace(/\s/g,"").split("").map(Number);
    const reversed=[...attSeq].reverse();
    const n=reversed.filter((v,i)=>entered[i]===v).length;
    const sc=Math.round((n/attSeq.length)*100);
    setAttScore(sc); setAttPhase("result"); saveScore("attention",sc);
  };

  const filled  = Object.values(scores).filter(v=>v!==null);
  const overall = filled.length ? Math.round(filled.reduce((a,b)=>a+b,0)/filled.length) : null;
  const cogColor = v => v>=75?"var(--green)":v>=50?"#f59e0b":"var(--red)";

  return (
    <div className="app-body">

      <div className="app-card">
        <div className="app-card-head">🧠 Cognitive Health Index</div>
        <div className="app-card-body">
          {overall===null
            ? <div className="insight-empty"><span className="insight-icon">🧩</span>Complete the tests below to generate your cognitive score.</div>
            : <div className="score-wrap" style={{marginBottom:14}}>
                <div className="score-top"><div className="score-lbl">Overall Cognitive Index</div><div className="score-num">{overall}/100</div></div>
                <div className="score-track"><div className={`score-fill${overall<50?" s-low":overall<75?" s-mid":""}`} style={{width:`${overall}%`}} /></div>
                <span className={`score-badge ${overall>=75?"sb-GOOD":overall>=50?"sb-MODERATE":"sb-CRITICAL"}`}>
                  {overall>=75?"✓ Normal Cognition":overall>=50?"⚠ Mild Concern":"🚨 Seek Medical Advice"}
                </span>
              </div>
          }
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:overall!==null?0:0}}>
            {COG_TESTS.map(t=>(
              <div key={t.id} style={{background:"var(--pale)",borderRadius:12,padding:"10px 12px",border:"1px solid var(--border)"}}>
                <div style={{fontSize:18,marginBottom:3}}>{t.icon}</div>
                <div style={{fontSize:10.5,fontWeight:700,color:"var(--text)"}}>{t.label}</div>
                <div style={{fontSize:17,fontWeight:800,marginTop:3,color:scores[t.id]!==null?cogColor(scores[t.id]):"var(--muted)"}}>
                  {scores[t.id]!==null?`${scores[t.id]}%`:"—"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {!activeTest && (
        <div className="app-card">
          <div className="app-card-head">🎯 Select a Test</div>
          <div className="app-card-body">
            {COG_TESTS.map(t=>(
              <div key={t.id} onClick={()=>{setActiveTest(t.id);setMemPhase("idle");setReactPhase("idle");setOriAns({});setOriDone(false);setAttPhase("idle");}}
                style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",borderRadius:13,background:"var(--pale)",border:"1px solid var(--border)",marginBottom:10,cursor:"pointer"}}
                onMouseEnter={e=>e.currentTarget.style.background="#fff"}
                onMouseLeave={e=>e.currentTarget.style.background="var(--pale)"}>
                <span style={{fontSize:24}}>{t.icon}</span>
                <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13}}>{t.label}</div><div style={{fontSize:11,color:"var(--muted)"}}>{t.desc}</div></div>
                <span style={{fontSize:18,color:scores[t.id]!==null?"var(--green)":"var(--bright)"}}>{scores[t.id]!==null?"✓":"→"}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTest==="memory" && (
        <div className="app-card">
          <div className="app-card-head">🧩 Word Memory Test</div>
          <div className="app-card-body">
            {memPhase==="idle" && <><p style={{fontSize:13,color:"var(--muted)",lineHeight:1.7,marginBottom:16}}>5 words appear for <strong>5 seconds</strong>. Memorise, then type separated by commas.</p><button className="submit-btn" onClick={startMemory}>▶ Start Test</button></>}
            {memPhase==="show" && <div style={{textAlign:"center",padding:"16px 0"}}>
              <div style={{fontSize:12,color:"var(--muted)",marginBottom:14}}>Memorise these words…</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
                {memWords.map((w,i)=><div key={i} style={{padding:"9px 18px",borderRadius:12,background:"var(--mid)",color:"#fff",fontSize:15,fontWeight:700}}>{w}</div>)}
              </div>
              <div style={{marginTop:14,fontSize:12,color:"var(--muted)"}}>⏳ Disappearing in 5 seconds…</div>
            </div>}
            {memPhase==="recall" && <><p style={{fontSize:13,color:"var(--muted)",marginBottom:12}}>Type the words you remember, separated by commas:</p><input className="finput" placeholder="e.g. Apple, River, Chair…" value={memInput} onChange={e=>setMemInput(e.target.value)} style={{marginBottom:12}} /><button className="submit-btn" onClick={submitMemory}>Submit →</button></>}
            {memPhase==="result" && <div style={{textAlign:"center"}}>
              <div style={{fontSize:40,margin:"8px 0"}}>{memScore>=80?"🎉":memScore>=60?"👍":"😟"}</div>
              <div style={{fontSize:30,fontWeight:800,color:cogColor(memScore)}}>{memScore}%</div>
              <div style={{fontSize:12,color:"var(--muted)",margin:"8px 0 14px"}}>Words were: <strong>{memWords.join(", ")}</strong></div>
              <button className="submit-btn" onClick={()=>{setMemPhase("idle");setActiveTest(null);}}>← Back to Tests</button>
            </div>}
          </div>
        </div>
      )}

      {activeTest==="reaction" && (
        <div className="app-card">
          <div className="app-card-head">⚡ Reaction Time Test</div>
          <div className="app-card-body">
            {reactPhase==="idle" && <><p style={{fontSize:13,color:"var(--muted)",lineHeight:1.7,marginBottom:16}}>When the box turns <strong style={{color:"var(--green)"}}>green</strong>, tap it instantly!</p><button className="submit-btn" onClick={startReaction}>▶ Start Test</button></>}
            {(reactPhase==="wait"||reactPhase==="go") && (
              <div onClick={tapReact} style={{width:"100%",height:140,borderRadius:18,cursor:"pointer",userSelect:"none",
                background:reactPhase==="go"?"#16a34a":"#e5e7eb",display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:16,fontWeight:700,transition:"background 0.08s",color:reactPhase==="go"?"#fff":"var(--muted)"}}>
                {reactPhase==="wait"?"⏳ Wait for green…":"TAP NOW! 👆"}
              </div>
            )}
            {reactPhase==="done" && <div style={{textAlign:"center"}}>
              <div style={{fontSize:40,margin:"8px 0"}}>{reactMs<400?"🚀":reactMs<700?"👍":"🐢"}</div>
              <div style={{fontSize:30,fontWeight:800,color:reactMs<400?"var(--green)":reactMs<700?"#f59e0b":"var(--red)"}}>{reactMs} ms</div>
              <div style={{fontSize:12,color:"var(--muted)",margin:"8px 0 14px"}}>{reactMs<300?"Excellent reflexes!":reactMs<500?"Good reaction time.":reactMs<700?"Average — normal for age.":"Slow — consider follow-up."}</div>
              <div style={{display:"flex",gap:8}}>
                <button className="submit-btn" style={{flex:1}} onClick={startReaction}>Try Again</button>
                <button className="submit-btn" style={{flex:1,background:"var(--bright)",color:"var(--deep)"}} onClick={()=>setActiveTest(null)}>← Back</button>
              </div>
            </div>}
          </div>
        </div>
      )}

      {activeTest==="orientation" && (
        <div className="app-card">
          <div className="app-card-head">🗓️ Time Orientation Test</div>
          <div className="app-card-body">
            {!oriDone ? <>
              {ORI_QS.map(q=><div key={q.id} style={{marginBottom:14}}><label className="flbl">{q.q}</label><input className="finput" value={oriAns[q.id]||""} onChange={e=>setOriAns(a=>({...a,[q.id]:e.target.value}))} placeholder="Type your answer…" style={{marginTop:5}} /></div>)}
              <button className="submit-btn" onClick={submitOri}>Submit Answers →</button>
            </> : <>
              {ORI_QS.map(q=>{const ok=(oriAns[q.id]||"").toLowerCase().trim()===q.correct;return(
                <div key={q.id} style={{padding:"10px 12px",borderRadius:11,marginBottom:9,background:ok?"var(--green-bg)":"var(--red-bg)",border:`1px solid ${ok?"rgba(22,163,74,0.2)":"rgba(220,38,38,0.2)"}`}}>
                  <div style={{fontSize:11,fontWeight:700,color:ok?"var(--green)":"var(--red)"}}>{ok?"✓ Correct":"✗ Incorrect"}</div>
                  <div style={{fontSize:12,color:"var(--text)",marginTop:2}}>{q.q}</div>
                  <div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>Correct: <strong>{q.correct}</strong>{!ok&&` · You said: "${oriAns[q.id]||"—"}"`}</div>
                </div>);})}
              <div style={{textAlign:"center",fontSize:26,fontWeight:800,color:cogColor(scores.orientation),margin:"8px 0 14px"}}>{scores.orientation}%</div>
              <button className="submit-btn" onClick={()=>{setOriAns({});setOriDone(false);setActiveTest(null);}}>← Back to Tests</button>
            </>}
          </div>
        </div>
      )}

      {activeTest==="attention" && (
        <div className="app-card">
          <div className="app-card-head">🔢 Digit Span Test</div>
          <div className="app-card-body">
            {attPhase==="idle" && <><p style={{fontSize:13,color:"var(--muted)",lineHeight:1.7,marginBottom:16}}>A 7-digit sequence shows for <strong>4 seconds</strong>. Then type it in <strong>reverse order</strong>.</p><button className="submit-btn" onClick={startAtt}>▶ Start Test</button></>}
            {attPhase==="show" && <div style={{textAlign:"center",padding:"16px 0"}}>
              <div style={{fontSize:12,color:"var(--muted)",marginBottom:12}}>Memorise this sequence…</div>
              <div style={{display:"flex",gap:7,justifyContent:"center"}}>
                {attSeq.map((n,i)=><div key={i} style={{width:34,height:40,borderRadius:10,background:"var(--mid)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,fontWeight:800}}>{n}</div>)}
              </div>
              <div style={{marginTop:14,fontSize:12,color:"var(--muted)"}}>⏳ 4 seconds…</div>
            </div>}
            {attPhase==="recall" && <><p style={{fontSize:13,color:"var(--muted)",marginBottom:12}}>Type the digits in <strong>reverse</strong> order (no spaces):</p><input className="finput" placeholder="e.g. 4927163" value={attInput} onChange={e=>setAttInput(e.target.value)} style={{marginBottom:12}} /><button className="submit-btn" onClick={submitAtt}>Submit →</button></>}
            {attPhase==="result" && <div style={{textAlign:"center"}}>
              <div style={{fontSize:40,margin:"8px 0"}}>{attScore>=80?"🎉":attScore>=50?"👍":"😟"}</div>
              <div style={{fontSize:30,fontWeight:800,color:cogColor(attScore)}}>{attScore}%</div>
              <div style={{fontSize:12,color:"var(--muted)",margin:"8px 0"}}>Sequence: <strong>{attSeq.join(" ")}</strong> → Reversed: <strong>{[...attSeq].reverse().join(" ")}</strong></div>
              <button className="submit-btn" style={{marginTop:10}} onClick={()=>{setAttPhase("idle");setActiveTest(null);}}>← Back to Tests</button>
            </div>}
          </div>
        </div>
      )}

    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPLAINABLE REASONING
// ─────────────────────────────────────────────────────────────────────────────

function ExplainableReasoning({ vitals, result }) {
  const has = vitals !== null && result !== null;
  const [expanded, setExpanded] = useState({});
  const toggle = id => setExpanded(e=>({...e,[id]:!e[id]}));
  const sColor = s => s==="good"?"#16a34a":s==="warn"?"#f59e0b":"#dc2626";
  const sBg    = s => s==="good"?"#f0fdf4":s==="warn"?"#fff7ed":"#fef2f2";

  const chains = has ? [
    (()=>{
      const st=vitals.sys>=140||vitals.dia>=90?"warn":vitals.sys<100?"warn":"good";
      // Cause–Effect for BP chain
      const ceChain = causeEffectChains(vitals).find(c => c.effect.includes("blood pressure"));
      return {id:"bp",icon:"🩸",title:"Blood Pressure Analysis",status:st,
        input:`Systolic ${vitals.sys} / Diastolic ${vitals.dia} mmHg`,
        steps:[
          {pass:true,           label:"Normal range",        detail:"Acceptable: 90–139 systolic, 60–89 diastolic mmHg"},
          {pass:vitals.sys<140, label:"Systolic check",      detail:vitals.sys>=140?`${vitals.sys} ≥ 140 → Hypertension Stage 1`:`${vitals.sys} — within range`},
          {pass:vitals.dia<90,  label:"Diastolic check",     detail:vitals.dia>=90?`${vitals.dia} ≥ 90 → Elevated diastolic`:`${vitals.dia} — within range`},
          {pass:st==="good",    label:"Risk classification", detail:st==="good"?"NORMAL — continue healthy habits":(vitals.sys>=140||vitals.dia>=90)?"HIGH RISK — intervention recommended":"LOW BP — hypotension risk"},
        ],
        causeEffect: ceChain || null,
        rec:vitals.sys>=140||vitals.dia>=90?"Reduce sodium, manage stress, and consult your doctor.":vitals.sys<100?"Stay hydrated and avoid prolonged standing.":"Blood pressure is healthy — maintain lifestyle.",
      };
    })(),
    (()=>{
      const st=vitals.sugar>180||vitals.sugar<70?"warn":vitals.sugar>130?"warn":"good";
      const ceChain = causeEffectChains(vitals).find(c => c.effect.includes("energy"));
      return {id:"sugar",icon:"🍬",title:"Blood Sugar Analysis",status:st,
        input:`Fasting: ${vitals.sugar} mg/dL`,
        steps:[
          {pass:true,              label:"Normal range",         detail:"Fasting normal: 70–130 mg/dL"},
          {pass:vitals.sugar>=70,  label:"Hypoglycaemia check",  detail:vitals.sugar<70?`${vitals.sugar} < 70 → Low blood sugar`:`${vitals.sugar} ≥ 70 — no hypoglycaemia`},
          {pass:vitals.sugar<=180, label:"Hyperglycaemia check", detail:vitals.sugar>180?`${vitals.sugar} > 180 → Hyperglycaemia`:vitals.sugar>130?`${vitals.sugar} > 130 → Pre-diabetic range`:"Within range"},
          {pass:st==="good",       label:"Risk classification",  detail:st==="good"?"NORMAL":"CONCERN — monitor closely"},
        ],
        causeEffect: ceChain || null,
        rec:vitals.sugar>180?"Avoid sweets and refined carbs. Consult a diabetologist.":vitals.sugar<70?"Take glucose immediately and eat a small meal.":vitals.sugar>130?"Limit sugar and white rice. Monitor daily.":"Blood sugar well-controlled — keep it up!",
      };
    })(),
    ...(vitals.hr?[(()=>{
      const st=vitals.hr<60||vitals.hr>100?"warn":"good";
      return {id:"hr",icon:"❤️",title:"Heart Rate Analysis",status:st,
        input:`${vitals.hr} bpm`,
        steps:[
          {pass:true,           label:"Normal range",      detail:"Resting: 60–100 bpm"},
          {pass:vitals.hr>=60,  label:"Bradycardia check", detail:vitals.hr<60?`${vitals.hr} < 60 → Bradycardia`:`${vitals.hr} ≥ 60 — no bradycardia`},
          {pass:vitals.hr<=100, label:"Tachycardia check", detail:vitals.hr>100?`${vitals.hr} > 100 → Tachycardia`:`${vitals.hr} ≤ 100 — no tachycardia`},
          {pass:st==="good",    label:"Clinical verdict",  detail:st==="good"?"Heart rate within healthy range.":"Abnormal — monitoring recommended."},
        ],
        causeEffect: null,
        rec:vitals.hr<60?"Rest, avoid exertion. Tell your doctor if persistent.":vitals.hr>100?"Reduce caffeine and stress. Seek advice if frequent.":"Heart rate normal — light daily exercise is beneficial.",
      };
    })()]:[]),
    (()=>{
      const mSt=["happy","calm"].includes(vitals.mood)?"good":"warn";
      const sSt=vitals.sleep<7?"warn":"good";
      const st=mSt==="warn"||sSt==="warn"?"warn":"good";
      const ceChain = causeEffectChains(vitals).find(c => c.cause.includes("Sleep") || c.cause.includes("Anxiety"));
      return {id:"wellness",icon:"🌿",title:"Mood · Sleep · Energy",status:st,
        input:`Mood: ${vitals.mood}, Sleep: ${vitals.sleep}h, Energy: ${vitals.energy}/10`,
        steps:[
          {pass:mSt==="good",     label:"Mood assessment",  detail:`"${vitals.mood}" → ${mSt==="good"?"Positive state":"Stress or fatigue signal"}`},
          {pass:vitals.sleep>=7,  label:"Sleep duration",   detail:vitals.sleep<6?`${vitals.sleep}h < 6h — sleep deficit`:vitals.sleep<7?`${vitals.sleep}h — slightly below optimal`:`${vitals.sleep}h — adequate`},
          {pass:vitals.energy>=6, label:"Energy level",     detail:`${vitals.energy}/10 — ${vitals.energy>=7?"good":vitals.energy>=4?"moderate":"low"}`},
          {pass:st==="good",      label:"Holistic verdict", detail:st==="good"?"Overall wellness positive.":"Rest and recovery strongly recommended."},
        ],
        causeEffect: ceChain || null,
        rec:vitals.mood==="anxious"?"Try breathing exercises. Limit screen time before bed.":vitals.mood==="tired"?"Rest and avoid overexertion today.":vitals.sleep<6?"Aim for 7–8 hours sleep tonight.":"Mental wellness looks positive — maintain the routine.",
      };
    })(),
    (()=>{
      const st=result.score>=80?"good":"warn";
      return {id:"score",icon:"📊",title:"Health Score Calculation",status:st,
        input:`${result.issues.length} issue(s) detected`,
        steps:[
          {pass:true,                     label:"Base score",      detail:"Starting: 100 / 100"},
          {pass:result.issues.length===0, label:"Issue deduction", detail:`${result.issues.length} issue(s) × 10 = −${result.issues.length*10} pts`},
          {pass:result.score>=80,         label:"Final score",     detail:`100 − ${result.issues.length*10} = ${result.score} / 100`},
          {pass:result.score>=80,         label:"Status mapping",  detail:result.score>=80?"≥ 80 → GOOD":result.score>=60?"60–79 → MODERATE":"< 60 → CRITICAL"},
        ],
        causeEffect: null,
        rec:result.score===100?"All vitals healthy — excellent!":result.score>=80?"Minor concerns. Monitor and follow tips.":result.score>=60?"Multiple issues. Consult your doctor.":"Critical flags found. Seek medical attention today.",
      };
    })(),
  ] : [];

  return (
    <div className="app-body">
      <div className="app-card">
        <div className="app-card-head">💡 Explainable AI Reasoning</div>
        <div className="app-card-body">
          {!has
            ? <div className="insight-empty"><span className="insight-icon">💡</span>Submit your daily check-in first. Every health decision will then be explained step-by-step.</div>
            : <p style={{fontSize:12.5,color:"var(--muted)",lineHeight:1.7}}>Every health verdict is broken into transparent reasoning steps — including cause–effect chains that explain <em>why</em> each issue occurred. Tap a card to expand.</p>
          }
        </div>
      </div>

      {chains.map(chain=>(
        <div className="app-card" key={chain.id}>
          <div className="app-card-head" onClick={()=>toggle(chain.id)} style={{cursor:"pointer",userSelect:"none",display:"flex",alignItems:"center",gap:7}}>
            <span>{chain.icon}</span>
            <span style={{flex:1}}>{chain.title}</span>
            <span style={{fontSize:10,background:sBg(chain.status),color:sColor(chain.status),padding:"2px 10px",borderRadius:99,fontWeight:700,textTransform:"uppercase"}}>{chain.status}</span>
            <span style={{fontSize:13,color:"var(--muted)",marginLeft:6}}>{expanded[chain.id]?"▲":"▼"}</span>
          </div>
          <div className="app-card-body" style={{paddingTop:0}}>
            <div style={{fontSize:11,color:"var(--muted)",padding:"8px 0 10px",borderBottom:"1px solid var(--border)"}}>
              📥 <strong>Input:</strong> {chain.input}
            </div>
            {expanded[chain.id] && (
              <div style={{marginTop:12}}>
                <div style={{fontSize:9.5,fontWeight:800,textTransform:"uppercase",letterSpacing:"1px",color:"var(--muted)",marginBottom:10}}>Reasoning Steps</div>
                {chain.steps.map((step,i)=>(
                  <div key={i} style={{display:"flex",gap:10,marginBottom:11,alignItems:"flex-start"}}>
                    <div style={{width:22,height:22,borderRadius:"50%",flexShrink:0,marginTop:1,
                      background:step.pass?"#f0fdf4":"#fef2f2",border:`1.5px solid ${step.pass?"#16a34a":"#dc2626"}`,
                      display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,
                      color:step.pass?"#16a34a":"#dc2626"}}>{step.pass?"✓":"✗"}</div>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:"var(--text)"}}>{step.label}</div>
                      <div style={{fontSize:11,color:"var(--muted)",marginTop:2,lineHeight:1.5}}>{step.detail}</div>
                    </div>
                  </div>
                ))}
                {/* Cause–Effect chain if available */}
                {chain.causeEffect && (
                  <div style={{marginTop:10}}>
                    <div style={{fontSize:9.5,fontWeight:800,textTransform:"uppercase",letterSpacing:"1px",color:"#0ea5e9",marginBottom:8}}>🔗 Cause–Effect Explanation</div>
                    <div style={{display:"flex",alignItems:"flex-start",gap:8,padding:"10px 12px",borderRadius:11,background:"#e0f4ff",border:"1px solid rgba(14,165,233,0.2)",marginBottom:8}}>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                          <span style={{fontSize:12,fontWeight:700,color:"#0c4a6e",background:"#bae6fd",padding:"2px 8px",borderRadius:6}}>{chain.causeEffect.cause}</span>
                          <span style={{fontSize:16,color:"#0ea5e9",fontWeight:800}}>{chain.causeEffect.arrow}</span>
                          <span style={{fontSize:12,fontWeight:700,color:"#dc2626",background:"#fecaca",padding:"2px 8px",borderRadius:6}}>{chain.causeEffect.effect}</span>
                        </div>
                        <div style={{fontSize:11,color:"#5a7a76",marginTop:6,lineHeight:1.6}}>{chain.causeEffect.why}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div style={{marginTop:10,padding:"10px 12px",borderRadius:11,background:sBg(chain.status),border:`1px solid ${sColor(chain.status)}28`}}>
              <div style={{fontSize:9.5,fontWeight:800,textTransform:"uppercase",letterSpacing:"1px",color:sColor(chain.status),marginBottom:4}}>📤 Recommendation</div>
              <div style={{fontSize:12.5,color:"var(--text)",lineHeight:1.65}}>{chain.rec}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AI HEALTH INTELLIGENCE (NEW MODULE)
// ─────────────────────────────────────────────────────────────────────────────

// Simulated past data for personalised baseline
const MOCK_HISTORY = [
  { sys:122, dia:80, sugar:98  },
  { sys:118, dia:78, sugar:102 },
  { sys:125, dia:82, sugar:95  },
  { sys:120, dia:79, sugar:100 },
  { sys:130, dia:84, sugar:110 },
  { sys:124, dia:81, sugar:97  },
  { sys:119, dia:77, sugar:99  },
];

function AIHealthIntelligence({ vitals, result }) {
  const has = vitals !== null && result !== null;
  const [activeSection, setActiveSection] = useState("baseline");

  const baseline    = has ? getBaselineComparison(vitals, MOCK_HISTORY) : null;
  const mfRisks     = has ? multiFactorRisk(vitals) : [];
  const predictions = has ? predictNextDay(vitals, result) : [];
  const ceChains    = has ? causeEffectChains(vitals) : [];
  const actions     = has ? actionableSuggestions(vitals, result) : [];

  const SECTIONS = [
    { id:"baseline",    icon:"📊", label:"Baseline"   },
    { id:"multifactor", icon:"🔗", label:"Multi-Risk" },
    { id:"predict",     icon:"🔮", label:"Predict"    },
    { id:"cause",       icon:"⚡", label:"Cause–Effect"},
    { id:"actions",     icon:"✅", label:"Actions"    },
    { id:"passive",     icon:"👁️", label:"Passive"    },
  ];

  const deltaColor = d => d > 5 ? "#dc2626" : d < -5 ? "#0ea5e9" : "#16a34a";
  const deltaIcon  = d => d > 5 ? "↑" : d < -5 ? "↓" : "→";

  return (
    <div className="app-body">
      <div className="app-card">
        <div className="app-card-head">🔮 AI Health Intelligence</div>
        <div className="app-card-body">
          {!has
            ? <div className="insight-empty"><span className="insight-icon">🔮</span>Submit your daily check-in to activate the AI Health Intelligence engine.</div>
            : <p style={{fontSize:12.5,color:"var(--muted)",lineHeight:1.7}}>Personalised, multi-factor health analysis with predictions and cause–effect explanations — powered by your own data.</p>
          }
        </div>
      </div>

      {/* Sub-section tabs */}
      {has && (
        <>
          <div style={{display:"flex",gap:6,overflowX:"auto",paddingBottom:4,marginBottom:2,scrollbarWidth:"none"}}>
            {SECTIONS.map(s=>(
              <button key={s.id} onClick={()=>setActiveSection(s.id)}
                style={{padding:"7px 12px",borderRadius:10,border:"1px solid var(--border)",background:activeSection===s.id?"var(--mid)":"#fff",color:activeSection===s.id?"#fff":"var(--muted)",fontFamily:"'Outfit',sans-serif",fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>
                {s.icon} {s.label}
              </button>
            ))}
          </div>

          {/* 1. Personalised Baseline */}
          {activeSection==="baseline" && (
            <div className="app-card">
              <div className="app-card-head">📊 Personalised Health Baseline</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Comparing your current vitals against your own 7-day average — not generic medical ranges.</p>
                {baseline && Object.entries(baseline).map(([key, val])=>(
                  <div key={key} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",borderRadius:12,background:"var(--pale)",border:"1px solid var(--border)",marginBottom:9}}>
                    <div style={{width:38,height:38,borderRadius:10,background:"rgba(14,80,70,0.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>
                      {key==="sys"?"🩸":key==="dia"?"💧":"🍬"}
                    </div>
                    <div style={{flex:1}}>
                      <div style={{fontSize:10,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.8px",color:"var(--muted)"}}>{key==="sys"?"Systolic BP":key==="dia"?"Diastolic BP":"Blood Sugar"}</div>
                      <div style={{display:"flex",gap:10,alignItems:"baseline",marginTop:3}}>
                        <span style={{fontSize:16,fontWeight:800,color:"var(--mid)"}}>{val.current}</span>
                        <span style={{fontSize:10,color:"var(--muted)"}}>vs avg {val.avg}</span>
                        <span style={{fontSize:13,fontWeight:700,color:deltaColor(val.delta)}}>{deltaIcon(val.delta)} {Math.abs(val.delta)}</span>
                      </div>
                    </div>
                    <div style={{fontSize:11,padding:"3px 10px",borderRadius:99,background:Math.abs(val.delta)>10?"#fef2f2":Math.abs(val.delta)>5?"#fff7ed":"#f0fdf4",color:Math.abs(val.delta)>10?"#dc2626":Math.abs(val.delta)>5?"#ea580c":"#16a34a",fontWeight:700}}>
                      {Math.abs(val.delta)>10?"Unusual":Math.abs(val.delta)>5?"Shifted":"Normal"}
                    </div>
                  </div>
                ))}
                <div style={{fontSize:11,color:"var(--muted)",marginTop:4,lineHeight:1.6}}>📌 Baseline built from your last 7 check-ins. Deviations above ±10 units are flagged for review.</div>
              </div>
            </div>
          )}

          {/* 2. Multi-Factor Risk */}
          {activeSection==="multifactor" && (
            <div className="app-card">
              <div className="app-card-head">🔗 Multi-Factor Health Analysis</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Detects compounded health risks that emerge when multiple inputs combine — beyond single-vital checks.</p>
                {mfRisks.length === 0
                  ? <div style={{textAlign:"center",padding:"16px 0",color:"var(--green)",fontSize:13,fontWeight:700}}>✅ No multi-factor risks detected. All combinations healthy.</div>
                  : mfRisks.map((r,i)=>(
                    <div key={i} style={{padding:"12px 14px",borderRadius:12,background:r.risk==="HIGH"?"#fef2f2":"#fff7ed",border:`1px solid ${r.risk==="HIGH"?"rgba(220,38,38,0.2)":"rgba(234,88,12,0.2)"}`,marginBottom:10}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                        <span style={{fontSize:20}}>{r.icon}</span>
                        <span style={{fontSize:12.5,fontWeight:700,color:"var(--text)",flex:1}}>{r.factor}</span>
                        <span style={{fontSize:9,fontWeight:800,padding:"2px 9px",borderRadius:99,background:r.risk==="HIGH"?"#dc2626":"#ea580c",color:"#fff"}}>{r.risk}</span>
                      </div>
                      <div style={{fontSize:11.5,color:"var(--muted)",lineHeight:1.6}}>{r.reason}</div>
                    </div>
                  ))
                }
              </div>
            </div>
          )}

          {/* 3. Short-Term Prediction */}
          {activeSection==="predict" && (
            <div className="app-card">
              <div className="app-card-head">🔮 24–48 Hour Health Prediction</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Based on today's vitals and trends, here's what may happen next — and how to prevent it.</p>
                {predictions.length === 0
                  ? <div style={{textAlign:"center",padding:"16px 0",color:"var(--green)",fontSize:13,fontWeight:700}}>✅ All vitals stable. Low-risk next 24–48 hours predicted.</div>
                  : predictions.map((p,i)=>(
                    <div key={i} style={{padding:"12px 14px",borderRadius:12,background:"#e0f4ff",border:"1px solid rgba(14,165,233,0.2)",marginBottom:10}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:5}}>
                        <span style={{fontSize:20}}>{p.icon}</span>
                        <div style={{flex:1}}>
                          <div style={{fontSize:9,fontWeight:800,color:"#0ea5e9",textTransform:"uppercase",letterSpacing:"0.8px"}}>{p.time}</div>
                          <div style={{fontSize:12.5,fontWeight:700,color:"var(--text)"}}>{p.event}</div>
                        </div>
                      </div>
                      <div style={{fontSize:11.5,color:"#0c4a6e",padding:"6px 10px",borderRadius:8,background:"rgba(14,165,233,0.1)"}}>
                        💬 <strong>Action:</strong> {p.action}
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          )}

          {/* 4. Cause–Effect */}
          {activeSection==="cause" && (
            <div className="app-card">
              <div className="app-card-head">⚡ Cause–Effect Explanation</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Explains <em>why</em> health issues occurred — the root cause behind each symptom or vital deviation.</p>
                {ceChains.length === 0
                  ? <div style={{textAlign:"center",padding:"16px 0",color:"var(--green)",fontSize:13,fontWeight:700}}>✅ No cause–effect patterns detected. Vitals look independent and healthy.</div>
                  : ceChains.map((c,i)=>(
                    <div key={i} style={{padding:"12px 14px",borderRadius:12,background:"var(--pale)",border:"1px solid var(--border)",marginBottom:10}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap",marginBottom:8}}>
                        <span style={{fontSize:12,fontWeight:700,color:"#0c4a6e",background:"#bae6fd",padding:"3px 10px",borderRadius:8}}>{c.cause}</span>
                        <span style={{fontSize:20,color:"#0ea5e9",fontWeight:800,lineHeight:1}}>{c.arrow}</span>
                        <span style={{fontSize:12,fontWeight:700,color:"#991b1b",background:"#fecaca",padding:"3px 10px",borderRadius:8}}>{c.effect}</span>
                      </div>
                      <div style={{fontSize:11.5,color:"var(--muted)",lineHeight:1.7,borderTop:"1px solid var(--border)",paddingTop:8}}>
                        🧬 <em>{c.why}</em>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          )}

          {/* 5. Actionable Suggestions */}
          {activeSection==="actions" && (
            <div className="app-card">
              <div className="app-card-head">✅ Actionable Suggestions</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Specific, immediate actions — not generic advice. Tailored to your exact vitals right now.</p>
                {actions.map((a,i)=>(
                  <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"11px 13px",borderRadius:12,background:a.priority==="HIGH"?"#fef2f2":a.priority==="MEDIUM"?"#fff7ed":"#f0fdf4",border:`1px solid ${a.priority==="HIGH"?"rgba(220,38,38,0.18)":a.priority==="MEDIUM"?"rgba(234,88,12,0.18)":"rgba(22,163,74,0.18)"}`,marginBottom:9}}>
                    <span style={{fontSize:22,flexShrink:0,marginTop:1}}>{a.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:9,fontWeight:800,textTransform:"uppercase",letterSpacing:"0.8px",color:a.priority==="HIGH"?"#dc2626":a.priority==="MEDIUM"?"#ea580c":"#16a34a",marginBottom:3}}>{a.priority} PRIORITY</div>
                      <div style={{fontSize:12.5,color:"var(--text)",lineHeight:1.65}}>{a.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Passive Distress Detection */}
          {activeSection==="passive" && (
            <div className="app-card">
              <div className="app-card-head">👁️ Passive Distress Detection</div>
              <div className="app-card-body">
                <p style={{fontSize:12,color:"var(--muted)",marginBottom:12,lineHeight:1.6}}>Detects health problems even without manual input — by monitoring activity gaps, sudden changes, and missed check-ins.</p>
                <div style={{padding:"12px 14px",borderRadius:12,background:"var(--green-bg)",border:"1px solid rgba(22,163,74,0.2)",marginBottom:12}}>
                  <div style={{fontSize:12.5,fontWeight:700,color:"var(--green)",marginBottom:5}}>✅ System Status: Active Monitoring</div>
                  <div style={{fontSize:11.5,color:"var(--muted)",lineHeight:1.7}}>Last activity logged at <strong>08:12 AM</strong>. No inactivity gap detected.</div>
                </div>
                {[
                  {icon:"🕐",label:"Inactivity Detection",       desc:"If no activity is logged for > 2 hrs during waking hours, a caregiver alert is triggered automatically."},
                  {icon:"📉",label:"Sudden Vital Change",         desc:"A drop or spike in vitals of > 20% compared to baseline activates an immediate passive alert."},
                  {icon:"📵",label:"Missed Check-in Detection",   desc:"If the daily check-in is skipped by 11 AM, a gentle reminder is sent; by 1 PM, a caregiver is notified."},
                  {icon:"🌙",label:"Night-Time Anomaly Sensing",  desc:"Absence of any activity between 6–9 AM (typical morning routine) triggers a wellbeing check."},
                ].map((item,i)=>(
                  <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"10px 13px",borderRadius:11,background:"var(--pale)",border:"1px solid var(--border)",marginBottom:8}}>
                    <span style={{fontSize:20,flexShrink:0,marginTop:1}}>{item.icon}</span>
                    <div>
                      <div style={{fontSize:12.5,fontWeight:700,color:"var(--text)"}}>{item.label}</div>
                      <div style={{fontSize:11.5,color:"var(--muted)",marginTop:2,lineHeight:1.6}}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DOCUMENTATION SECTIONS
// ─────────────────────────────────────────────────────────────────────────────

function ProblemStatement() {
  return (
    <section id="problem" className="doc-section bg-cream">
      <SectionTag num="01" label="Problem Statement" />
      <SectionHeading>The Silent Health Crisis<br />Among the Elderly</SectionHeading>
      <SectionSub>Millions of elderly individuals live alone with minimal supervision, making daily health monitoring extremely difficult for families.</SectionSub>

      <div className="statement-box">
        <p>Design and develop <strong>ElderCare Connect</strong> — an interactive, responsive web application that empowers elderly individuals and caregivers to <strong>monitor daily health vitals</strong>, <strong>track medication adherence</strong>, and <strong>respond swiftly to emergencies</strong> — enhanced by a <strong>personalised AI engine</strong> that learns each user's baseline, predicts risks 24–48 hours ahead, explains cause–effect health relationships, and detects distress passively without requiring manual input.</p>
      </div>

      <div className="two-col-grid">
        {[
          { icon: "👴", title: "Isolated Elderly",          body: "Over 30% of people aged 65+ live alone. Health deterioration can go unnoticed for hours without a monitoring system." },
          { icon: "📉", title: "Missed Medications",         body: "Non-adherence to prescribed medicines causes 125,000 preventable deaths annually. Reminders and tracking are critical." },
          { icon: "🔍", title: "Delayed Emergency Response", body: "Without instant alert mechanisms, caregiver response time in emergencies is dangerously slow." },
          { icon: "📡", title: "No Real-Time Data",          body: "Families living apart have no visibility into their elderly relative's daily health, creating anxiety and information gaps." },
          { icon: "📊", title: "Generic Health Advice",      body: "Fixed medical thresholds don't account for individual variation. A personalised baseline makes detection far more accurate." },
          { icon: "🔮", title: "No Predictive Awareness",    body: "Reactive care catches problems too late. Short-term predictions (24–48 hrs) let caregivers act before a crisis occurs." },
          { icon: "⚡", title: "Unexplained Health Events",  body: "Patients and caregivers often don't understand why a health issue occurred. Cause–effect explanations bridge this gap." },
          { icon: "👁️", title: "Passive Risk Goes Unnoticed",body: "Without input from the user, distress signals like prolonged inactivity or missed routines go undetected until it's too late." },
        ].map((c, i) => (
          <div className="doc-card" key={i}>
            <div className="doc-card-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Description() {
  return (
    <section id="description" className="doc-section bg-white">
      <SectionTag num="02" label="Problem Description" />
      <SectionHeading>What ElderCare Connect Solves</SectionHeading>
      <SectionSub>A holistic digital companion bridging the gap between elderly patients and their families through intelligent health monitoring and predictive AI.</SectionSub>
      <div className="two-col-grid">
        {[
          { icon: "🎯", head: "Core Objective",             body: "Build a single-page React application that captures daily health vitals, computes a wellness score, tracks medications, predicts risks, and provides emergency SOS — accessible from mobile and desktop." },
          { icon: "👥", head: "Target Users",               body: "Primary: Elderly individuals aged 60+. Secondary: Family caregivers and medical professionals who need remote visibility into health trends and predictive alerts." },
          { icon: "💡", head: "Our Solution",               body: "An interactive health dashboard powered by React JS with real-time state management, color-coded vitals, animated health scores, medication toggles, personalised AI baseline comparison, and one-tap SOS alerts." },
          { icon: "📱", head: "Technology Stack",           body: "React JS for reactive UI, HTML5 for semantic structure, CSS3 for animations and responsive layout, and vanilla JavaScript for the health analysis and AI intelligence engine." },
          { icon: "🔮", head: "Personalised AI Engine",     body: "The AI Health Intelligence module compares current vitals with the user's own historical data, detects multi-factor risks, generates 24–48 hr predictions, and explains cause–effect relationships in plain language." },
          { icon: "👁️", head: "Passive Safety Net",        body: "The passive distress detection system monitors activity gaps, missed check-ins, and sudden vital changes — automatically alerting caregivers even when the user hasn't interacted with the app." },
        ].map((c, i) => (
          <div className="doc-card" key={i}>
            <div className="doc-card-icon">{c.icon}</div>
            <h3>{c.head}</h3>
            <p>{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Modules() {
  return (
    <section id="modules" className="doc-section bg-cream">
      <SectionTag num="03" label="Module Details" />
      <SectionHeading>Nine Core Modules &<br />Their Key Features</SectionHeading>
      <SectionSub>Each module is a self-contained React component with dedicated state management and a focused user experience.</SectionSub>
      <div className="modules-grid">
        {MODULES_DATA.map((m, i) => (
          <div className="module-card" key={i}>
            <div className="module-head">
              <div className="module-icon" style={{ background: m.bg }}>
                {m.icon}
              </div>
              <div>
                <div className="module-title">{m.title}</div>
                <div className="module-sub">{m.sub}</div>
              </div>
            </div>
            <div className="module-body">
              {m.features.map((f, j) => (
                <div className="feature-item" key={j}>
                  <div className="feature-dot" style={{ background: m.color }} />
                  {f}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section id="workflow" className="doc-section bg-white">
      <SectionTag num="04" label="Design Layout" />
      <SectionHeading>Pictorial Workflow<br />Representation</SectionHeading>
      <SectionSub>Step-by-step flow showing how a user interacts with ElderCare Connect from launch to emergency response, including the AI intelligence pipeline.</SectionSub>
      <div className="workflow-nodes">
        {WORKFLOW_STEPS.map((step, i) => (
          <div key={i}>
            <div className="wf-node">
              <div className="wf-spine">
                <div className="wf-circle" style={{ background: step.bg, borderColor: step.color }}>
                  {step.icon}
                </div>
                {i < WORKFLOW_STEPS.length - 1 && <div className="wf-line" />}
              </div>
              <div className="wf-content">
                <h3>{String(i + 1).padStart(2, "0")}. {step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
            {i < WORKFLOW_STEPS.length - 1 && (
              <div className="wf-arrow">↓</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function UIDesignSection() {
  return (
    <section id="ui" className="doc-section bg-cream">
      <SectionTag num="05" label="UI Design" />
      <SectionHeading>User Interface<br />Design System</SectionHeading>
      <SectionSub>A cohesive design system built on organic teal tones, refined serif typography, and purposeful micro-interactions.</SectionSub>
      <div className="ui-gallery">
        <div className="ui-card">
          <div className="ui-icon">🎨</div>
          <div className="ui-title">Color Palette</div>
          <div className="ui-desc">Deep teal base with bright accent, warm cream background, AI-blue for intelligence features, and semantic alert colors.</div>
          <div className="palette-row">
            {["#062922","#0e5046","#2ec4b6","#e8f8f6","#f7faf9","#0ea5e9","#dc2626","#16a34a","#d4a017"].map(c => (
              <div key={c} className="swatch" style={{ background: c }} title={c} />
            ))}
          </div>
        </div>
        <div className="ui-card">
          <div className="ui-icon">🔤</div>
          <div className="ui-title">Typography</div>
          <div className="ui-desc">Cormorant Garamond for headings. Outfit for body and UI text.</div>
          <div style={{ marginTop: 10 }}>
            <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize: 22, color:"#062922" }}>ElderCare Connect</div>
            <div style={{ fontFamily:"'Outfit',sans-serif", fontSize: 12, color:"#5a7a76", marginTop: 4 }}>Outfit 400 — UI & body text</div>
          </div>
        </div>
        <div className="ui-card">
          <div className="ui-icon">🧩</div>
          <div className="ui-title">Component System</div>
          <div className="ui-desc">VitalBox, ScoreBar, MoodSelector, SliderInput, MedToggle, SOSButton, ContactCard, AIHealthCard, PredictionCard, CauseEffectChain — all React components with props.</div>
        </div>
        <div className="ui-card">
          <div className="ui-icon">✨</div>
          <div className="ui-title">Animations</div>
          <div className="ui-desc">CSS keyframes, React state transitions, animated score bars, pulsing SOS ring, AI prediction slide-ins, and toast notifications.</div>
        </div>
        <div className="ui-card">
          <div className="ui-icon">📱</div>
          <div className="ui-title">Responsive Design</div>
          <div className="ui-desc">Mobile-first layout using CSS Grid and Flexbox. Sticky header and tabs for easy navigation on small screens.</div>
        </div>
        <div className="ui-card">
          <div className="ui-icon">♿</div>
          <div className="ui-title">Accessibility</div>
          <div className="ui-desc">Large tap targets, high-contrast colors, semantic HTML labels, and keyboard-friendly focus states for elderly users.</div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN SCREEN for Live App
// ─────────────────────────────────────────────────────────────────────────────

function LoginScreen({ onLogin }) {
  const [form, setForm] = useState({ name: "", role: "elder", pin: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const ROLES = [
    { val: "elder",    emoji: "👴", label: "Elder / Patient"  },
    { val: "caregiver",emoji: "👩‍⚕️", label: "Family Caregiver" },
    { val: "doctor",   emoji: "🩺", label: "Doctor / Nurse"   },
  ];

  const handleLogin = () => {
    if (!form.name.trim()) { setError("Please enter your name."); return; }
    if (form.pin.length < 4) { setError("PIN must be at least 4 digits."); return; }
    setError("");
    setLoading(true);
    setTimeout(() => { onLogin(form); setLoading(false); }, 800);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight: 520, padding:"24px 16px" }}>
      {/* Logo */}
      <div style={{ width:72, height:72, borderRadius:20, background:"linear-gradient(135deg,#0e5046,#2ec4b6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, marginBottom:18, boxShadow:"0 8px 24px rgba(46,196,182,0.35)" }}>🌿</div>
      <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:26, color:"var(--text)", marginBottom:4 }}>ElderCare Connect</div>
      <div style={{ fontSize:12, color:"var(--muted)", marginBottom:28 }}>Sign in to access your health dashboard</div>

      <div style={{ width:"100%", maxWidth:340 }}>
        {/* Name */}
        <div className="fg" style={{ marginBottom:12 }}>
          <label className="flbl">👤 Your Full Name</label>
          <input className="finput" placeholder="e.g. Ramesh Kumar" value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
        </div>

        {/* Role */}
        <div className="fg" style={{ marginBottom:14 }}>
          <label className="flbl">🏷️ I am a…</label>
          <div style={{ display:"flex", gap:8, marginTop:6 }}>
            {ROLES.map(r => (
              <button key={r.val} onClick={() => setForm(f => ({ ...f, role: r.val }))}
                style={{ flex:1, padding:"10px 6px", borderRadius:12, border:`1.5px solid ${form.role===r.val?"var(--bright)":"var(--border)"}`, background:form.role===r.val?"rgba(46,196,182,0.12)":"var(--pale)", cursor:"pointer", fontSize:10, fontWeight:700, color:form.role===r.val?"var(--mid)":"var(--muted)", transition:"all 0.18s", textAlign:"center" }}>
                <div style={{ fontSize:20, marginBottom:3 }}>{r.emoji}</div>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* PIN */}
        <div className="fg" style={{ marginBottom:18 }}>
          <label className="flbl">🔐 4-Digit PIN</label>
          <input className="finput" type="password" inputMode="numeric" maxLength={6}
            placeholder="Enter PIN (any 4+ digits)" value={form.pin}
            onChange={e => setForm(f => ({ ...f, pin: e.target.value.replace(/\D/g,"") }))} />
          <div style={{ fontSize:10.5, color:"var(--muted)", marginTop:4 }}>Demo: enter any 4+ digits to proceed</div>
        </div>

        {error && <div style={{ fontSize:12, color:"#dc2626", marginBottom:12, padding:"8px 12px", background:"#fef2f2", borderRadius:9, border:"1px solid rgba(220,38,38,0.2)" }}>⚠️ {error}</div>}

        <button className="submit-btn" onClick={handleLogin} disabled={loading} style={{ width:"100%" }}>
          {loading ? "⏳ Signing in…" : "Enter ElderCare Connect →"}
        </button>
      </div>
    </div>
  );
}

function LiveAppSection({ vitals, result, onCheckin, showToast }) {
  const [tab,   setTab]  = useState("dashboard");
  const [time,  setTime] = useState(new Date());
  const [user,  setUser] = useState(null); // null = not logged in

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleCheckin = (nums, res) => {
    onCheckin(nums, res);
    setTimeout(() => setTab("dashboard"), 1000);
  };

  return (
    <section id="app" className="doc-section bg-deep">
      <SectionTag num="06" label="Live Application" style={{ background:"rgba(46,196,182,0.15)", color:"#2ec4b6", borderColor:"rgba(46,196,182,0.3)" }} />
      <SectionHeading style={{ color:"#fff" }}>Interactive React App<br />— Try It Now</SectionHeading>
      <SectionSub style={{ color:"rgba(255,255,255,0.6)" }}>Fully functional ElderCare Connect built with React JS hooks, state management, and component architecture. Includes AI Health Intelligence, Cause–Effect Reasoning, and Passive Distress Detection.</SectionSub>
      <div className="app-embed">
        <div className="app-embed-bar">
          <span className="dot" style={{ background:"#ff5f57" }} />
          <span className="dot" style={{ background:"#febc2e" }} />
          <span className="dot" style={{ background:"#28c840" }} />
          <span style={{ color:"rgba(255,255,255,0.4)", fontSize:12, marginLeft:8 }}>ElderCare Connect — React App</span>
          {user && (
            <button onClick={() => setUser(null)}
              style={{ marginLeft:"auto", fontSize:10, color:"rgba(255,255,255,0.45)", background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:8, padding:"3px 9px", cursor:"pointer" }}>
              Sign out
            </button>
          )}
        </div>

        {!user ? (
          <LoginScreen onLogin={u => { setUser(u); setTab("dashboard"); }} />
        ) : (
          <>
            <AppHeader time={time} user={user} />
            <AppTabs tab={tab} setTab={setTab} />
            {tab === "dashboard" && <Dashboard vitals={vitals} result={result} user={user} />}
            {tab === "checkin"   && <CheckIn   onSubmit={handleCheckin} />}
            {tab === "meds"      && <Meds />}
            {tab === "behaviour" && <BehaviourTracking />}
            {tab === "cognitive" && <CognitiveDetection />}
            {tab === "explain"   && <ExplainableReasoning vitals={vitals} result={result} />}
            {tab === "aihealth"  && <AIHealthIntelligence vitals={vitals} result={result} />}
            {tab === "sos"       && <SOS showToast={showToast} />}
            {tab === "portfolio" && <PortfolioPage />}
          </>
        )}
      </div>
    </section>
  );
}

function SourceCode() {
  const [activeTab, setActiveTab] = useState("react");
  const [copied,    setCopied]    = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(CODE_SAMPLES[activeTab]).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <section id="code" className="doc-section bg-cream">
      <SectionTag num="07" label="Source Code" />
      <SectionHeading>Clean, Documented<br />Source Code</SectionHeading>
      <SectionSub>Key code excerpts across all 6 modules — React JS, AI Health Intelligence, Behaviour Tracking, Cognitive & Explainable AI, JavaScript engine, and CSS3.</SectionSub>
      <div className="code-tabs">
        {[
          { id:"react",     label:"⚛️ React JS"     },
          { id:"aihealth",  label:"🔮 AI Health"    },
          { id:"behaviour", label:"🧬 Behaviour"    },
          { id:"cognitive", label:"💡 AI Reasoning"  },
          { id:"js",        label:"🟨 JS Engine"    },
          { id:"css",       label:"🎨 CSS3"         },
        ].map(t => (
          <button key={t.id} className={`code-tab${activeTab === t.id ? " active" : ""}`} onClick={() => setActiveTab(t.id)}>
            {t.label}
          </button>
        ))}
        <button className="copy-btn" onClick={copy}>{copied ? "✓ Copied!" : "Copy"}</button>
      </div>
      <div className="code-block">
        <pre>{CODE_SAMPLES[activeTab]}</pre>
      </div>
    </section>
  );
}

/* ── Rich mock previews for each screenshot ── */
function MockDashboard() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#062922,#0e5046)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ color:"#2ec4b6", fontWeight:700, fontSize:10 }}>🌿 ElderCare Dashboard</span>
        <span style={{ background:"#16a34a", color:"#fff", fontSize:7, padding:"2px 7px", borderRadius:10, fontWeight:700 }}>● GOOD</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5, marginBottom:8 }}>
        {[["❤️","72 bpm","Heart Rate"],["🩸","120/80","Blood Pressure"],["🌡️","98.4°F","Temperature"],["🍬","105 mg","Blood Sugar"]].map(([ic,val,lbl])=>(
          <div key={lbl} style={{ background:"rgba(22,163,74,0.22)", borderRadius:6, padding:"5px 4px", textAlign:"center", border:"1px solid rgba(46,196,182,0.4)" }}>
            <div style={{ fontSize:12 }}>{ic}</div>
            <div style={{ color:"#4ade80", fontWeight:700, fontSize:9 }}>{val}</div>
            <div style={{ color:"rgba(255,255,255,0.5)", fontSize:6.5 }}>{lbl}</div>
          </div>
        ))}
      </div>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:7, color:"rgba(255,255,255,0.55)", marginBottom:3 }}>
        <span>Health Score</span><span style={{ color:"#4ade80", fontWeight:700 }}>100 / 100</span>
      </div>
      <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:6, height:7, overflow:"hidden", marginBottom:6 }}>
        <div style={{ width:"100%", height:"100%", background:"linear-gradient(90deg,#2ec4b6,#16a34a)", borderRadius:6 }} />
      </div>
      <div style={{ display:"flex", gap:3, alignItems:"flex-end", height:18 }}>
        {[82,75,90,68,85,72,100].map((v,i)=><div key={i} style={{ flex:1, background:i===6?"#2ec4b6":"rgba(46,196,182,0.35)", borderRadius:"2px 2px 0 0", height:`${v*0.18}px` }} />)}
      </div>
      <div style={{ display:"flex", gap:3, marginTop:2 }}>
        {["M","T","W","T","F","S","S"].map((d,i)=><div key={i} style={{ flex:1, textAlign:"center", fontSize:6, color:i===6?"#2ec4b6":"rgba(255,255,255,0.35)" }}>{d}</div>)}
      </div>
    </div>
  );
}

function MockCheckin() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#3b0000,#7f1d1d)", padding:12 }}>
      <div style={{ color:"#fca5a5", fontWeight:700, fontSize:10, marginBottom:6 }}>📋 Daily Check-in</div>
      {[["Heart Rate","78 bpm","#bbf7d0"],["Systolic BP","155 mmHg","#fca5a5"],["Diastolic BP","95 mmHg","#fca5a5"],["Blood Sugar","110 mg/dl","#bbf7d0"]].map(([lbl,val,col])=>(
        <div key={lbl} style={{ display:"flex", justifyContent:"space-between", background:"rgba(255,255,255,0.07)", borderRadius:5, padding:"3px 6px", marginBottom:3, border:`1px solid ${col}33` }}>
          <span style={{ color:"rgba(255,255,255,0.55)", fontSize:7.5 }}>{lbl}</span>
          <span style={{ color:col, fontWeight:700, fontSize:7.5 }}>{val}</span>
        </div>
      ))}
      <div style={{ background:"rgba(220,38,38,0.3)", border:"1px solid #dc2626", borderRadius:5, padding:"5px 7px", marginTop:5 }}>
        <div style={{ color:"#fca5a5", fontSize:8, fontWeight:700 }}>⚠️ CRITICAL — High BP Detected</div>
        <div style={{ color:"rgba(255,200,200,0.7)", fontSize:7, marginTop:2 }}>Score: 70/100 · Reduce salt & stress</div>
      </div>
    </div>
  );
}

function MockMeds() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#052e16,#14532d)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:7 }}>
        <span style={{ color:"#86efac", fontWeight:700, fontSize:10 }}>💊 Medicine Tracker</span>
        <span style={{ color:"rgba(255,255,255,0.45)", fontSize:7 }}>Today</span>
      </div>
      {[{name:"Metformin 500mg",done:true},{name:"Amlodipine 5mg",done:true},{name:"Vitamin D 1000IU",done:false}].map(m=>(
        <div key={m.name} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", background:"rgba(255,255,255,0.07)", borderRadius:6, padding:"5px 7px", marginBottom:5, border:`1px solid ${m.done?"rgba(134,239,172,0.35)":"rgba(251,146,60,0.35)"}` }}>
          <div style={{ color:"#fff", fontSize:8, fontWeight:600 }}>{m.name}</div>
          <span style={{ fontSize:7, color:m.done?"#4ade80":"#fb923c", fontWeight:700 }}>{m.done?"✓ Taken":"Pending"}</span>
        </div>
      ))}
      <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:5, height:6, marginTop:4 }}>
        <div style={{ width:"67%", height:"100%", background:"linear-gradient(90deg,#16a34a,#86efac)", borderRadius:5 }} />
      </div>
      <div style={{ fontSize:7, color:"rgba(255,255,255,0.5)", textAlign:"center", marginTop:3 }}>Adherence: 2/3 · 67%</div>
    </div>
  );
}

function MockBehaviour() {
  const colors = ["#2ec4b6","#3b82f6","#7c3aed","#16a34a","#d4a017"];
  const data   = [[1,1,0,1,1,0,0],[1,0,1,1,0,1,0],[1,1,1,0,1,1,0],[0,1,1,1,0,0,0],[1,1,1,1,1,0,0]];
  const icons  = ["🚶","💧","😴","🥗","💊"];
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#062922,#0e5046)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ color:"#2ec4b6", fontWeight:700, fontSize:10 }}>🧬 Behaviour Tracker</span>
        <span style={{ background:"rgba(46,196,182,0.2)", color:"#2ec4b6", fontSize:7, padding:"2px 7px", borderRadius:10, fontWeight:700 }}>78%</span>
      </div>
      {data.map((row, ri) => (
        <div key={ri} style={{ display:"flex", alignItems:"center", gap:3, marginBottom:4 }}>
          <span style={{ fontSize:11, width:14, flexShrink:0 }}>{icons[ri]}</span>
          <div style={{ display:"flex", gap:3 }}>
            {row.map((done, i) => (
              <div key={i} style={{ width:18, height:18, borderRadius:5, background:done?colors[ri]:"rgba(255,255,255,0.08)", border:`1px solid ${done?colors[ri]:"rgba(255,255,255,0.12)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:"#fff", opacity:i===6?0.3:1 }}>{done?"✓":""}</div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ background:"rgba(255,255,255,0.1)", borderRadius:5, height:5, marginTop:6, overflow:"hidden" }}>
        <div style={{ width:"78%", height:"100%", background:"linear-gradient(90deg,#2ec4b6,#16a34a)", borderRadius:5 }} />
      </div>
      <div style={{ fontSize:7, color:"rgba(255,255,255,0.45)", textAlign:"center", marginTop:3 }}>🔥 Medication 5-day streak · Passive: No distress</div>
    </div>
  );
}

function MockCognitive() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#1e0a3c,#3b1a7a)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ color:"#c4b5fd", fontWeight:700, fontSize:10 }}>🧠 Cognitive Index</span>
        <span style={{ background:"rgba(124,58,237,0.3)", color:"#c4b5fd", fontSize:7, padding:"2px 7px", borderRadius:10, fontWeight:700 }}>80%</span>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5, marginBottom:8 }}>
        {[["🧩","Word Memory","80%","#4ade80"],["⚡","Reaction","320ms","#4ade80"],["🗓️","Orientation","—","rgba(255,255,255,0.3)"],["🔢","Digit Span","—","rgba(255,255,255,0.3)"]].map(([ic,lbl,val,col])=>(
          <div key={lbl} style={{ background:"rgba(255,255,255,0.07)", borderRadius:8, padding:"6px 5px", textAlign:"center", border:"1px solid rgba(124,58,237,0.3)" }}>
            <div style={{ fontSize:13 }}>{ic}</div>
            <div style={{ color:"rgba(255,255,255,0.5)", fontSize:6.5, marginTop:1 }}>{lbl}</div>
            <div style={{ color:col, fontWeight:700, fontSize:10, marginTop:2 }}>{val}</div>
          </div>
        ))}
      </div>
      <div style={{ background:"rgba(255,255,255,0.08)", borderRadius:6, height:7, overflow:"hidden" }}>
        <div style={{ width:"80%", height:"100%", background:"linear-gradient(90deg,#7c3aed,#c4b5fd)", borderRadius:6 }} />
      </div>
      <div style={{ fontSize:7, color:"rgba(196,181,253,0.7)", textAlign:"center", marginTop:4 }}>✓ Normal Cognition · 2/4 tests complete</div>
    </div>
  );
}

function MockExplain() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#1a1200,#3d2800)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ color:"#fcd34d", fontWeight:700, fontSize:10 }}>💡 Explainable Reasoning</span>
        <span style={{ background:"rgba(245,158,11,0.2)", color:"#fcd34d", fontSize:7, padding:"2px 7px", borderRadius:10, fontWeight:700 }}>WARN</span>
      </div>
      <div style={{ fontSize:8, color:"rgba(255,255,255,0.45)", marginBottom:6 }}>📥 Input: Systolic 155 / Diastolic 95 mmHg</div>
      {[["✓","Normal range","90–139 systolic · 60–89 diastolic","#4ade80"],["✗","Systolic check","155 ≥ 140 → Hypertension Stage 1","#fca5a5"],["✗","Diastolic check","95 ≥ 90 → Elevated diastolic","#fca5a5"],["✗","Risk classification","HIGH RISK — intervention recommended","#fca5a5"]].map(([ic,lbl,det,col])=>(
        <div key={lbl} style={{ display:"flex", gap:5, marginBottom:5, alignItems:"flex-start" }}>
          <div style={{ width:14, height:14, borderRadius:"50%", background:ic==="✓"?"rgba(74,222,128,0.15)":"rgba(252,165,165,0.15)", border:`1px solid ${ic==="✓"?"#4ade80":"#fca5a5"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:col, flexShrink:0, marginTop:1 }}>{ic}</div>
          <div>
            <div style={{ fontSize:7.5, fontWeight:700, color:"rgba(255,255,255,0.8)" }}>{lbl}</div>
            <div style={{ fontSize:7, color:"rgba(255,255,255,0.4)", marginTop:1 }}>{det}</div>
          </div>
        </div>
      ))}
      {/* Cause-Effect mini preview */}
      <div style={{ background:"rgba(14,165,233,0.15)", border:"1px solid rgba(14,165,233,0.3)", borderRadius:5, padding:"4px 6px", marginTop:3 }}>
        <div style={{ fontSize:7, color:"#7dd3fc", fontWeight:700 }}>⚡ Cause: Poor sleep → High BP</div>
      </div>
    </div>
  );
}

function MockAIHealth() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#0c1a2e,#0a3254)", padding:12 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
        <span style={{ color:"#7dd3fc", fontWeight:700, fontSize:10 }}>🔮 AI Health Intelligence</span>
        <span style={{ background:"rgba(14,165,233,0.25)", color:"#7dd3fc", fontSize:7, padding:"2px 7px", borderRadius:10, fontWeight:700 }}>ALERT</span>
      </div>
      {/* Baseline comparison */}
      <div style={{ fontSize:7, color:"rgba(255,255,255,0.4)", marginBottom:4 }}>📊 Baseline vs Personal Avg (7-day)</div>
      {[["Systolic","155","124","↑31","#fca5a5"],["Diastolic","95","81","↑14","#fca5a5"],["Sugar","110","100","↑10","#fcd34d"]].map(([lbl,cur,avg,d,col])=>(
        <div key={lbl} style={{ display:"flex", justifyContent:"space-between", background:"rgba(255,255,255,0.06)", borderRadius:5, padding:"3px 7px", marginBottom:3, border:"1px solid rgba(255,255,255,0.08)" }}>
          <span style={{ color:"rgba(255,255,255,0.55)", fontSize:7 }}>{lbl}</span>
          <span style={{ color:"#fff", fontWeight:700, fontSize:7 }}>{cur}</span>
          <span style={{ color:"rgba(255,255,255,0.35)", fontSize:7 }}>avg {avg}</span>
          <span style={{ color:col, fontWeight:700, fontSize:7 }}>{d}</span>
        </div>
      ))}
      {/* Prediction */}
      <div style={{ background:"rgba(14,165,233,0.15)", border:"1px solid rgba(14,165,233,0.3)", borderRadius:5, padding:"4px 6px", marginTop:5 }}>
        <div style={{ color:"#7dd3fc", fontSize:7.5, fontWeight:700 }}>🔮 Next 6–12 hrs: BP may stay elevated</div>
        <div style={{ color:"rgba(255,255,255,0.5)", fontSize:6.5, marginTop:1 }}>💬 Avoid salt · rest · monitor hourly</div>
      </div>
    </div>
  );
}

function MockSOS() {
  return (
    <div className="ss-mock" style={{ background:"linear-gradient(135deg,#1a0000,#450a0a)", padding:12 }}>
      <div style={{ color:"#fca5a5", fontWeight:700, fontSize:10, marginBottom:5, textAlign:"center" }}>🆘 Emergency SOS</div>
      <div style={{ background:"rgba(220,38,38,0.3)", border:"1px solid #dc2626", borderRadius:5, padding:"3px 7px", marginBottom:7, textAlign:"center" }}>
        <span style={{ color:"#fca5a5", fontSize:7.5, fontWeight:700 }}>📡 Alert Sent — Notifying Contacts…</span>
      </div>
      <div style={{ display:"flex", justifyContent:"center", marginBottom:7 }}>
        <div style={{ width:44, height:44, borderRadius:"50%", background:"#dc2626", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 0 0 5px rgba(220,38,38,0.3)", fontSize:18 }}>🆘</div>
      </div>
      {[{av:"A",name:"Ananya (Daughter)",num:"+91 98765 00001"},{av:"R",name:"Dr. Ramesh (GP)",num:"+91 98765 00002"},{av:"🏥",name:"City Hospital",num:"108"}].map(c=>(
        <div key={c.name} style={{ display:"flex", alignItems:"center", gap:5, background:"rgba(255,255,255,0.07)", borderRadius:5, padding:"4px 6px", marginBottom:4 }}>
          <div style={{ width:18, height:18, borderRadius:"50%", background:"rgba(220,38,38,0.4)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, color:"#fff", flexShrink:0 }}>{c.av}</div>
          <div style={{ flex:1 }}><div style={{ color:"#fff", fontSize:7.5, fontWeight:600 }}>{c.name}</div><div style={{ color:"rgba(255,255,255,0.4)", fontSize:6.5 }}>{c.num}</div></div>
          <div style={{ background:"#16a34a", borderRadius:4, padding:"2px 5px", fontSize:6.5, color:"#fff", fontWeight:700 }}>📞</div>
        </div>
      ))}
    </div>
  );
}

const SS_MOCKS = [MockDashboard, MockCheckin, MockMeds, MockBehaviour, MockCognitive, MockExplain, MockAIHealth, MockSOS];

function Screenshots() {
  const [now, setNow] = React.useState(new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const fmt = d => {
    const p = n => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())} IST`;
  };
  const tsOf = off => fmt(new Date(now.getTime() - off * 60000));

  return (
    <section id="screenshots" className="doc-section bg-white">
      <SectionTag num="08" label="Input &amp; Output" />
      <SectionHeading>Screenshots with<br />Timestamps</SectionHeading>
      <SectionSub>Visual documentation of all 8 application states — vitals, behaviour tracking, cognitive detection, explainable reasoning, AI health intelligence, and SOS — with live session timestamps.</SectionSub>
      <div className="screenshots-grid">
        {SCREENSHOTS_DATA.map((s, i) => {
          const MockComp = SS_MOCKS[i];
          return (
            <div className="ss-card" key={i}>
              <div className="ss-preview"><MockComp /></div>
              <div className="ss-info">
                <span className="ss-badge" style={{ background:s.sBg, color:s.sColor }}>{s.status}</span>
                <div className="ss-title">{s.title}</div>
                <p className="ss-desc">{s.desc}</p>
                <div className="ss-ts">📅 Captured: {tsOf(s.offsetMin)}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="ts-box">
        <div style={{ fontWeight:700, marginBottom:8, fontSize:14 }}>📸 Live Session Clock</div>
        <div className="ts-code">🕐 {fmt(now)} · ElderCare Connect v2.0 · React JS 18 · AI Health Intelligence</div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  const [showPage, setShowPage] = useState(false);

  return (
    <section id="portfolio" className="portfolio-full-section">
      {showPage ? (
        <div style={{ maxWidth:520, margin:"0 auto", width:"100%" }}>
          <div style={{ background:"linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.06))", borderRadius:24, border:"1px solid rgba(255,255,255,0.2)", overflow:"hidden", backdropFilter:"blur(10px)" }}>
            <div style={{ padding:"36px 32px 28px", textAlign:"center", borderBottom:"1px solid rgba(255,255,255,0.1)" }}>
              <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(255,255,255,0.12)", border:"3px solid rgba(46,196,182,0.5)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, margin:"0 auto 16px", position:"relative" }}>
                👩‍🎓
                <div style={{ position:"absolute", bottom:2, right:2, width:18, height:18, borderRadius:"50%", background:"#16a34a", border:"2.5px solid rgba(6,41,34,0.9)" }} />
              </div>
              <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:38, color:"#fff", letterSpacing:"-0.3px", marginBottom:6 }}>Pranshi Gupta</div>
              <div style={{ color:"#2ec4b6", fontSize:13, fontWeight:600 }}>B.Tech Computer Engineering · VIT University</div>
              <div style={{ display:"inline-block", marginTop:14, padding:"6px 20px", borderRadius:99, background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.22)", color:"rgba(255,255,255,0.9)", fontSize:13, fontWeight:700 }}>Reg. No: 24BCE2268</div>
            </div>
            <div style={{ padding:"24px 32px" }}>
              {[["👩‍🎓","Full Name","Pranshi Gupta"],["🪪","Registration No","24BCE2268"],["🏛️","Institution","VIT University"],["📚","Programme","B.Tech Computer Engineering"],["💻","Project","ElderCare Connect"],["🛠️","Tech Stack","React JS · HTML5 · CSS3 · JavaScript"]].map(([ic,lbl,val])=>(
                <div key={lbl} style={{ display:"flex", alignItems:"center", gap:14, padding:"13px 16px", borderRadius:14, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", marginBottom:10 }}>
                  <div style={{ width:42, height:42, borderRadius:11, background:"rgba(46,196,182,0.15)", border:"1px solid rgba(46,196,182,0.25)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{ic}</div>
                  <div>
                    <div style={{ fontSize:9.5, fontWeight:800, textTransform:"uppercase", letterSpacing:"1px", color:"rgba(255,255,255,0.45)", marginBottom:3 }}>{lbl}</div>
                    <div style={{ fontSize:14, fontWeight:700, color:"#fff" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", gap:10, marginTop:20, justifyContent:"center" }}>
            <button onClick={() => setShowPage(false)} style={{ padding:"12px 24px", borderRadius:13, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.25)", color:"#fff", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" }}>← Back</button>
            <button onClick={() => window.open("/portfolio.html","_blank")} style={{ padding:"12px 24px", borderRadius:13, background:"#2ec4b6", border:"none", color:"#062922", fontFamily:"'Outfit',sans-serif", fontSize:13, fontWeight:700, cursor:"pointer" }}>🌐 Open Full Portfolio ↗</button>
          </div>
        </div>
      ) : (
        <div className="port-content">
          <div className="port-big-av">👩‍🎓</div>
          <h2 className="port-big-name">Pranshi Gupta</h2>
          <div className="port-big-reg">Registration No: 24BCE2268</div>
          <div style={{ marginTop:"2rem", display:"flex", flexDirection:"column", alignItems:"center", gap:12 }}>
            <div
              onClick={() => window.open("/portfolio.html","_blank")}
              className="port-hyperlink-card"
              style={{ display:"inline-flex", maxWidth:400, "--card-color":"#2ec4b6", "--card-bg":"rgba(46,196,182,0.1)", cursor:"pointer" }}
            >
              <span className="phc-icon" style={{ background:"rgba(46,196,182,0.18)" }}>🌐</span>
              <span className="phc-body">
                <span className="phc-label">Pranshi Gupta</span>
                <span className="phc-url">portfolio.html — click to open ↗</span>
                <span className="phc-sub">Full portfolio page</span>
              </span>
              <span className="phc-arrow">↗</span>
            </div>
            <div
              onClick={() => setShowPage(true)}
              className="port-hyperlink-card"
              style={{ display:"inline-flex", maxWidth:400, "--card-color":"#2ec4b6", "--card-bg":"rgba(46,196,182,0.06)", cursor:"pointer" }}
            >
              <span className="phc-icon" style={{ background:"rgba(46,196,182,0.12)" }}>📋</span>
              <span className="phc-body">
                <span className="phc-label">View Details Inline</span>
                <span className="phc-url">24BCE2268</span>
                <span className="phc-sub">Name, registration, project info →</span>
              </span>
              <span className="phc-arrow">↗</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("problem");
  const [vitals,    setVitals]    = useState(null);
  const [result,    setResult]    = useState(null);
  const [toast,     setToast]     = useState({ msg: "", show: false });

  // IntersectionObserver to highlight active nav item on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveNav(e.target.id); }),
      { threshold: 0.25 }
    );
    NAV_ITEMS.forEach(n => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const showToast = useCallback((msg, dur = 2800) => {
    setToast({ msg, show: true });
    setTimeout(() => setToast(t => ({ ...t, show: false })), dur);
  }, []);

  const handleCheckin = (nums, res) => {
    setVitals(nums);
    setResult(res);
    showToast("✅ Check-in submitted! Dashboard & AI Health updated.");
  };

  return (
    <div className="app-root">
      {/* ── NAVIGATION ── */}
      <nav className="main-nav">
        <div className="nav-brand" onClick={() => scrollToSection("problem")}>
          <span className="nav-logo">🌿</span>
          <span className="nav-title">ElderCare Connect</span>
        </div>
        <div className="nav-links">
          {NAV_ITEMS.map(n => (
            <button
              key={n.id}
              className={`nav-link${activeNav === n.id ? " active" : ""}`}
              onClick={() => scrollToSection(n.id)}
            >
              {n.label}
            </button>
          ))}
        </div>
        <a
          className="nav-portfolio-btn"
          href="/portfolio.html"
          target="_blank"
          rel="noreferrer"
          title="Open Pranshi Gupta's Portfolio"
        >
          ✨ Portfolio ↗
        </a>
      </nav>

      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-badge">🌿 B.Tech Computer Engineering Project</div>
        <h1 className="hero-h1">Elder<em>Care</em> Connect</h1>
        <p className="hero-sub">
          A React-powered health monitoring system for elderly individuals — real-time vitals, behaviour tracking,
          cognitive detection, explainable AI, personalised health baseline, predictive intelligence &amp; passive distress detection.
          Built with HTML, CSS, JavaScript &amp; React JS.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => scrollToSection("app")}>▶ Launch Live App</button>
          <button className="btn-outline" onClick={() => scrollToSection("problem")}>📄 Documentation</button>
        </div>
        <div className="hero-stats">
          {[{ n:"9", l:"Core Modules"}, {n:"6", l:"AI Features"}, {n:"8", l:"Doc Sections"}, {n:"∞", l:"Lives Impacted"}].map(s=>(
            <div key={s.l} className="hero-stat">
              <div className="hero-stat-num">{s.n}</div>
              <div className="hero-stat-lbl">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── DOCUMENTATION SECTIONS ── */}
      <ProblemStatement />
      <Description />
      <Modules />
      <Workflow />
      <UIDesignSection />
      <LiveAppSection vitals={vitals} result={result} onCheckin={handleCheckin} showToast={showToast} />
      <SourceCode />
      <Screenshots />
      <PortfolioSection />

      {/* ── FOOTER ── */}
      <footer className="main-footer">
        <div className="footer-logo">🌿 ElderCare Connect</div>
        <p>
          Designed &amp; developed by{" "}
          <a href="/portfolio.html" target="_blank" rel="noreferrer">Pranshi Gupta</a>
          {" "}· 24BCE2268 · VIT University
        </p>
        <p style={{ marginTop:6 }}>Built with React JS, HTML5, CSS3 &amp; JavaScript · AI Health Intelligence · {new Date().getFullYear()}</p>
      </footer>

      {/* ── TOAST ── */}
      <Toast toast={toast} />
    </div>
  );
}