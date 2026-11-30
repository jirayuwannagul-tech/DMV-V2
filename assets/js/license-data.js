/**
 * license-data.js — ข้อมูล 7 ประเภทใบขับขี่ California DMV
 * ใช้ใน index.html (card grid) และ license.html (hub page)
 */
const LICENSE_TYPES = [
  {
    id: 'c',
    code: 'Class C',
    icon: '🚗',
    color: '#1d4ed8',
    name: 'Class C — รถยนต์นั่งส่วนบุคคล',
    desc: 'รถยนต์ รถตู้ รถกระบะ รถบ้านเล็ก ≤ 26,000 ปอนด์',
    modes: {
      handbook: { url: 'handbook.html',          label: 'คู่มือผู้ขับขี่',   desc: '9 บท แปลครบจาก California Driver Handbook', available: true },
      practice: { url: 'practice.html',           label: 'ฝึกซ้อม',          desc: 'สุ่ม 190 ข้อ ตอบแล้วเห็นเฉลยทันที ไม่จำกัดเวลา', available: true },
      exam:     { url: 'exam.html?test=1',         label: 'ข้อสอบเป็นชุด',    desc: '12 ชุด ๆ ละ 15 ข้อ เลือกชุดที่ต้องการ',         available: true },
      mock:     { url: 'mock-exam.html',           label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที ผ่านเมื่อถูก ≥ 83%',     available: true },
    },
  },
  {
    id: 'm1',
    code: 'Class M1',
    icon: '🏍️',
    color: '#ea580c',
    name: 'Class M1 — มอเตอร์ไซค์',
    desc: 'รถจักรยานยนต์ทุกประเภท รวมถึง scooter ขนาดใหญ่',
    modes: {
      handbook: { url: 'motorcycle-handbook.html',  label: 'คู่มือผู้ขับขี่',   desc: 'California Motorcycle Handbook + เสียง AI', available: true },
      practice: { url: 'motorcycle.html',          label: 'ฝึกซ้อม',          desc: 'สุ่มข้อสอบ 200 ข้อ ตอบแล้วเห็นเฉลยทันที',   available: true },
      exam:     { url: 'motorcycle-exam.html?test=1', label: 'ข้อสอบเป็นชุด', desc: '20 ชุด ๆ ละ 10 ข้อ แบบ Class M1',           available: true },
      mock:     { url: 'motorcycle-mock-exam.html',label: 'สอบจำลอง',         desc: 'จำลองการสอบ Class M1 แบบจับเวลา',            available: true },
    },
  },
  {
    id: 'm2',
    code: 'Class M2',
    icon: '🛵',
    color: '#0891b2',
    name: 'Class M2 — Moped / จักรยานยนต์ไฟฟ้า',
    desc: 'Motorized bicycle, moped, electric bicycle (≤ 30 mph)',
    modes: {
      handbook: { url: 'category-handbook.html?type=m2',  label: 'คู่มือผู้ขับขี่',   desc: 'California Motorcycle & E-Bike Handbook',       available: true },
      practice: { url: 'category-practice.html?type=m2',  label: 'ฝึกซ้อม',          desc: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที',               available: true },
      exam:     { url: 'category-exam.html?type=m2',      label: 'ข้อสอบเป็นชุด',    desc: '20 ชุด ๆ ละ 10 ข้อ แบบ Class M2',                available: true },
      mock:     { url: 'category-mock-exam.html?type=m2', label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที (≥ 83%)',                 available: true },
    },
  },
  {
    id: 'nc-a',
    code: 'Non-com A',
    icon: '🚐',
    color: '#65a30d',
    name: 'Non-commercial Class A — ลากรถพ่วง',
    desc: 'ลาก Travel Trailer / 5th-wheel น้ำหนักเกินเกณฑ์ (> 10,000–15,000 ปอนด์)',
    modes: {
      handbook: { url: 'category-handbook.html?type=nc-a',  label: 'คู่มือผู้ขับขี่',   desc: 'California RV & Trailers Handbook (DL 648)',    available: true },
      practice: { url: 'category-practice.html?type=nc-a',  label: 'ฝึกซ้อม',          desc: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที',               available: true },
      exam:     { url: 'category-exam.html?type=nc-a',      label: 'ข้อสอบเป็นชุด',    desc: '20 ชุด ๆ ละ 10 ข้อ Non-com Class A',             available: true },
      mock:     { url: 'category-mock-exam.html?type=nc-a', label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที (≥ 83%)',                 available: true },
    },
  },
  {
    id: 'nc-b',
    code: 'Non-com B',
    icon: '🚌',
    color: '#0f766e',
    name: 'Non-commercial Class B — รถบ้านขนาดใหญ่',
    desc: 'Motorhome ยาว 40–45 ฟุต (ไม่ใช่เพื่อการพาณิชย์)',
    modes: {
      handbook: { url: 'category-handbook.html?type=nc-b',  label: 'คู่มือผู้ขับขี่',   desc: 'California RV & Trailers Handbook (DL 648)',    available: true },
      practice: { url: 'category-practice.html?type=nc-b',  label: 'ฝึกซ้อม',          desc: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที',               available: true },
      exam:     { url: 'category-exam.html?type=nc-b',      label: 'ข้อสอบเป็นชุด',    desc: '20 ชุด ๆ ละ 10 ข้อ Non-com Class B',             available: true },
      mock:     { url: 'category-mock-exam.html?type=nc-b', label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที (≥ 83%)',                 available: true },
    },
  },
  {
    id: 'cdl-ab',
    code: 'CDL A/B',
    icon: '🚛',
    color: '#7c3aed',
    name: 'CDL Class A & B — รถพาณิชย์ขนาดใหญ่',
    desc: 'รถบรรทุกพ่วง (GCWR ≥ 26,001 ปอนด์) และรถบัสโดยสาร',
    modes: {
      handbook: { url: 'category-handbook.html?type=cdl-ab',  label: 'คู่มือผู้ขับขี่',   desc: 'California Commercial Driver Handbook (DL 650)', available: true },
      practice: { url: 'category-practice.html?type=cdl-ab',  label: 'ฝึกซ้อม',          desc: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที',               available: true },
      exam:     { url: 'category-exam.html?type=cdl-ab',      label: 'ข้อสอบเป็นชุด',    desc: '20 ชุด ๆ ละ 10 ข้อ CDL Class A & B',             available: true },
      mock:     { url: 'category-mock-exam.html?type=cdl-ab', label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที (≥ 83%)',                 available: true },
    },
  },
  {
    id: 'cdl-c',
    code: 'CDL C',
    icon: '⚠️',
    color: '#b45309',
    name: 'CDL Class C — HazMat & รถโดยสาร',
    desc: 'ขนวัตถุอันตราย (HazMat) หรือรถโดยสารที่บรรทุกผู้โดยสาร ≥ 16 คน',
    modes: {
      handbook: { url: 'category-handbook.html?type=cdl-c',  label: 'คู่มือผู้ขับขี่',   desc: 'CDL Class C, HazMat & Passenger (DL 650)',       available: true },
      practice: { url: 'category-practice.html?type=cdl-c',  label: 'ฝึกซ้อม',          desc: 'สุ่ม 200 ข้อ ตอบแล้วเห็นเฉลยทันที',               available: true },
      exam:     { url: 'category-exam.html?type=cdl-c',      label: 'ข้อสอบเป็นชุด',    desc: '20 ชุด ๆ ละ 10 ข้อ CDL Class C',                 available: true },
      mock:     { url: 'category-mock-exam.html?type=cdl-c', label: 'สอบจำลอง',         desc: '46 ข้อ จับเวลา 40 นาที (≥ 83%)',                 available: true },
    },
  },
];
