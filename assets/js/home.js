/**
 * home.js — Logic สำหรับหน้าหลัก (index.html) รองรับ English & Thai
 */

document.addEventListener('DOMContentLoaded', () => {
  renderLicenseGrid();
  initSampleExam();
  initSupportModal();
});

document.addEventListener('dmv:languagechange', () => {
  renderLicenseGrid();
});

const LINE_ICONS = {
  c: `<svg viewBox="0 0 64 36" width="56" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 23h48v-5c0-2-1.5-3.5-4-4l-7-1.2-6-6.8H21l-7 6.8-4 1.2c-1.5.5-2 1.8-2 3.5V23z"/>
        <circle cx="18" cy="24" r="4.5" fill="#fff"/>
        <circle cx="46" cy="24" r="4.5" fill="#fff"/>
      </svg>`,
  m1: `<svg viewBox="0 0 64 36" width="56" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="15" cy="24" r="6"/>
        <circle cx="49" cy="24" r="6"/>
        <path d="M15 24l9-9h10l6 9M27 15l-3-5h-5M39 10h6l4 14"/>
      </svg>`,
  other: `<svg viewBox="0 0 64 36" width="56" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="6" y="7" width="32" height="17" rx="2"/>
        <path d="M38 12h11l7 6v6H38V12z"/>
        <circle cx="16" cy="25" r="4" fill="#fff"/>
        <circle cx="48" cy="25" r="4" fill="#fff"/>
      </svg>`,
};

function buildCanvaCard(lic, isPrimary) {
  const anyAvailable = Object.values(lic.modes).some(m => m.available && m.url);
  const loc = typeof getLicenseLocalized === 'function' ? getLicenseLocalized(lic) : { name: lic.name };
  const readyLabel = typeof I18N !== 'undefined' ? I18N.t('home.card.ready') : 'Available';
  const soonLabel = typeof I18N !== 'undefined' ? I18N.t('home.card.soon') : 'Coming Soon';

  const card = document.createElement('a');
  card.className = 'license-card-canva' + (isPrimary ? ' is-featured' : '');
  card.dataset.licId = lic.id;
  card.href = `license.html?type=${lic.id}`;
  card.setAttribute('role', 'listitem');
  card.setAttribute('aria-label', loc.name);

  const iconSvg = LINE_ICONS[lic.id] || `<span style="font-size:1.7rem">${lic.icon}</span>`;
  const shortName = loc.name.replace(/^[^—]+— /, '');

  card.innerHTML = `
    <div class="lcc-icon">${iconSvg}</div>
    <div class="lcc-code">${lic.code}</div>
    <div class="lcc-name">${shortName}</div>
    <div class="lcc-footer">
      <span class="lcc-status ${anyAvailable ? 'is-ready' : 'is-soon'}">
        ${anyAvailable ? readyLabel : soonLabel}
      </span>
      <span class="lcc-chevron" aria-hidden="true">›</span>
    </div>
  `;
  return card;
}

function renderLicenseGrid() {
  const grid = document.getElementById('license-grid');
  const extraGrid = document.getElementById('license-grid-extra');
  if (!grid) return;

  const wasExpanded = extraGrid && !extraGrid.classList.contains('is-collapsed');
  grid.innerHTML = '';
  if (extraGrid) extraGrid.innerHTML = '';

  const classC = LICENSE_TYPES.find(l => l.id === 'c');
  const classM1 = LICENSE_TYPES.find(l => l.id === 'm1');
  const others = LICENSE_TYPES.filter(l => l.id !== 'c' && l.id !== 'm1');

  if (classC) grid.appendChild(buildCanvaCard(classC, true));
  if (classM1) grid.appendChild(buildCanvaCard(classM1, false));

  if (others.length > 0 && extraGrid) {
    const otherCode = typeof I18N !== 'undefined' ? I18N.t('home.card.other.code') : 'Other Classes';
    const otherName = typeof I18N !== 'undefined' ? I18N.t('home.card.other.name') : 'M2, RV/Trailer & CDL';
    const readyLabel = typeof I18N !== 'undefined' ? I18N.t('home.card.ready') : 'Available';

    const moreCard = document.createElement('button');
    moreCard.type = 'button';
    moreCard.className = 'license-card-canva lcc-more-btn';
    moreCard.setAttribute('aria-expanded', String(!!wasExpanded));
    moreCard.innerHTML = `
      <div class="lcc-icon">${LINE_ICONS.other}</div>
      <div class="lcc-code">${otherCode}</div>
      <div class="lcc-name">${otherName}</div>
      <div class="lcc-footer">
        <span class="lcc-status is-ready">${readyLabel}</span>
        <span class="lcc-chevron" aria-hidden="true">›</span>
      </div>
    `;
    moreCard.addEventListener('click', () => {
      const collapsed = extraGrid.classList.toggle('is-collapsed');
      moreCard.setAttribute('aria-expanded', String(!collapsed));
    });
    grid.appendChild(moreCard);

    others.forEach(lic => extraGrid.appendChild(buildCanvaCard(lic, false)));
  }
}

function initSampleExam() {
  const card = document.getElementById('sample-exam-card');
  if (!card) return;
  const choices = card.querySelectorAll('.sample-choice');
  const expBox = document.getElementById('sample-explanation');

  choices.forEach(btn => {
    btn.addEventListener('click', () => {
      choices.forEach(c => {
        c.classList.remove('is-correct', 'is-wrong');
        const oldCheck = c.querySelector('.sample-check');
        if (oldCheck) oldCheck.remove();
      });

      const isRight = btn.dataset.correct === 'true';
      if (isRight) {
        btn.classList.add('is-correct');
        const chk = document.createElement('span');
        chk.className = 'sample-check';
        chk.textContent = '✓';
        btn.appendChild(chk);
      } else {
        btn.classList.add('is-wrong');
        const correctBtn = card.querySelector('.sample-choice[data-correct="true"]');
        if (correctBtn) {
          correctBtn.classList.add('is-correct');
          const chk = document.createElement('span');
          chk.className = 'sample-check';
          chk.textContent = '✓';
          correctBtn.appendChild(chk);
        }
      }
      if (expBox) expBox.style.display = 'block';
    });
  });
}

function initSupportModal() {
  const openBtns = document.querySelectorAll('#support-open, [data-support-open]');
  const modal = document.getElementById('support-modal');
  if (!openBtns.length || !modal) return;

  const closeTargets = modal.querySelectorAll('[data-support-close]');

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  closeTargets.forEach((target) => {
    target.addEventListener('click', () => closeSupportModal(modal));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeSupportModal(modal);
    }
  });
}

function closeSupportModal(modal) {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}
