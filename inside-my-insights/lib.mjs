// Shared by build.mjs and check.mjs: site constants, reading the posts, turning Markdown into HTML.
// Nothing here talks to the network. The same posts always produce byte-identical output.
import { closeSync, openSync, readFileSync, readSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

// ---------------------------------------------------------------- site constants
export const SITE = 'https://anamikanayak.vercel.app'; // production domain, used for canonical URLs, sitemap, RSS
export const AUTHOR = 'Anamika Nayak';
export const SECTION_TITLE = 'Inside My Insights';
export const SECTION_PATH = '/insights';
export const IMG_DIR = 'insights/img'; // the post infographics, relative to the site root (served at /insights/img/)
export const INTRO =
  'I take the AI and tech numbers everyone is quoting and ask what they really show, and how you would test them. ' +
  'Every post lists its sources and stands on its own, so start anywhere.';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/anamika-nayak/';
export const WORDS_PER_MINUTE = 225; // reading time = words / 225, rounded up, at least 1 minute

export const HERE = dirname(fileURLToPath(import.meta.url)); // .../inside-my-insights
export const DEFAULT_ROOT = resolve(HERE, '..'); // the site root: where index.html, dist/ and insights/ live
export const MORE_FILE = join(HERE, 'more-from-me.json'); // the notes and videos shown below the posts

// ids the page layout already uses, so a heading can never collide with them
const RESERVED_IDS = ['main', 'top', 'post-title', 'copyright-year', 'related-title', 'cta-title', 'more-title', 'insights-title'];

// ---------------------------------------------------------------- small helpers
export class BuildError extends Error {}
const fail = (file, line, message) => new BuildError(`${file}${line ? ':' + line : ''}: ${message}`);

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const xmlEsc = (s) => esc(s).replace(/'/g, '&apos;');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};
export const rfc822 = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();

export function slugify(text) {
  return (
    text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') ||
    'section'
  );
}

// The plain text of an inline Markdown token: no bold, italic or link markup.
export const inlineText = (token) =>
  (token.children || []).map((c) => (c.type === 'text' ? c.content : c.type === 'softbreak' || c.type === 'hardbreak' ? ' ' : '')).join('');

export function parseArgs(argv) {
  const opts = { root: DEFAULT_ROOT, posts: join(HERE, 'posts'), strict: false, external: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--root') opts.root = resolve(argv[++i]);
    else if (a === '--posts') opts.posts = resolve(argv[++i]);
    else if (a === '--strict') opts.strict = true;
    else if (a === '--external') opts.external = true;
    else throw new BuildError(`Unknown option: ${a}`);
  }
  return opts;
}

// Width and height of a PNG file, read from its header. Anything that is not a PNG stops the build.
export function pngSize(path) {
  const fd = openSync(path, 'r');
  const head = Buffer.alloc(24);
  try {
    readSync(fd, head, 0, 24, 0);
  } finally {
    closeSync(fd);
  }
  if (head.toString('hex', 0, 8) !== '89504e470d0a1a0a' || head.toString('latin1', 12, 16) !== 'IHDR') throw new BuildError(`${path} is not a PNG file.`);
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

// ---------------------------------------------------------------- front matter
const FIELDS = {
  title: 'string', seoTitle: 'string', description: 'string', slug: 'slug', order: 'integer', date: 'date', updated: 'date', author: 'string',
  primaryKeyword: 'string', keywords: 'strings', searchIntent: 'string', schema: 'string', related: 'strings',
  heroImageBrief: 'string', supportingImageBrief: 'string', note: 'string', infographic: 'string', infographicAlt: 'string',
};
// A post may leave these out. Without "date" and "updated" it shows no date anywhere (cards, byline, structured data, feed, sitemap).
// "note" is a short line shown in the byline, such as how money was converted.
// "infographic" is a PNG in insights/img/ shown once, after the introduction; "infographicAlt" is its alt text. They go together.
const OPTIONAL = new Set(['date', 'updated', 'heroImageBrief', 'supportingImageBrief', 'note', 'infographic', 'infographicAlt']);
const isRealDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;

function parseFrontMatter(raw, file) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(raw);
  if (!m) throw fail(file, 1, 'The file must start with a front matter block between two --- lines.');
  const lines = m[1].split('\n');
  const data = {};
  lines.forEach((line, i) => {
    if (!line.trim()) return;
    const at = i + 2; // line 1 is the opening ---
    const kv = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line);
    if (!kv) throw fail(file, at, `Cannot read this front matter line: ${line.slice(0, 60)}`);
    const [, key, value] = kv;
    if (!(key in FIELDS)) throw fail(file, at, `Unknown front matter field "${key}".`);
    if (key in data) throw fail(file, at, `Front matter field "${key}" appears twice.`);
    try {
      data[key] = JSON.parse(value);
    } catch {
      throw fail(file, at, `The value of "${key}" must be in double quotes (numbers have none, lists look like ["a", "b"]).`);
    }
    const kind = FIELDS[key];
    const v = data[key];
    const ok =
      kind === 'string' ? typeof v === 'string' && v.trim() !== '' :
      kind === 'slug' ? typeof v === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) :
      kind === 'integer' ? Number.isInteger(v) && v > 0 :
      kind === 'date' ? typeof v === 'string' && isRealDate(v) :
      Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string' && x.trim() !== '');
    if (!ok) throw fail(file, at, `"${key}" has the wrong kind of value (expected ${kind === 'date' ? 'a date like "2026-12-18"' : kind}).`);
  });
  for (const key of Object.keys(FIELDS)) {
    if (key in data) continue;
    if (!OPTIONAL.has(key)) throw fail(file, 1, `Front matter field "${key}" is missing.`);
    data[key] = null;
  }
  if ((data.date === null) !== (data.updated === null)) throw fail(file, 1, '"date" and "updated" go together: give both, or leave both out for a post without dates.');
  if (data.date !== null && data.updated < data.date) throw fail(file, 1, '"updated" cannot be earlier than "date".');
  if ((data.infographic === null) !== (data.infographicAlt === null)) throw fail(file, 1, '"infographic" and "infographicAlt" go together: the image always needs its alt text.');
  if (data.infographic !== null && !/^[a-z0-9]+(-[a-z0-9]+)*\.png$/.test(data.infographic)) throw fail(file, 1, '"infographic" must be the name of a .png file in insights/img/, such as "canva-growth-strategy-infographic.png".');
  if (data.infographicAlt !== null && data.infographicAlt.includes('\u2014')) throw fail(file, 1, '"infographicAlt" contains an em dash. Use a comma, colon or full stop instead.');
  return { data, body: raw.slice(m[0].length), lineOffset: lines.length + 3 }; // file line of body line 0 is lines.length + 3
}

