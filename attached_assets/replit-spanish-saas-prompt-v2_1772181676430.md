# 🇪🇸 SpanishSpark — Replit Build Prompt v2
**Single-file micro SaaS language app. HTML + CSS + Vanilla JS only.**
**Works on: Android Chrome ✅ | iOS Safari ✅ | Desktop ✅**
**Deploy to: Replit Static | GitHub Pages | Vercel**
**Code editor: Acode (mobile-friendly)**

---

## ⚠️ CRITICAL RULES — Read Before Writing Any Code

> These rules prevent the most common bugs. Follow all of them exactly.

### Rule 1 — iOS TTS Fix (Most Important)
`speechSynthesis.speak()` on iOS Safari **only works inside a direct user gesture handler** (a real click/tap event). It will silently fail if called from `setTimeout`, `Promise.then()`, `async/await`, or any indirect call.

**Always write TTS like this:**
```js
// ✅ CORRECT — called directly inside addEventListener click
document.getElementById('speak-btn').addEventListener('click', function() {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  window.speechSynthesis.cancel(); // clear queue first
  window.speechSynthesis.speak(utterance);
});

// ❌ WRONG — will fail on iOS
setTimeout(() => { speechSynthesis.speak(utterance); }, 100);
fetch(...).then(() => { speechSynthesis.speak(utterance); });
```

### Rule 2 — Voice Loading Race Condition Fix
`speechSynthesis.getVoices()` returns `[]` on first page load on all browsers. 
**Always load voices like this:**

```js
let voices = [];

function loadVoices() {
  voices = window.speechSynthesis.getVoices();
}

// Load immediately (works in Firefox)
loadVoices();

// Also bind event (works in Chrome + Android)
if (window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function speakSpanish(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = 0.85;
  utterance.pitch = 1;

  // Try to find a Spanish voice, fall back gracefully
  const spanishVoice = voices.find(v => v.lang.startsWith('es'));
  if (spanishVoice) utterance.voice = spanishVoice;

  window.speechSynthesis.speak(utterance);
}
```

### Rule 3 — localStorage Safety Wrapper
Never call `localStorage` without a try/catch. iOS private mode and some Android browsers throw errors.

```js
function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch(e) {
    console.warn('Storage unavailable:', e);
  }
}

function loadData(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch(e) {
    return fallback;
  }
}
```

### Rule 4 — Mobile Touch Targets
All buttons must be **minimum 48px tall**. Use `padding: 14px 28px` minimum. 
No hover-only interactions — everything must work on tap.

### Rule 5 — No External Dependencies Except Google Fonts
Only allowed CDN: `https://fonts.googleapis.com`
No jQuery, no Bootstrap, no external JS. Everything else vanilla.

### Rule 6 — Single File, Lazy Section Loading
All content (A1 lessons + B1 grammar) lives in one `index.html`.
Use CSS `display: none / block` to show/hide sections — do **not** load separate pages.
This prevents lag on older Android phones.

### Rule 7 — PWA Meta Tags (Required for "Add to Home Screen")
Include these in `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<meta name="theme-color" content="#4ADE80">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="SpanishSpark">
```

---

## 🎨 UI / Design Spec

**Aesthetic:** Bubbly, pastel, mobile-native. Duolingo-inspired but lighter and airier.
**Layout:** max-width 420px, margin: 0 auto, min-height: 100vh.

**Fonts (Google Fonts):**
```html
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
```
- Headers: `'Baloo 2'`
- Body/buttons: `'Nunito'`

**CSS Variables:**
```css
:root {
  --primary: #4ADE80;
  --primary-dark: #22C55E;
  --accent: #FBBF24;
  --pop: #F472B6;
  --blue: #60A5FA;
  --bg: #F0FDF4;
  --card: #FFFFFF;
  --text: #1E293B;
  --text-light: #64748B;
  --radius-card: 20px;
  --radius-btn: 999px;
  --shadow: 0 4px 20px rgba(0,0,0,0.08);
}
```

**Blob shapes:** Use `border-radius: 60% 40% 70% 30% / 50% 60% 40% 50%` on decorative divs for organic Duolingo-like shapes. Use `--primary` and `--pop` colors at 20% opacity for background blobs.

**Progress bar:**
```css
.progress-bar {
  height: 12px;
  background: #E2E8F0;
  border-radius: 999px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary), var(--accent));
  border-radius: 999px;
  transition: width 0.4s ease;
}
```

