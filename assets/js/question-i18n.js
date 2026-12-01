/**
 * question-i18n.js — Lazy-loading 6-language translation layer for all 7 DMV question banks
 * Supported languages: en (default), th (source), es, zh, vi, ko
 * Namespaces: 'car', 'moto', 'm2', 'nc-a', 'nc-b', 'cdl-ab', 'cdl-c'
 */

window.QUESTION_I18N = window.QUESTION_I18N || {};
['car', 'moto', 'm2', 'nc-a', 'nc-b', 'cdl-ab', 'cdl-c'].forEach(function (ns) {
  if (!window.QUESTION_I18N[ns]) window.QUESTION_I18N[ns] = {};
});

var QUESTION_BANK_FILE_MAP = {
  'car':    'class-c',
  'moto':   'm1',
  'm2':     'm2',
  'nc-a':   'nc-a',
  'nc-b':   'nc-b',
  'cdl-ab': 'cdl-ab',
  'cdl-c':  'cdl-c',
};

var _qLoadPromises = {};
var _activeQuestionNamespaces = {};

window.registerQuestionTranslations = function (namespace, lang, map) {
  window.QUESTION_I18N = window.QUESTION_I18N || {};
  window.QUESTION_I18N[namespace] = window.QUESTION_I18N[namespace] || {};
  var ns = window.QUESTION_I18N[namespace];
  Object.keys(map).forEach(function (id) {
    if (!ns[id]) ns[id] = {};
    ns[id][lang] = map[id];
  });
};

window.registerActiveQuestionNamespace = function (namespace) {
  if (namespace && QUESTION_BANK_FILE_MAP[namespace]) {
    _activeQuestionNamespaces[namespace] = true;
  }
};

window.ensureQuestionTranslations = function (namespace, lang) {
  if (!lang && typeof I18N !== 'undefined') lang = I18N.getLanguage();
  if (!namespace || !lang || lang === 'th') return Promise.resolve();

  _activeQuestionNamespaces[namespace] = true;

  var dict = window.QUESTION_I18N && window.QUESTION_I18N[namespace];
  if (dict && dict[1] && dict[1][lang]) {
    return Promise.resolve();
  }

  var fileBase = QUESTION_BANK_FILE_MAP[namespace];
  if (!fileBase) return Promise.resolve();

  var key = namespace + ':' + lang;
  if (_qLoadPromises[key]) return _qLoadPromises[key];

  _qLoadPromises[key] = new Promise(function (resolve) {
    var script = document.createElement('script');
    script.src = '/assets/js/translations/' + fileBase + '-' + lang + '.js';
    script.async = true;
    script.onload = function () { resolve(); };
    script.onerror = function () { resolve(); };
    document.head.appendChild(script);
  });

  return _qLoadPromises[key];
};

window.ensureActiveQuestionTranslations = function (lang) {
  var namespaces = Object.keys(_activeQuestionNamespaces);
  if (!namespaces.length || !lang || lang === 'th') return Promise.resolve();
  return Promise.all(namespaces.map(function (ns) {
    return window.ensureQuestionTranslations(ns, lang);
  }));
};

/**
 * translateQuestion(question, lang, namespace)
 * Returns translated question object when available, or original Thai question.
 */
function translateQuestion(question, lang, namespace) {
  if (!question) return question;
  namespace = namespace || 'car';
  _activeQuestionNamespaces[namespace] = true;

  if (!lang && typeof I18N !== 'undefined') lang = I18N.getLanguage();
  if (!lang || lang === 'th') return question;

  var dict = window.QUESTION_I18N && window.QUESTION_I18N[namespace];
  var entry = dict && dict[question.id] && dict[question.id][lang];
  if (!entry) {
    // Trigger lazy load in background and re-notify once ready
    var key = namespace + ':' + lang;
    if (!_qLoadPromises[key]) {
      window.ensureQuestionTranslations(namespace, lang).then(function () {
        if (typeof I18N !== 'undefined' && I18N.getLanguage() === lang) {
          document.dispatchEvent(new CustomEvent('dmv:languagechange', { detail: { lang: lang } }));
        }
      });
    }
    return question;
  }

  var choices = Array.isArray(entry.choices) && entry.choices.length === question.choices.length
    ? entry.choices
    : question.choices;

  return Object.assign({}, question, {
    question:    entry.question    || question.question,
    choices:     choices,
    answerText:  entry.answerText  || choices[question.answer] || question.answerText,
    explanation: entry.explanation || question.explanation,
    tip:         entry.tip         || question.tip,
    terms:       entry.terms       || question.terms,
  });
}
