#!/usr/bin/env node
// Inside My Insights checker.
//
//   npm run check            warnings for links to posts that are not written yet
//   npm run check:strict     the same, but a dead link is an error (use before publishing)
//   node check.mjs --external   also tries every external link and reports the status (never an error)
//
// It does not trust the generator: it reads the committed HTML back with its own small parser and compares it with the Markdown
// and with the site's own stylesheet. Exit code 0 means no errors.
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findStale, generateAll } from './build.mjs';
import { AUTHOR, BuildError, HERE, IMG_DIR, INTRO, LINKEDIN_URL, SECTION_PATH, SECTION_TITLE, SITE, formatDate, loadMore, parseArgs } from './lib.mjs';
import { INDEX_DESCRIPTION, INDEX_TITLE } from './templates.mjs';

const opts = parseArgs(process.argv.slice(2));
const { root, strict } = opts;
const problems = [];
const P = (level, where, msg) => problems.push({ level, where, msg });
const err = (where, msg) => P('error', where, msg);
const warn = (where, msg) => P('warn', where, msg);

// ---------------------------------------------------------------- a small, strict HTML/XML reader
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW_TEXT = new Set(['script', 'style']);
const BLOCKS = new Set(['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul']);
const ENTITY = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const decode = (s, where, line) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (m, e) => {
    if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    if (e in ENTITY) return ENTITY[e];
    err(where, `line ${line}: unknown entity ${m}`);
    return m;
  });