**Word cards:** White card, `border-radius: 20px`, soft shadow, word in large `Baloo 2` bold, translation below in gray `Nunito`, speaker 🔊 button on the right.

**Buttons:**
```css
.btn-primary {
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius-btn);
  padding: 14px 32px;
  font-family: 'Nunito', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.1s, box-shadow 0.1s;
  min-height: 48px;
}
.btn-primary:active {
  transform: scale(0.96);
}
```

---

## 🔬 Scientific Credibility Labels

Show these as small badge-style labels in the UI (not popups):

| Label | Where to show |
|---|---|
| 🧠 "Spaced repetition improves retention by 200% — Ebbinghaus, 1885" | Lesson screen, below progress bar |
| 📖 "Designed using SLA Input Hypothesis — Krashen, 1982" | Home screen science card |
| ⚡ "Chunking reduces cognitive load — Miller's Law, 1956" | Chunk/phrase lessons |
| 📅 "Daily micro-sessions outperform cramming — Distributed Practice Theory" | Streak screen |
| 🎓 "B1 content aligned with CEFR framework" | B1 section header |

Include a collapsible **"🔬 Science Behind This"** card on the home screen that expands to show all five labels with one-sentence explanations.

---

## 📚 Full Word Bank (A1 — Phase 1)

Hard-code this exact data as a JS array of objects:

