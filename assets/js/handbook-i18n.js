/**
 * handbook-i18n.js — Lazy-loading 6-language handbook data + Web Speech API audio engine
 * Supports: en, th, es, zh, vi, ko across handbook.html (class-c),
 * motorcycle-handbook.html (m1), and category-handbook.html (m2, nc-a, nc-b, cdl-ab, cdl-c).
 */
(function () {
  'use strict';

  window.DMV_HANDBOOK_I18N = window.DMV_HANDBOOK_I18N || {};
  var loadPromises = {};

  var SPEECH_LOCALE = {
    en: { bcp47: 'en-US', prefixes: ['en-us', 'en'], prefer: /Premium|Enhanced|Natural|Google|Samantha|Ava|Alex/i },
    th: { bcp47: 'th-TH', prefixes: ['th-th', 'th'], prefer: /Premium|Enhanced|Natural|Google|Narisa|Kanya/i },
    es: { bcp47: 'es-US', prefixes: ['es-us', 'es-mx', 'es-es', 'es'], prefer: /Premium|Enhanced|Natural|Google|Paulina|Monica|Jorge/i },
    zh: { bcp47: 'zh-CN', prefixes: ['zh-cn', 'zh-hans', 'zh'], prefer: /Premium|Enhanced|Natural|Google|Tingting|Meijia/i },
    vi: { bcp47: 'vi-VN', prefixes: ['vi-vn', 'vi'], prefer: /Premium|Enhanced|Natural|Google|Linh/i },
    ko: { bcp47: 'ko-KR', prefixes: ['ko-kr', 'ko'], prefer: /Premium|Enhanced|Natural|Google|Yuna/i },
  };

  var NOVELTY_VOICES = new Set([
    'Albert', 'Bad News', 'Bahh', 'Bells', 'Boing', 'Bubbles', 'Cellos',
    'Fred', 'Good News', 'Jester', 'Junior', 'Kathy', 'Organ', 'Princess',
    'Ralph', 'Superstar', 'Trinoids', 'Whisper', 'Wobble', 'Zarvox'
  ]);

  var UI_TEXT = {
    toc: { en: 'Table of Contents', th: 'สารบัญ', es: 'Índice', zh: '目录', vi: 'Mục lục', ko: '목차' },
    readAll: { en: '🔊 Read All', th: '🔊 อ่านทั้งหมด', es: '🔊 Leer todo', zh: '🔊 朗读全文', vi: '🔊 Đọc tất cả', ko: '🔊 전체 듣기' },
    reading: { en: '⏸ Reading...', th: '⏸ กำลังอ่าน...', es: '⏸ Leyendo...', zh: '⏸ 正在朗读...', vi: '⏸ Đang đọc...', ko: '⏸ 읽는 중...' },
    stop: { en: '⏹ Stop', th: '⏹ หยุด', es: '⏹ Detener', zh: '⏹ 停止', vi: '⏹ Dừng', ko: '⏹ 정지' },
    listen: { en: '🔊 Listen', th: '🔊 ฟัง', es: '🔊 Escuchar', zh: '🔊 收听', vi: '🔊 Nghe', ko: '🔊 듣기' },
    speed: { en: 'Speed:', th: 'ความเร็ว:', es: 'Velocidad:', zh: '语速：', vi: 'Tốc độ:', ko: '속도:' },
    ready: { en: 'Ready to read aloud (Browser Voice)', th: 'พร้อมอ่านเสียงพากย์ภาษาไทย', es: 'Listo para leer en voz alta (Español)', zh: '准备就绪，点击收听中文朗读', vi: 'Sẵn sàng đọc bằng giọng Tiếng Việt', ko: '한국어 음성 읽기 준비됨' },
    readingPrefix: { en: 'Reading: ', th: 'กำลังอ่าน: ', es: 'Leyendo: ', zh: '正在朗读：', vi: 'Đang đọc: ', ko: '읽는 중: ' },
    loading: { en: 'Loading handbook...', th: 'กำลังโหลดคู่มือ...', es: 'Cargando manual...', zh: '正在加载手册...', vi: 'Đang tải sổ tay...', ko: '안내서 불러오는 중...' },
    officialRef: { en: 'Official California DMV Handbook ↗', th: 'คู่มือ California DMV ทางการ ↗', es: 'Manual Oficial del DMV de California ↗', zh: '加州 DMV 官方手册 ↗', vi: 'Sổ Tay DMV California Chính Thức ↗', ko: '캘리포니아 DMV 공식 안내서 ↗' },
    noSpeech: { en: 'Browser speech synthesis is not supported on this device.', th: 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง', es: 'Este navegador no admite lectura en voz alta.', zh: '当前浏览器不支持语音朗读功能。', vi: 'Trình duyệt này không hỗ trợ đọc giọng nói.', ko: '이 브라우저는 음성 읽기를 지원하지 않습니다.' },
  };

  function ui(key, lang) {
    lang = lang || (typeof I18N !== 'undefined' ? I18N.getLanguage() : 'en');
    var entry = UI_TEXT[key];
    if (!entry) return key;
    return entry[lang] || entry.en;
  }

  window.registerHandbookTranslation = function (hbId, lang, data) {
    window.DMV_HANDBOOK_I18N[hbId] = window.DMV_HANDBOOK_I18N[hbId] || {};
    window.DMV_HANDBOOK_I18N[hbId][lang] = data;
  };

  function ensureHandbookTranslation(hbId, lang) {
    if (!hbId || !lang || lang === 'th') return Promise.resolve(null);
    if (window.DMV_HANDBOOK_I18N[hbId] && window.DMV_HANDBOOK_I18N[hbId][lang]) {
      return Promise.resolve(window.DMV_HANDBOOK_I18N[hbId][lang]);
    }
    var key = hbId + ':' + lang;
    if (loadPromises[key]) return loadPromises[key];

    loadPromises[key] = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = '/assets/js/handbooks/' + hbId + '-' + lang + '.js';
      s.async = true;
      s.onload = function () {
        resolve((window.DMV_HANDBOOK_I18N[hbId] && window.DMV_HANDBOOK_I18N[hbId][lang]) || null);
      };
      s.onerror = function () { resolve(null); };
      document.head.appendChild(s);
    });
    return loadPromises[key];
  }

  function pickVoice(lang) {
    if (!window.speechSynthesis) return null;
    var cfg = SPEECH_LOCALE[lang] || SPEECH_LOCALE.en;
    var voices = (window.speechSynthesis.getVoices() || []).filter(function (v) {
      return !NOVELTY_VOICES.has(v.name);
    });
    for (var i = 0; i < cfg.prefixes.length; i++) {
      var pref = cfg.prefixes[i];
      var preferred = voices.find(function (v) {
        return (v.lang || '').toLowerCase().startsWith(pref) && cfg.prefer.test(v.name || '');
      });
      if (preferred) return preferred;
      var any = voices.find(function (v) {
        return (v.lang || '').toLowerCase().startsWith(pref);
      });
      if (any) return any;
    }
    return null;
  }

  function splitTextForSpeech(text, maxLen) {
    maxLen = maxLen || 220;
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    if (clean.length <= maxLen) return [clean];
    var parts = clean.split(/(?<=[.!?。！？\n])\s+/);
    var chunks = [];
    var buf = '';
    parts.forEach(function (p) {
      if (!p) return;
      if ((buf + ' ' + p).trim().length <= maxLen) {
        buf = (buf ? buf + ' ' : '') + p;
      } else {
        if (buf) chunks.push(buf);
        if (p.length <= maxLen) {
          buf = p;
        } else {
          for (var i = 0; i < p.length; i += maxLen) {
            chunks.push(p.slice(i, i + maxLen));
          }
          buf = '';
        }
      }
    });
    if (buf) chunks.push(buf);
    return chunks;
  }

  function createSpeechController(options) {
    var synth = window.speechSynthesis;
    var playing = false;
    var activeIdx = -1;
    var gen = 0;
    var rate = 1;
    var blocks = [];

    function getLang() {
      return typeof I18N !== 'undefined' ? I18N.getLanguage() : 'en';
    }

    function setBlocks(newBlocks) {
      stop();
      blocks = newBlocks || [];
    }

    function setRate(r) {
      rate = parseFloat(r) || 1;
    }

    function stop() {
      gen++;
      playing = false;
      activeIdx = -1;
      if (synth) synth.cancel();
      blocks.forEach(function (b) {
        if (b.headingEl) b.headingEl.classList.remove('is-speaking-heading');
        if (b.btn) {
          b.btn.classList.remove('is-playing');
          b.btn.textContent = ui('listen', getLang());
        }
      });
      if (options.onStateChange) options.onStateChange({ playing: false, activeIdx: -1, status: ui('ready', getLang()) });
    }

    function speakChunks(chunks, chunkIdx, lang, myGen, onDone) {
      if (myGen !== gen) return;
      if (chunkIdx >= chunks.length) { onDone(); return; }
      var cfg = SPEECH_LOCALE[lang] || SPEECH_LOCALE.en;
      var utt = new SpeechSynthesisUtterance(chunks[chunkIdx]);
      window.__dmvActiveUtterance = utt;
      utt.lang = cfg.bcp47;
      utt.rate = rate;
      var v = pickVoice(lang);
      if (v) utt.voice = v;
      utt.onend = function () { speakChunks(chunks, chunkIdx + 1, lang, myGen, onDone); };
      utt.onerror = function () { if (myGen === gen) stop(); };
      synth.speak(utt);
    }

    function playFrom(idx, continuous) {
      if (!synth) {
        if (options.onStateChange) options.onStateChange({ playing: false, activeIdx: -1, status: ui('noSpeech', getLang()) });
        return;
      }
      if (playing && activeIdx === idx && !continuous) {
        stop();
        return;
      }
      stop();
      if (idx < 0 || idx >= blocks.length) return;

      var myGen = ++gen;
      playing = true;
      activeIdx = idx;
      var lang = getLang();
      var blk = blocks[idx];

      if (blk.headingEl) {
        blk.headingEl.classList.add('is-speaking-heading');
        blk.headingEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (blk.btn) {
        blk.btn.classList.add('is-playing');
        blk.btn.textContent = ui('stop', lang);
      }
      if (options.onStateChange) {
        options.onStateChange({
          playing: true,
          activeIdx: idx,
          status: ui('readingPrefix', lang) + (blk.title || '')
        });
      }

      var chunks = splitTextForSpeech(blk.text, 220);
      speakChunks(chunks, 0, lang, myGen, function () {
        if (myGen !== gen) return;
        if (continuous && idx + 1 < blocks.length) {
          playFrom(idx + 1, true);
        } else {
          stop();
        }
      });
    }

    if (synth && typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = function () {};
    }

    return {
      setBlocks: setBlocks,
      setRate: setRate,
      playFrom: playFrom,
      stop: stop,
      isPlaying: function () { return playing; },
      getActiveIdx: function () { return activeIdx; },
    };
  }

  function renderStructuredHandbook(container, hb, lang, speechCtrl) {
    container.innerHTML = '';
    if (!hb || !Array.isArray(hb.chapters)) return [];

    var toc = document.createElement('div');
    toc.className = 'toc-box';
    var tocH2 = document.createElement('h2');
    tocH2.textContent = ui('toc', lang);
    var ol = document.createElement('ol');
    hb.chapters.forEach(function (c) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + c.id;
      a.textContent = c.title;
      li.appendChild(a);
      ol.appendChild(li);
    });
    toc.appendChild(tocH2);
    toc.appendChild(ol);
    container.appendChild(toc);

    var speakBlocks = [];
    hb.chapters.forEach(function (ch) {
      var sec = document.createElement('section');
      sec.className = 'hb-section';
      sec.id = ch.id;

      var h2 = document.createElement('h2');
      h2.className = 'hb-section-title';
      h2.textContent = ch.title;
      sec.appendChild(h2);

      (ch.blocks || []).forEach(function (blk) {
        var idx = speakBlocks.length;
        var h3 = document.createElement('h3');
        h3.className = 'hb-sub';
        h3.style.display = 'flex';
        h3.style.alignItems = 'center';
        h3.style.justifyContent = 'space-between';
        h3.style.gap = '10px';

        var span = document.createElement('span');
        span.textContent = blk.heading;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tts-sec-btn';
        btn.textContent = ui('listen', lang);
        btn.addEventListener('click', function () {
          speechCtrl.playFrom(idx, false);
        });

        h3.appendChild(span);
        h3.appendChild(btn);
        sec.appendChild(h3);

        var lines = String(blk.body || '').split('\n').filter(function (l) { return l.trim(); });
        lines.forEach(function (line) {
          var p = document.createElement('p');
          p.textContent = line;
          sec.appendChild(p);
        });

        speakBlocks.push({
          title: blk.heading,
          text: blk.heading + '. ' + String(blk.body || '').replace(/\n+/g, '. '),
          headingEl: h3,
          btn: btn,
        });
      });

      container.appendChild(sec);
    });

    speechCtrl.setBlocks(speakBlocks);
    return speakBlocks;
  }

  window.DMVHandbookI18n = {
    ui: ui,
    ensureHandbookTranslation: ensureHandbookTranslation,
    createSpeechController: createSpeechController,
    renderStructuredHandbook: renderStructuredHandbook,
    pickVoice: pickVoice,
    SPEECH_LOCALE: SPEECH_LOCALE,
  };
})();