function parseDoc(src, where, { xml = false } = {}) {
  const rootNode = { type: 'root', tag: '#root', attrs: {}, children: [], parent: null, line: 1 };
  const stack = [rootNode];
  const newlines = [];
  for (let i = 0; i < src.length; i++) if (src.charCodeAt(i) === 10) newlines.push(i);
  const lineAt = (pos) => {
    let lo = 0, hi = newlines.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (newlines[mid] < pos) lo = mid + 1;
      else hi = mid;
    }
    return lo + 1;
  };
  const top = () => stack[stack.length - 1];
  const text = (t, pos) => {
    if (!t) return;
    if (/<[A-Za-z\/!]/.test(t)) err(where, `line ${lineAt(pos)}: stray "<" in text: ${t.slice(0, 50).trim()}`);
    if (/&(?!#x[0-9a-f]+;|#\d+;|[a-z][a-z0-9]*;)/i.test(t)) err(where, `line ${lineAt(pos)}: unescaped "&" in text: ${t.slice(0, 50).trim()}`);
    top().children.push({ type: 'text', text: t, parent: top(), line: lineAt(pos) });
  };
  const tagRe = /<!--[\s\S]*?-->|<![^>]*>|<\?[\s\S]*?\?>|<\/([A-Za-z][^\s>]*)\s*>|<([A-Za-z][^\s\/>]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
  let last = 0, m;
  while ((m = tagRe.exec(src))) {
    text(src.slice(last, m.index), last);
    last = tagRe.lastIndex;
    const line = lineAt(m.index);
    if (m[1]) {
      const tag = xml ? m[1] : m[1].toLowerCase();
      const at = stack.map((n) => n.tag).lastIndexOf(tag);
      if (at <= 0) {
        err(where, `line ${line}: </${tag}> has no matching start tag`);
        continue;
      }
      for (let i = stack.length - 1; i > at; i--) err(where, `line ${stack[i].line}: <${stack[i].tag}> is never closed (before </${tag}> on line ${line})`);
      stack.length = at;
    } else if (m[2]) {
      const tag = xml ? m[2] : m[2].toLowerCase();
      const attrs = {};
      for (const a of m[3].matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
        const name = xml ? a[1] : a[1].toLowerCase();
        if (name in attrs) err(where, `line ${line}: <${tag}> repeats the attribute "${name}"`);
        attrs[name] = decode(a[2] ?? a[3] ?? a[4] ?? '', where, line);
      }
      if (!xml) {
        const parentTag = top().tag;
        if (parentTag === 'p' && BLOCKS.has(tag)) err(where, `line ${line}: <${tag}> inside <p>`);
        if (tag === 'a' && stack.some((n) => n.tag === 'a')) err(where, `line ${line}: <a> inside <a>`);
        if (tag === 'li' && !['ul', 'ol'].includes(parentTag)) err(where, `line ${line}: <li> must sit directly in <ul> or <ol>, not <${parentTag}>`);
        if ((tag === 'td' || tag === 'th') && parentTag !== 'tr') err(where, `line ${line}: <${tag}> must sit in <tr>`);
        if (tag === 'tr' && !['thead', 'tbody', 'tfoot', 'table'].includes(parentTag)) err(where, `line ${line}: <tr> in <${parentTag}>`);
      }
      const node = { type: 'el', tag, attrs, children: [], parent: top(), line };
      top().children.push(node);
      if (xml ? m[4] === '/' : VOID.has(tag)) continue;
      if (!xml && RAW_TEXT.has(tag)) {
        const close = src.toLowerCase().indexOf(`</${tag}`, tagRe.lastIndex);
        if (close < 0) {
          err(where, `line ${line}: <${tag}> is never closed`);
          break;
        }
        node.children.push({ type: 'text', text: src.slice(tagRe.lastIndex, close), parent: node, line, raw: true });
        stack.push(node); // the closing tag, matched next, pops it
        tagRe.lastIndex = close;
        last = close;
        continue;
      }
      stack.push(node);
    }
  }
  text(src.slice(last), last);
  for (let i = stack.length - 1; i > 0; i--) err(where, `line ${stack[i].line}: <${stack[i].tag}> is never closed`);
  return rootNode;
}

const walk = (n, fn) => {
  if (n.type === 'el') fn(n);
  (n.children || []).forEach((c) => walk(c, fn));
};
const all = (n, pred) => {
  const out = [];
  walk(n, (e) => pred(e) && out.push(e));
  return out;
};
const first = (n, pred) => all(n, pred)[0] || null;
const hasClass = (n, c) => (n.attrs.class || '').split(/\s+/).includes(c);
const byClass = (n, c) => all(n, (e) => hasClass(e, c));
const byTag = (n, t) => all(n, (e) => e.tag === t);
const textOf = (n, where = '') => {
  if (n.type === 'text') return n.raw ? '' : decode(n.text, where, n.line);
  if (n.tag === 'script' || n.tag === 'style') return '';
  if (n.tag === 'br') return ' ';
  return n.children.map((c) => textOf(c, where)).join('');
};
const squash = (s) => s.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
const wordsOf = (s) => s.replace(/\u00a0/g, ' ').split(/\s+/).filter(Boolean);
const metaContent = (doc, key, val) => first(doc, (e) => e.tag === 'meta' && e.attrs[key] === val)?.attrs.content;
// The size a PNG really has, read from its own header (null if the file is not a PNG).
function pngHeader(path) {
  const b = Buffer.alloc(24);
  const fd = openSync(path, 'r');
  try {
    readSync(fd, b, 0, 24, 0);
  } finally {
    closeSync(fd);
  }
  if (b.toString('hex', 0, 8) !== '89504e470d0a1a0a' || b.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
const IMG_MAX_KB = 300; // an infographic heavier than this slows the page down for little gain

// Independent of markdown-it: the words a reader should see, taken from the Markdown with plain regular expressions.
function markdownWords(body) {
  const out = [];
  for (let line of body.split('\n')) {
    if (/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/.test(line)) continue; // table divider row
    line = line.replace(/^\s{0,3}#{1,6}\s+/, '').replace(/^\s*>\s?/, '').replace(/^\s*(?:[-*+]|\d+[.)])\s+/, '');
    if (/^\s*\|/.test(line)) line = line.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').join(' ');
    line = line.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|__/g, '').replace(/\*/g, '').replace(/(?<![\w])_|_(?![\w])/g, '');
    out.push(line);
  }
  return wordsOf(out.join(' '));
}

// ---------------------------------------------------------------- reporting
let current = '';
const report = [];
function section(name, fn) {
  current = name;
  const before = problems.length;
  let note = '';
  try {
    note = fn() || '';
  } catch (e) {
    err(name, `the check itself crashed: ${e.stack || e}`);
  }
  const mine = problems.slice(before);
  const e = mine.filter((p) => p.level === 'error').length;
  const w = mine.filter((p) => p.level === 'warn').length;
  report.push({ name, e, w, note });
}

// ---------------------------------------------------------------- load everything the build knows
let built;
try {
  built = generateAll(opts);
} catch (e) {
  if (e instanceof BuildError) {
    console.error(`\nCannot check: the build itself stops.\n  ${e.message}\n`);
    process.exit(1);
  }
  throw e;
}
const { files, posts, ctx } = built;
const rootIndex = existsSync(join(root, 'index.html')) ? readFileSync(join(root, 'index.html'), 'utf8') : '';
const baseCss = readFileSync(join(root, 'dist/styles.css'), 'utf8');
const read = (rel) => (existsSync(join(root, rel)) ? readFileSync(join(root, rel), 'utf8') : null);
const docs = new Map(); // rel path -> parsed page

// ---------------------------------------------------------------- 1. committed files match the build
section('Generated files are up to date', () => {
  for (const [rel, content] of files) {
    const onDisk = read(rel);
    if (onDisk === null) err(rel, 'missing. Run: npm run build');
    else if (onDisk !== content) err(rel, 'is out of date with the posts. Run: npm run build');
  }
  for (const dir of findStale(root, posts)) err(dir, 'belongs to a post that no longer exists. Run: npm run build');
  const mdFiles = readdirSync(opts.posts).filter((f) => f.endsWith('.md'));
  for (const f of mdFiles) if (!/^\d\d-.+\.md$/.test(f)) warn(f, 'is in posts/ but is not named NN-slug.md, so it is ignored');
  return `${files.size} files`;
});

// ---------------------------------------------------------------- 2. HTML structure
const pageRels = ['insights/index.html', ...posts.map((p) => `insights/${p.slug}/index.html`)];
section('HTML structure (own parser)', () => {
  for (const rel of pageRels) {
    const src = read(rel);
    if (src === null) continue;
    const doc = parseDoc(src, rel);
    docs.set(rel, doc);
    const html = first(doc, (e) => e.tag === 'html');
    if (html?.attrs.lang !== 'en') err(rel, '<html> needs lang="en"');
    if (!first(doc, (e) => e.tag === 'meta' && 'charset' in e.attrs)) err(rel, 'missing <meta charset>');
    if (!first(doc, (e) => e.tag === 'meta' && e.attrs.name === 'viewport')) err(rel, 'missing viewport meta');
    if (!squash(textOf(first(doc, (e) => e.tag === 'title') || { type: 'text', text: '' }))) err(rel, 'empty <title>');
    if (all(doc, (e) => e.tag === 'main').length !== 1) err(rel, 'needs exactly one <main>');
    if (all(doc, (e) => e.tag === 'h1').length !== 1) err(rel, 'needs exactly one <h1>');
    // ids
    const ids = new Map();
    walk(doc, (e) => {
      if ('id' in e.attrs) {
        if (ids.has(e.attrs.id)) err(rel, `duplicate id "${e.attrs.id}" (line ${e.line})`);
        ids.set(e.attrs.id, e);
      }
    });
    walk(doc, (e) => {
      for (const attr of ['aria-labelledby', 'aria-describedby']) {
        for (const ref of (e.attrs[attr] || '').split(/\s+/).filter(Boolean)) if (!ids.has(ref)) err(rel, `line ${e.line}: ${attr}="${ref}" points at nothing`);
      }
      if (e.tag === 'img' && !('alt' in e.attrs)) err(rel, `line ${e.line}: <img> without alt`);
      if (e.tag === 'a' && !e.attrs.href) err(rel, `line ${e.line}: <a> without href`);
      if (e.tag === 'a' && e.attrs.target === '_blank' && !(/\bnoopener\b/.test(e.attrs.rel || '') && /\bnoreferrer\b/.test(e.attrs.rel || ''))) err(rel, `line ${e.line}: target="_blank" link without rel="noopener noreferrer"`);
      if (e.tag === 'a' && /^https?:/.test(e.attrs.href || '') && e.attrs.target !== '_blank') err(rel, `line ${e.line}: external link ${e.attrs.href} does not open in a new tab`);
      if (e.tag === 'a' && !/^https?:/.test(e.attrs.href || '') && e.attrs.target === '_blank') err(rel, `line ${e.line}: internal link opens in a new tab`);
      if (e.tag === 'a' && !squash(textOf(e)) && !e.attrs['aria-label']) err(rel, `line ${e.line}: link with no text`);
      if (hasClass(e, 'case-view')) err(rel, `line ${e.line}: .case-view is reserved for the PDF viewer on the home page`);
    });
    // headings must not skip a level going down
    let prev = 0;
    for (const h of all(doc, (e) => /^h[1-6]$/.test(e.tag))) {
      const level = Number(h.tag[1]);
      if (prev && level > prev + 1) err(rel, `line ${h.line}: <${h.tag}> follows an <h${prev}> (a level is skipped)`);
      prev = level;
    }
    // several <nav>s need names
    const navs = byTag(doc, 'nav');
    if (navs.length > 1) for (const n of navs) if (!n.attrs['aria-label']) err(rel, `line ${n.line}: <nav> without aria-label`);
    // no accidental robots meta, no script other than inline ones
    if (first(doc, (e) => e.tag === 'meta' && e.attrs.name === 'robots')) err(rel, 'has a robots meta tag');
    for (const s of byTag(doc, 'script')) if (s.attrs.src) err(rel, `line ${s.line}: loads an external script (${s.attrs.src}). The section is meant to need none.`);
  }
  return `${docs.size} pages`;
});

// ---------------------------------------------------------------- 3. what each page says
section('Titles, descriptions and the index page', () => {
  const doc = docs.get('insights/index.html');
  if (!doc) return;
  const rel = 'insights/index.html';
  if (squash(textOf(first(doc, (e) => e.tag === 'title'))) !== INDEX_TITLE) err(rel, `<title> should be "${INDEX_TITLE}"`);
  if (metaContent(doc, 'name', 'description') !== INDEX_DESCRIPTION) err(rel, 'meta description is not the first sentence of the intro');
  if (first(doc, (e) => e.tag === 'link' && e.attrs.rel === 'canonical')?.attrs.href !== `${SITE}${SECTION_PATH}`) err(rel, 'wrong canonical URL');
  const h1 = squash(textOf(first(doc, (e) => e.tag === 'h1')));
  if (h1 !== SECTION_TITLE) err(rel, `<h1> reads "${h1}", expected "${SECTION_TITLE}"`);
  const intro = squash(textOf(first(doc, (e) => hasClass(e, 'insights-intro'))));
  if (intro !== INTRO) err(rel, 'the intro text is not the approved wording');
  const cards = all(doc, (e) => e.tag === 'a' && hasClass(e, 'insight-card'));
  if (cards.length !== posts.length) err(rel, `${cards.length} cards for ${posts.length} posts`);
  posts.forEach((p, i) => {
    const c = cards[i];
    if (!c) return;
    if (c.attrs.href !== p.path) err(rel, `card ${i + 1} links to ${c.attrs.href}, expected ${p.path}`);
    const t = squash(textOf(c));
    for (const part of [p.title, p.description, ...(p.date ? [formatDate(p.date)] : []), `${p.minutes} min read`, p.primaryKeyword]) if (!t.includes(part)) err(rel, `card ${i + 1} is missing: ${part}`);
    if (!p.date && first(c, (e) => e.tag === 'time')) err(rel, `card ${i + 1} shows a date, but the post has none`);
  });
  const label = squash(textOf(first(doc, (e) => hasClass(e, 'hero-eyebrow'))));
  if (label !== `${posts.length} ${posts.length === 1 ? 'POST' : 'POSTS'}`) err(rel, `post count label reads "${label}"`);
  // the author's own notes and videos
  const more = loadMore();
  const hrefs = new Set(byTag(doc, 'a').map((a) => a.attrs.href));
  for (const n of more.notes) if (!hrefs.has(n.url)) err(rel, `note link missing: ${n.url}`);
  for (const v of more.videos) if (!hrefs.has(v.url)) err(rel, `video link missing: ${v.url}`);
  for (const u of [more.links.substack, more.links.youtube]) if (!hrefs.has(u)) err(rel, `profile link missing: ${u}`);
  const noteText = squash(textOf(first(doc, (e) => hasClass(e, 'insights-more'))));
  for (const n of more.notes) if (!noteText.includes(n.text)) err(rel, `note text missing: ${n.text.slice(0, 40)}`);
  for (const v of more.videos) if (!noteText.includes(v.title)) err(rel, `video title missing: ${v.title.slice(0, 40)}`);
  return `${cards.length} cards, ${more.notes.length} notes, ${more.videos.length} videos`;
});

section('Posts: head, header, text, structure', () => {
  for (const p of posts) {
    const rel = `insights/${p.slug}/index.html`;
    const doc = docs.get(rel);
    if (!doc) continue;
    const at = (m) => err(rel, m);
    // head
    if (squash(textOf(first(doc, (e) => e.tag === 'title'))) !== p.seoTitle) at('<title> is not seoTitle');
    if (metaContent(doc, 'name', 'description') !== p.description) at('meta description is not description');
    if (first(doc, (e) => e.tag === 'link' && e.attrs.rel === 'canonical')?.attrs.href !== p.url) at('canonical URL is wrong');
    if (metaContent(doc, 'property', 'og:url') !== p.url) at('og:url is wrong');
    if (metaContent(doc, 'property', 'og:title') !== p.title) at('og:title is not the title');
    if (metaContent(doc, 'property', 'og:description') !== p.description) at('og:description is not description');
    if (metaContent(doc, 'property', 'og:type') !== 'article') at('og:type should be article');
    if (metaContent(doc, 'name', 'twitter:card') !== 'summary') at('twitter:card missing');
    if (metaContent(doc, 'name', 'twitter:title') !== p.title) at('twitter:title is not the title');
    if (metaContent(doc, 'name', 'twitter:description') !== p.description) at('twitter:description is not description');
    if (p.date) {
      if (metaContent(doc, 'property', 'article:published_time') !== p.date) at('article:published_time is wrong');
      if (metaContent(doc, 'property', 'article:modified_time') !== p.updated) at('article:modified_time is wrong');
    } else if (metaContent(doc, 'property', 'article:published_time') || metaContent(doc, 'property', 'article:modified_time')) {
      at('the post has no date, but the head carries article:published_time or article:modified_time');
    }
    if (metaContent(doc, 'name', 'author') !== AUTHOR) at('author meta is wrong');
    if (p.seoTitle.length > 60) warn(rel, `seoTitle is ${p.seoTitle.length} characters (Google usually shows about 60)`);
    if (p.description.length > 160) warn(rel, `description is ${p.description.length} characters (Google usually shows about 155)`);
    // header
    const h1 = squash(textOf(first(doc, (e) => e.tag === 'h1')));
    if (h1 !== p.title) at(`<h1> reads "${h1}", expected the title`);
    const byline = squash(textOf(first(doc, (e) => hasClass(e, 'byline'))));
    for (const part of [AUTHOR, ...(p.date ? [formatDate(p.date)] : []), `${p.minutes} min read`, ...(p.note ? [p.note] : [])]) if (!byline.includes(part)) at(`byline is missing "${part}"`);
    if (!p.date && first(first(doc, (e) => hasClass(e, 'byline')) || { children: [] }, (e) => e.tag === 'time')) at('byline shows a date, but the post has none');
    const crumbs = byTag(first(doc, (e) => e.tag === 'nav' && e.attrs['aria-label'] === 'Breadcrumb') || { children: [] }, 'li');
    const wantCrumbs = [['Home', '/'], [SECTION_TITLE, SECTION_PATH], [p.title, null]];
    if (crumbs.length !== 3) at(`breadcrumb has ${crumbs.length} items`);
    else
      crumbs.forEach((li, i) => {
        const a = first(li, (e) => e.tag === 'a');
        if (squash(textOf(li)) !== wantCrumbs[i][0]) at(`breadcrumb item ${i + 1} reads "${squash(textOf(li))}"`);
        if ((a ? a.attrs.href : null) !== wantCrumbs[i][1]) at(`breadcrumb item ${i + 1} links to ${a ? a.attrs.href : 'nothing'}`);
      });
    // body text equals the Markdown, word for word
    const prose = first(doc, (e) => hasClass(e, 'prose'));
    if (!prose) {
      at('no .prose block');
      continue;
    }
    const want = markdownWords(p.body);
    const got = wordsOf(textOf(prose, rel));
    let i = 0;
    while (i < want.length && i < got.length && want[i] === got[i]) i++;
    if (want.length !== got.length || i < want.length) {
      at(`text differs from the Markdown at word ${i + 1}: page says "${got.slice(Math.max(0, i - 3), i + 4).join(' ')}", Markdown says "${want.slice(Math.max(0, i - 3), i + 4).join(' ')}" (${got.length} vs ${want.length} words)`);
    }
    // links in the body equal the Markdown links, in order
    const wantLinks = [...p.body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
    const gotLinks = byTag(prose, 'a').map((a) => a.attrs.href);
    if (JSON.stringify(wantLinks) !== JSON.stringify(gotLinks)) at(`body links differ from the Markdown (${gotLinks.length} on the page, ${wantLinks.length} in the Markdown)`);
    // headings and table of contents
    const h2s = byTag(prose, 'h2');
    const wantH2 = [...p.body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
    if (JSON.stringify(h2s.map((h) => squash(textOf(h)))) !== JSON.stringify(wantH2)) at('the ## headings on the page differ from the Markdown');
    const toc = byTag(first(doc, (e) => e.tag === 'nav' && e.attrs['aria-label'] === 'Table of contents') || { children: [] }, 'a');
    if (toc.length !== h2s.length) at(`table of contents has ${toc.length} entries for ${h2s.length} headings`);
    toc.forEach((a, k) => {
      if (h2s[k] && a.attrs.href !== `#${h2s[k].attrs.id}`) at(`table of contents entry ${k + 1} points at ${a.attrs.href}`);
      if (h2s[k] && squash(textOf(a)) !== squash(textOf(h2s[k]))) at(`table of contents entry ${k + 1} has different text from its heading`);
    });
    if (!first(doc, (e) => e.tag === 'details' && 'open' in e.attrs)) at('table of contents <details open> missing (it stays open without JavaScript)');
    // tables, callouts, lists
    const mdTables = (p.body.match(/^\|.*\|\s*\n\|[\s:|-]+\|/gm) || []).length;
    const tables = byTag(prose, 'table');
    if (tables.length !== mdTables) at(`${tables.length} tables on the page, ${mdTables} in the Markdown`);
    for (const t of tables) {
      const w = t.parent;
      if (!hasClass(w, 'table-scroll') || w.attrs.role !== 'region' || w.attrs.tabindex !== '0' || !w.attrs['aria-label']) at('a table is not inside a keyboard-scrollable .table-scroll region');
    }
    const mdQuotes = (p.body.match(/^>.*(?:\n>.*)*/gm) || []).length;
    if (byTag(prose, 'blockquote').length !== mdQuotes) at(`${byTag(prose, 'blockquote').length} callouts on the page, ${mdQuotes} quotes in the Markdown`);
    if (byTag(prose, 'blockquote').some((b) => !hasClass(b, 'callout'))) at('a blockquote is not styled as a callout');
    if (byTag(prose, 'ol').length !== (p.body.match(/^1\. /gm) || []).length) at('numbered lists on the page differ from the Markdown');
    // FAQ: visible text, and it matches the structured data
    const faq = first(prose, (e) => e.tag === 'section' && hasClass(e, 'faq'));
    const questions = faq ? byTag(faq, 'h3') : [];
    const wantQ = (p.body.split(/^## FAQ$/m)[1] || '').split(/^## /m)[0].match(/^### .+$/gm) || [];
    if (questions.length !== wantQ.length || !questions.length) at(`FAQ has ${questions.length} visible questions, the Markdown has ${wantQ.length}`);
    if (faq && !faq.children.some((c) => c.tag === 'p')) at('FAQ answers are not visible paragraphs');
    // images: none, except the post's own infographic, straight after the introduction. The briefs never appear.
    const imgs = byTag(doc, 'img');
    if (!p.infographic) {
      if (imgs.length) at('a post page has an image, but the post lists no infographic');
    } else {
      const figs = all(doc, (e) => e.tag === 'figure');
      const img = imgs[0];
      const blocks = prose.children.filter((c) => c.type === 'el');
      const file = join(root, IMG_DIR, p.infographic);
      const size = existsSync(file) ? pngHeader(file) : null;
      if (imgs.length !== 1 || figs.length !== 1 || img.parent !== figs[0] || !hasClass(figs[0], 'insight-figure') || figs[0].children.some((c) => c.type === 'el' && c !== img) || squash(textOf(figs[0]))) {
        at('the infographic must be the page\'s only image, alone in one <figure class="insight-figure">');
      } else {
        if (!hasClass(blocks[0] || { attrs: {} }, 'lead') || blocks[1] !== figs[0]) at('the infographic must come straight after the introduction');
        const want = { src: `${SECTION_PATH}/img/${p.infographic}`, alt: p.infographicAlt, loading: 'lazy', decoding: 'async', ...(size ? { width: String(size.width), height: String(size.height) } : {}) };
        for (const [k, v] of Object.entries(want)) if (img.attrs[k] !== v) at(`the infographic's ${k} is "${String(img.attrs[k]).slice(0, 60)}", expected "${v.slice(0, 60)}"`);
      }
      if (!size) at(`${IMG_DIR}/${p.infographic} is missing or is not a PNG`);
      else if (statSync(file).size > IMG_MAX_KB * 1024) at(`${IMG_DIR}/${p.infographic} weighs ${Math.round(statSync(file).size / 1024)} KB, more than ${IMG_MAX_KB} KB`);
      const alt = p.infographicAlt || '';
      if (alt.trim().length < 40) at('the infographic alt text is too short to describe it');
      if (alt.includes('\u2014')) at('the infographic alt text contains an em dash');
    }
    const fullText = squash(textOf(doc));
    for (const brief of [p.heroImageBrief, p.supportingImageBrief].filter(Boolean)) if (fullText.includes(brief.slice(0, 60))) at('an image brief is rendered on the page');
    // closing call to action
    const cta = first(doc, (e) => e.tag === 'section' && hasClass(e, 'insight-cta'));
    const ctaLink = cta ? first(cta, (e) => e.tag === 'a') : null;
    if (!cta || squash(textOf(first(cta, (e) => e.tag === 'h2'))) !== 'Want to compare notes?') at('closing "Want to compare notes?" heading missing');
    if (!ctaLink || ctaLink.attrs.href !== LINKEDIN_URL || !squash(textOf(ctaLink)).startsWith('Connect with me on LinkedIn') || !hasClass(ctaLink, 'action-orange')) at('LinkedIn button is wrong');
    // previous / next / related
    const prevPost = ctx.byOrder.get(p.order - 1);
    const nextPost = ctx.byOrder.get(p.order + 1);
    const link = (cls) => first(doc, (e) => e.tag === 'a' && hasClass(e, cls))?.attrs.href || null;
    if (link('pager-prev') !== (prevPost ? prevPost.path : null)) at(`"previous" link is ${link('pager-prev')}, expected ${prevPost ? prevPost.path : 'none'}`);
    if (link('pager-next') !== (nextPost ? nextPost.path : null)) at(`"next" link is ${link('pager-next')}, expected ${nextPost ? nextPost.path : 'none'}`);
    const relatedHrefs = all(doc, (e) => e.tag === 'a' && hasClass(e, 'insight-card')).map((a) => a.attrs.href);
    const wantRelated = p.related.filter((s) => ctx.bySlug.has(s)).map((s) => `${SECTION_PATH}/${s}`);
    if (JSON.stringify(relatedHrefs) !== JSON.stringify(wantRelated)) at(`related cards are ${JSON.stringify(relatedHrefs)}, expected ${JSON.stringify(wantRelated)}`);
    for (const s of p.related) {
      if (s === p.slug) at('lists itself as related');
      if (!ctx.bySlug.has(s)) (strict ? err : warn)(rel, `related post "${s}" is not written yet, so its card is hidden`);
    }
  }
  return `${posts.length} posts`;
});

// ---------------------------------------------------------------- 4. structured data
section('Structured data (JSON-LD)', () => {
  for (const p of posts) {
    const rel = `insights/${p.slug}/index.html`;
    const doc = docs.get(rel);
    if (!doc) continue;
    const scripts = all(doc, (e) => e.tag === 'script' && e.attrs.type === 'application/ld+json');
    if (scripts.length !== 1) {
      err(rel, `${scripts.length} JSON-LD blocks, expected 1`);
      continue;
    }
    let data;
    try {
      data = JSON.parse(scripts[0].children[0].text);
    } catch (e) {
      err(rel, `JSON-LD does not parse: ${e.message}`);
      continue;
    }
    const g = data['@graph'] || [];
    const type = (t) => g.filter((n) => n['@type'] === t);
    if (data['@context'] !== 'https://schema.org') err(rel, 'JSON-LD @context is not schema.org');
    for (const t of ['Article', 'FAQPage', 'BreadcrumbList']) if (type(t).length !== 1) err(rel, `JSON-LD needs exactly one ${t}`);
    if (g.length !== 3) err(rel, `JSON-LD graph has ${g.length} nodes, expected Article, FAQPage and BreadcrumbList only (no HowTo)`);
    const [a] = type('Article'), [f] = type('FAQPage'), [b] = type('BreadcrumbList');
    if (a) {
      if (a.headline !== p.title) err(rel, 'Article.headline is not the title');
      if (a.description !== p.description) err(rel, 'Article.description is not the description');
      if (p.date) {
        if (a.datePublished !== p.date || a.dateModified !== p.updated) err(rel, 'Article dates are wrong');
        if (a.dateModified < a.datePublished) err(rel, 'dateModified is earlier than datePublished');
      } else if ('datePublished' in a || 'dateModified' in a) {
        err(rel, 'the post has no date, but its Article carries datePublished or dateModified');
      }
      if (a.author?.name !== AUTHOR) err(rel, 'Article.author.name is wrong');
      if (p.infographic) {
        const file = join(root, IMG_DIR, p.infographic);
        const size = existsSync(file) ? pngHeader(file) : null;
        const im = a.image || {};
        if (im['@type'] !== 'ImageObject' || im.url !== `${SITE}${SECTION_PATH}/img/${p.infographic}` || !size || im.width !== size.width || im.height !== size.height) err(rel, 'Article.image does not match the infographic');
      } else if ('image' in a) {
        err(rel, 'Article.image is set, but the post has no infographic');
      }
      if (a.mainEntityOfPage?.['@id'] !== p.url) err(rel, 'Article.mainEntityOfPage is not the canonical URL');
    }
    if (f) {
      const prose = first(doc, (e) => hasClass(e, 'prose'));
      const faq = first(prose, (e) => e.tag === 'section' && hasClass(e, 'faq'));
      const hs = faq ? byTag(faq, 'h3') : [];
      if (f.mainEntity.length !== hs.length) err(rel, `FAQPage has ${f.mainEntity.length} questions, the page shows ${hs.length}`);
      f.mainEntity.forEach((q, i) => {
        if (q['@type'] !== 'Question' || q.acceptedAnswer?.['@type'] !== 'Answer') err(rel, `FAQ item ${i + 1} is not a Question with an Answer`);
        if (hs[i] && q.name !== squash(textOf(hs[i]))) err(rel, `FAQ question ${i + 1} differs from the visible heading`);
        const visible = [];
        for (let n = hs[i]?.parent ? hs[i].parent.children.indexOf(hs[i]) + 1 : 0; faq && n < faq.children.length && faq.children[n].tag !== 'h3'; n++) if (faq.children[n].tag === 'p') visible.push(squash(textOf(faq.children[n])));
        if (hs[i] && q.acceptedAnswer?.text !== visible.join(' ')) err(rel, `FAQ answer ${i + 1} differs from the visible answer`);
      });
    }
    if (b) {
      const want = [['Home', `${SITE}/`], [SECTION_TITLE, `${SITE}${SECTION_PATH}`], [p.title, p.url]];
      if (b.itemListElement.length !== 3) err(rel, 'BreadcrumbList needs 3 items');
      b.itemListElement.forEach((it, i) => {
        if (it.position !== i + 1 || it.name !== want[i]?.[0] || it.item !== want[i]?.[1]) err(rel, `BreadcrumbList item ${i + 1} is wrong`);
      });
    }
  }
  return `${posts.length} graphs`;
});

// ---------------------------------------------------------------- 5. links and anchors
section('Links and anchors', () => {
  const homeIds = new Set([...rootIndex.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  let internal = 0, external = 0;
  for (const rel of pageRels) {
    const doc = docs.get(rel);
    if (!doc) continue;
    const ids = new Set(all(doc, (e) => 'id' in e.attrs).map((e) => e.attrs.id));
    for (const a of all(doc, (e) => e.tag === 'a' || (e.tag === 'link' && e.attrs.href))) {
      const href = a.attrs.href;
      if (!href) continue;
      if (/^https:\/\//.test(href)) {
        external++;
        try {
          new URL(href);
        } catch {
          err(rel, `line ${a.line}: "${href}" is not a valid URL`);
        }
        continue;
      }
      if (/^http:/.test(href) || /^mailto:|^tel:|^javascript:/.test(href)) {
        err(rel, `line ${a.line}: unexpected link ${href}`);
        continue;
      }
      internal++;
      const [path, frag] = href.split('#');
      if (!path) {
        if (frag && !ids.has(frag)) err(rel, `line ${a.line}: #${frag} does not exist on this page`);
      } else if (path === '/') {
        if (frag && !homeIds.has(frag)) err(rel, `line ${a.line}: /#${frag} does not exist on the home page`);
      } else if (path === SECTION_PATH || /^\/insights\/[a-z0-9-]+$/.test(path)) {
        const exists = path === SECTION_PATH || posts.some((p) => p.path === path);
        if (!exists) (strict ? err : warn)(rel, `line ${a.line}: ${href} is not written yet`);
        else if (frag) err(rel, `line ${a.line}: ${href} has a fragment that is not checked`);
      } else if (!existsSync(join(root, path.replace(/^\//, '')))) {
        err(rel, `line ${a.line}: ${href} is not a file in the site`);
      }
    }
  }
  return `${internal} internal, ${external} external links`;
});

// ---------------------------------------------------------------- 6. sitemap, robots, RSS
section('Sitemap, robots.txt and RSS', () => {
  const urls = new Set([`${SITE}/`, `${SITE}${SECTION_PATH}`, ...posts.map((p) => p.url)]);
  const sm = read('sitemap.xml');
  if (sm === null) err('sitemap.xml', 'missing');
  else {
    const doc = parseDoc(sm, 'sitemap.xml', { xml: true });
    const locs = all(doc, (e) => e.tag === 'loc').map((e) => textOf(e).trim());
    if (new Set(locs).size !== locs.length) err('sitemap.xml', 'has a duplicate URL');
    for (const u of urls) if (!locs.includes(u)) err('sitemap.xml', `is missing ${u}`);
    for (const u of locs) if (!urls.has(u)) err('sitemap.xml', `lists ${u}, which is not a page of the site`);
    for (const l of all(doc, (e) => e.tag === 'lastmod')) if (!/^\d{4}-\d{2}-\d{2}$/.test(textOf(l))) err('sitemap.xml', `bad lastmod ${textOf(l)}`);
  }
  const robots = read('robots.txt');
  if (robots === null) err('robots.txt', 'missing');
  else {
    const lines = robots.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
    if (!lines.includes('User-agent: *')) err('robots.txt', 'needs "User-agent: *"');
    if (!lines.includes(`Sitemap: ${SITE}/sitemap.xml`)) err('robots.txt', `needs "Sitemap: ${SITE}/sitemap.xml"`);
    for (const l of lines) if (/^disallow:\s*\S/i.test(l)) err('robots.txt', `blocks a page: ${l}`);
    if (/^noindex/im.test(robots)) err('robots.txt', 'contains noindex');
  }
  const rss = read('insights/rss.xml');
  if (rss === null) err('insights/rss.xml', 'missing');
  else {
    const doc = parseDoc(rss, 'insights/rss.xml', { xml: true });
    const items = all(doc, (e) => e.tag === 'item');
    if (items.length !== posts.length) err('insights/rss.xml', `${items.length} items for ${posts.length} posts`);
    for (const it of items) {
      const get = (t) => textOf(first(it, (e) => e.tag === t) || { type: 'text', text: '' }).trim();
      const post = posts.find((p) => p.url === get('link'));
      if (!post) err('insights/rss.xml', `item links to ${get('link')}`);
      else if (get('guid') !== post.url || get('title') !== post.title) err('insights/rss.xml', `item for ${post.slug} is incomplete`);
      else if (post.date ? Number.isNaN(Date.parse(get('pubDate'))) : get('pubDate') !== '') err('insights/rss.xml', `item for ${post.slug} has a wrong pubDate (posts without a date have none)`);
    }
    if (!first(doc, (e) => e.tag === 'atom:link' && e.attrs.href === `${SITE}${SECTION_PATH}/rss.xml`)) err('insights/rss.xml', 'missing atom:link self reference');
  }
  return `${urls.size} URLs`;
});

// ---------------------------------------------------------------- 7. the home pages
section('Home pages: nav and footer links', () => {
  for (const rel of ['index.html', 'dist/index.html']) {
    const src = read(rel);
    if (src === null) {
      err(rel, 'missing');
      continue;
    }
    const nav = src.match(/<nav aria-label="Main navigation">[\s\S]*?<\/nav>/)?.[0] || '';
    if ((nav.match(new RegExp(`<a href="${SECTION_PATH}">${SECTION_TITLE}</a>`, 'g')) || []).length !== 1) err(rel, `the main nav needs exactly one "${SECTION_TITLE}" link`);
    if ((src.match(new RegExp(`<a class="footer-link" href="${SECTION_PATH}">${SECTION_TITLE} →</a>`, 'g')) || []).length !== 1) err(rel, 'the footer needs exactly one insights link');
  }
  if (!/\.site-footer \.footer-link \{/.test(baseCss)) err('dist/styles.css', 'footer-link style missing');
  if (!/\.site-footer \.footer-link \{/.test(rootIndex)) err('index.html', 'footer-link style missing from the inline stylesheet');
  return '2 pages';
});

// ---------------------------------------------------------------- 7b. the infographics folder
section('Infographics in insights/img', () => {
  const dir = join(root, IMG_DIR);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => !f.startsWith('.')) : [];
  const used = new Map();
  for (const p of posts) if (p.infographic) used.set(p.infographic, (used.get(p.infographic) || []).concat(p.slug));
  for (const [f, slugs] of used) if (slugs.length > 1) err(`${IMG_DIR}/${f}`, `is used by ${slugs.length} posts (${slugs.join(', ')}); each post gets its own`);
  for (const f of files) {
    if (!used.has(f)) err(`${IMG_DIR}/${f}`, 'is not used by any post. Remove it, or list it as a post\'s "infographic".');
    else if (!pngHeader(join(dir, f))) err(`${IMG_DIR}/${f}`, 'is not a PNG file');
  }
  return `${files.length} file${files.length === 1 ? '' : 's'}, ${used.size} post${used.size === 1 ? '' : 's'} with an infographic`;
});

// ---------------------------------------------------------------- 8. brand rules for the stylesheet and templates
section('Brand rules (colours, fonts, type sizes, no em dashes)', () => {
  const css = read('insights/insights.css');
  if (css === null) {
    err('insights/insights.css', 'missing');
    return;
  }
  const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '');
  const mine = strip(css);
  const base = strip(baseCss);
  const norm = (s) => s.replace(/\s+/g, '').toLowerCase();
  const colourRe = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g;
  const allowed = new Set((base.match(colourRe) || []).map(norm));
  for (const c of new Set((mine.match(colourRe) || []).map(norm))) if (!allowed.has(c)) err('insights.css', `colour ${c} is not used anywhere in dist/styles.css`);
  const tokens = new Set([...base.matchAll(/(--an-[a-z-]+)\s*:/g)].map((m) => m[1]));
  for (const m of mine.matchAll(/var\((--[a-z-]+)/g)) if (!tokens.has(m[1])) err('insights.css', `${m[1]} is not a token of the site`);
  for (const m of mine.matchAll(/font-family\s*:\s*([^;}]+)/g)) if (!/^var\(--an-(font|serif)\)$/.test(m[1].trim())) err('insights.css', `font-family "${m[1].trim()}": only var(--an-font) and var(--an-serif) are allowed`);
  if (/@import|@font-face/.test(mine)) err('insights.css', 'loads or defines fonts');
  if (/\.case-view\b/.test(mine)) err('insights.css', 'uses .case-view, which belongs to the PDF viewer');
  // Type sizes: the home page has none for long-form reading, so these are the only new ones. Anything else is a new design decision.
  const KNOWN_NEW_SIZES = new Set(['.8em', '18px', '20px', '54px', 'clamp(18px,1.5vw,19px)', 'clamp(19px,1.7vw,23px)', 'clamp(27px,2.6vw,34px)', 'clamp(34px,4.6vw,64px)']);
  const sizes = (s) => new Set([...s.matchAll(/(?<![-\w])font-size\s*:\s*([^;}]+)/g)].map((m) => m[1].replace(/\s+/g, '')));
  const baseSizes = sizes(base);
  const fresh = [...sizes(mine)].filter((v) => !baseSizes.has(v));
  for (const v of fresh) if (!KNOWN_NEW_SIZES.has(v)) err('insights.css', `new type size ${v}: use a size the site already has, or add it to KNOWN_NEW_SIZES on purpose and tell the site owner`);
  // No em dashes in anything written for the interface.
  for (const f of ['templates.mjs', 'lib.mjs', 'build.mjs', 'check.mjs']) if (readFileSync(join(HERE, f), 'utf8').includes('\u2014')) err(f, 'contains an em dash');
  if (css.includes('\u2014')) err('insights.css', 'contains an em dash');
  return `${sizes(mine).size} type sizes in use, ${fresh.length} of them new for long-form reading`;
});

// ---------------------------------------------------------------- 9. what Vercel sees
section('Vercel stays a plain static deploy', () => {
  if (root !== join(HERE, '..')) return 'skipped (checking another folder)';
  for (const f of ['package.json', 'vercel.json', 'public', 'package-lock.json', 'node_modules']) if (existsSync(join(root, f))) err(f, 'exists at the site root. That can change how Vercel builds the site. The tooling belongs in inside-my-insights/.');
  if (!existsSync(join(HERE, 'package-lock.json'))) err('package-lock.json', 'missing, so the dependency versions are not pinned');
  const gi = existsSync(join(HERE, '.gitignore')) ? readFileSync(join(HERE, '.gitignore'), 'utf8') : '';
  if (!/^node_modules\/?$/m.test(gi)) err('.gitignore', 'node_modules is not ignored');
  return 'no root package.json, vercel.json or public/';
});

// ---------------------------------------------------------------- 10. the copy itself
section('Copy rules from the brief', () => {
  for (const p of posts) {
    if (/Ten research questions/i.test(p.body)) err(p.file, 'still has the "Ten research questions" source line');
    if (!/^## Sources$/m.test(p.body)) err(p.file, 'has no Sources section');
    const sources = (p.body.split(/^## Sources$/m)[1] || '').match(/^[-*] .+$/gm) || [];
    if (!sources.length) err(p.file, 'Sources list is empty');
    for (const s of sources) if (!/\]\(https:\/\//.test(s)) warn(p.file, `a source has no link: ${s.slice(0, 60)}`);
  }
  return `${posts.length} posts`;
});

// ---------------------------------------------------------------- 11. money is shown in US dollars only
// The site owner's rule: no rupee sign anywhere a visitor can see it, alt text and feeds included.
// The home pages carry base64 images, so only the sign itself is looked for there; "INR 500" or "Rs. 500"
// is looked for in the posts and the generated pages.
section('Money in US dollars only (no rupee sign)', () => {
  const RUPEE = '\u20b9';
  let n = 0;
  const look = (rel, text, words) => {
    if (text === null) return;
    n++;
    const i = text.indexOf(RUPEE);
    if (i >= 0) err(rel, `has a rupee sign: "...${text.slice(Math.max(0, i - 40), i + 20).replace(/\s+/g, ' ')}..." Show the amount in US dollars.`);
    else if (words && /(?<![\w/+])(?:INR|Rs\.?)\s?\d/.test(text)) err(rel, 'has a rupee amount written as INR or Rs. Show the amount in US dollars.');
    // Counts too: thousands and millions, not lakh and crore (10 lakh is 1 million, 1 crore is 10 million).
    const m = words ? /\d\s?(?:lakh|crore)s?\b/i.exec(text) : null;
    if (m) err(rel, `writes a number in lakh or crore: "...${text.slice(Math.max(0, m.index - 30), m.index + 20).replace(/\s+/g, ' ')}..." Use thousands or millions.`);
  };
  for (const f of readdirSync(opts.posts).filter((f) => f.endsWith('.md'))) look(`posts/${f}`, readFileSync(join(opts.posts, f), 'utf8'), true);
  for (const [rel, content] of files) look(rel, content, true);
  look('inside-my-insights/more-from-me.json', read('inside-my-insights/more-from-me.json'), true);
  for (const rel of ['index.html', 'dist/index.html']) look(rel, read(rel), false);
  return `${n} files`;
});

// ---------------------------------------------------------------- optional: do the external links answer?
async function external() {
  const urls = new Map();
  for (const rel of pageRels) {
    const doc = docs.get(rel);
    if (!doc) continue;
    for (const a of byTag(doc, 'a')) if (/^https:\/\//.test(a.attrs.href || '')) urls.set(a.attrs.href, (urls.get(a.attrs.href) || []).concat(rel));
  }
  console.log(`\nExternal links (${urls.size} different). Reported only: some sites refuse automated requests.`);
  for (const [url] of urls) {
    try {
      const ctl = AbortSignal.timeout(12000);
      let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: ctl, headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      if (res.status === 405 || res.status === 403 || res.status === 400) res = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } });
      console.log(`  ${res.ok ? 'ok ' : 'NO '} ${res.status}  ${url}${res.url !== url ? '  ->  ' + res.url : ''}`);
    } catch (e) {
      console.log(`  NO  ---  ${url}  (${e.name})`);
    }
  }
}

// ---------------------------------------------------------------- print
const errors = problems.filter((p) => p.level === 'error');
const warnings = problems.filter((p) => p.level === 'warn');
console.log(`\nInside My Insights check${strict ? ' (strict)' : ''}: ${posts.length} post${posts.length === 1 ? '' : 's'}, site root ${root === join(HERE, '..') ? '.' : root}\n`);
for (const r of report) {
  const mark = r.e ? '✗' : r.w ? '!' : '✓';
  console.log(` ${mark} ${r.name}${r.note ? '  (' + r.note + ')' : ''}${r.e ? `  ${r.e} error${r.e === 1 ? '' : 's'}` : ''}${r.w ? `  ${r.w} warning${r.w === 1 ? '' : 's'}` : ''}`);
}
const group = (list) => {
  const seen = new Map();
  for (const p of list) seen.set(`${p.where}: ${p.msg}`, (seen.get(`${p.where}: ${p.msg}`) || 0) + 1);
  return [...seen.entries()].map(([k, n]) => (n > 1 ? `${k} (x${n})` : k));
};
if (errors.length) console.log('\nErrors:\n' + group(errors).map((l) => '  ✗ ' + l).join('\n'));
if (warnings.length) console.log('\nWarnings:\n' + group(warnings).map((l) => '  ! ' + l).join('\n'));
console.log(`\n${errors.length} error${errors.length === 1 ? '' : 's'}, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}.\n`);
if (opts.external) await external();
process.exit(errors.length ? 1 : 0);
