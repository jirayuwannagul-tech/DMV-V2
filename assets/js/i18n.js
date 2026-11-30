/**
 * i18n.js — Bilingual UI Engine (English default + Thai)
 * Supports:
 *   - data-i18n="key"
 *   - data-i18n-html="key"
 *   - data-i18n-placeholder="key"
 *   - data-i18n-attr="aria-label:key;title:key2"
 *   - I18N.t(key), I18N.pick(en, th), I18N.getLanguage(), I18N.setLanguage(lang)
 */

const I18N_LANGS = [
  { code: 'en', label: 'English' },
  { code: 'th', label: 'ไทย' },
];

const I18N_DICT = {
  // ── Shared Chrome ────────────────────────────────────────────
  'lang.label': { en: 'Language', th: 'Language' },
  'lang.select': { en: 'Language', th: 'เลือกภาษา (Language)' },
  'header.title': { en: 'California DMV Practice Test', th: 'ข้อสอบใบขับขี่ California DMV' },
  'header.dept': { en: 'Department of Motor Vehicles', th: 'Department of Motor Vehicles' },
  'header.sub': { en: 'State of California — Driving Test Practice', th: 'State of California — ซ้อมสอบใบขับขี่' },
  'header.sub.handbook': { en: 'State of California — Driver Handbook', th: 'State of California — คู่มือผู้ขับขี่ภาษาไทย' },
  'header.sub.exam': { en: 'State of California — Practice Test Sets', th: 'State of California — ชุดข้อสอบใบขับขี่' },
  'header.sub.mock': { en: 'State of California — Timed Mock Exam', th: 'State of California — จำลองสอบจริง' },
  'nav.main': { en: 'Main navigation', th: 'เมนูหลัก' },
  'nav.home': { en: 'Home', th: 'หน้าแรก' },
  'nav.classc': { en: 'Class C Test', th: 'ข้อสอบ Class C' },
  'nav.mock': { en: 'Mock Exam', th: 'Mock Exam' },
  'nav.handbook': { en: 'Driver Handbook', th: 'คู่มือผู้ขับขี่' },
  'nav.back': { en: 'Back to Home', th: 'กลับหน้าหลัก' },
  'nav.back.licenses': { en: 'Back to License Types', th: 'กลับเลือกประเภทใบขับขี่' },
  'footer.text': {
    en: 'California DMV Written Test Practice — English & Thai | Based on the official California Driver Handbook',
    th: 'California DMV Written Test Practice — ซ้อมสอบใบขับขี่ภาษาอังกฤษและไทย | ข้อมูลอ้างอิงจาก California Driver Handbook',
  },
  'footer.community': { en: '❤️ Exam Reviews & Support Creator', th: '❤️ รีวิวผลสอบ & ส่งกำลังใจผู้สร้าง' },
  'footer.disclaimer': {
    en: 'Unofficial practice site — not affiliated with the California DMV.',
    th: 'เว็บไซต์ซ้อมสอบไม่เป็นทางการ — ไม่เกี่ยวข้องกับ California DMV',
  },
  'footer.source': {
    en: 'Content based on the official California DMV Driver Handbook.',
    th: 'เนื้อหาอ้างอิงจากคู่มือ California DMV Driver Handbook ทางการ',
  },
  'cbar.fallback': {
    en: '💬 Share your exam result / cheer on the creator & read all reviews →',
    th: '💬 พิมพ์แชร์ผลสอบ / ส่งกำลังใจ และอ่านคอมเมนต์ทั้งหมด →',
  },
  'ad.label': { en: 'Sponsored', th: 'พื้นที่โฆษณา' },

  // ── Home (index.html) ────────────────────────────────────────
  'home.title': {
    en: 'California DMV Practice Test — Free Written Exam Prep',
    th: 'DMV Practice Test — ซ้อมสอบใบขับขี่ California ฟรี',
  },
  'home.hero.title': {
    en: 'California DMV Practice Test',
    th: 'ซ้อมสอบใบขับขี่ California',
  },
  'home.hero.desc': {
    en: 'Practice real-style California DMV written test questions.<br>Master road signs and traffic laws with confidence.',
    th: 'ฝึกทำข้อสอบจากแนวข้อสอบ DMV ที่พบบ่อย<br>เข้าใจป้ายจราจรและกฎการขับขี่ได้มั่นใจกว่าเดิม',
  },
  'home.info.total': { en: 'Questions', th: 'ข้อ' },
  'home.info.sets': { en: 'Test Sets', th: 'ชุด' },
  'home.info.pass': { en: '83% to Pass', th: 'เกณฑ์ผ่าน 83%' },
  'home.cta.start': { en: 'Start Practicing Now', th: 'เริ่มทำข้อสอบทันที' },
  'home.cta.mock': { en: 'Take Mock Exam', th: 'จำลองสอบจริง (Mock Exam)' },
  'home.mockup.progress': { en: 'Progress', th: 'ความก้าวหน้า' },
  'home.mockup.signs': { en: 'Road Signs', th: 'ป้ายจราจร' },
  'home.mockup.rules': { en: 'Traffic Laws', th: 'กฎการขับขี่' },
  'home.mockup.safety': { en: 'Safe Driving', th: 'การขับขี่ปลอดภัย' },
  'home.mockup.phone': { en: 'Test Set 5 · 12/20', th: 'ข้อสอบชุดที่ 5 · 12/20' },
  'home.grid.title': { en: 'Choose Your License Type', th: 'เลือกประเภทใบขับขี่ที่ต้องการฝึก' },
  'home.grid.sub': {
    en: 'Select the California DMV license category you are preparing for.',
    th: 'เลือกประเภทใบขับขี่เพื่อเริ่มฝึกทำข้อสอบให้ตรงกับสิ่งที่คุณต้องการ',
  },
  'home.reference.text': { en: 'Study materials based on the official', th: 'เนื้อหาและแนวข้อสอบอ้างอิงจาก' },
  'home.reference.link': { en: 'California DMV Driver Handbook', th: 'California DMV Driver Handbook' },
  'home.sample.heading': { en: 'Try a Sample Question', th: 'ลองดูรูปแบบข้อสอบ' },
  'home.sample.meta': { en: 'Question 7 of 20', th: 'ข้อ 7 จาก 20' },
  'home.sample.q': { en: 'What must you do when you see a STOP sign?', th: 'เมื่อเห็นป้าย STOP ผู้ขับขี่ควรทำอย่างไร' },
  'home.sample.a': { en: 'Slow down and keep driving', th: 'ชะลอความเร็วแล้วไปต่อ' },
  'home.sample.b': { en: 'Come to a complete stop before the limit line', th: 'หยุดรถสนิทก่อนเส้นหยุด' },
  'home.sample.c': { en: 'Turn on hazard lights and drive through', th: 'เปิดไฟฉุกเฉินแล้วขับผ่าน' },
  'home.sample.d': { en: 'Honk your horn so other cars stop', th: 'บีบแตรให้รถอื่นหยุด' },
  'home.sample.exp.title': { en: 'Explanation', th: 'คำอธิบายเฉลย' },
  'home.sample.exp.body': {
    en: 'At a STOP sign, you must come to a complete stop behind the limit line, crosswalk, or before entering the intersection. Check left, right, and ahead before proceeding safely.',
    th: 'เมื่อเห็นป้าย STOP ผู้ขับขี่ต้องหยุดรถสนิทก่อนเส้นหยุดหรือทางแยก ตรวจสอบความปลอดภัยทั้งซ้าย ขวา และด้านหน้า ก่อนจึงจะขับต่อไปได้อย่างปลอดภัย',
  },
  'home.feature.anywhere': { en: 'Practice Anywhere', th: 'ฝึกได้ทุกที่' },
  'home.feature.mobile': { en: 'Mobile Friendly', th: 'รองรับมือถือ' },
  'home.feature.free': { en: '100% Free to Use', th: 'เริ่มต้นใช้งานฟรี' },
  'home.support.chip': { en: 'Support Creator', th: 'สนับสนุนผู้พัฒนา' },
  'home.support.close': { en: 'Close support dialog', th: 'ปิดหน้าต่างสนับสนุน' },
  'home.support.modal.title': { en: 'Support the Creator', th: 'สนับสนุนผู้พัฒนา' },
  'home.support.modal.text': {
    en: 'This site is 100% free to help everyone prepare for the California DMV exam. If you found it helpful, you can optionally support server costs below.',
    th: 'เว็บไซต์นี้จัดทำขึ้นเพื่อช่วยผู้สอบใบขับขี่ฟรี 100% หากมีประโยชน์ สามารถสนับสนุนค่าเว็บไซต์ได้ตามสมัครใจครับ',
  },
  'home.support.modal.note': {
    en: 'Not an official California DMV website. No payment is ever required to use this site.',
    th: 'ไม่ใช่เว็บไซต์ทางการของ California DMV และไม่มีการบังคับชำระเงินเพื่อใช้งาน',
  },
  'home.card.ready': { en: 'Available', th: 'พร้อมใช้งาน' },
  'home.card.soon': { en: 'Coming Soon', th: 'เร็ว ๆ นี้' },
  'home.card.other.code': { en: 'Other Classes', th: 'หมวดอื่น ๆ' },
  'home.card.other.name': { en: 'M2, RV/Trailer & CDL', th: 'ใบขับขี่ประเภทอื่น' },

  // ── License Hub (license.html) ───────────────────────────────
  'hub.breadcrumb.home': { en: 'Home', th: 'หน้าหลัก' },

  // ── Exam / Practice / Mock Shared UI ─────────────────────────
  'exam.label': { en: 'Test Set', th: 'ชุดข้อสอบ' },
  'practice.label': { en: 'Practice Mode', th: 'ฝึกซ้อม' },
  'practice.title': { en: 'DMV — Practice Mode (Class C)', th: 'DMV — ฝึกซ้อมข้อสอบ Class C' },
  'exam.page.title': { en: 'DMV — Practice Test Set', th: 'DMV — ทำชุดข้อสอบ' },
  'mock.page.title': { en: 'DMV — Mock Exam (Class C)', th: 'DMV — สอบจำลอง (Mock Exam)' },
  'moto.title': { en: 'DMV — Motorcycle Practice (Class M1)', th: 'DMV — ฝึกซ้อมข้อสอบใบขับขี่มอเตอร์ไซค์' },
  'moto.label': { en: 'Motorcycle', th: 'มอเตอร์ไซค์' },
  'moto.exam.title': { en: 'DMV — Motorcycle Test Sets (Class M1)', th: 'DMV — ข้อสอบเป็นชุด มอเตอร์ไซค์ (Class M1)' },
  'moto.mock.title': { en: 'DMV — Motorcycle Mock Exam (Class M1)', th: 'DMV — สอบจำลอง มอเตอร์ไซค์ (Class M1)' },
  'moto.summary.title': { en: 'Practice Summary — Motorcycle (Class M1)', th: 'สรุปผลการฝึกซ้อม — ใบขับขี่มอเตอร์ไซค์' },
  'btn.prev': { en: 'Previous', th: 'ข้อก่อนหน้า' },
  'btn.next': { en: 'Next', th: 'ข้อถัดไป' },
  'btn.submit': { en: 'Submit Exam', th: 'ส่งข้อสอบ' },
  'btn.finish': { en: 'View Summary', th: 'ดูสรุปผล' },
  'btn.retake': { en: 'Retake Exam', th: 'ทำข้อสอบใหม่' },
  'btn.restart': { en: 'Practice Again', th: 'ฝึกซ้อมรอบใหม่' },
  'btn.start.mock': { en: 'Start Mock Exam', th: 'เริ่มทำข้อสอบจำลอง' },
  'btn.exit': { en: 'Exit', th: 'ออกจากหน้าสอบ' },
  'summary.title.exam': { en: 'Exam Summary', th: 'สรุปผลคะแนน' },
  'summary.title.practice': { en: 'Practice Summary', th: 'สรุปผลการฝึกซ้อม' },
  'summary.title.mock': { en: 'Mock Exam Result', th: 'ผลการสอบจำลอง (Mock Exam)' },
  'summary.stat.score': { en: 'Score', th: 'คะแนนที่ได้' },
  'summary.stat.correct': { en: 'Correct', th: 'ตอบถูก' },
  'summary.stat.wrong': { en: 'Wrong', th: 'ตอบผิด' },
  'summary.stat.answered': { en: 'Answered', th: 'ตอบแล้ว' },
  'summary.stat.unanswered': { en: 'Unanswered', th: 'ยังไม่ตอบ' },
  'summary.stat.skipped': { en: 'Skipped', th: 'ข้าม/ยังไม่ตอบ' },
  'summary.stat.pct': { en: 'Accuracy', th: 'ร้อยละ' },
  'summary.th.num': { en: '#', th: 'ข้อ' },
  'summary.th.question': { en: 'Question', th: 'คำถาม' },
  'summary.th.yours': { en: 'Your Answer', th: 'คำตอบของคุณ' },
  'summary.th.correct': { en: 'Correct Answer', th: 'เฉลยที่ถูกต้อง' },
  'summary.th.result': { en: 'Result', th: 'ผล' },
  'mock.start.title': { en: 'California DMV Mock Exam', th: 'จำลองสอบใบขับขี่ California DMV' },
  'mock.start.desc': {
    en: 'Simulates the real California DMV written test with a countdown timer and passing threshold.',
    th: 'จำลองบรรยากาศการสอบจริงแบบจับเวลา พร้อมตรวจคะแนนและเกณฑ์ผ่านทันทีเมื่อส่งข้อสอบ',
  },
  'mock.rule.questions': { en: '46 random questions', th: 'สุ่มข้อสอบ 46 ข้อ' },
  'mock.rule.time': { en: '40-minute time limit', th: 'จับเวลา 40 นาที' },
  'mock.rule.pass': { en: 'Pass with 38/46 (83%)', th: 'ผ่านเมื่อตอบถูก ≥ 38 ข้อ (83%)' },
  'mock.moto.rule.questions': { en: '25 random questions', th: 'สุ่มข้อสอบ 25 ข้อ' },
  'mock.moto.rule.time': { en: '30-minute time limit', th: 'จับเวลา 30 นาที' },
  'mock.moto.rule.pass': { en: 'Pass with 21/25 (84%)', th: 'ผ่านเมื่อตอบถูก ≥ 21 ข้อ (84%)' },

  // ── Community (community.html) ───────────────────────────────
  'community.title': { en: 'Exam Reviews & Community — California DMV Practice', th: 'รีวิวผลสอบ & ส่งกำลังใจผู้สร้าง — ข้อสอบใบขับขี่ California DMV' },
  'community.heading': { en: 'Share Your Exam Result & Support the Creator', th: 'แชร์ผลสอบ & ส่งกำลังใจให้ผู้สร้าง' },
  'community.sub': {
    en: 'Passed or still studying? Leave a quick note or tap the heart to cheer on fellow test-takers!',
    th: 'สอบผ่านแล้ว หรือกำลังเตรียมตัว? มาแชร์ประสบการณ์หรือกดหัวใจส่งกำลังใจให้เพื่อน ๆ และผู้พัฒนาเว็บกันครับ',
  },
  'community.hearts.label': { en: 'Total Hearts', th: 'หัวใจทั้งหมด' },
  'community.comments.label': { en: 'Comments', th: 'คอมเมนต์' },
  'community.send.heart': { en: 'Send a Heart', th: 'กดส่งกำลังใจ' },
  'community.filter.all': { en: 'All', th: 'ทั้งหมด' },
  'community.filter.passed': { en: 'Passed', th: 'สอบผ่าน' },
  'community.filter.failed': { en: 'Not Passed Yet', th: 'ยังไม่ผ่าน' },
  'community.filter.cheer': { en: 'Cheers & Tips', th: 'กำลังใจ/อื่น ๆ' },
  'community.load.more': { en: 'Load More Comments', th: 'ดูคอมเมนต์เพิ่มเติม' },
};

