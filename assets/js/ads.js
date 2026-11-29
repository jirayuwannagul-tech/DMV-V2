/* ============================================================
   Sponsor / Ad Slot Configuration
   แก้ไขข้อมูลโฆษณาเว็บของคุณได้ที่นี่ที่เดียว (รองรับทุกหน้า)
   ============================================================ */
(function () {
  'use strict';

  var SPONSOR_CONFIG = {
    enabled: true,
    badge: 'SPONSORED',
    title: 'พื้นที่โฆษณาสำหรับเว็บของคุณ (ตัวอย่าง)',
    description: 'ใส่ชื่อร้าน โปรโมชั่น หรือรายละเอียดสินค้าเพื่อโปรโมตให้ผู้ที่มาซ้อมสอบเห็นได้ทันที',
    ctaText: 'เยี่ยมชมเว็บไซต์ →',
    url: '#',
    imageUrl: '' // ใส่ URL หรือ path รูปโลโก้/สินค้า เช่น 'assets/img/shop-logo.png'
  };

  function createSponsorCard(cfg) {
    var link = document.createElement('a');
    link.className = 'sponsor-card';
    link.href = cfg.url || '#';
    if (cfg.url && cfg.url !== '#') {
      link.target = '_blank';
      link.rel = 'noopener noreferrer sponsored';
    }

    var left = document.createElement('div');
    left.className = 'sponsor-left';

    var media = document.createElement('div');
    media.className = 'sponsor-media';
    if (cfg.imageUrl) {
      var img = document.createElement('img');
      img.src = cfg.imageUrl;
      img.alt = cfg.title || 'Sponsor';
      media.appendChild(img);
    } else {
      media.textContent = '🛍️';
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
    if (!SPONSOR_CONFIG.enabled) return;
    var slots = document.querySelectorAll('.sponsor-slot');
    slots.forEach(function (slot) {
      slot.innerHTML = '';
      slot.appendChild(createSponsorCard(SPONSOR_CONFIG));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderSponsorSlots);
  } else {
    renderSponsorSlots();
  }
})();
