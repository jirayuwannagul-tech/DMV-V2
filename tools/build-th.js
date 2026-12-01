#!/usr/bin/env node
/**
 * build-th.js — Generate crawlable Thai pages under /th/ from the English pages.
 *
 * Why: the site renders Thai only after JavaScript switches language, so Google
 * indexes it as English. This script pre-renders every page with the Thai strings
 * from assets/js/i18n.js into th/<page>.html, and adds hreflang links (en / th /
 * x-default) to both versions.
 *
 * Run after changing any English page or Thai string:
 *   cd tools && npm install && npm run build-th
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const cheerio = require('cheerio');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'th');
const ORIGIN = 'https://cadmvthai.com';

// ── Load the inline en/th dictionary from i18n.js ─────────────────────────
function loadDict() {
  const src = fs.readFileSync(path.join(ROOT, 'assets/js/i18n.js'), 'utf8');
  const start = src.indexOf('const I18N_DICT = {');
  const end = src.indexOf('const I18N = (function');
  if (start < 0 || end < 0) throw new Error('Cannot find I18N_DICT in i18n.js');
  const code = src.slice(start, end) + '\nI18N_DICT;';
  return vm.runInNewContext(code, {});
}

function slugOf(file) {
  const base = file.replace(/\.html$/, '');
  return base === 'index' ? '' : base;
}

function enUrl(file) { const s = slugOf(file); return `${ORIGIN}/${s}`; }
function thUrl(file) { const s = slugOf(file); return `${ORIGIN}/th/${s}`; }

function hreflangBlock(file, indent) {
  return [
    `<link rel="alternate" hreflang="en" href="${enUrl(file)}" />`,
    `<link rel="alternate" hreflang="th" href="${thUrl(file)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${enUrl(file)}" />`,
  ].map(l => indent + l).join('\n');
}

// ── English page: add hreflang links (idempotent, string edit keeps formatting) ──
function patchEnglish(file) {
  const p = path.join(ROOT, file);
  let html = fs.readFileSync(p, 'utf8');
  html = html.replace(/^[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\r?\n/gm, '');
  const canon = html.match(/^([ \t]*)<link rel="canonical"[^>]*>\r?\n/m);
  const titleLine = html.match(/^([ \t]*)<title[^>]*>.*<\/title>\r?\n/m);
  const anchor = canon || titleLine;
  if (!anchor) throw new Error(`No canonical/title in ${file}`);
  const insertAt = anchor.index + anchor[0].length;
  html = html.slice(0, insertAt) + hreflangBlock(file, anchor[1]) + '\n' + html.slice(insertAt);
  fs.writeFileSync(p, html);
}

// ── Thai page ─────────────────────────────────────────────────────────────
function buildThai(file, dict) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const $ = cheerio.load(src, { decodeEntities: false });
  const th = key => (dict[key] && dict[key].th) || null;
  let translated = 0;

  $('html').attr('lang', 'th');

  $('[data-i18n]').each((_, el) => {
    // Keep a title that already has Thai keywords; it ranks better than the short UI string.
    if (el.tagName === 'title' && /[\u0E00-\u0E7F]/.test($(el).text())) return;
    const v = th($(el).attr('data-i18n'));
    if (v) { $(el).text(v); translated++; }
  });
  $('[data-i18n-html]').each((_, el) => {
    const v = th($(el).attr('data-i18n-html'));
    if (v) { $(el).html(v); translated++; }
  });
  $('[data-i18n-placeholder]').each((_, el) => {
    const v = th($(el).attr('data-i18n-placeholder'));
    if (v) $(el).attr('placeholder', v);
  });
  $('[data-i18n-attr]').each((_, el) => {
    ($(el).attr('data-i18n-attr') || '').split(';').forEach(pair => {
      const [attr, key] = pair.split(':').map(s => s && s.trim());
      const v = attr && key && th(key);
      if (v) $(el).attr(attr, v);
    });
  });

  // Assets must be root-absolute because the page lives one folder deeper.
  $('[src^="assets/"]').each((_, el) => { $(el).attr('src', '/' + $(el).attr('src')); });
  $('[href^="assets/"]').each((_, el) => { $(el).attr('href', '/' + $(el).attr('href')); });

  // Canonical, Open Graph, hreflang
  const url = thUrl(file);
  $('link[rel="alternate"][hreflang]').remove();
  if ($('link[rel="canonical"]').length) $('link[rel="canonical"]').attr('href', url);
  else $('title').after(`\n  <link rel="canonical" href="${url}" />`);
  $('link[rel="canonical"]').after('\n' + hreflangBlock(file, '  '));
  $('meta[property="og:url"]').attr('content', url);
  const title = $('title').text().trim();
  if (title) $('meta[property="og:title"]').attr('content', title);
  if (!$('meta[property="og:locale"]').length) {
    $('meta[property="og:type"]').after('\n  <meta property="og:locale" content="th_TH" />');
  }

  fs.writeFileSync(path.join(OUT, file), $.html());
  return translated;
}

// ── Sitemap: add /th/ URLs next to each English URL ───────────────────────
function patchSitemap() {
  const p = path.join(ROOT, 'sitemap.xml');
  let xml = fs.readFileSync(p, 'utf8');
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/cadmvthai\.com\/th\/[\s\S]*?<\/url>/g, '');
  xml = xml.replace(/(\s*)<url>([\s\S]*?)<\/url>/g, (block, ws, inner) => {
    const loc = (inner.match(/<loc>([^<]*)<\/loc>/) || [])[1];
    if (!loc || !loc.startsWith(ORIGIN + '/')) return block;
    const thLoc = ORIGIN + '/th/' + loc.slice(ORIGIN.length + 1);
    const thInner = inner.replace(/<loc>[^<]*<\/loc>/, `<loc>${thLoc}</loc>`);
    return `${block}${ws}<url>${thInner}</url>`;
  });
  fs.writeFileSync(p, xml);
}

function main() {
  const dict = loadDict();
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).sort();
  for (const f of files) {
    patchEnglish(f);
    const n = buildThai(f, dict);
    console.log(`th/${f}  (${n} strings translated)`);
  }
  patchSitemap();
  console.log(`Done: ${files.length} Thai pages, sitemap updated.`);
}

main();