```js
const lessonBank = [
  // SURVIVAL
  { es: 'Hola', en: 'Hello', cat: 'Survival' },
  { es: 'Adiós', en: 'Goodbye', cat: 'Survival' },
  { es: 'Por favor', en: 'Please', cat: 'Survival' },
  { es: 'Gracias', en: 'Thank you', cat: 'Survival' },
  { es: 'De nada', en: "You're welcome", cat: 'Survival' },
  { es: 'Lo siento', en: "I'm sorry", cat: 'Survival' },
  { es: 'Perdón', en: 'Excuse me', cat: 'Survival' },
  { es: 'Buenos días', en: 'Good morning', cat: 'Survival' },
  { es: 'Buenas tardes', en: 'Good afternoon', cat: 'Survival' },
  { es: 'Buenas noches', en: 'Good night', cat: 'Survival' },
  // PRONOUNS
  { es: 'Yo', en: 'I', cat: 'Pronoun' },
  { es: 'Tú', en: 'You', cat: 'Pronoun' },
  { es: 'Él', en: 'He', cat: 'Pronoun' },
  { es: 'Ella', en: 'She', cat: 'Pronoun' },
  { es: 'Nosotros', en: 'We', cat: 'Pronoun' },
  { es: 'Vosotros', en: 'You all (Spain)', cat: 'Pronoun' },
  { es: 'Ellos', en: 'They', cat: 'Pronoun' },
  { es: 'Usted', en: 'You (formal)', cat: 'Pronoun' },
  // NOUNS
  { es: 'Casa', en: 'House', cat: 'Noun' },
  { es: 'Escuela', en: 'School', cat: 'Noun' },
  { es: 'Comida', en: 'Food', cat: 'Noun' },
  { es: 'Amigo', en: 'Friend', cat: 'Noun' },
  { es: 'Familia', en: 'Family', cat: 'Noun' },
  { es: 'Coche', en: 'Car', cat: 'Noun' },
  { es: 'Ciudad', en: 'City', cat: 'Noun' },
  { es: 'País', en: 'Country', cat: 'Noun' },
  { es: 'Libro', en: 'Book', cat: 'Noun' },
  { es: 'Teléfono', en: 'Phone', cat: 'Noun' },
  { es: 'Dinero', en: 'Money', cat: 'Noun' },
  { es: 'Agua', en: 'Water', cat: 'Noun' },
  { es: 'Trabajo', en: 'Work / Job', cat: 'Noun' },
  { es: 'Tiempo', en: 'Time / Weather', cat: 'Noun' },
  { es: 'Nombre', en: 'Name', cat: 'Noun' },
  // CONNECTORS
  { es: 'Y', en: 'And', cat: 'Connector' },
  { es: 'Pero', en: 'But', cat: 'Connector' },
  { es: 'Porque', en: 'Because', cat: 'Connector' },
  { es: 'Entonces', en: 'So / Then', cat: 'Connector' },
  { es: 'También', en: 'Also', cat: 'Connector' },
  { es: 'Sin embargo', en: 'However', cat: 'Connector' },
  { es: 'Aunque', en: 'Although', cat: 'Connector' },
  { es: 'Si', en: 'If', cat: 'Connector' },
  // CHUNKS / STARTER PHRASES
  { es: '¿Cómo estás?', en: 'How are you?', cat: 'Chunk' },
  { es: 'Mucho gusto', en: 'Nice to meet you', cat: 'Chunk' },
  { es: 'Me gusta...', en: 'I like...', cat: 'Chunk' },
  { es: 'Yo soy...', en: 'I am...', cat: 'Chunk' },
  { es: 'Tengo...', en: 'I have...', cat: 'Chunk' },
  { es: 'Me llamo...', en: 'My name is...', cat: 'Chunk' },
  { es: '¿Puedes ayudarme?', en: 'Can you help me?', cat: 'Chunk' },
  { es: 'No entiendo', en: "I don't understand", cat: 'Chunk' },
  { es: '¿Cómo se dice...?', en: 'How do you say...?', cat: 'Chunk' },
  { es: 'Estoy aprendiendo español', en: 'I am learning Spanish', cat: 'Chunk' },
  // QUESTIONS
  { es: '¿Qué?', en: 'What?', cat: 'Question' },
  { es: '¿Quién?', en: 'Who?', cat: 'Question' },
  { es: '¿Dónde?', en: 'Where?', cat: 'Question' },
  { es: '¿Cuándo?', en: 'When?', cat: 'Question' },
  { es: '¿Por qué?', en: 'Why?', cat: 'Question' },
  { es: '¿Cómo?', en: 'How?', cat: 'Question' },
  { es: '¿Cuánto cuesta?', en: 'How much does it cost?', cat: 'Question' },
  { es: '¿Hablas inglés?', en: 'Do you speak English?', cat: 'Question' },
  { es: '¿A qué hora?', en: 'At what time?', cat: 'Question' },
  // GREETINGS & COMPLIMENTS
  { es: 'Hasta luego', en: 'See you later', cat: 'Greeting' },
  { es: 'Hasta mañana', en: 'See you tomorrow', cat: 'Greeting' },
  { es: '¡Buen trabajo!', en: 'Good job!', cat: 'Compliment' },
  { es: '¡Excelente!', en: 'Excellent!', cat: 'Compliment' },
  { es: '¡Muy bien!', en: 'Very good!', cat: 'Compliment' },
  { es: '¡Increíble!', en: 'Incredible!', cat: 'Compliment' },
];

// Phrase of the Day pool (rotate by day index)
const phraseOfTheDay = [
  { es: 'El que no arriesga, no gana.', en: 'Nothing ventured, nothing gained.' },
  { es: 'Poco a poco se llega lejos.', en: 'Little by little, you go far.' },
  { es: 'La práctica hace al maestro.', en: 'Practice makes perfect.' },
  { es: 'Querer es poder.', en: 'Where there is a will, there is a way.' },
  { es: 'Cada día es una nueva oportunidad.', en: 'Every day is a new opportunity.' },
  { es: 'Hoy es un buen día para aprender.', en: 'Today is a good day to learn.' },
  { es: 'El conocimiento es poder.', en: 'Knowledge is power.' },
];
```

---

## 📋 B1 Grammar Bank

Hard-code this as a second JS array:

