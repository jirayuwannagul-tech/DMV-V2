/**
 * i18n.js — 6-Language UI Engine (English default + Thai, Spanish, Chinese, Vietnamese, Korean)
 * Lazy-loads assets/js/locales/ui-<lang>.js + active question bank translation on demand
 * so initial English page loads stay ultra-fast.
 */

const I18N_LANGS = [
  { code: 'en', label: 'English' },
  { code: 'th', label: 'ไทย' },
  { code: 'es', label: 'Español' },
  { code: 'zh', label: '中文' },
  { code: 'vi', label: 'Tiếng Việt' },
  { code: 'ko', label: '한국어' },
];

const I18N_DICT = {
  // ── Shared Chrome ────────────────────────────────────────────
  'lang.label': { en: 'Language', th: 'Language' },
  'lang.select': { en: 'Language', th: 'เลือกภาษา (Language)' },
  'header.title': { en: 'California DMV Practice Test', th: 'ข้อสอบใบขับขี่ California DMV' },
  'header.dept': { en: 'Department of Motor Vehicles', th: 'Department of Motor Vehicles' },
  'header.sub': { en: 'State of California — Driving Test Practice', th: 'State of California — ซ้อมสอบใบขับขี่' },
  'header.sub.handbook': { en: 'State of California — Driver Handbook', th: 'State of California — คู่มือผู้ขับขี่' },
  'header.sub.exam': { en: 'State of California — Practice Test Sets', th: 'State of California — ชุดข้อสอบใบขับขี่' },
  'header.sub.mock': { en: 'State of California — Timed Mock Exam', th: 'State of California — จำลองสอบจริง' },
  'nav.main': { en: 'Main navigation', th: 'เมนูหลัก' },
  'nav.home': { en: 'Home', th: 'หน้าแรก' },
  'nav.classc': { en: 'Class C Test', th: 'ข้อสอบ Class C' },
  'nav.mock': { en: 'Mock Exam', th: 'Mock Exam' },
  'nav.handbook': { en: 'Driver Handbook', th: 'คู่มือผู้ขับขี่' },
  'nav.back': { en: 'Back to Home', th: 'กลับหน้าหลัก' },
  'nav.back.licenses': { en: 'Back to License Types', th: 'กลับเลือกประเภทใบขับขี่' },
  'nav.back.category': { en: '← Back to Category', th: '← กลับหน้าหมวดใบขับขี่' },
  'nav.back.prev': { en: '← Back to Previous Page', th: '← ย้อนกลับหน้าเดิม' },
  'footer.text': {
    en: 'California DMV Written Test Practice — 6 Languages | Based on the official California Driver Handbook',
    th: 'California DMV Written Test Practice — ซ้อมสอบใบขับขี่ 6 ภาษา | ข้อมูลอ้างอิงจาก California Driver Handbook',
  },
  'footer.community': { en: '❤️ Exam Reviews & Support Creator', th: '❤️ รีวิวผลสอบ & ส่งกำลังใจผู้สร้าง' },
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
  'home.hero.title': { en: 'California DMV Practice Test', th: 'ซ้อมสอบใบขับขี่ California' },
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
  'hub.breadcrumb.home': { en: 'Home', th: 'หน้าหลัก' },

  // ── License Categories (license-data.js) ─────────────────────
  'lic.c.name': { en: 'Class C — Standard Passenger Vehicle', th: 'Class C — รถยนต์นั่งส่วนบุคคล' },
  'lic.c.desc': { en: 'Cars, vans, pickup trucks, and small RVs ≤ 26,000 lbs GVWR', th: 'รถยนต์ รถตู้ รถกระบะ รถบ้านเล็ก ≤ 26,000 ปอนด์' },
  'lic.m1.name': { en: 'Class M1 — Motorcycle', th: 'Class M1 — มอเตอร์ไซค์' },
  'lic.m1.desc': { en: 'All two-wheel motorcycles, motor-driven cycles, and motorized scooters', th: 'รถจักรยานยนต์ทุกประเภท รวมถึง scooter ขนาดใหญ่' },
  'lic.m2.name': { en: 'Class M2 — Moped & Motorized Scooter', th: 'Class M2 — Moped / จักรยานยนต์ไฟฟ้า' },
  'lic.m2.desc': { en: 'Motorized bicycles, mopeds (≤ 30 mph), and motorized scooters', th: 'Motorized bicycle, moped, electric bicycle (≤ 30 mph)' },
  'lic.nc-a.name': { en: 'Noncommercial Class A — Heavy Trailers', th: 'Non-commercial Class A — ลากรถพ่วง' },
  'lic.nc-a.desc': { en: 'Towing travel trailers (> 10,000 lbs) or fifth-wheel trailers (> 15,000 lbs GVWR)', th: 'ลาก Travel Trailer / 5th-wheel น้ำหนักเกินเกณฑ์ (> 10,000–15,000 ปอนด์)' },
  'lic.nc-b.name': { en: 'Noncommercial Class B — Large Motorhomes', th: 'Non-commercial Class B — รถบ้านขนาดใหญ่' },
  'lic.nc-b.desc': { en: 'Noncommercial housecars / motorhomes over 40 ft up to 45 ft long', th: 'Motorhome ยาว 40–45 ฟุต (ไม่ใช่เพื่อการพาณิชย์)' },
  'lic.cdl-ab.name': { en: 'CDL Class A & B — Heavy Commercial Vehicles', th: 'CDL Class A & B — รถพาณิชย์ขนาดใหญ่' },
  'lic.cdl-ab.desc': { en: 'Tractor-trailers (GCWR ≥ 26,001 lbs), heavy trucks, and buses', th: 'รถบรรทุกพ่วง (GCWR ≥ 26,001 ปอนด์) และรถบัสโดยสาร' },
  'lic.cdl-c.name': { en: 'CDL Class C — HazMat & Passenger', th: 'CDL Class C — HazMat & รถโดยสาร' },
  'lic.cdl-c.desc': { en: 'Vehicles carrying placarded HazMat or 16+ passengers (including driver)', th: 'ขนวัตถุอันตราย (HazMat) หรือรถโดยสารที่บรรทุกผู้โดยสาร ≥ 16 คน' },
  'mode.handbook.label': { en: 'Study Handbook', th: 'คู่มือผู้ขับขี่' },
  'mode.practice.label': { en: 'Practice Mode', th: 'ฝึกซ้อม' },
  'mode.exam.label': { en: 'Test Sets', th: 'ข้อสอบเป็นชุด' },
  'mode.mock.label': { en: 'Mock Exam', th: 'สอบจำลอง' },
  'mode.c.handbook.desc': { en: '9 chapters covering the California Driver Handbook', th: '9 บท แปลครบจาก California Driver Handbook' },
  'mode.c.practice.desc': { en: '205 shuffled questions with instant answers & no time limit', th: 'สุ่ม 205 ข้อ ตอบแล้วเห็นเฉลยทันที ไม่จำกัดเวลา' },
  'mode.c.exam.desc': { en: '12 structured test sets — practice set by set', th: '12 ชุด ชุดละ 10–15 ข้อ เลือกชุดที่ต้องการ' },
  'mode.c.mock.desc': { en: '46 questions, 40-minute timer, 83% (38/46) to pass', th: '46 ข้อ จับเวลา 40 นาที ผ่านเมื่อถูก ≥ 83%' },
  'mode.m1.handbook.desc': { en: 'California Motorcycle Handbook (DL 600M) + audio', th: 'California Motorcycle Handbook + เสียง AI' },
  'mode.m1.practice.desc': { en: '200 shuffled questions with instant feedback', th: 'สุ่มข้อสอบ 200 ข้อ ตอบแล้วเห็นเฉลยทันที' },
  'mode.m1.exam.desc': { en: '20 sets of 10 questions for Class M1', th: '20 ชุด ชุดละ 10 ข้อ แบบ Class M1' },
  'mode.m1.mock.desc': { en: 'Timed Class M1 simulated written exam', th: 'จำลองการสอบ Class M1 แบบจับเวลา' },
  'mode.cat.handbook.desc': { en: 'Official California DMV study handbook summary', th: 'คู่มือสรุปอ้างอิงจาก California DMV ทางการ' },
  'mode.cat.practice.desc': { en: '200 shuffled questions with instant feedback', th: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที' },
  'mode.cat.exam.desc': { en: '20 sets of 10 questions', th: '20 ชุด ชุดละ 10 ข้อ' },
  'mode.cat.mock.desc': { en: '46 questions, 40-minute timer (83% to pass)', th: '46 ข้อ จับเวลา 40 นาที (≥ 83%)' },

  // ── Exam / Practice / Mock UI ────────────────────────────────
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

  // ── Dynamic Exam Templates ───────────────────────────────────
  'dyn.q_of': { en: 'Question {cur} of {total}', th: 'คำถามที่ {cur} จาก {total}' },
  'dyn.n_questions': { en: '{n} Questions', th: '{n} ข้อ' },
  'dyn.set_n': { en: 'Set {n}', th: 'ชุดที่ {n}' },
  'dyn.score_cw': { en: 'Correct {c} | Wrong {w}', th: 'ถูก {c} | ผิด {w}' },
  'dyn.correct_excl': { en: 'Correct!', th: 'ถูกต้อง!' },
  'dyn.incorrect': { en: 'Incorrect', th: 'ผิด' },
  'dyn.answer_label': { en: 'Answer', th: 'เฉลย' },
  'dyn.correct': { en: 'Correct', th: 'ถูก' },
  'dyn.wrong': { en: 'Wrong', th: 'ผิด' },
  'dyn.unanswered': { en: 'Unanswered', th: 'ยังไม่ตอบ' },
  'dyn.skipped': { en: 'Skipped', th: 'ยังไม่ตอบ' },
  'dyn.pass': { en: 'PASS', th: 'ผ่าน (PASS)' },
  'dyn.fail': { en: 'FAIL', th: 'ไม่ผ่าน (FAIL)' },
  'dyn.result_note': {
    en: 'Score {score}/{total} ({pct}%) — Passing score: {pass}/{total}',
    th: 'คะแนน {score}/{total} — {pct}% — เกณฑ์ผ่าน {pass} ข้อ',
  },
  'dyn.confirm_submit': {
    en: 'You have {n} unanswered question(s).\nSubmit exam anyway?',
    th: 'ท่านยังไม่ได้ตอบ {n} ข้อ\nต้องการส่งข้อสอบหรือไม่?',
  },
  'dyn.confirm_exit': {
    en: 'Exit the mock exam? Your progress will be lost.',
    th: 'ออกจากการสอบ? คำตอบทั้งหมดจะหายไป',
  },

  // ── Donation & Sponsor (ads.js) ──────────────────────────────
  'ads.pass.heading': { en: '🎉 Congratulations! You Passed!', th: '🎉 ยินดีด้วย! คุณสอบผ่านแล้ว' },
  'ads.pass.text': {
    en: 'This practice site is 100% free. If it helped you pass, feel free to buy the creator a coffee or help cover server costs.',
    th: 'เว็บนี้เปิดให้ซ้อมฟรี 100% หากมีประโยชน์ สามารถเลี้ยงกาแฟหรือช่วยค่าเซิร์ฟเวอร์ผู้พัฒนาได้ตามสมัครใจครับ',
  },
  'ads.zelle.btn': { en: 'Scan Zelle QR', th: 'สแกน Zelle QR' },
  'ads.stripe.btn': { en: 'Credit Card / Apple Pay', th: 'บัตรเครดิต / Apple Pay' },
  'ads.sponsor1.title': {
    en: 'Stateside Secondhand Finder — US Vintage & Secondhand Sourcing to Thailand',
    th: 'Stateside Secondhand Finder — ฝากหาของมือสอง & ส่งของจากอเมริกากลับไทย',
  },
  'ads.sponsor1.desc': {
    en: 'Find guitars, basses, Sony/Nikon/Canon cameras & vintage collectibles from eBay & Reverb, or shop yourself and ship to Thailand.',
    th: 'ตามหาเบส กีตาร์ กล้อง Sony, Nikon, Canon และของสะสมวินเทจจาก eBay & Reverb หรือสั่งซื้อเองแล้วฝากส่งกลับไทยก็ได้',
  },
  'ads.sponsor1.cta': { en: 'Visit Website ↗', th: 'ฝากหาของ / ดูเว็บ ↗' },
  'ads.sponsor2.badge': { en: 'MONTHLY SPONSOR · 13 PAGES SITEWIDE', th: 'เปิดรับสปอนเซอร์รายเดือน · แสดงครบ 13 หน้า' },
  'ads.sponsor2.title': { en: 'Promote your business on cadmvthai.com', th: 'ลงโฆษณา / สปอนเซอร์รายเดือนบน cadmvthai.com' },
  'ads.sponsor2.desc': {
    en: 'Reach Thai residents and multilingual California DMV test-takers directly — ideal for driving schools, auto insurance agents, attorneys, and local CA businesses.',
    th: 'เข้าถึงคนไทยและผู้เตรียมสอบใบขับขี่แคลิฟอร์เนียโดยตรง (6 ภาษา) เหมาะสำหรับโรงเรียนสอนขับรถ ประกันรถยนต์ ทนายความ และธุรกิจใน CA',
  },
  'ads.sponsor2.hl1': { en: '📍 13 Pages Sitewide', th: '📍 แสดงครบ 13 หน้า' },
  'ads.sponsor2.hl2': { en: '🎯 CA DMV Learners (6 Languages)', th: '🎯 ผู้สอบใบขับขี่ CA (6 ภาษา)' },
  'ads.sponsor2.hl3': { en: '📅 Monthly Flat Rate', th: '📅 เหมาจ่ายรายเดือน' },
  'ads.sponsor2.cta': { en: '✉️ Email to Sponsor', th: '✉️ ติดต่อลงโฆษณา' },
  'ads.sponsor2.details': { en: 'Sponsor Details →', th: 'ดูรายละเอียด →' },
  'ads.email_prefix': { en: 'Email: ', th: 'ติดต่ออีเมล: ' },
  'ads.affiliate.badge': { en: 'USEFUL RESOURCES · NEXT STEPS', th: 'บริการแนะนำ · ขั้นตอนต่อไปหลังสอบ' },
  'ads.affiliate.heading': { en: 'Recommended Next Steps for California Drivers', th: 'บริการที่คนสอบใบขับขี่แคลิฟอร์เนียต้องใช้ต่อ' },
  'ads.affiliate.subtitle': {
    en: 'Helpful resources commonly needed after passing your California DMV written exam.',
    th: 'รวมลิงก์และบริการที่ช่วยเตรียมความพร้อมหลังสอบข้อเขียนผ่าน ไม่รบกวนการซ้อมข้อสอบ',
  },
  'ads.affiliate.disclosure': {
    en: 'Some links may be partner or affiliate links that help keep cadmvthai.com 100% free at no extra cost to you.',
    th: 'บางลิงก์อาจเป็นลิงก์พาร์ตเนอร์/Affiliate เพื่อช่วยสนับสนุนให้ cadmvthai.com เปิดให้ซ้อมฟรี 100% โดยไม่มีค่าใช้จ่ายเพิ่มสำหรับคุณ',
  },
  'ads.affiliate.ins.tag': { en: 'AUTO INSURANCE', th: 'ประกันรถยนต์ CA' },
  'ads.affiliate.ins.title': { en: 'Compare California Auto Insurance', th: 'เปรียบเทียบประกันรถยนต์ในแคลิฟอร์เนีย' },
  'ads.affiliate.ins.desc': {
    en: 'California requires proof of auto insurance to drive legally. Review coverage basics and compare rates for new drivers.',
    th: 'กฎหมายแคลิฟอร์เนียกำหนดให้รถทุกคันต้องมีประกันภัย ดูแนวทางเลือกความคุ้มครองและเปรียบเทียบเบี้ยสำหรับมือใหม่',
  },
  'ads.affiliate.ins.cta': { en: 'Compare Coverage ↗', th: 'ดูข้อมูลประกันรถ ↗' },
  'ads.affiliate.school.tag': { en: 'DRIVING & TRAFFIC SCHOOL', th: 'โรงเรียนสอนขับรถ' },
  'ads.affiliate.school.title': { en: 'CA Driving & Traffic School Courses', th: 'คอร์ส Traffic School / โรงเรียนสอนขับรถ' },
  'ads.affiliate.school.desc': {
    en: 'Find DMV-licensed behind-the-wheel driving schools or online traffic school courses across California.',
    th: 'ค้นหาโรงเรียนสอนขับรถภาคปฏิบัติที่ได้รับอนุญาตจาก CA DMV หรือคอร์ส Traffic School ออนไลน์',
  },
  'ads.affiliate.school.cta': { en: 'Browse Schools ↗', th: 'ดูรายชื่อโรงเรียน ↗' },
  'ads.affiliate.gear.tag': { en: 'CAR ESSENTIALS', th: 'อุปกรณ์ติดรถจำเป็น' },
  'ads.affiliate.gear.title': { en: 'New Driver Car Essentials', th: 'อุปกรณ์ติดรถที่มือใหม่ควรมีใน CA' },
  'ads.affiliate.gear.desc': {
    en: 'Hands-free phone mounts (required by CA law), dash cams, and roadside safety gear for your first drive.',
    th: 'ที่จับมือถือแบบแฮนด์ฟรี (กฎหมาย CA บังคับ), กล้องหน้ารถ และชุดอุปกรณ์ฉุกเฉินติดรถสำหรับมือใหม่',
  },
  'ads.affiliate.gear.cta': { en: 'View Essentials ↗', th: 'ดูอุปกรณ์ติดรถ ↗' },

  // ── Community (community.html & comments.js) ─────────────────
  'community.title': { en: 'Exam Reviews & Community — California DMV Practice', th: 'รีวิวผลสอบ & ส่งกำลังใจผู้สร้าง — ข้อสอบใบขับขี่ California DMV' },
  'community.heading': { en: 'Share Your Exam Result & Support the Creator', th: 'แชร์ผลสอบ & ส่งกำลังใจให้ผู้สร้าง' },
  'community.send.heart': { en: 'Send a Heart', th: 'กดส่งกำลังใจ' },
  'community.filter.all': { en: 'All', th: 'ทั้งหมด' },
  'community.filter.passed': { en: 'Passed', th: 'สอบผ่าน' },
  'community.filter.failed': { en: 'Not Passed Yet', th: 'ยังไม่ผ่าน' },
  'community.filter.cheer': { en: 'Cheers & Tips', th: 'กำลังใจ/อื่น ๆ' },
  'community.load.more': { en: 'Load More Comments', th: 'ดูคอมเมนต์เพิ่มเติม' },
  'community.all_posts': { en: 'All Posts', th: 'ข้อความทั้งหมด' },
  'community.post_btn': { en: 'Post', th: 'ส่ง' },
  'community.posting': { en: 'Posting...', th: 'กำลังส่ง...' },
  'community.read_btn': { en: 'Read', th: 'อ่าน' },
  'community.tag.passed': { en: 'Passed!', th: 'สอบผ่านแล้ว!' },
  'community.tag.passed.short': { en: '✅ Passed', th: '✅ สอบผ่าน' },
  'community.tag.failed': { en: 'Not Passed Yet', th: 'ยังไม่ผ่าน (สู้ใหม่)' },
  'community.tag.failed.short': { en: '💪 Not Passed', th: '💪 ไม่ผ่าน' },
  'community.tag.cheer': { en: 'Encouragement', th: 'ส่งกำลังใจ' },
  'community.tag.cheer.short': { en: '💖 Cheer', th: '💖 ส่งกำลังใจ' },
  'community.tag.studying': { en: 'Studying', th: 'เตรียมสอบ' },
  'community.tag.studying.short': { en: '📚 Studying', th: '📚 เตรียมสอบ' },
  'community.tag.feedback': { en: 'Feedback', th: 'แนะนำติชม' },
  'community.tag.feedback.short': { en: '💡 Feedback', th: '💡 แนะนำติชม' },
  'community.ph.passed': { en: 'Share your exam result or a quick tip...', th: 'พิมพ์แชร์ผลสอบสั้น ๆ...' },
  'community.ph.failed': { en: 'Share tricky questions or get encouragement...', th: 'พิมพ์แชร์จุดที่พลาดหรือขอกำลังใจ...' },
  'community.ph.cheer': { en: 'Leave a quick word of encouragement...', th: 'พิมพ์ส่งกำลังใจสั้น ๆ...' },
  'community.ph.studying': { en: 'Write a quick comment...', th: 'พิมพ์คอมเมนต์สั้น ๆ...' },
  'community.ph.feedback': { en: 'Share feedback or suggestions...', th: 'พิมพ์คำแนะนำสั้น ๆ...' },
  'community.min_chars': { en: 'Please enter at least 2 characters.', th: 'กรุณาพิมพ์ข้อความอย่างน้อย 2 ตัวอักษรครับ' },
  'community.posted_ok': { en: 'Comment posted ❤️ ', th: 'ส่งคอมเมนต์แล้ว ❤️ ' },
  'community.view_all': { en: 'View all →', th: 'อ่านทั้งหมด →' },
  'community.empty': {
    en: 'No reviews or comments yet — be the first to share your exam result above or tap the heart! ❤️',
    th: 'ยังไม่มีรีวิวหรือคอมเมนต์ — มาร่วมเป็นคนแรกที่พิมพ์แชร์ผลสอบด้านบน หรือกดหัวใจส่งกำลังใจให้ผู้สร้างกันนะครับ ❤️',
  },
  'community.just_now': { en: 'Just now', th: 'เมื่อสักครู่' },

  // ── Handbook Official Notice ─────────────────────────────────
  'hb.notice.title': { en: 'Official California DMV Handbook:', th: 'คู่มือ California DMV ทางการ:' },
  'hb.notice.body': {
    en: 'The audio study guide below is our Thai-narrated summary. Read the official California DMV Handbook in your language here:',
    th: 'คู่มือสรุปพร้อมเสียงบรรยายด้านล่างจัดทำเป็นภาษาไทย',
  },
  'hb.notice.link': { en: 'Official California DMV Handbooks ↗', th: 'คู่มือ California DMV ทางการ ↗' },
  'hb.notice.practice': { en: 'Start Practice Questions in Your Language →', th: 'เริ่มฝึกข้อสอบในภาษาที่เลือก →' },
};

const I18N = (function () {
  const STORAGE_KEY = 'dmv_lang';
  const FALLBACK = 'en';
  const supported = I18N_LANGS.map(l => l.code);
  const loadedLocales = { en: true, th: true };
  const localePromises = {};

  function readInitialLang() {
    // Pages under /th/ are the crawlable Thai version: always start in Thai.
    try { if (/^\/th(\/|$)/.test(location.pathname)) return 'th'; } catch (_) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && supported.includes(saved)) return saved;
    } catch (_) {}
    return FALLBACK;
  }

  let current = readInitialLang();

  function registerLocale(lang, entries) {
    if (!lang || !entries) return;
    Object.keys(entries).forEach(key => {
      if (!I18N_DICT[key]) I18N_DICT[key] = {};
      I18N_DICT[key][lang] = entries[key];
    });
    loadedLocales[lang] = true;
  }

  function ensureLocaleLoaded(lang) {
    if (!lang || loadedLocales[lang]) return Promise.resolve();
    if (localePromises[lang]) return localePromises[lang];

    localePromises[lang] = new Promise(resolve => {
      const script = document.createElement('script');
      script.src = '/assets/js/locales/ui-' + lang + '.js';
      script.async = true;
      script.onload = () => { loadedLocales[lang] = true; resolve(); };
      script.onerror = () => resolve();
      document.head.appendChild(script);
    });
    return localePromises[lang];
  }

  function t(key) {
    const entry = I18N_DICT[key];
    if (!entry) return key;
    return entry[current] || entry.en || entry.th || key;
  }

  function tf(key, params) {
    let str = t(key);
    if (params) {
      Object.keys(params).forEach(k => {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
      });
    }
    return str;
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

  function notifyLanguageChange(lang) {
    document.documentElement.lang = lang;
    apply();
    document.querySelectorAll('.lang-switcher select').forEach(sel => { sel.value = lang; });
    document.dispatchEvent(new CustomEvent('dmv:languagechange', { detail: { lang } }));
  }

  function setLanguage(lang) {
    if (!supported.includes(lang) || lang === current) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}

    const qPromise = typeof window.ensureActiveQuestionTranslations === 'function'
      ? window.ensureActiveQuestionTranslations(lang)
      : Promise.resolve();

    Promise.all([ensureLocaleLoaded(lang), qPromise]).then(() => {
      if (current === lang) notifyLanguageChange(lang);
    });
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
    if (!loadedLocales[current]) {
      const qPromise = typeof window.ensureActiveQuestionTranslations === 'function'
        ? window.ensureActiveQuestionTranslations(current)
        : Promise.resolve();
      Promise.all([ensureLocaleLoaded(current), qPromise]).then(() => {
        notifyLanguageChange(current);
      });
    } else {
      apply();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  return {
    t,
    tf,
    pick,
    isThai,
    apply,
    setLanguage,
    getLanguage,
    registerLocale,
    ensureLocaleLoaded,
    languages: I18N_LANGS,
  };
})();
