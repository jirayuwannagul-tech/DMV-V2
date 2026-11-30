/* ============================================================
   Monetization, Donation, Sponsor & AdSense Configuration
   ศูนย์กลางตั้งค่าทั้ง 3 ส่วนในไฟล์เดียว (รองรับทุกหน้า)
   1. DONATION_CONFIG  — ปุ่มบริจาคตอนสอบผ่าน (Zelle QR + Stripe)
   2. SPONSOR_CONFIG   — ช่องรับสปอนเซอร์ (.sponsor-slot)
   3. ADSENSE_CONFIG   — โครง Google AdSense (ยังไม่ยิง request จนกว่าจะมีรหัส ca-pub-...)
   ============================================================ */
(function () {
  'use strict';

  /* ── 1. DONATION CONFIG (รอเสียบลิงก์ Stripe Payment Link จริงตรงนี้) ── */
  var DONATION_CONFIG = {
    enabled: true,
    zelleQrUrl: 'assets/img/support-zelle-qr.jpg',
    zelleAccountName: 'Jirayu Wannagul',
    // ★ จุดรอเสียบลิงก์ Stripe Payment Link จริง (เช่น 'https://buy.stripe.com/xxxxxxxxxx')
    // เมื่อใส่ลิงก์จริงแล้ว ปุ่มบัตรเครดิต / Apple Pay จะเปิดใช้งานและกดจ่ายได้ทันทีทุกหน้า
    stripePaymentLinkUrl: 'https://donate.stripe.com/6oUaEQaIW5Yhc4RfMc04800',
    // ข้อความบนกล่องบริจาคเมื่อสอบผ่าน
    passHeading: '🎉 ยินดีด้วย! คุณสอบผ่านแล้ว',
    passText: 'เว็บนี้เปิดให้ซ้อมฟรี 100% หากมีประโยชน์ สามารถเลี้ยงกาแฟหรือช่วยค่าเซิร์ฟเวอร์ผู้พัฒนาได้ตามสมัครใจครับ',
    zelleBtnText: 'สแกน Zelle QR',
    stripeBtnText: 'บัตรเครดิต / Apple Pay',
    stripePendingText: 'บัตร / Apple Pay (รอเชื่อมต่อ Stripe)'
  };

  /* ── 2. SPONSOR CONFIG (.sponsor-slot) ──────────────────────────────── */
  var SPONSOR_CONFIG = {
    enabled: true,
    mode: 'banner',
    badge: 'STATESIDE THAILAND · USA → THAILAND',
    title: 'Stateside Secondhand Finder — ฝากหาของมือสอง & ส่งของจากอเมริกากลับไทย',
    description: 'ตามหาเบส กีตาร์ กล้อง Sony, Nikon, Canon และของสะสมวินเทจจาก eBay & Reverb หรือสั่งซื้อเองแล้วฝากส่งกลับไทยก็ได้',
    ctaText: 'ฝากหาของ / ดูเว็บ ↗',
    url: 'https://statesidethailand.com/?utm_source=openbot',
    imageUrl: 'assets/img/stateside-cover.webp',
    imageAlt: 'Stateside Secondhand Finder — เบส กีตาร์ กล้อง และของสะสมบนโต๊ะไม้'
  };

  var SPONSOR_INQUIRY_CONFIG = {
    enabled: true,
    mode: 'inquiry',
    badge: 'เปิดรับสปอนเซอร์ · SPONSOR SPOT',
    title: 'สนใจลงโฆษณา / สปอนเซอร์บน cadmvthai.com?',
    description: 'เข้าถึงคนไทยในแคลิฟอร์เนียที่กำลังเตรียมสอบใบขับขี่โดยตรง เหมาะสำหรับโรงเรียนสอนขับรถ ประกันรถยนต์ ทนายความ และธุรกิจคนไทยใน CA',
    contactEmail: 'jirayuwannagul@gmail.com',
    ctaText: '✉️ ติดต่อลงโฆษณา',
    url: 'mailto:jirayuwannagul@gmail.com?subject=%E0%B8%AA%E0%B8%99%E0%B9%83%E0%B8%88%E0%B8%A5%E0%B8%87%E0%B8%AA%E0%B8%9B%E0%B8%AD%E0%B8%99%E0%B9%80%E0%B8%8B%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%9A%E0%B8%99%20cadmvthai.com',
    icon: '📢',
    imageUrl: '',
    imageAlt: 'พื้นที่เปิดรับสปอนเซอร์บน cadmvthai.com'
  };

  /* ── 3. GOOGLE ADSENSE CONFIG (ยังไม่ยิง request จนกว่าจะมีรหัสจริง) ── */
  var ADSENSE_CONFIG = {
    enabled: false,     // เปลี่ยนเป็น true เมื่อพร้อมเปิดใช้งาน AdSense จริง
    publisherId: '',    // ใส่รหัส ca-pub-XXXXXXXXXXXXXXXX จากบัญชี Google AdSense
    autoAds: true,      // ให้ Google วางตำแหน่งโฆษณาอัตโนมัติ (Auto Ads)
    slots: {
      // ใส่รหัส Ad Unit Slot ID (ตัวเลข 10 หลัก) หากต้องการใช้ Display Ad เฉพาะจุด
      'home-bottom': '',
      'license-hub': '',
      'exam-summary': '',
      'mock-summary': '',
      'handbook-bottom': ''
    }
  };

  /* ============================================================
     HELPERS
     ============================================================ */
  function getStripeUrl() {
    var raw = (DONATION_CONFIG.stripePaymentLinkUrl || '').trim();
    if (/^https:\/\/[^\s]+$/i.test(raw)) return raw;
    return '';
  }

  function isValidAdSensePublisherId(id) {
    return /^ca-pub-\d{10,}$/.test((id || '').trim());
  }

  /* ============================================================
     1. SUPPORT MODAL & PASS-EXAM DONATION BOX
     ============================================================ */
  function ensureSupportModal() {
    var modal = document.getElementById('support-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'support-modal';
      modal.id = 'support-modal';
      modal.setAttribute('aria-hidden', 'true');
      modal.innerHTML =
        '<div class="support-backdrop" data-support-close></div>' +
        '<section class="support-dialog" role="dialog" aria-modal="true" aria-labelledby="support-title">' +
          '<button class="support-close" type="button" data-support-close aria-label="ปิดหน้าต่างสนับสนุน">×</button>' +
          '<h2 id="support-title">สนับสนุนผู้พัฒนา</h2>' +
          '<p>เว็บไซต์นี้จัดทำขึ้นเพื่อช่วยผู้สอบใบขับขี่ฟรี หากมีประโยชน์ สามารถสนับสนุนค่าเว็บไซต์ได้ตามสมัครใจครับ</p>' +
          '<img src="' + DONATION_CONFIG.zelleQrUrl + '" alt="QR สำหรับสนับสนุนผ่าน Zelle ชื่อ ' + DONATION_CONFIG.zelleAccountName + '" class="support-qr">' +
          '<div class="support-modal-stripe-wrap" data-stripe-modal-slot></div>' +
          '<p class="support-note">ไม่ใช่เว็บไซต์ทางการของ California DMV และไม่มีการบังคับชำระเงินเพื่อใช้งาน</p>' +
        '</section>';
      document.body.appendChild(modal);
    }

    if (!modal.dataset.monetizationBound) {
      modal.dataset.monetizationBound = '1';
      modal.querySelectorAll('[data-support-close]').forEach(function (el) {
        el.addEventListener('click', function () {
          closeSupportModal(modal);
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          closeSupportModal(modal);
        }
      });
    }

    syncStripeButtonInModal(modal);
    return modal;
  }

  function syncStripeButtonInModal(modal) {
    if (!modal) return;
    var dialog = modal.querySelector('.support-dialog');
    if (!dialog) return;

    var wrap = dialog.querySelector('[data-stripe-modal-slot]');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'support-modal-stripe-wrap';
      wrap.setAttribute('data-stripe-modal-slot', '');
      var note = dialog.querySelector('.support-note');
      if (note) {
        dialog.insertBefore(wrap, note);
      } else {
        dialog.appendChild(wrap);
      }
    }

    wrap.innerHTML = '';
    var stripeUrl = getStripeUrl();
    if (stripeUrl) {
      var a = document.createElement('a');
      a.className = 'btn-donate-stripe btn-donate-stripe--modal';
      a.href = stripeUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = '💳 ' + DONATION_CONFIG.stripeBtnText;
      wrap.appendChild(a);
    }
  }

  function openSupportModal() {
    var modal = ensureSupportModal();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeSupportModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  }

  /**
   * แสดงหรือซ่อนกล่องบริจาคในหน้าสรุปผลเมื่อสอบผ่าน
   * @param {boolean} passed
   * @param {object} [options] - { container: HTMLElement, score?: number, total?: number }
   */
  function renderPassDonation(passed, options) {
    if (!DONATION_CONFIG.enabled) return;
    options = options || {};

    var summaryCard = options.container || document.querySelector('#summary-area .summary-card');
    if (!summaryCard) return;

    var existing = summaryCard.querySelector('.pass-donation-box');
    if (!passed) {
      if (existing) existing.remove();
      return;
    }

    var box = existing;
    if (!box) {
      box = document.createElement('div');
      box.className = 'pass-donation-box';
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', 'สนับสนุนผู้พัฒนา');

      // แทรกไว้เหนือตารางสรุปคำตอบ (ใต้ข้อความสรุปคะแนน) เพื่อให้เห็นทันทีไม่ต้องเลื่อนลงล่างสุด
      var anchor = summaryCard.querySelector('.summary-table');
      if (anchor && anchor.parentNode && anchor.parentNode !== summaryCard) {
        // กรณี table อยู่ใน wrapper div (เช่น category-exam.html)
        anchor = anchor.parentNode;
      }
      if (anchor && anchor.parentNode === summaryCard) {
        summaryCard.insertBefore(box, anchor);
      } else {
        summaryCard.appendChild(box);
      }
    }

    box.innerHTML = '';

    var info = document.createElement('div');
    info.className = 'pass-donation-info';

    var heading = document.createElement('div');
    heading.className = 'pass-donation-title';
    heading.textContent = DONATION_CONFIG.passHeading;
    info.appendChild(heading);

    var desc = document.createElement('p');
    desc.className = 'pass-donation-text';
    desc.textContent = DONATION_CONFIG.passText;
    info.appendChild(desc);

    var actions = document.createElement('div');
    actions.className = 'pass-donation-actions';

    // ปุ่ม 1: Zelle QR (เปิด Modal QR เดิม)
    var zelleBtn = document.createElement('button');
    zelleBtn.type = 'button';
    zelleBtn.className = 'btn-donate-zelle';
    zelleBtn.textContent = '💜 ' + DONATION_CONFIG.zelleBtnText;
    zelleBtn.addEventListener('click', openSupportModal);
    actions.appendChild(zelleBtn);

    // ปุ่ม 2: บัตรเครดิต / Apple Pay ผ่าน Stripe Payment Link
    var stripeUrl = getStripeUrl();
    if (stripeUrl) {
      var stripeLink = document.createElement('a');
      stripeLink.className = 'btn-donate-stripe';
      stripeLink.href = stripeUrl;
      stripeLink.target = '_blank';
      stripeLink.rel = 'noopener noreferrer';
      stripeLink.textContent = '💳 ' + DONATION_CONFIG.stripeBtnText;
      actions.appendChild(stripeLink);
    } else {
      var pendingBtn = document.createElement('button');
      pendingBtn.type = 'button';
      pendingBtn.className = 'btn-donate-stripe is-pending';
      pendingBtn.disabled = true;
      pendingBtn.setAttribute('aria-disabled', 'true');
      pendingBtn.title = 'รอใส่ลิงก์ Stripe Payment Link ใน assets/js/ads.js';
      pendingBtn.textContent = '💳 ' + DONATION_CONFIG.stripePendingText;
      actions.appendChild(pendingBtn);
    }

    box.appendChild(info);
    box.appendChild(actions);
  }

  /* ============================================================
     2. SPONSOR SLOT (.sponsor-slot)
     ============================================================ */
  function createSponsorCard(cfg) {
    var isHttp = /^https?:\/\//i.test(cfg.url || '');
    var isInquiry = cfg.mode === 'inquiry' || !cfg.imageUrl;

    var link = document.createElement('a');
    link.className = 'sponsor-card' + (isInquiry ? ' sponsor-card--inquiry' : '');
    link.href = cfg.url || '#';
    if (isHttp) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer sponsored';
    }

    var left = document.createElement('div');
    left.className = 'sponsor-left';

    var media = document.createElement('div');
    media.className = 'sponsor-media' + (cfg.imageUrl ? '' : ' sponsor-media--icon');
    if (cfg.imageUrl) {
      var img = document.createElement('img');
      img.src = cfg.imageUrl;
      img.alt = cfg.imageAlt || cfg.title || 'Sponsor';
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
    } else {
      media.setAttribute('aria-hidden', 'true');
      media.textContent = cfg.icon || '📢';
    }

    var body = document.createElement('div');
    body.className = 'sponsor-body';

    if (cfg.badge) {
      var badge = document.createElement('span');
      badge.className = 'sponsor-badge';
      badge.textContent = cfg.badge;
      body.appendChild(badge);
    }

    var title = document.createElement('div');
    title.className = 'sponsor-title';
    title.textContent = cfg.title;
    body.appendChild(title);

    if (cfg.description) {
      var desc = document.createElement('div');
      desc.className = 'sponsor-desc';
      desc.textContent = cfg.description;
      body.appendChild(desc);
    }

    if (cfg.contactEmail) {
      var meta = document.createElement('div');
      meta.className = 'sponsor-contact';
      meta.textContent = 'ติดต่ออีเมล: ' + cfg.contactEmail;
      body.appendChild(meta);
    }

    left.appendChild(media);
    left.appendChild(body);
    link.appendChild(left);

    if (cfg.ctaText) {
      var cta = document.createElement('span');
      cta.className = 'sponsor-cta';
      cta.textContent = cfg.ctaText;
      link.appendChild(cta);
    }

    return link;
  }

  function renderSponsorSlots() {
    var slots = document.querySelectorAll('.sponsor-slot');
    slots.forEach(function (slot) {
      slot.innerHTML = '';
      if (SPONSOR_CONFIG.enabled) {
        slot.appendChild(createSponsorCard(SPONSOR_CONFIG));
      }
      if (SPONSOR_INQUIRY_CONFIG.enabled) {
        slot.appendChild(createSponsorCard(SPONSOR_INQUIRY_CONFIG));
      }
    });
  }

  /* ============================================================
     3. GOOGLE ADSENSE (Placeholder — ไม่ยิง request จนกว่าจะมีรหัสจริง)
     ============================================================ */
  function initAdSense() {
    if (!ADSENSE_CONFIG.enabled) return;
    var pubId = (ADSENSE_CONFIG.publisherId || '').trim();
    if (!isValidAdSensePublisherId(pubId)) return;

    // โหลดสคริปต์ Google AdSense เพียงครั้งเดียวเมื่อมีรหัส ca-pub-... จริง
    if (!document.querySelector('script[data-dmv-adsense="1"]')) {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(pubId);
      script.crossOrigin = 'anonymous';
      script.setAttribute('data-dmv-adsense', '1');
      document.head.appendChild(script);
    }

    // เรนเดอร์ Display Ad เฉพาะจุดที่มีการตั้งค่า slot ID ไว้ใน ADSENSE_CONFIG.slots
    var containers = document.querySelectorAll('.adsense-slot[data-ad-slot]');
    if (!containers.length) {
      // หากหน้ายังไม่ได้วาง .adsense-slot แยกไว้ ให้สร้างต่อท้าย .sponsor-slot สำหรับตำแหน่งที่มี slot ID
      document.querySelectorAll('.sponsor-slot[data-ad-slot]').forEach(function (sp) {
        var key = sp.getAttribute('data-ad-slot');
        var slotId = (ADSENSE_CONFIG.slots && ADSENSE_CONFIG.slots[key]) || '';
        if (!slotId) return;
        var wrap = document.createElement('div');
        wrap.className = 'adsense-slot';
        wrap.setAttribute('data-ad-slot', key);
        sp.parentNode.insertBefore(wrap, sp.nextSibling);
      });
      containers = document.querySelectorAll('.adsense-slot[data-ad-slot]');
    }

    containers.forEach(function (el) {
      var key = el.getAttribute('data-ad-slot');
      var slotId = (ADSENSE_CONFIG.slots && ADSENSE_CONFIG.slots[key]) || '';
      if (!slotId || el.dataset.adsenseLoaded) return;

      el.dataset.adsenseLoaded = '1';
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', pubId);
      ins.setAttribute('data-ad-slot', slotId);
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
      el.appendChild(ins);

      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (_) {}
    });
  }

  /* ============================================================
     INIT & PUBLIC API
     ============================================================ */
  function init() {
    renderSponsorSlots();
    // อัปเดต Support Modal ที่มีอยู่แล้ว (เช่น index.html, community.html) ให้แสดงปุ่ม Stripe เมื่อพร้อม
    var existingModal = document.getElementById('support-modal');
    if (existingModal) syncStripeButtonInModal(existingModal);
    initAdSense();
  }

  window.DMVMonetization = {
    config: {
      donation: DONATION_CONFIG,
      sponsor: SPONSOR_CONFIG,
      adsense: ADSENSE_CONFIG
    },
    renderPassDonation: renderPassDonation,
    openSupportModal: openSupportModal,
    renderSponsorSlots: renderSponsorSlots,
    initAdSense: initAdSense
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
