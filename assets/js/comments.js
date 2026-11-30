/**
 * comments.js — ระบบกดหัวใจส่งกำลังใจ & คอมเมนต์จากผู้ใช้งาน
 * เชื่อมต่อ /api/comments บน Cloudflare Pages Functions พร้อม fallback สำหรับพรีวิวในเครื่อง
 */
(function () {
  'use strict';

  var API_URL = '/api/comments';
  var LOCAL_PREVIEW_KEY = 'dmv_community_local_v1';
  var LIKED_COMMENTS_KEY = 'dmv_liked_comments_v1';
  var VISIBLE_STEP = 6;

  var TAG_META = {
    cheer:    { icon: '💖', label: 'ส่งกำลังใจ', cls: 'tag-cheer' },
    passed:   { icon: '🎉', label: 'สอบผ่านแล้ว!', cls: 'tag-passed' },
    studying: { icon: '📚', label: 'กำลังเตรียมสอบ', cls: 'tag-studying' },
    feedback: { icon: '💡', label: 'แนะนำติชม', cls: 'tag-feedback' }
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
    visibleCount: VISIBLE_STEP,
    selectedTag: 'cheer',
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
    // ข้ามวรรณยุกต์นำถ้าเป็นไปได้ หรือเอาตัวอักษรแรก
    var m = clean.match(/[ก-ฮA-Za-z0-9]/);
    return (m ? m[0] : clean.charAt(0)).toUpperCase();
  }

  function spawnFloatingHeart(btn) {
    if (!btn) return;
    var floater = document.createElement('span');
    floater.className = 'floating-heart';
    var icons = ['❤️', '💖', '💗', '✨'];
    floater.textContent = icons[Math.floor(Math.random() * icons.length)];
    var offsetX = (Math.random() * 36 - 18).toFixed(0);
    floater.style.setProperty('--hx', offsetX + 'px');
    btn.appendChild(floater);
    setTimeout(function () {
      if (floater.parentNode) floater.parentNode.removeChild(floater);
    }, 850);
  }

  function renderHeartCount() {
    var countEl = document.getElementById('community-heart-count');
    if (countEl) {
      countEl.textContent = state.totalHearts.toLocaleString();
    }
    var commentCountEl = document.getElementById('community-comment-count');
    if (commentCountEl) {
      commentCountEl.textContent = state.comments.length.toLocaleString();
    }
  }

  function renderComments() {
    var listEl = document.getElementById('community-comments-list');
    var moreBtn = document.getElementById('community-load-more');
    if (!listEl) return;

    listEl.innerHTML = '';
    renderHeartCount();

    if (!state.comments.length) {
      var empty = document.createElement('div');
      empty.className = 'community-empty';
      empty.textContent = 'ยังไม่มีคอมเมนต์ — มาร่วมเป็นคนแรกที่กดหัวใจและเขียนส่งกำลังใจให้ผู้พัฒนากันนะครับ ❤️';
      listEl.appendChild(empty);
      if (moreBtn) moreBtn.style.display = 'none';
      return;
    }

    var likedSet = getLikedSet();
    var slice = state.comments.slice(0, state.visibleCount);

    slice.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'comment-card';

      var top = document.createElement('div');
      top.className = 'comment-card-top';

      var authorWrap = document.createElement('div');
      authorWrap.className = 'comment-author-wrap';

      var avatar = document.createElement('div');
      avatar.className = 'comment-avatar';
      var pal = pickAvatarPalette(item.name);
      avatar.style.backgroundColor = pal[0];
      avatar.style.color = pal[1];
      avatar.textContent = getInitial(item.name);

      var meta = document.createElement('div');
      meta.className = 'comment-meta';

      var nameEl = document.createElement('div');
      nameEl.className = 'comment-name';
      nameEl.textContent = item.name || 'ผู้ซ้อมสอบ DMV';

      var timeEl = document.createElement('div');
      timeEl.className = 'comment-time';
      timeEl.textContent = formatRelativeTime(item.createdAt);

      meta.appendChild(nameEl);
      meta.appendChild(timeEl);
      authorWrap.appendChild(avatar);
      authorWrap.appendChild(meta);

      var tmeta = TAG_META[item.tag] || TAG_META.cheer;
      var badge = document.createElement('span');
      badge.className = 'comment-tag-badge ' + tmeta.cls;
      badge.textContent = tmeta.icon + ' ' + tmeta.label;

      top.appendChild(authorWrap);
      top.appendChild(badge);

      var msg = document.createElement('p');
      msg.className = 'comment-message';
      msg.textContent = item.message;

      var foot = document.createElement('div');
      foot.className = 'comment-card-foot';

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
        renderHeartCount();
        spawnFloatingHeart(likeBtn);
        sendLikeRequest(item.id);
      });

      foot.appendChild(likeBtn);

      card.appendChild(top);
      card.appendChild(msg);
      card.appendChild(foot);
      listEl.appendChild(card);
    });

    if (moreBtn) {
      if (state.comments.length > state.visibleCount) {
        moreBtn.style.display = 'inline-flex';
        moreBtn.textContent = 'ดูคอมเมนต์เพิ่มเติม (' + (state.comments.length - state.visibleCount) + ')';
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
        state.comments = Array.isArray(data.comments) ? data.comments : [];
        renderComments();
      })
      .catch(function () {
        state.usingLocalFallback = true;
        var local = loadLocalPreview();
        state.totalHearts = local.totalHearts;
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
          renderHeartCount();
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
        tag: tag || 'cheer',
        message: message,
        hearts: 1,
        createdAt: new Date().toISOString()
      };
      state.comments.unshift(item);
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

  function initCommunity() {
    var root = document.getElementById('community-section');
    if (!root) return;

    var heartBtn = document.getElementById('btn-send-heart');
    var form = document.getElementById('community-form');
    var nameInput = document.getElementById('community-name');
    var msgInput = document.getElementById('community-message');
    var charCount = document.getElementById('community-char-count');
    var statusMsg = document.getElementById('community-form-status');
    var submitBtn = document.getElementById('community-submit-btn');
    var moreBtn = document.getElementById('community-load-more');
    var tagBtns = root.querySelectorAll('.community-tag-opt');

    if (heartBtn) {
      heartBtn.addEventListener('click', function () {
        state.totalHearts += 1;
        renderHeartCount();
        heartBtn.classList.remove('is-popping');
        void heartBtn.offsetWidth;
        heartBtn.classList.add('is-popping');
        spawnFloatingHeart(heartBtn);
        sendHeartRequest();
      });
    }

    tagBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedTag = btn.getAttribute('data-tag') || 'cheer';
        tagBtns.forEach(function (b) { b.classList.remove('is-selected'); });
        btn.classList.add('is-selected');
      });
    });

    if (msgInput && charCount) {
      msgInput.addEventListener('input', function () {
        charCount.textContent = msgInput.value.length + ' / 280';
      });
    }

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

        submitComment(name, state.selectedTag, msg, function (err) {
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
          if (charCount) charCount.textContent = '0 / 280';
          if (heartBtn) spawnFloatingHeart(heartBtn);
          if (statusMsg) {
            statusMsg.textContent = 'ขอบคุณสำหรับกำลังใจและคอมเมนต์ครับ! ❤️';
            statusMsg.className = 'community-form-status is-success';
          }
          renderComments();
        });
      });
    }

    fetchInitialState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCommunity);
  } else {
    initCommunity();
  }
})();
