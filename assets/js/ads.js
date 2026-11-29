/* ============================================================
   Sponsor / Ad Slot Configuration
   แก้ไขข้อมูลโฆษณาเว็บของคุณได้ที่นี่ที่เดียว (รองรับทุกหน้า)
   ============================================================ */
(function () {
  'use strict';

  var SPONSOR_CONFIG = {
    enabled: true,
    badge: 'STATESIDE THAILAND · USA → THAILAND',
    title: 'Stateside Secondhand Finder — ฝากหาของมือสอง & ส่งของจากอเมริกากลับไทย',
    description: 'ตามหาเบส กีตาร์ กล้อง Sony, Nikon, Canon และของสะสมวินเทจจาก eBay & Reverb หรือสั่งซื้อเองแล้วฝากส่งกลับไทยก็ได้',
    ctaText: 'ฝากหาของ / ดูเว็บ ↗',
    url: 'https://statesidethailand.com/?utm_source=openbot',
    imageUrl: 'assets/img/stateside-cover.webp',
    imageAlt: 'Stateside Secondhand Finder — เบส กีตาร์ กล้อง และของสะสมบนโต๊ะไม้'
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
      img.alt = cfg.imageAlt || cfg.title || 'Sponsor';
      img.loading = 'lazy';
      img.decoding = 'async';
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
