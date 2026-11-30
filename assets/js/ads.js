/* ============================================================
   Monetization, Donation, Sponsor & AdSense Configuration
   Bilingual (English default + Thai) via I18N
   ============================================================ */
(function () {
  'use strict';

  function t(key, fallback) {
    if (typeof I18N !== 'undefined' && typeof I18N.t === 'function') {
      var val = I18N.t(key);
      if (val && val !== key) return val;
    }
    return fallback || key;
  }

  /* ── 1. DONATION CONFIG ─────────────────────────────────────────────── */
  var DONATION_CONFIG = {
    enabled: true,
    zelleQrUrl: 'assets/img/support-zelle-qr.jpg',
    zelleAccountName: 'Jirayu Wannagul',
    stripePaymentLinkUrl: 'https://donate.stripe.com/6oUaEQaIW5Yhc4RfMc04800',
    passHeadingKey: 'ads.pass.heading',
    passTextKey: 'ads.pass.text',
    zelleBtnKey: 'ads.zelle.btn',
    stripeBtnKey: 'ads.stripe.btn'
  };

  /* ── 2. SPONSOR CONFIG (.sponsor-slot) ──────────────────────────────── */
  var SPONSOR_CONFIG = {
    enabled: true,
    mode: 'banner',
    badge: 'STATESIDE THAILAND · USA → THAILAND',
    titleKey: 'ads.sponsor1.title',
    descriptionKey: 'ads.sponsor1.desc',
    ctaKey: 'ads.sponsor1.cta',
    url: 'https://statesidethailand.com/?utm_source=openbot',
    imageUrl: 'assets/img/stateside-cover.webp',
    imageAlt: 'Stateside Secondhand Finder'
  };

  var SPONSOR_INQUIRY_CONFIG = {
    enabled: true,
    mode: 'inquiry',
    badgeKey: 'ads.sponsor2.badge',
    titleKey: 'ads.sponsor2.title',
    descriptionKey: 'ads.sponsor2.desc',
    contactEmail: 'jirayuwannagul@gmail.com',
    ctaKey: 'ads.sponsor2.cta',
    url: 'mailto:jirayuwannagul@gmail.com?subject=Sponsor%20Inquiry%20on%20cadmvthai.com',
    icon: '📢',
    imageUrl: '',
    imageAlt: 'Sponsor space on cadmvthai.com'
  };

  /* ── 3. GOOGLE ADSENSE CONFIG ───────────────────────────────────────── */
  var ADSENSE_CONFIG = {
    enabled: false,
    publisherId: '',
    autoAds: true,
    slots: {
      'home-bottom': '',
      'license-hub': '',
      'exam-summary': '',
      'mock-summary': '',
      'handbook-bottom': ''
    }
  };

  var lastPassRenderArgs = null;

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

  function txt(val, key) {
    if (key) return t(key, typeof val === 'string' ? val : '');
    return val || '';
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
          '<button class="support-close" type="button" data-support-close data-i18n-attr="aria-label:home.support.close" aria-label="Close">×</button>' +
          '<h2 id="support-title" data-i18n="home.support.modal.title">' + t('home.support.modal.title', 'Support the Creator') + '</h2>' +
          '<p data-i18n="home.support.modal.text">' + t('home.support.modal.text', 'This site is 100% free.') + '</p>' +
          '<img src="' + DONATION_CONFIG.zelleQrUrl + '" alt="Zelle QR — ' + DONATION_CONFIG.zelleAccountName + '" class="support-qr">' +
          '<div class="support-modal-stripe-wrap" data-stripe-modal-slot></div>' +
          '<p class="support-note" data-i18n="home.support.modal.note">' + t('home.support.modal.note', 'Not an official California DMV website.') + '</p>' +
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

    if (typeof I18N !== 'undefined') I18N.apply(modal);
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
      a.textContent = '💳 ' + t(DONATION_CONFIG.stripeBtnKey, 'Credit Card / Apple Pay');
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

  function renderPassDonation(passed, options) {
    if (!DONATION_CONFIG.enabled) return;
    lastPassRenderArgs = { passed: passed, options: options };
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
      box.setAttribute('aria-label', t('home.support.modal.title', 'Support the Creator'));

      var anchor = summaryCard.querySelector('.summary-table');
      if (anchor && anchor.parentNode && anchor.parentNode !== summaryCard) {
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
    heading.textContent = t(DONATION_CONFIG.passHeadingKey, '🎉 Congratulations! You Passed!');
    info.appendChild(heading);

    var desc = document.createElement('p');
    desc.className = 'pass-donation-text';
    desc.textContent = t(DONATION_CONFIG.passTextKey, 'This practice site is 100% free.');
    info.appendChild(desc);

    var actions = document.createElement('div');
    actions.className = 'pass-donation-actions';

    var zelleBtn = document.createElement('button');
    zelleBtn.type = 'button';
    zelleBtn.className = 'btn-donate-zelle';
    zelleBtn.textContent = '💜 ' + t(DONATION_CONFIG.zelleBtnKey, 'Scan Zelle QR');
    zelleBtn.addEventListener('click', openSupportModal);
    actions.appendChild(zelleBtn);

    var stripeUrl = getStripeUrl();
    if (stripeUrl) {
      var stripeLink = document.createElement('a');
      stripeLink.className = 'btn-donate-stripe';
      stripeLink.href = stripeUrl;
      stripeLink.target = '_blank';
      stripeLink.rel = 'noopener noreferrer';
      stripeLink.textContent = '💳 ' + t(DONATION_CONFIG.stripeBtnKey, 'Credit Card / Apple Pay');
      actions.appendChild(stripeLink);
    } else {
      var pendingBtn = document.createElement('button');
      pendingBtn.type = 'button';
      pendingBtn.className = 'btn-donate-stripe is-pending';
      pendingBtn.disabled = true;
      pendingBtn.setAttribute('aria-disabled', 'true');
      pendingBtn.textContent = '💳 ' + t(DONATION_CONFIG.stripeBtnKey, 'Credit Card / Apple Pay');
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
      img.alt = cfg.imageAlt || txt(cfg.title) || 'Sponsor';
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
    } else {
      media.setAttribute('aria-hidden', 'true');
      media.textContent = cfg.icon || '📢';
    }

    var body = document.createElement('div');
    body.className = 'sponsor-body';

    var badgeText = txt(cfg.badge, cfg.badgeKey);
    if (badgeText) {
      var badge = document.createElement('span');
      badge.className = 'sponsor-badge';
      badge.textContent = badgeText;
      body.appendChild(badge);
    }

    var title = document.createElement('div');
    title.className = 'sponsor-title';
    title.textContent = txt(cfg.title, cfg.titleKey);
    body.appendChild(title);

    var descText = txt(cfg.description, cfg.descriptionKey);
    if (descText) {
      var desc = document.createElement('div');
      desc.className = 'sponsor-desc';
      desc.textContent = descText;
      body.appendChild(desc);
    }

    if (cfg.contactEmail) {
      var meta = document.createElement('div');
      meta.className = 'sponsor-contact';
      meta.textContent = t('ads.email_prefix', 'Email: ') + cfg.contactEmail;
      body.appendChild(meta);
    }

    left.appendChild(media);
    left.appendChild(body);
    link.appendChild(left);

    var ctaText = txt(cfg.ctaText, cfg.ctaKey);
    if (ctaText) {
      var cta = document.createElement('span');
      cta.className = 'sponsor-cta';
      cta.textContent = ctaText;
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
     3. GOOGLE ADSENSE
     ============================================================ */
  function initAdSense() {
    if (!ADSENSE_CONFIG.enabled) return;
    var pubId = (ADSENSE_CONFIG.publisherId || '').trim();
    if (!isValidAdSensePublisherId(pubId)) return;

    if (!document.querySelector('script[data-dmv-adsense="1"]')) {
      var script = document.createElement('script');
      script.async = true;
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(pubId);
      script.crossOrigin = 'anonymous';
      script.setAttribute('data-dmv-adsense', '1');
      document.head.appendChild(script);
    }

    var containers = document.querySelectorAll('.adsense-slot[data-ad-slot]');
    if (!containers.length) {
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
     INIT & LANGUAGE SYNC
     ============================================================ */
  function refreshLocalized() {
    renderSponsorSlots();
    var existingModal = document.getElementById('support-modal');
    if (existingModal) syncStripeButtonInModal(existingModal);
    if (lastPassRenderArgs) {
      renderPassDonation(lastPassRenderArgs.passed, lastPassRenderArgs.options);
    }
  }

  function init() {
    refreshLocalized();
    initAdSense();
  }

  document.addEventListener('dmv:languagechange', refreshLocalized);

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