```js
const b1Topics = [
  {
    id: 'ser-estar',
    title: 'Ser vs. Estar',
    explanation: 'Both mean "to be" but are used differently. SER = permanent traits (identity, origin, profession). ESTAR = temporary states (emotions, location, conditions).',
    examples: [
      { es: 'Yo soy médico.', en: 'I am a doctor. (SER — profession)', },
      { es: 'Yo estoy cansado.', en: 'I am tired. (ESTAR — temporary state)', },
      { es: 'Madrid es la capital.', en: 'Madrid is the capital. (SER — permanent)', },
      { es: 'Ella está en casa.', en: 'She is at home. (ESTAR — location)', },
    ],
    quiz: [
      { q: 'I am a teacher.', a: 'Yo ___ profesor.', options: ['soy','estoy','es','está'], correct: 0 },
      { q: 'She is happy.', a: 'Ella ___ feliz.', options: ['es','soy','está','estás'], correct: 2 },
    ]
  },
  {
    id: 'preterite-imperfect',
    title: 'Preterite vs. Imperfect',
    explanation: 'PRETERITE = completed past actions (specific time). IMPERFECT = ongoing/habitual past actions (used to, was doing).',
    examples: [
      { es: 'Ayer comí pizza.', en: 'Yesterday I ate pizza. (Preterite — completed)' },
      { es: 'De niño comía mucho.', en: 'As a child I used to eat a lot. (Imperfect — habitual)' },
      { es: 'Ella llegó a las 8.', en: 'She arrived at 8. (Preterite — specific time)' },
      { es: 'Siempre llegaba tarde.', en: 'She always arrived late. (Imperfect — pattern)' },
    ],
    quiz: [
      { q: 'Yesterday I spoke Spanish.', a: 'Ayer ___ español.', options: ['hablaba','hablé','habla','hablo'], correct: 1 },
      { q: 'I used to live in Madrid.', a: '___ en Madrid.', options: ['Viví','Vivo','Vivía','Vivimos'], correct: 2 },
    ]
  },
  {
    id: 'subjunctive',
    title: 'Subjunctive Mood (Intro)',
    explanation: 'The subjunctive expresses wishes, doubt, emotion, or hypothetical situations. It is triggered by certain phrases: quiero que..., espero que..., es importante que...',
    examples: [
      { es: 'Quiero que vengas.', en: 'I want you to come.' },
      { es: 'Espero que estudies.', en: 'I hope you study.' },
      { es: 'Es importante que practiques.', en: 'It is important that you practice.' },
      { es: 'Ojalá hable bien.', en: 'Hopefully I speak well.' },
    ],
    quiz: [
      { q: 'I want you to eat.', a: 'Quiero que ___.', options: ['comes','comas','comer','como'], correct: 1 },
    ]
  },
  {
    id: 'object-pronouns',
    title: 'Object Pronouns',
    explanation: 'Direct object pronouns: lo, la, los, las (replace the thing). Indirect: le, les (replace the person receiving).',
    examples: [
      { es: 'Lo veo.', en: 'I see it/him.' },
      { es: 'La llamo.', en: 'I call her.' },
      { es: 'Le doy el libro.', en: 'I give him/her the book.' },
      { es: 'Les escribo.', en: 'I write to them.' },
    ],
    quiz: [
      { q: 'I see her.', a: '___ veo.', options: ['Lo','La','Le','Les'], correct: 1 },
    ]
  },
  {
    id: 'reflexive-verbs',
    title: 'Reflexive Verbs',
    explanation: 'Reflexive verbs show the subject acts on itself. They use pronouns: me, te, se, nos, os, se before the verb.',
    examples: [
      { es: 'Me llamo Ana.', en: 'My name is Ana. (I call myself Ana.)' },
      { es: 'Me levanto a las 7.', en: 'I get up at 7.' },
      { es: 'Ella se ducha por la mañana.', en: 'She showers in the morning.' },
      { es: 'Nos acostamos tarde.', en: 'We go to bed late.' },
    ],
    quiz: [
      { q: 'I wash myself.', a: '___ lavo.', options: ['Te','Me','Se','Nos'], correct: 1 },
    ]
  },
];
```

---

## 🏗️ App Screens / Sections (Show/Hide with CSS)

Build exactly these screens as `<section>` elements, toggled with JS:

| Screen ID | Content |
|---|---|
| `#screen-home` | Streak counter, Phrase of the Day, Science card, Start Lesson button |
| `#screen-lesson` | Progress bar, word cards (5–10), Next/Previous, Take Quiz button |
| `#screen-quiz` | 5 MCQ questions, feedback, score summary |
| `#screen-result` | Score display, streak update, Home button, "Add to Home Screen" tip |
| `#screen-b1` | B1 topic list, grammar cards, B1 quiz |
| `#screen-settings` | Quiz direction toggle, Paid/Free toggle, streak info |

**Bottom navigation bar (fixed):** Home 🏠 | Lesson 📚 | B1 🎓 | Settings ⚙️

---

## 🔥 Streak Logic (Exact Code)

```js
function updateStreak() {
  const today = new Date().toDateString();
  let streak = loadData('streak', 1);
  let lastDate = loadData('lastStudyDate', null);
  let longest = loadData('longestStreak', 1);

  if (lastDate === null) {
    // First time ever
    streak = 1;
  } else if (lastDate === today) {
    // Already studied today — do nothing
    return streak;
  } else {
    const last = new Date(lastDate);
    const now = new Date(today);
    const diffDays = Math.round((now - last) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      streak += 1; // consecutive day
    } else {
      streak = 1; // missed a day — reset
    }
  }

  if (streak > longest) longest = streak;
  saveData('streak', streak);
  saveData('lastStudyDate', today);
  saveData('longestStreak', longest);
  return streak;
}
```

