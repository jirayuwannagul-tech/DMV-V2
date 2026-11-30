/**
 * question-i18n.js — Translation layer for all 7 DMV question banks
 * Namespaces: 'car', 'moto', 'm2', 'nc-a', 'nc-b', 'cdl-ab', 'cdl-c'
 */

window.QUESTION_I18N = window.QUESTION_I18N || {};
['car', 'moto', 'm2', 'nc-a', 'nc-b', 'cdl-ab', 'cdl-c'].forEach(function (ns) {
  if (!window.QUESTION_I18N[ns]) window.QUESTION_I18N[ns] = {};
});

/**
 * translateQuestion(question, lang, namespace)
 * Returns translated question object when available, or original Thai question.
 */
function translateQuestion(question, lang, namespace) {
  if (!question) return question;
  namespace = namespace || 'car';
  if (!lang && typeof I18N !== 'undefined') lang = I18N.getLanguage();

  if (!lang || lang === 'th') return question;

  var dict = window.QUESTION_I18N && window.QUESTION_I18N[namespace];
  var entry = dict && dict[question.id] && dict[question.id][lang];
  if (!entry) return question;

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