const I18N = (function () {
  const STORAGE_KEY = 'dmv_lang';
  const FALLBACK = 'en';
  const supported = I18N_LANGS.map(l => l.code);

  function readInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && supported.includes(saved)) return saved;
    } catch (_) {}
    return FALLBACK;
  }

  let current = readInitialLang();

  function t(key) {
    const entry = I18N_DICT[key];
    if (!entry) return key;
    return entry[current] || entry.en || entry.th || key;
  }

  function isThai() {
    return current === 'th';
  }

  function pick(enText, thText) {
    return current === 'th' ? thText : enText;
  }

  function apply(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N_DICT[key]) el.textContent = t(key);
    });
    root.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (I18N_DICT[key]) el.innerHTML = t(key);
    });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N_DICT[key]) el.setAttribute('placeholder', t(key));
    });
    root.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
        const parts = pair.split(':').map(s => s && s.trim());
        if (parts[0] && parts[1] && I18N_DICT[parts[1]]) {
          el.setAttribute(parts[0], t(parts[1]));
        }
      });
    });
  }

  function setLanguage(lang) {
    if (!supported.includes(lang) || lang === current) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    apply();
    document.querySelectorAll('.lang-switcher select').forEach(sel => { sel.value = lang; });
    document.dispatchEvent(new CustomEvent('dmv:languagechange', { detail: { lang } }));
  }

  function getLanguage() {
    return current;
  }

  function buildSwitcher(idx) {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switcher';
    const selectId = 'dmv-lang-select' + (idx ? '-' + idx : '');

    const label = document.createElement('label');
    label.className = 'lang-switcher-label';
    label.setAttribute('for', selectId);
    label.textContent = '🌐 Language';

    const select = document.createElement('select');
    select.id = selectId;
    select.setAttribute('aria-label', 'Language');

    I18N_LANGS.forEach(({ code, label: optLabel }) => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = optLabel;
      if (code === current) opt.selected = true;
      select.appendChild(opt);
    });

    select.addEventListener('change', e => setLanguage(e.target.value));
    wrap.appendChild(label);
    wrap.appendChild(select);
    return wrap;
  }

  function mountSwitcher() {
    let idx = 0;
    document.querySelectorAll('.site-header').forEach(header => {
      if (header.querySelector('.lang-switcher')) return;
      header.appendChild(buildSwitcher(idx++));
    });
  }

  function init() {
    document.documentElement.lang = current;
    mountSwitcher();
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return { t, pick, isThai, apply, setLanguage, getLanguage, languages: I18N_LANGS };
})();