// ---------------------------------------------------------------- Markdown
// Only this much Markdown is supported. Anything else stops the build with the file and line, instead of rendering wrongly.
const BLOCK_OK = new Set([
  'paragraph_open', 'paragraph_close', 'inline', 'heading_open', 'heading_close', 'bullet_list_open', 'bullet_list_close',
  'ordered_list_open', 'ordered_list_close', 'list_item_open', 'list_item_close', 'blockquote_open', 'blockquote_close',
  'table_open', 'table_close', 'thead_open', 'thead_close', 'tbody_open', 'tbody_close', 'tr_open', 'tr_close', 'th_open', 'th_close', 'td_open', 'td_close',
]);
const INLINE_OK = new Set(['text', 'softbreak', 'strong_open', 'strong_close', 'em_open', 'em_close', 'link_open', 'link_close']);
const SHORT_CELL = 14; // table cells up to this many characters are kept on one line (class "nw")

export function makeMarkdown() {
  // typographer off: quotes, dashes and ellipses stay exactly as written. html off: no raw HTML from the posts.
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false, breaks: false });
  const rules = md.renderer.rules;
  rules.link_open = (tokens, idx, options, env, self) => {
    // External links open in a new tab. (Anything that is not https or a /insights/ link was already rejected.)
    if (tokens[idx].attrGet('href').startsWith('https://')) {
      tokens[idx].attrSet('target', '_blank');
      tokens[idx].attrSet('rel', 'noopener noreferrer');
    }
    return self.renderToken(tokens, idx, options);
  };
  rules.blockquote_open = (tokens, idx, options, env, self) => {
    tokens[idx].attrJoin('class', 'callout');
    return self.renderToken(tokens, idx, options);
  };
  // Tables sit in a scrollable, keyboard-focusable wrapper so wide tables scroll sideways on phones.
  rules.table_open = (tokens, idx, options, env, self) =>
    `<div class="table-scroll" role="region" tabindex="0" aria-label="${esc(tokens[idx].meta.label)}">\n` + self.renderToken(tokens, idx, options);
  rules.table_close = (tokens, idx, options, env, self) => self.renderToken(tokens, idx, options) + '</div>\n';
  return md;
}

