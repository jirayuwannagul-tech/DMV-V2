/**
 * comments.js — แถบพิมพ์คอมเมนต์บรรทัดเดียวแบบกะทัดรัด (หน้าย่อย) + หน้าอ่านคอมเมนต์เต็ม (community.html)
 * เชื่อมต่อ /api/comments บน Cloudflare Pages Functions พร้อม fallback สำหรับทดสอบในเครื่อง
 */
(function () {
  'use strict';

  var API_URL = '/api/comments';
  var LOCAL_PREVIEW_KEY = 'dmv_community_local_v1';
  var LIKED_COMMENTS_KEY = 'dmv_liked_comments_v1';
  var VISIBLE_STEP = 10;

  var TAG_META = {
    passed: {
      icon: '✅',
      label: 'สอบผ่านแล้ว!',
      shortLabel: '✅ สอบผ่าน',
      cls: 'tag-passed',
      placeholder: 'พิมพ์แชร์ผลสอบสั้น ๆ...'
    },
    failed: {
      icon: '💪',
      label: 'ยังไม่ผ่าน (สู้ใหม่)',
      shortLabel: '💪 ไม่ผ่าน',
      cls: 'tag-failed',
      placeholder: 'พิมพ์แชร์จุดที่พลาดหรือขอกำลังใจ...'
    },
    cheer: {
      icon: '💖',
      label: 'ส่งกำลังใจ',
      shortLabel: '💖 ส่งกำลังใจ',
      cls: 'tag-cheer',
      placeholder: 'พิมพ์ส่งกำลังใจสั้น ๆ...'
    },
    studying: {
      icon: '📚',
      label: 'เตรียมสอบ',
      shortLabel: '📚 เตรียมสอบ',
      cls: 'tag-studying',
      placeholder: 'พิมพ์คอมเมนต์สั้น ๆ...'
    },
    feedback: {
      icon: '💡',
      label: 'แนะนำติชม',
      shortLabel: '💡 แนะนำติชม',
      cls: 'tag-feedback',
      placeholder: 'พิมพ์คำแนะนำสั้น ๆ...'
    }
  };

  var AVATAR_COLORS = [
    ['#dbeafe', '#1d4ed8'],
    ['#fce7f3', '#be185d'],
    ['#dcfce7', '#15803d'],
    ['#fef3c7', '#b45309'],
    ['#ede9fe', '#6d28d9'],
    ['#ffedd5', '#c2410c']
  ];

  var state = {
    totalHearts: 0,
    comments: [],
    stats: null,
    visibleCount: VISIBLE_STEP,
    selectedTag: 'passed',
    activeFilter: 'all',
    usingLocalFallback: false
  };

  function getLikedSet() {
    try {
      var arr = JSON.parse(localStorage.getItem(LIKED_COMMENTS_KEY) || '[]');
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveLikedSet(set) {
    try {
      localStorage.setItem(LIKED_COMMENTS_KEY, JSON.stringify(Array.from(set).slice(-200)));
    } catch (e) {}
  }

  function loadLocalPreview() {
    try {
      var raw = JSON.parse(localStorage.getItem(LOCAL_PREVIEW_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return {
          totalHearts: raw.totalHearts || 0,
          comments: Array.isArray(raw.comments) ? raw.comments : []
        };
      }
    } catch (e) {}
    return { totalHearts: 0, comments: [] };
  }

  function saveLocalPreview(data) {
    try {
      localStorage.setItem(LOCAL_PREVIEW_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function formatRelativeTime(iso) {
    if (!iso) return 'เมื่อสักครู่';
    var diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 45) return 'เมื่อสักครู่';
    var mins = Math.floor(diffSec / 60);
    if (mins < 60) return mins + ' นาทีที่แล้ว';
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + ' ชั่วโมงที่แล้ว';
    var days = Math.floor(hrs / 24);
    if (days < 30) return days + ' วันที่แล้ว';
    try {
      return new Date(iso).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function pickAvatarPalette(name) {
    var sum = 0;
    var s = name || 'DMV';
    for (var i = 0; i < s.length; i++) sum += s.charCodeAt(i);
    return AVATAR_COLORS[sum % AVATAR_COLORS.length];
  }

  function getInitial(name) {
    var clean = (name || '').trim();
    if (!clean) return 'D';
    var m = clean.match(/[ก-ฮA-Za-z0-9]/);
    return (m ? m[0] : clean.charAt(0)).toUpperCase();
  }

  function spawnFloatingHeart(btn) {
    if (!btn) return;
    var floater = document.createElement('span');
    floater.className = 'floating-heart';
    var icons = ['❤️', '💖', '💗', '✨'];
    floater.textContent = icons[Math.floor(Math.random() * icons.length)];
    var offsetX = (Math.random() * 28 - 14).toFixed(0);
    floater.style.setProperty('--hx', offsetX + 'px');
    btn.appendChild(floater);
    setTimeout(function () {
      if (floater.parentNode) floater.parentNode.removeChild(floater);
    }, 850);
  }

  function getComputedStats() {
    if (state.stats && typeof state.stats.total === 'number') {
      return state.stats;
    }
    var passed = 0;
    var failed = 0;
    var other = 0;
    state.comments.forEach(function (c) {
      if (c.tag === 'passed') passed++;
      else if (c.tag === 'failed') failed++;
      else other++;
    });
    return { total: state.comments.length, passed: passed, failed: failed, cheer: other };
  }

  function buildCommunityHref() {
    try {
      var file = (window.location.pathname || '').split('/').pop() || '';
      if (file && !/^community(\.html)?$/i.test(file) && !/^index(\.html)?$/i.test(file)) {
        var rel = file + (window.location.search || '');
        return 'community.html?from=' + encodeURIComponent(rel);
      }
    } catch (e) {}
    return 'community.html';
  }

  function syncAllCounters() {
    var st = getComputedStats();

    var pageHeartEl = document.getElementById('community-heart-count');
    if (pageHeartEl) pageHeartEl.textContent = state.totalHearts.toLocaleString();

    var pageCommentEl = document.getElementById('community-comment-count');
    if (pageCommentEl) pageCommentEl.textContent = st.total.toLocaleString();

    document.querySelectorAll('[data-cbar-hearts]').forEach(function (el) {
      el.textContent = state.totalHearts.toLocaleString();
    });
    document.querySelectorAll('[data-cbar-count]').forEach(function (el) {
      el.textContent = st.total.toLocaleString();
    });

    var map = {
      all: st.total,
      passed: st.passed,
      failed: st.failed,
      cheer: st.cheer
    };
    Object.keys(map).forEach(function (k) {
      var el = document.querySelector('[data-filter-count="' + k + '"]');
      if (el) el.textContent = map[k].toLocaleString();
    });
  }

  function getFilteredComments() {
    if (state.activeFilter === 'all') return state.comments;
    if (state.activeFilter === 'passed') {
      return state.comments.filter(function (c) { return c.tag === 'passed'; });
    }
    if (state.activeFilter === 'failed') {
      return state.comments.filter(function (c) { return c.tag === 'failed'; });
    }
    return state.comments.filter(function (c) {
      return c.tag !== 'passed' && c.tag !== 'failed';
    });
  }

  function renderComments() {
    syncAllCounters();

    var listEl = document.getElementById('community-comments-list');
    var moreBtn = document.getElementById('community-load-more');
    if (!listEl) return;

    listEl.innerHTML = '';
    var filtered = getFilteredComments();

    if (!filtered.length) {
      var empty = document.createElement('div');
      empty.className = 'community-empty';
      if (!state.comments.length) {
        empty.textContent = 'ยังไม่มีรีวิวหรือคอมเมนต์ — มาร่วมเป็นคนแรกที่พิมพ์แชร์ผลสอบด้านบน หรือกดหัวใจส่งกำลังใจให้ผู้สร้างกันนะครับ ❤️';
      } else if (state.activeFilter === 'passed') {
        empty.textContent = 'ยังไม่มีข้อความในหมวดสอบผ่าน — หากคุณสอบผ่านแล้ว พิมพ์แชร์เทคนิคด้านบนให้เพื่อน ๆ ได้เลยครับ 🎉';
      } else if (state.activeFilter === 'failed') {
        empty.textContent = 'ยังไม่มีข้อความในหมวดยังไม่ผ่าน — มาแชร์ข้อที่หลอกให้เพื่อน ๆ ระวังและรับกำลังใจกันได้นะครับ 💪';
      } else {
        empty.textContent = 'ยังไม่มีข้อความในหมวดนี้ครับ ❤️';
      }
      listEl.appendChild(empty);
      if (moreBtn) moreBtn.style.display = 'none';
      return;
    }

    var likedSet = getLikedSet();
    var slice = filtered.slice(0, state.visibleCount);

    slice.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'comment-card';

      var top = document.createElement('div');
      top.className = 'comment-card-top';

      var leftMeta = document.createElement('div');
      leftMeta.className = 'comment-author-wrap';

      var tmeta = TAG_META[item.tag] || TAG_META.cheer;
      var badge = document.createElement('span');
      badge.className = 'comment-tag-badge ' + tmeta.cls;
      badge.textContent = tmeta.icon + ' ' + tmeta.label;
      leftMeta.appendChild(badge);

      var customName = (item.name || '').trim();
      if (customName && customName !== 'ผู้ซ้อมสอบ DMV') {
        var nameEl = document.createElement('span');
        nameEl.className = 'comment-name';
        nameEl.textContent = customName;
        leftMeta.appendChild(nameEl);
      }

      var timeEl = document.createElement('span');
      timeEl.className = 'comment-time';
      timeEl.textContent = formatRelativeTime(item.createdAt);
      leftMeta.appendChild(timeEl);

      var likeBtn = document.createElement('button');
      likeBtn.type = 'button';
      var isLiked = likedSet.has(item.id);
      likeBtn.className = 'comment-like-btn' + (isLiked ? ' is-liked' : '');
      likeBtn.setAttribute('aria-label', 'กดหัวใจให้ข้อความนี้');

      var heartSpan = document.createElement('span');
      heartSpan.textContent = isLiked ? '❤️' : '🤍';
      var numSpan = document.createElement('span');
      numSpan.textContent = String(item.hearts || 0);

      likeBtn.appendChild(heartSpan);
      likeBtn.appendChild(numSpan);

      likeBtn.addEventListener('click', function () {
        if (likedSet.has(item.id)) return;
        likedSet.add(item.id);
        saveLikedSet(likedSet);
        item.hearts = (item.hearts || 0) + 1;
        state.totalHearts += 1;
        likeBtn.classList.add('is-liked');
        heartSpan.textContent = '❤️';
        numSpan.textContent = String(item.hearts);
        syncAllCounters();
        spawnFloatingHeart(likeBtn);
        sendLikeRequest(item.id);
      });

      top.appendChild(leftMeta);
      top.appendChild(likeBtn);

      var msg = document.createElement('p');
      msg.className = 'comment-message';
      msg.textContent = item.message;

      card.appendChild(top);
      card.appendChild(msg);
      listEl.appendChild(card);
    });

    if (moreBtn) {
      if (filtered.length > state.visibleCount) {
        moreBtn.style.display = 'inline-flex';
        moreBtn.textContent = 'ดูคอมเมนต์เพิ่มเติม (' + (filtered.length - state.visibleCount) + ')';
      } else {
        moreBtn.style.display = 'none';
      }
    }
  }

  function fetchInitialState() {
    fetch(API_URL, { method: 'GET', headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var ct = res.headers.get('content-type') || '';
        if (ct.indexOf('application/json') === -1) throw new Error('Not JSON');
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.ok) throw new Error('Invalid payload');
        state.usingLocalFallback = false;
        state.totalHearts = data.totalHearts || 0;
        state.stats = data.stats || null;
        state.comments = Array.isArray(data.comments) ? data.comments : [];
        renderComments();
      })
      .catch(function () {
        state.usingLocalFallback = true;
        var local = loadLocalPreview();
        state.totalHearts = local.totalHearts;
        state.stats = null;
        state.comments = local.comments;
        renderComments();
      });
  }

  function sendHeartRequest() {
    if (state.usingLocalFallback) {
      saveLocalPreview({ totalHearts: state.totalHearts, comments: state.comments });
      return;
    }
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'heart', count: 1 })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && typeof d.totalHearts === 'number') {
          state.totalHearts = Math.max(state.totalHearts, d.totalHearts);
          syncAllCounters();
        }
      })
      .catch(function () {});
  }

  function sendLikeRequest(commentId) {
    if (state.usingLocalFallback) {
      saveLocalPreview({ totalHearts: state.totalHearts, comments: state.comments });
      return;
    }
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'like', commentId: commentId })
    }).catch(function () {});
  }

  function submitComment(name, tag, message, onDone) {
    if (state.usingLocalFallback) {
      var item = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: name || 'ผู้ซ้อมสอบ DMV',
        tag: tag || 'passed',
        message: message,
        hearts: 1,
        createdAt: new Date().toISOString()
      };
      state.comments.unshift(item);
      state.stats = null;
      state.totalHearts += 1;
      saveLocalPreview({ totalHearts: state.totalHearts, comments: state.comments });
      var likedSet = getLikedSet();
      likedSet.add(item.id);
      saveLikedSet(likedSet);
      onDone(null);
      return;
    }

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'comment', name: name, tag: tag, message: message })
    })
      .then(function (res) {
        return res.json().then(function (data) {
          if (!res.ok || !data.ok) {
            throw new Error((data && data.error) || 'ไม่สามารถส่งข้อความได้ กรุณาลองอีกครั้ง');
          }
          return data;
        });
      })
      .then(function (data) {
        state.totalHearts = data.totalHearts;
        state.stats = data.stats || null;
        state.comments = Array.isArray(data.comments) ? data.comments : state.comments;
        if (data.comment && data.comment.id) {
          var likedSet = getLikedSet();
          likedSet.add(data.comment.id);
          saveLikedSet(likedSet);
        }
        onDone(null);
      })
      .catch(function (err) {
        onDone(err.message || 'เกิดข้อผิดพลาดในการส่งข้อความ');
      });
  }

  /* ── Mode A: Single-line compact bar on inner pages ─────────── */
  function initInlineBars() {
    var bars = document.querySelectorAll('[data-community-bar]');
    if (!bars.length) return false;

    var communityHref = buildCommunityHref();

    bars.forEach(function (container) {
      container.innerHTML = '';

      var form = document.createElement('form');
      form.className = 'cbar-form';
      form.noValidate = true;

      // 1. Compact Tag selector (หมวดข้อความ)
      var tagSelect = document.createElement('select');
      tagSelect.className = 'cbar-tag-select';
      tagSelect.setAttribute('aria-label', 'หมวดข้อความ');
      [
        ['passed', '✅ สอบผ่าน'],
        ['failed', '💪 ไม่ผ่าน'],
        ['cheer', '💖 ส่งกำลังใจ'],
        ['studying', '📚 เตรียมสอบ'],
        ['feedback', '💡 แนะนำติชม']
      ].forEach(function (pair) {
        var opt = document.createElement('option');
        opt.value = pair[0];
        opt.textContent = pair[1];
        tagSelect.appendChild(opt);
      });

      // 2. Single-line comment input (คอมเมนต์)
      var input = document.createElement('input');
      input.type = 'text';
      input.className = 'cbar-input';
      input.maxLength = 240;
      input.placeholder = TAG_META.passed.placeholder;
      input.setAttribute('aria-label', 'พิมพ์คอมเมนต์สั้น ๆ');

      // 3. Compact Send button
      var sendBtn = document.createElement('button');
      sendBtn.type = 'submit';
      sendBtn.className = 'cbar-send-btn';
      sendBtn.textContent = 'ส่ง';

      // 4. Minimal inline link to open separate comments page
      var readLink = document.createElement('a');
      readLink.href = communityHref;
      readLink.className = 'cbar-read-btn';
      readLink.title = 'เปิดอ่านคอมเมนต์ทั้งหมด';
      readLink.setAttribute('aria-label', 'เปิดอ่านคอมเมนต์ทั้งหมด');
      readLink.innerHTML =
        '<span class="cbar-read-label">อ่าน</span>' +
        '<span class="cbar-read-icon" aria-hidden="true">💬</span>' +
        '<span class="cbar-count-badge" data-cbar-count>0</span>' +
        '<span aria-hidden="true">›</span>';

      form.appendChild(tagSelect);
      form.appendChild(input);
      form.appendChild(sendBtn);
      form.appendChild(readLink);

      var toast = document.createElement('div');
      toast.className = 'cbar-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.hidden = true;

      container.appendChild(form);
      container.appendChild(toast);

      tagSelect.addEventListener('change', function () {
        var meta = TAG_META[tagSelect.value] || TAG_META.passed;
        input.placeholder = meta.placeholder;
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = (input.value || '').trim();
        if (msg.length < 2) {
          toast.hidden = false;
          toast.className = 'cbar-toast is-error';
          toast.textContent = 'พิมพ์ข้อความอย่างน้อย 2 ตัวอักษรครับ';
          input.focus();
          return;
        }

        sendBtn.disabled = true;
        sendBtn.textContent = '...';
        toast.hidden = true;

        submitComment('', tagSelect.value || 'passed', msg, function (err) {
          sendBtn.disabled = false;
          sendBtn.textContent = 'ส่ง';
          if (err) {
            toast.hidden = false;
            toast.className = 'cbar-toast is-error';
            toast.textContent = err;
            return;
          }
          input.value = '';
          syncAllCounters();
          spawnFloatingHeart(sendBtn);
          toast.hidden = false;
          toast.className = 'cbar-toast is-success';
          toast.textContent = 'ส่งคอมเมนต์แล้ว ❤️ ';
          var viewLink = document.createElement('a');
          viewLink.href = communityHref;
          viewLink.className = 'cbar-toast-link';
          viewLink.textContent = 'อ่านทั้งหมด →';
          toast.appendChild(viewLink);
        });
      });
    });

    // Update footer links to preserve ?from= as well
    document.querySelectorAll('.footer-community-link').forEach(function (a) {
      a.href = communityHref;
    });

    return true;
  }

  /* ── Mode B: Full community reading page (community.html) ───── */
  function resolveSafeBackHref() {
    try {
      var params = new URLSearchParams(window.location.search);
      var from = params.get('from') || '';
      if (/^[a-z0-9_-]+(\.html)?(\?[a-z0-9=&_%-]*)?$/i.test(from) && !/^community(\.html)?(\?|$)/i.test(from)) {
        return from;
      }
    } catch (e) {}

    if (document.referrer) {
      try {
        var refUrl = new URL(document.referrer);
        if (refUrl.origin === window.location.origin && !/community(\.html)?$/i.test(refUrl.pathname)) {
          return refUrl.pathname + refUrl.search + refUrl.hash;
        }
      } catch (e) {}
    }
    return 'license.html?type=c';
  }

  function initCommunityPage() {
    var root = document.getElementById('community-section');
    if (!root) return false;

    var heartBtn = document.getElementById('btn-send-heart');
    var form = document.getElementById('community-form');
    var tagSelect = document.getElementById('community-tag-select');
    var nameInput = document.getElementById('community-name');
    var msgInput = document.getElementById('community-message');
    var statusMsg = document.getElementById('community-form-status');
    var submitBtn = document.getElementById('community-submit-btn');
    var moreBtn = document.getElementById('community-load-more');
    var filterBtns = root.querySelectorAll('.community-filter-tab');
    var backLink = document.getElementById('community-back-link');

    if (backLink) {
      backLink.href = resolveSafeBackHref();
    }

    try {
      var params = new URLSearchParams(window.location.search);
      var qTag = params.get('tag');
      if (qTag && TAG_META[qTag]) {
        state.selectedTag = qTag;
      }
    } catch (e) {}

    if (tagSelect) {
      tagSelect.value = state.selectedTag;
      if (msgInput && TAG_META[state.selectedTag]) {
        msgInput.placeholder = TAG_META[state.selectedTag].placeholder;
      }
      tagSelect.addEventListener('change', function () {
        state.selectedTag = tagSelect.value || 'passed';
        if (msgInput && TAG_META[state.selectedTag]) {
          msgInput.placeholder = TAG_META[state.selectedTag].placeholder;
        }
      });
    }

    if (heartBtn) {
      heartBtn.addEventListener('click', function () {
        state.totalHearts += 1;
        syncAllCounters();
        heartBtn.classList.remove('is-popping');
        void heartBtn.offsetWidth;
        heartBtn.classList.add('is-popping');
        spawnFloatingHeart(heartBtn);
        sendHeartRequest();
      });
    }

    filterBtns.forEach(function (fbtn) {
      fbtn.addEventListener('click', function () {
        state.activeFilter = fbtn.getAttribute('data-filter') || 'all';
        state.visibleCount = VISIBLE_STEP;
        filterBtns.forEach(function (b) { b.classList.remove('is-active'); });
        fbtn.classList.add('is-active');
        renderComments();
      });
    });

    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.visibleCount += VISIBLE_STEP;
        renderComments();
      });
    }

    if (form && msgInput && submitBtn) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var msg = (msgInput.value || '').trim();
        var name = nameInput ? (nameInput.value || '').trim() : '';
        var tag = tagSelect ? (tagSelect.value || 'passed') : state.selectedTag;

        if (msg.length < 2) {
          if (statusMsg) {
            statusMsg.textContent = 'กรุณาพิมพ์ข้อความอย่างน้อย 2 ตัวอักษรครับ';
            statusMsg.className = 'community-form-status is-error';
          }
          msgInput.focus();
          return;
        }

        submitBtn.disabled = true;
        var origText = submitBtn.textContent;
        submitBtn.textContent = 'กำลังส่ง...';
        if (statusMsg) {
          statusMsg.textContent = '';
          statusMsg.className = 'community-form-status';
        }

        submitComment(name, tag, msg, function (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = origText;
          if (err) {
            if (statusMsg) {
              statusMsg.textContent = err;
              statusMsg.className = 'community-form-status is-error';
            }
            return;
          }
          msgInput.value = '';
          if (heartBtn) spawnFloatingHeart(heartBtn);
          state.activeFilter = 'all';
          filterBtns.forEach(function (b) {
            b.classList.toggle('is-active', b.getAttribute('data-filter') === 'all');
          });
          if (statusMsg) {
            statusMsg.textContent = 'ส่งข้อความเรียบร้อย ขอบคุณที่ร่วมแชร์ผลสอบและส่งกำลังใจครับ ❤️';
            statusMsg.className = 'community-form-status is-success';
          }
          renderComments();
        });
      });
    }

    return true;
  }

  function init() {
    var hasBar = initInlineBars();
    var hasPage = initCommunityPage();
    if (hasBar || hasPage) {
      fetchInitialState();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
