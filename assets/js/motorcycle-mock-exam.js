/**
 * motorcycle-mock-exam.js — สอบจำลองมอเตอร์ไซค์แบบจับเวลา (motorcycle-mock-exam.html)
 * โครงสร้างเหมือนกับ mock-exam.js ทุกประการ เปลี่ยนแหล่งข้อมูลเป็น MOTO_TESTS
 *
 * จำนวนคำถามและเกณฑ์ผ่านคำนวณแบบไดนามิกจากขนาดคลังข้อสอบ MOTO_TESTS
 * (สูงสุด 46 ข้อ เกณฑ์ผ่าน ~83% เหมือนรถยนต์) เพื่อให้ใช้งานได้ทันที
 * ไม่ว่าจะมีคำถามอยู่กี่ข้อก็ตาม — เมื่อเพิ่มคำถามจริงครบแล้วค่าจะปรับเองอัตโนมัติ
 */

/* ── Constants ──────────────────────────────────────────────── */
const POOL_SIZE       = MOTO_TESTS.length;
const TOTAL_QUESTIONS = Math.max(1, Math.min(46, POOL_SIZE));
const PASS_THRESHOLD  = Math.max(1, Math.ceil(TOTAL_QUESTIONS * 0.83));
const EXAM_SECONDS    = 40 * 60;

/* ── State ──────────────────────────────────────────────────── */
let questions        = [];
let currentIndex     = 0;
let answers          = {};
let timerInterval    = null;
let remainingSeconds = EXAM_SECONDS;

/* ── Bootstrap ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  pickQuestions();
  initStartScreen();
  document.getElementById('btn-start').addEventListener('click', startExam);
});

document.addEventListener('dmv:languagechange', () => {
  initStartScreen();
  updateHeaderLabels();
  updateDotAriaLabels();
  if (!questions.length) return;
  if (document.getElementById('exam-area').style.display !== 'none') renderQuestion(currentIndex);
  if (document.getElementById('summary-area').style.display !== 'none') showSummary();
});

function updateHeaderLabels() {
  const lbl = document.getElementById('mock-header-label');
  if (lbl) lbl.textContent = I18N.pick('Motorcycle Mock Exam', 'สอบจำลองมอเตอร์ไซค์');
  const title = document.getElementById('exam-title');
  if (title) title.textContent = I18N.pick(
    `California DMV — ${TOTAL_QUESTIONS} Questions`,
    `California DMV — ${TOTAL_QUESTIONS} ข้อ`
  );
}

function initStartScreen() {
  const startTitle = document.getElementById('mock-start-title');
  if (startTitle) {
    startTitle.textContent = I18N.pick(
      'Motorcycle Mock Exam (Class M1)',
      'สอบจำลอง — ใบขับขี่มอเตอร์ไซค์'
    );
  }
  document.getElementById('mock-start-subtitle').innerHTML = I18N.pick(
    `Simulates the real California DMV motorcycle test — <strong>${TOTAL_QUESTIONS} random questions</strong> from a bank of ${POOL_SIZE}.<br>
     You need at least <strong>${PASS_THRESHOLD} correct answers</strong> to pass.`,
    `จำลองการสอบใบขับขี่มอเตอร์ไซค์จริง สุ่มคำถาม <strong>${TOTAL_QUESTIONS} ข้อ</strong> จากคลัง ${POOL_SIZE} ข้อ<br>
     ต้องตอบถูกอย่างน้อย <strong>${PASS_THRESHOLD} ข้อ</strong> จึงจะผ่าน`
  );
  document.getElementById('rule-total-icon').textContent = TOTAL_QUESTIONS;
  document.getElementById('rule-total-text').innerHTML = I18N.pick(
    `<strong>${TOTAL_QUESTIONS} questions</strong> — randomly drawn from ${POOL_SIZE} questions, different every time`,
    `คำถามทั้งหมด <strong>${TOTAL_QUESTIONS} ข้อ</strong> — สุ่มจากคลัง ${POOL_SIZE} ข้อ ทุกครั้งจะได้คำถามต่างกัน`
  );
  const passPct = Math.round((PASS_THRESHOLD / TOTAL_QUESTIONS) * 100);
  document.getElementById('rule-pass-text').innerHTML = I18N.pick(
    `Passing score: <strong>${PASS_THRESHOLD} or more (≥${passPct}%)</strong> — matches the official California DMV exam`,
    `เกณฑ์ผ่าน <strong>${PASS_THRESHOLD} ข้อขึ้นไป (≥${passPct}%)</strong> — เหมือนข้อสอบจริงของ California DMV`
  );
  const timeText = document.getElementById('rule-time-text');
  if (timeText) {
    timeText.innerHTML = I18N.pick(
      `<strong>40-minute</strong> time limit — auto-submits when time runs out`,
      `มีเวลา <strong>40 นาที</strong> — เมื่อหมดเวลาจะส่งข้อสอบอัตโนมัติ`
    );
  }
  const editText = document.getElementById('rule-edit-text');
  if (editText) {
    editText.innerHTML = I18N.pick(
      `You can <strong>go back and change answers</strong> anytime before submitting`,
      `สามารถ <strong>ย้อนกลับแก้ไขคำตอบ</strong>ได้ตลอดเวลาก่อนกดส่งข้อสอบ`
    );
  }
}

function pickQuestions() {
  const shuffled = shuffleArray(MOTO_TESTS);
  questions = shuffled.slice(0, TOTAL_QUESTIONS);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ── Start ──────────────────────────────────────────────────── */