// Validates every token, gives each H2 a unique id, labels tables. Returns the table of contents.
function prepare(tokens, file, lineOffset, postTitle) {
  const used = new Set(RESERVED_IDS);
  const toc = [];
  let currentH2 = '';
  const where = (t) => lineOffset + (t.map ? t.map[0] : 0);
  const unsupported = (t, what) =>
    fail(file, where(t), `Markdown feature not supported by the build: ${what}. Supported: ## and ### headings, paragraphs, bullet and numbered lists, one kind of table, quotes, bold, italic and https links. To add one, extend lib.mjs and style it in insights.css.`);

  tokens.forEach((t, i) => {
    if (!BLOCK_OK.has(t.type)) throw unsupported(t, `"${t.type}"`);
    if (t.type === 'heading_open') {
      const text = inlineText(tokens[i + 1]);
      if (t.tag === 'h2') {
        let id = slugify(text);
        for (let n = 2; used.has(id); n++) id = `${slugify(text)}-${n}`;
        used.add(id);
        t.attrSet('id', id);
        currentH2 = text;
        toc.push({ id, text });
      } else if (t.tag !== 'h3') {
        throw unsupported(t, `a heading of level ${t.tag} (the title comes from the front matter; use ## and ### in the body)`);
      }
    }
    if (t.type === 'table_open') t.meta = { label: `Table: ${currentH2 || postTitle}` };
    // Short cells such as "4.0 billion" stay on one line; longer cells wrap as usual.
    if ((t.type === 'td_open' || t.type === 'th_open') && tokens[i + 1]?.type === 'inline' && inlineText(tokens[i + 1]).length <= SHORT_CELL) t.attrJoin('class', 'nw');
    if (t.type === 'inline') {
      for (const c of t.children) {
        if (!INLINE_OK.has(c.type)) throw unsupported(t, `"${c.type}" inside a paragraph`);
        if (c.type === 'link_open') {
          const href = c.attrGet('href');
          if (!/^https:\/\//.test(href) && !/^\/insights\/[a-z0-9]+(-[a-z0-9]+)*$/.test(href)) {
            throw fail(file, where(t), `Link "${href}" must start with https:// or be a /insights/<slug> link.`);
          }
        }
      }
    }
  });
  return toc;
}

// Splits the token list into the intro (before the first ##) and one slice per ## section.
function split(tokens) {
  const starts = [];
  tokens.forEach((t, i) => {
    if (t.type === 'heading_open' && t.tag === 'h2') starts.push(i);
  });
  const intro = tokens.slice(0, starts.length ? starts[0] : tokens.length);
  const sections = starts.map((s, k) => ({ tokens: tokens.slice(s, starts[k + 1] ?? tokens.length), heading: inlineText(tokens[s + 1]) }));
  return { intro, sections };
}

function parseFaq(section, file, lineOffset) {
  const faq = [];
  let current = null;
  for (let i = 3; i < section.tokens.length; i++) {
    const t = section.tokens[i];
    if (t.type === 'heading_open' && t.tag === 'h3') {
      current = { question: inlineText(section.tokens[i + 1]), parts: [] };
      faq.push(current);
      i += 2;
    } else if (t.type === 'inline') {
      if (!current) throw fail(file, lineOffset + (t.map ? t.map[0] : 0), 'Text under ## FAQ must come after a ### question.');
      current.parts.push(inlineText(t));
    }
  }
  const out = faq.map((q) => ({ question: q.question, answer: q.parts.join(' ').replace(/\s+/g, ' ').trim() }));
  if (!out.length || out.some((q) => !q.answer)) throw fail(file, 0, 'The ## FAQ section needs at least one ### question, and every question needs an answer.');
  return out;
}