---

## 🎯 Quiz Logic (Exact Code)

```js
function generateQuiz(words, direction = 'ES_TO_EN', count = 5) {
  const shuffled = [...words].sort(() => Math.random() - 0.5).slice(0, count);
  return shuffled.map(word => {
    const isEStoEN = direction === 'ES_TO_EN';
    const question = isEStoEN ? word.es : word.en;
    const answer = isEStoEN ? word.en : word.es;

    // Get 3 wrong answers from the full bank (different from correct)
    const distractors = lessonBank
      .filter(w => w.es !== word.es)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map(w => isEStoEN ? w.en : w.es);

    const options = [...distractors, answer].sort(() => Math.random() - 0.5);
    return { question, answer, options };
  });
}
```

---

## 💰 Ads & Paid Plan

```html
<!-- Ad banner — shown to free users only -->
<div id="ad-banner" style="display:none;">
  <div class="ad-placeholder">
    📢 Advertisement — Google AdSense Ready
    <br><small>Banner 320×50</small>
  </div>
</div>
```

```js
function checkAdDisplay() {
  const isPaid = loadData('isPaidUser', false);
  document.getElementById('ad-banner').style.display = isPaid ? 'none' : 'block';
}
```

Settings screen has a toggle:
```html
<label>
  ⭐ Pro Mode (removes ads):
  <input type="checkbox" id="paid-toggle" onchange="togglePaid(this.checked)">
</label>
```
```js
function togglePaid(val) {
  saveData('isPaidUser', val);
  checkAdDisplay();
  if (val) showToast('⭐ Pro activated! Ads removed. Thank you!');
}
```

"Watch Ad to unlock bonus lesson" = a 5-second countdown modal. After countdown, unlock `bonusLesson = true` in localStorage.

---

## 💡 "Add to Home Screen" Tip

Show this after quiz result screen, every time:

```html
<div class="home-screen-tip">
  💡 <strong>Study faster next time!</strong><br>
  You can add SpanishSpark to your home screen.<br>
  <small>Android: Chrome → ⋮ Menu → "Add to Home Screen"</small><br>
  <small>iPhone: Safari → Share → "Add to Home Screen"</small>
</div>
```

---

## 📦 All localStorage Keys

```js
// Use saveData() / loadData() wrappers for ALL of these
'streak'          // number
'longestStreak'   // number
'lastStudyDate'   // string (new Date().toDateString())
'currentDay'      // number (which lesson day user is on)
'lessonProgress'  // object { day1: true, day2: true, ... }
'quizScores'      // array of numbers
'quizDirection'   // 'ES_TO_EN' or 'EN_TO_ES'
'isPaidUser'      // boolean
'bonusLesson'     // boolean
'b1Progress'      // object { 'ser-estar': true, ... }
```

---

## ✅ Modular JS Functions Required

Build these exact named functions:

```
speakSpanish(text)         — TTS with iOS fix
loadVoices()               — voice init with voiceschanged fix
saveData(key, val)         — localStorage safe wrapper
loadData(key, fallback)    — localStorage safe wrapper
loadLesson(dayIndex)       — renders word cards for a given day
nextCard()                 — advances to next word card
generateQuiz(words, dir)   — builds quiz question objects
renderQuiz(questions)      — displays quiz UI
checkAnswer(selected, correct) — gives feedback, tracks score
showResult(score, total)   — end of quiz summary
updateStreak()             — streak logic with date check
showScreen(screenId)       — hides all sections, shows target
checkAdDisplay()           — shows/hides ad based on plan
togglePaid(val)            — toggles pro mode
loadB1Topic(topicId)       — renders B1 grammar card + quiz
showToast(message)         — small temporary notification popup
```

---

## 🚀 Final Output

One complete `index.html` file, ready to:
- Open in **Replit** (new HTML/CSS/JS project, paste into index.html)
- Open in **Acode** on Android
- Push to **GitHub Pages**
- Drop into **Vercel**

The file should work with **zero internet connection** after first load (except Google Fonts).
All data stored locally. No login required. No backend.