function startExam() {
  document.getElementById('start-area').style.display = 'none';
  document.getElementById('exam-area').style.display  = 'block';
  updateHeaderLabels();
  initUI();
  renderQuestion(0);
  startTimer();
}

/* ── Timer ──────────────────────────────────────────────────── */
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      showSummary();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const min = Math.floor(remainingSeconds / 60);
  const sec = remainingSeconds % 60;
  document.getElementById('timer-display').textContent =
    `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  if (remainingSeconds <= 5 * 60) {
    document.getElementById('timer-box').classList.add('warning');
  }
}

/* ── UI init ────────────────────────────────────────────────── */
function initUI() {
  const dotsEl = document.getElementById('question-dots');
  dotsEl.innerHTML = '';
  questions.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'q-dot';
    dot.textContent = i + 1;
    dot.setAttribute('aria-label', I18N.pick(`Question ${i + 1}`, `ข้อที่ ${i + 1}`));
    dot.addEventListener('click', () => goToQuestion(i));
    dotsEl.appendChild(dot);
  });
}

function updateDotAriaLabels() {
  document.querySelectorAll('.q-dot').forEach((dot, i) => {
    dot.setAttribute('aria-label', I18N.pick(`Question ${i + 1}`, `ข้อที่ ${i + 1}`));
  });
}

/* ── Render ─────────────────────────────────────────────────── */
function renderQuestion(index) {
  currentIndex = index;
  const q     = translateQuestion(questions[index], I18N.getLanguage(), 'moto');
  const total = questions.length;
  const pct   = Math.round(((index + 1) / total) * 100);

  document.getElementById('progress-fill').style.width  = pct + '%';
  document.getElementById('progress-label').textContent = `${index + 1} / ${total}`;
  document.getElementById('question-num-label').textContent = I18N.pick(
    `Question ${index + 1} of ${total}`,
    `คำถามที่ ${index + 1} จาก ${total}`
  );
  document.getElementById('question-text').textContent = q.question;

  renderQuestionMedia(q);

  const choicesEl = document.getElementById('choices-list');
  choicesEl.innerHTML = '';
  q.choices.forEach((text, ci) => {
    const item = document.createElement('label');
    item.className = 'choice-item' + (answers[q.id] === ci ? ' selected' : '');
    item.setAttribute('for', `choice-${ci}`);
    item.innerHTML = `
      <input type="radio" id="choice-${ci}" name="choice"
        value="${ci}" ${answers[q.id] === ci ? 'checked' : ''}>
      <span class="choice-radio"></span>
      <span class="choice-label">${text}</span>
    `;
    item.addEventListener('click', () => selectChoice(q.id, ci));
    choicesEl.appendChild(item);
  });

  // Restore feedback if this question was already answered
  if (answers[q.id] !== undefined) {
    showMockFeedback(q, answers[q.id]);
  } else {
    hideMockFeedback();
  }

  updateDots();
  document.getElementById('btn-prev').disabled = index === 0;
  updateNextButton();
}

function renderQuestionMedia(q) {
  const mediaEl = document.getElementById('question-media');
  mediaEl.innerHTML = '';
  mediaEl.classList.remove('has-media');
  if (!q.questionSign) return;
  mediaEl.appendChild(createTrafficSign(q.questionSign));
  mediaEl.classList.add('has-media');
}

/* ── Choice ─────────────────────────────────────────────────── */
function selectChoice(questionId, choiceIndex) {
  answers[questionId] = choiceIndex;
  const rawQ = questions.find(q => q.id === questionId);
  const q    = rawQ ? translateQuestion(rawQ, I18N.getLanguage(), 'moto') : null;
  document.querySelectorAll('.choice-item').forEach((item, i) => {
    item.classList.toggle('selected', i === choiceIndex);
    const radio = item.querySelector('input[type="radio"]');
    if (radio) radio.checked = (i === choiceIndex);
  });
  if (q) showMockFeedback(q, choiceIndex);
  updateDots();
  updateNextButton();
}

function showMockFeedback(q, chosenIndex) {
  const isCorrect  = chosenIndex === q.answer;
  const box        = document.getElementById('mock-feedback');
  const correctText = q.answerText || q.choices[q.answer];

  // Color the choices
  document.querySelectorAll('.choice-item').forEach((item, i) => {
    item.classList.remove('choice-correct', 'choice-wrong');
    if (i === q.answer)                              item.classList.add('choice-correct');
    else if (i === chosenIndex && !isCorrect)        item.classList.add('choice-wrong');
  });

  if (isCorrect) {
    box.className = 'mock-feedback feedback-correct';
    box.innerHTML = `<strong>${I18N.pick('✓ Correct!', '✓ ถูกต้อง!')}</strong>`;
  } else {
    box.className = 'mock-feedback feedback-wrong';
    box.innerHTML = `<strong>${I18N.pick('✗ Incorrect', '✗ ผิด')}</strong> — ${I18N.pick('Answer', 'เฉลย')}: <span class="feedback-answer">${correctText}</span>`;
    if (q.explanation) {
      box.innerHTML += `<div class="feedback-explanation">💡 ${q.explanation}</div>`;
    }
  }
  box.style.display = 'block';
}

function hideMockFeedback() {
  const box = document.getElementById('mock-feedback');
  box.style.display = 'none';
  box.className = 'mock-feedback';
}

/* ── Navigation ─────────────────────────────────────────────── */
function goToQuestion(index) { renderQuestion(index); }
function prevQuestion() { if (currentIndex > 0) renderQuestion(currentIndex - 1); }
function nextQuestion() {
  if (currentIndex < questions.length - 1) renderQuestion(currentIndex + 1);
}

function updateNextButton() {
  const isLast = currentIndex === questions.length - 1;
  document.getElementById('btn-next').style.display   = isLast ? 'none' : 'inline-flex';
  document.getElementById('btn-submit').style.display = isLast ? 'inline-flex' : 'none';
}

function updateDots() {
  document.querySelectorAll('.q-dot').forEach((dot, i) => {
    const q = questions[i];
    dot.classList.remove('active', 'answered');
    if (i === currentIndex)              dot.classList.add('active');
    else if (answers[q.id] !== undefined) dot.classList.add('answered');
  });
}

/* ── Submit ─────────────────────────────────────────────────── */
function submitExam() {
  const unanswered = questions.length - Object.keys(answers).length;
  if (unanswered > 0) {
    const ok = window.confirm(
      I18N.pick(
        `You have ${unanswered} unanswered question(s).\nSubmit exam anyway?`,
        `ท่านยังไม่ได้ตอบ ${unanswered} ข้อ\nต้องการส่งข้อสอบหรือไม่?`
      )
    );
    if (!ok) return;
  }
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  showSummary();
}

function confirmExit() {
  if (window.confirm(I18N.pick(
    'Exit the mock exam? All answers will be lost.',
    'ออกจากการสอบ? คำตอบทั้งหมดจะหายไป'
  ))) {
    window.location.href = 'index.html';
  }
}

/* ── Summary ────────────────────────────────────────────────── */
function showSummary() {
  document.getElementById('exam-area').style.display    = 'none';
  document.getElementById('summary-area').style.display = 'block';

  const total    = questions.length;
  const answered = Object.keys(answers).length;
  const score    = questions.reduce(
    (sum, q) => sum + (answers[q.id] === q.answer ? 1 : 0), 0
  );
  const pct    = Math.round((score / total) * 100);
  const passed = score >= PASS_THRESHOLD;

  const banner = document.getElementById('result-banner');
  banner.className = 'result-banner ' + (passed ? 'pass' : 'fail');
  document.getElementById('result-icon').textContent  = passed ? '🎉' : '❌';
  document.getElementById('result-label').textContent = passed
    ? I18N.pick('PASSED (PASS)', 'ผ่าน (PASS)')
    : I18N.pick('FAILED (FAIL)', 'ไม่ผ่าน (FAIL)');
  document.getElementById('result-note').textContent  = I18N.pick(
    `Score ${score}/${total} — ${pct}% — Passing score: ${PASS_THRESHOLD}`,
    `คะแนน ${score}/${total} — ${pct}% — เกณฑ์ผ่าน ${PASS_THRESHOLD} ข้อ`
  );

  const passLabel = document.getElementById('summary-pass-label');
  if (passLabel) passLabel.textContent = I18N.pick('Pass', 'เกณฑ์ผ่าน');

  document.getElementById('summary-score').textContent       = score;
  document.getElementById('summary-total-score').textContent = total;
  document.getElementById('summary-pct').textContent         = pct;
  document.getElementById('summary-pass-threshold').textContent = PASS_THRESHOLD;
  document.getElementById('summary-pass-total').textContent  = total;
  document.getElementById('summary-answered').textContent    = answered;
  document.getElementById('summary-unanswered').textContent  = total - answered;

  if (window.DMVMonetization && typeof window.DMVMonetization.renderPassDonation === 'function') {
    window.DMVMonetization.renderPassDonation(passed, { score, total });
  }

  const tbody = document.getElementById('summary-tbody');
  tbody.innerHTML = '';
  const unansweredText = I18N.pick('Unanswered', 'ยังไม่ตอบ');
  const correctLabel   = I18N.pick('Correct', 'ถูก');
  const wrongLabel     = I18N.pick('Wrong', 'ผิด');

  questions.forEach((rawQ, i) => {
    const q = translateQuestion(rawQ, I18N.getLanguage(), 'moto');
    const hasAnswer = answers[q.id] !== undefined;
    const isCorrect = hasAnswer && answers[q.id] === q.answer;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${truncate(q.question, 55)}</td>
      <td>
        ${hasAnswer
          ? `<span class="badge-answered">${q.choices[answers[q.id]]}</span>`
          : `<span class="badge-skipped">${unansweredText}</span>`
        }
      </td>
      <td><span class="badge-answer">${q.answerText || q.choices[q.answer]}</span></td>
      <td>
        <span class="${isCorrect ? 'badge-correct' : 'badge-incorrect'}">
          ${isCorrect ? correctLabel : wrongLabel}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

/* ── Retake ─────────────────────────────────────────────────── */
function retakeExam() {
  answers          = {};
  currentIndex     = 0;
  remainingSeconds = EXAM_SECONDS;

  pickQuestions();

  document.getElementById('timer-display').textContent = '40:00';
  document.getElementById('timer-box').classList.remove('warning');
  document.getElementById('question-dots').innerHTML = '';

  document.getElementById('summary-area').style.display = 'none';
  document.getElementById('start-area').style.display   = 'flex';
}

/* ── Helpers ────────────────────────────────────────────────── */
function truncate(str, max) {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

/* ── Traffic sign SVG (mirrors motorcycle.js) ───────────────── */
function createTrafficSign(sign) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'traffic-sign');
  svg.setAttribute('viewBox', '0 0 220 160');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', sign.label || sign.text || 'traffic sign');

  const shape     = sign.shape     || 'rectangle';
  const fill      = sign.fill      || '#ffffff';
  const stroke    = sign.stroke    || '#111827';
  const textColor = sign.textColor || '#111827';

  if (shape === 'stop') {
    appendPolygon(svg, '110,12 158,32 178,80 158,128 110,148 62,128 42,80 62,32', fill, stroke, 5);
  } else if (shape === 'yield') {
    appendPolygon(svg, '110,140 28,24 192,24', fill, stroke, 5);
    appendPolygon(svg, '110,116 58,42 162,42', '#ffffff', '#ffffff', 0);
  } else if (shape === 'diamond') {
    appendPolygon(svg, '110,12 196,80 110,148 24,80', fill, stroke, 4);
  } else if (shape === 'pentagon') {
    appendPolygon(svg, '110,12 186,70 158,148 62,148 34,70', fill, stroke, 4);
  } else if (shape === 'circle-slash') {
    appendCircle(svg, 110, 80, 58, fill, stroke, 5);
    appendLine(svg, 72, 118, 148, 42, stroke, 8);
  } else if (shape === 'railroad') {
    appendCircle(svg, 110, 80, 62, fill, stroke, 5);
    appendLine(svg, 66, 124, 154, 36, stroke, 8);
    appendLine(svg, 66, 36, 154, 124, stroke, 8);
  } else {
    appendRect(svg, 36, 24, 148, 112, 8, fill, stroke, 4);
  }

  const lines    = Array.isArray(sign.lines) ? sign.lines : String(sign.text || '').split('\n');
  const fontSize = sign.fontSize || (lines.length > 3 ? 19 : 23);
  const startY   = 80 - ((lines.length - 1) * fontSize * 0.62);
  lines.forEach((line, i) => {
    appendText(svg, line, 110, startY + (i * fontSize * 1.18), fontSize, textColor);
  });

  return svg;
}

function appendRect(svg, x, y, width, height, radius, fill, stroke, strokeWidth) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  el.setAttribute('x', x);           el.setAttribute('y', y);
  el.setAttribute('width', width);   el.setAttribute('height', height);
  el.setAttribute('rx', radius);     el.setAttribute('fill', fill);
  el.setAttribute('stroke', stroke); el.setAttribute('stroke-width', strokeWidth);
  svg.appendChild(el);
}

function appendPolygon(svg, points, fill, stroke, strokeWidth) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
  el.setAttribute('points', points); el.setAttribute('fill', fill);
  el.setAttribute('stroke', stroke); el.setAttribute('stroke-width', strokeWidth);
  svg.appendChild(el);
}

function appendCircle(svg, cx, cy, r, fill, stroke, strokeWidth) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  el.setAttribute('cx', cx);         el.setAttribute('cy', cy);
  el.setAttribute('r', r);           el.setAttribute('fill', fill);
  el.setAttribute('stroke', stroke); el.setAttribute('stroke-width', strokeWidth);
  svg.appendChild(el);
}

function appendLine(svg, x1, y1, x2, y2, stroke, strokeWidth) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  el.setAttribute('x1', x1);         el.setAttribute('y1', y1);
  el.setAttribute('x2', x2);         el.setAttribute('y2', y2);
  el.setAttribute('stroke', stroke); el.setAttribute('stroke-width', strokeWidth);
  el.setAttribute('stroke-linecap', 'round');
  svg.appendChild(el);
}

function appendText(svg, value, x, y, fontSize, fill) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  el.setAttribute('x', x);           el.setAttribute('y', y);
  el.setAttribute('font-size', fontSize); el.setAttribute('fill', fill);
  el.textContent = value;
  svg.appendChild(el);
}
