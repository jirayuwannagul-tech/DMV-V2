/* ============================================================
   category-runner.js — ตัวโหลดข้อมูลและจัดการหน้าฝึกซ้อม/สอบ/คู่มือ
   สำหรับหมวด M2, Non-com A, Non-com B, CDL A/B, CDL C
   ============================================================ */
(function () {
  'use strict';

  const VALID_TYPES = ['m2', 'nc-a', 'nc-b', 'cdl-ab', 'cdl-c'];

  function getType() {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('type') || 'm2';
    return VALID_TYPES.includes(t) ? t : 'm2';
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Failed to load ' + src));
      document.body.appendChild(s);
    });
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getLicenseMeta(typeId) {
    if (typeof LICENSE_TYPES !== 'undefined') {
      const found = LICENSE_TYPES.find(l => l.id === typeId);
      if (found) return found;
    }
    return { id: typeId, code: typeId.toUpperCase(), name: typeId.toUpperCase(), icon: '📘' };
  }

  window.DMVCategory = {
    getType,
    loadScript,
    shuffleArray,
    getLicenseMeta,
  };
})();