// ---------------------------------------------------------------- posts
export function loadPosts(postsDir) {
  const md = makeMarkdown();
  const files = readdirSync(postsDir).filter((f) => /^\d\d-.+\.md$/.test(f)).sort();
  const posts = files.map((file) => {
    const raw = readFileSync(join(postsDir, file), 'utf8');
    const { data, body, lineOffset } = parseFrontMatter(raw, file);
    const name = /^(\d\d)-(.+)\.md$/.exec(file);
    if (Number(name[1]) !== data.order) throw fail(file, 1, `The file starts with ${name[1]} but "order" is ${data.order}.`);
    if (name[2] !== data.slug) throw fail(file, 1, `The file name says "${name[2]}" but "slug" is "${data.slug}". They must match.`);
    if (data.author !== AUTHOR) throw fail(file, 1, `"author" must be "${AUTHOR}".`);
    if (data.related.length !== 3) throw fail(file, 1, `"related" must list exactly 3 slugs, found ${data.related.length}.`);

    const tokens = md.parse(body, {});
    const toc = prepare(tokens, file, lineOffset, data.title);
    const { intro, sections } = split(tokens);
    const faqSection = sections.filter((s) => s.heading === 'FAQ');
    const sourcesSection = sections.filter((s) => s.heading === 'Sources');
    if (faqSection.length !== 1) throw fail(file, 0, 'The post needs exactly one "## FAQ" section.');
    if (sourcesSection.length !== 1) throw fail(file, 0, 'The post needs exactly one "## Sources" section.');
    if (!intro.some((t) => t.type === 'paragraph_open')) throw fail(file, 0, 'The post needs an introduction before the first ## heading.');

    const words = tokens.filter((t) => t.type === 'inline').map(inlineText).join(' ').split(/\s+/).filter(Boolean).length;
    const leadHtml = `<div class="lead">\n${md.renderer.render(intro, md.options, {})}</div>\n`;
    const sectionsHtml = sections
      .map((s) => {
        const kind = s.heading === 'FAQ' ? 'faq' : s.heading === 'Sources' ? 'sources' : 'topic';
        return `<section class="${kind}">\n${md.renderer.render(s.tokens, md.options, {})}</section>\n`;
      })
      .join('');
    return {
      ...data,
      file,
      path: `${SECTION_PATH}/${data.slug}`,
      url: `${SITE}${SECTION_PATH}/${data.slug}`,
      words,
      minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
      toc,
      faq: parseFaq(faqSection[0], file, lineOffset),
      leadHtml, // the introduction
      sectionsHtml, // everything from the first ## heading on
      body, // the original Markdown body, used by check.mjs to prove the page text matches
    };
  });
  const dupes = (key) => posts.map((p) => p[key]).filter((v, i, a) => a.indexOf(v) !== i);
  if (dupes('slug').length) throw new BuildError(`Two posts share the slug "${dupes('slug')[0]}".`);
  if (dupes('order').length) throw new BuildError(`Two posts share the order number ${dupes('order')[0]}.`);
  return posts.sort((a, b) => a.order - b.order);
}

// ---------------------------------------------------------------- notes and videos (the author's own, kept below the posts)
export function loadMore(file = MORE_FILE) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const bad = (m) => new BuildError(`${file}: ${m}`);
  if (!Array.isArray(data.notes) || !Array.isArray(data.videos) || !data.links) throw bad('expected "notes", "videos" and "links".');
  for (const n of data.notes) if (!n.text || !/^https:\/\//.test(n.url) || !isRealDate(n.date)) throw bad(`bad note: ${JSON.stringify(n).slice(0, 80)}`);
  for (const v of data.videos) if (!v.title || !/^https:\/\//.test(v.url) || !/^\d+:\d\d$/.test(v.duration)) throw bad(`bad video: ${JSON.stringify(v).slice(0, 80)}`);
  return data;
}
