#!/usr/bin/env node
/**
 * THE VOIDLINE CODEX — markdown to HTML.
 *
 * VOIDLINE_CODEX.md is the single source of truth. template.html owns every
 * pixel of styling. This file owns the mapping between them, and nothing else.
 *
 * THE RULE THAT MATTERS: the HTML is never hand-edited. Revisions 01 and 02
 * were hand-authored adaptations of the markdown, which is exactly why the
 * published page sat five revisions behind its source — there was no step that
 * could be re-run. If a rendering needs to change, change this file or the
 * template, never index.html.
 *
 * BLOCK CLASSIFICATION IS KEYED ON STRUCTURE, NOT ON SECTION NUMBER, wherever
 * that is possible. The codex renumbers nothing (§ numbers are cited ~68 times
 * across the uplink repo and are treated as a stable API), but content moves
 * between sections freely, and a rule that reads "a run of **TERM** — text
 * paragraphs is a term grid" survives that where "section 05 has a term grid"
 * would not. Two renderings are genuinely bespoke — the three-layer stack cards
 * and the openness spectrum — and those key on section TITLE, the most durable
 * identifier available.
 *
 * Run `node build.mjs --check` to validate without writing.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import MarkdownIt from 'markdown-it';

const SRC = 'VOIDLINE_CODEX.md';
const TPL = 'template.html';
const OUT = 'index.html';

const CHECK_ONLY = process.argv.includes('--check');

const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
/** Render inline markdown (bold, italic, code, links) without wrapping in <p>. */
const inline = (s) => md.renderInline(String(s).trim());
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** GitHub-compatible heading slug, so anchors written by hand still resolve. */
const slug = (s) => s.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s/g, '-');

const ROMAN = /^(I{1,3}|IV|V|VI{0,3}|IX|X)$/;

// ── SOURCE ────────────────────────────────────────────────────────────────
const raw = readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n');
const problems = [];

// ── BLOCK TOKENIZER ───────────────────────────────────────────────────────
// Splits markdown into coarse blocks. Deliberately simple: the codex is prose
// with a small, consistent vocabulary of structures, not arbitrary markdown.
function blocks(text) {
  const lines = text.split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    // Fenced code
    if (/^```/.test(line)) {
      const body = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) body.push(lines[i++]);
      i++;
      out.push({ type: 'fence', text: body.join('\n') });
      continue;
    }

    // Horizontal rule — section separators, dropped (the template draws them)
    if (/^---+$/.test(line.trim())) { i++; continue; }

    // Heading
    const h = line.match(/^(#{3,6})\s+(.*)$/);
    if (h) {
      out.push({ type: 'heading', level: h[1].length, text: h[2].trim() });
      i++;
      continue;
    }

    // Table
    if (/^\s*\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      out.push({ type: 'table', rows });
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const body = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''));
      out.push({ type: 'quote', text: body.join(' ') });
      continue;
    }

    // List
    if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      const items = [];
      const ordered = /^\s*\d+\./.test(line);
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        items.push(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''));
      }
      out.push({ type: 'list', ordered, items });
      continue;
    }

    // Paragraph
    const body = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,6}\s|>|```|\s*\||\s*([-*]|\d+\.)\s)/.test(lines[i])
    ) {
      body.push(lines[i++]);
    }
    out.push({ type: 'para', text: body.join(' ').trim() });
  }

  return out;
}

// ── FRONT MATTER (the status grid) ────────────────────────────────────────
// Rows whose value is restrictive read orange in the original design. That is
// an editorial judgement about MEANING, not something derivable from the
// markdown, so it lives here as an explicit list.
const WARN_KEYS = new Set(['CLASSIFICATION', 'INHABITANT ACCESS', 'EYES']);

function parseFrontMatter() {
  const m = raw.match(/^\|\s*\|\s*\|\n\|[-|\s]+\|\n((?:\|.*\|\n)+)/m);
  if (!m) { problems.push('front-matter table not found'); return []; }
  return m[1].trim().split('\n').map((row) => {
    const cells = row.split('|').slice(1, -1).map((c) => c.trim());
    return { key: cells[0].replace(/\*\*/g, '').trim(), val: cells[1] };
  });
}

function renderStatusGrid(rows) {
  const html = rows.map(({ key, val }) => {
    const warn = WARN_KEYS.has(key) ? ' warn' : '';
    // The revision number carries the blinking cursor, as it always has.
    const value = key === 'REVISION'
      ? esc(val) + ' <span class="cursor"></span>'
      : esc(val);
    return '      <div class="status-row"><span class="status-key">' + esc(key) +
      '</span><span class="status-val' + warn + '">' + value + '</span></div>';
  }).join('\n');
  return '    <div class="status-grid">\n' + html + '\n    </div>';
}

// ── CONTENTS ──────────────────────────────────────────────────────────────
function parseContents() {
  const m = raw.match(/^## Contents\n([\s\S]*?)(?=\n---)/m);
  if (!m) { problems.push('## Contents block not found'); return []; }
  return [...m[1].matchAll(/^\d+\.\s+\[(.+?)\]\((#.+?)\)\s*$/gm)]
    .map((x, idx) => ({ label: x[1], href: x[2], num: String(idx + 1).padStart(2, '0') }));
}

// ── SECTIONS ──────────────────────────────────────────────────────────────
function parseSections() {
  const parts = raw.split(/^## (\d{2}) \/\/ (.+)$/m);
  const out = [];
  for (let i = 1; i < parts.length; i += 3) {
    out.push({
      num: parts[i],
      title: parts[i + 1].trim(),
      body: parts[i + 2].replace(/\n\*VOIDLINE SYSTEMS[\s\S]*$/, ''),
    });
  }
  return out;
}

// ── RENDERERS ─────────────────────────────────────────────────────────────
const TERM = /^\*\*([A-Z][A-Z0-9 &'()\/-]*?)\*\*\s+—\s+([\s\S]+)$/;

/** A term run: two or more consecutive `**TERM** — definition` paragraphs. */
function takeTermRun(bs, start) {
  const run = [];
  let i = start;
  while (i < bs.length && bs[i].type === 'para') {
    const m = bs[i].text.match(TERM);
    if (!m) break;
    run.push({ key: m[1].trim(), val: m[2].trim() });
    i++;
  }
  return run.length >= 2 ? { run, next: i } : null;
}

function renderTermRun(run, underHeading) {
  // Under "Aperture States" the original design uses cards with a coloured
  // state indicator rather than a plain definition grid.
  if (/aperture states/i.test(underHeading || '')) {
    const cards = run.map(({ key, val }) => {
      const state = key.toLowerCase();
      return '      <div class="aperture-card">\n' +
        '        <div class="aperture-name"><span class="aperture-indicator ' + state + '"></span>' + esc(key) + '</div>\n' +
        '        <p class="aperture-desc">' + inline(val) + '</p>\n' +
        '      </div>';
    }).join('\n');
    return '    <div class="aperture-grid">\n' + cards + '\n    </div>';
  }
  const entries = run.map(({ key, val }) =>
    '      <div class="term-entry">\n' +
    '        <div class="term-key">' + esc(key) + '</div>\n' +
    '        <div class="term-val">' + inline(val) + '</div>\n' +
    '      </div>').join('\n');
  return '    <div class="term-grid">\n' + entries + '\n    </div>';
}

/** A 2-column table whose first column is entirely bold is the lexicon. */
function renderTable(rows) {
  const parsed = rows
    .filter((r) => !/^\s*\|[-:\s|]+\|\s*$/.test(r))
    .map((r) => r.split('|').slice(1, -1).map((c) => c.trim()));
  if (!parsed.length) return '';

  const body = parsed[0][0] === 'Term' ? parsed.slice(1) : parsed;
  const boldKey = (r) => /^\*\*.+\*\*$/.test((r[0] || '').trim());

  // A table whose first column is MOSTLY bold keys is meant to be the lexicon.
  // If some of its rows do not parse as two cells, the table is malformed —
  // report it rather than silently degrading to a plain <table>. Revision 05
  // shipped a VOID row missing its closing pipe, and a silent fallback is
  // exactly how that survived unnoticed until this build was written.
  const boldRows = body.filter(boldKey).length;
  if (body.length > 3 && boldRows / body.length >= 0.6) {
    const broken = body.filter((r) => r.length < 2 || !boldKey(r));
    if (broken.length) {
      for (const r of broken) {
        problems.push(
          'malformed lexicon row (check for a missing `|`): ' +
          (r[0] || '').slice(0, 60).replace(/\*\*/g, '')
        );
      }
      return '';
    }
  }

  const isLexicon =
    body.length > 3 &&
    body.every((r) => r.length >= 2 && boldKey(r));

  if (isLexicon) {
    const entries = body.map((r) =>
      '      <div class="lex-entry"><div class="lex-key">' +
      esc(r[0].replace(/\*\*/g, '').trim()) +
      '</div><div class="lex-val">' + inline(r[1]) + '</div></div>').join('\n');
    return '    <div class="lexicon">\n' + entries + '\n    </div>';
  }

  const head = parsed[0].map((c) => '<th>' + inline(c) + '</th>').join('');
  const rest = parsed.slice(1).map((r) =>
    '<tr>' + r.map((c) => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('\n      ');
  return '    <table>\n      <tr>' + head + '</tr>\n      ' + rest + '\n    </table>';
}

/** A fenced block drawing an arrow spectrum becomes the spectrum component. */
function renderFence(text) {
  const labels = text.split(/[─—-]{2,}|\s{2,}/).map((s) => s.trim()).filter(Boolean);
  const looksLikeSpectrum = labels.length >= 3 && labels.every((l) => /^[A-Z][A-Z ]*$/.test(l));
  if (looksLikeSpectrum) {
    return '    <div class="spectrum">\n' +
      '      <div class="spectrum-label">// OPENNESS SPECTRUM</div>\n' +
      '      <div class="spectrum-bar"></div>\n' +
      '      <div class="spectrum-labels">\n' +
      labels.map((l) => '        <span>' + esc(l) + '</span>').join('\n') + '\n' +
      '      </div>\n' +
      '    </div>';
  }
  return '    <pre>' + esc(text) + '</pre>';
}

/** The three-layer stack: ### is a card, #### inside it is a signal type. */
const STACK_ACCENT = { UPLINK: 'uplink', SIGNAL: 'signal', 'LOCAL SYSTEM NODE': 'node' };
const TYPE_ACCENT = { NULL: 'null', ARC: 'arc', ARCS: 'arc', TRANSMISSION: 'tx', TRANSMISSIONS: 'tx' };

function renderStackSection(bs) {
  const out = [];
  let i = 0;

  // Lead paragraphs before the first ### stay as plain prose.
  while (i < bs.length && bs[i].type !== 'heading') {
    out.push(renderSimple(bs[i]));
    i++;
  }

  const cards = [];
  while (i < bs.length) {
    const b = bs[i];
    if (b.type === 'heading' && b.level === 3) {
      const [name, role] = b.text.split(/\s+—\s+/);
      const accent = STACK_ACCENT[name.trim().toUpperCase()] || '';
      const inner = [];
      const types = [];
      i++;
      while (i < bs.length && !(bs[i].type === 'heading' && bs[i].level === 3)) {
        if (bs[i].type === 'heading' && bs[i].level === 4) {
          const [tname, tnature] = bs[i].text.split(/\s+—\s+/);
          const tAccent = TYPE_ACCENT[tname.trim().toUpperCase()] || '';
          const tBody = [];
          i++;
          while (i < bs.length && !(bs[i].type === 'heading' && bs[i].level <= 4)) {
            tBody.push(renderSimple(bs[i]));
            i++;
          }
          types.push(
            '          <div class="signal-type ' + tAccent + '">\n' +
            '            <div class="signal-type-name">' + esc(tname.trim()) + '</div>\n' +
            '            <div class="signal-type-nature">// ' + esc((tnature || '').toUpperCase()) + '</div>\n' +
            '            <div class="signal-type-body">\n' +
            tBody.map((x) => '              ' + x.trim()).join('\n') + '\n' +
            '            </div>\n' +
            '          </div>');
        } else {
          const r = bs[i];
          // The trailing *italic* note under each card is the dim technical line.
          if (r.type === 'para' && /^\*[^*][\s\S]*\*$/.test(r.text.trim())) {
            inner.push('        <p class="card-body dim" style="margin-top:10px;">' +
              inline(r.text.trim().replace(/^\*|\*$/g, '')) + '</p>');
          } else if (r.type === 'para') {
            inner.push('        <p class="card-body">' + inline(r.text) + '</p>');
          } else {
            inner.push(renderSimple(r));
          }
          i++;
        }
      }
      const typesBlock = types.length
        ? '\n        <div class="signal-types" style="margin-top:16px;">\n' + types.join('\n') + '\n        </div>'
        : '';
      cards.push(
        '      <div class="stack-card ' + accent + '">\n' +
        '        <div class="card-label ' + (accent === 'signal' ? 'orange' : 'teal') + '">' + esc(name.trim()) + '</div>\n' +
        '        <div class="card-role">// ' + esc((role || '').toUpperCase()) + '</div>\n' +
        inner.join('\n') + typesBlock + '\n' +
        '      </div>');
    } else {
      out.push(renderSimple(bs[i]));
      i++;
    }
  }

  if (cards.length) out.push('    <div class="stack-cards">\n' + cards.join('\n\n') + '\n    </div>');
  return out.join('\n');
}

/** Everything that is not a bespoke component. */
function renderSimple(b) {
  switch (b.type) {
    case 'heading':
      return '    <div class="sub">' + inline(b.text) + '</div>';
    case 'quote':
      return '    <blockquote>' + inline(b.text) + '</blockquote>';
    case 'table':
      return renderTable(b.rows);
    case 'fence':
      return renderFence(b.text);
    case 'list': {
      const tag = b.ordered ? 'ol' : 'ul';
      return '    <' + tag + '>\n' +
        b.items.map((x) => '      <li>' + inline(x) + '</li>').join('\n') +
        '\n    </' + tag + '>';
    }
    case 'para': {
      // A wholly-italic paragraph is the dim aside the design uses for notes.
      if (/^\*[^*][\s\S]*\*$/.test(b.text.trim())) {
        return '    <p class="dim">' + inline(b.text.trim().replace(/^\*|\*$/g, '')) + '</p>';
      }
      return '    <p>' + inline(b.text) + '</p>';
    }
    default:
      return '';
  }
}

/** Roman-numeral ### headings in a section make the numbered principle list. */
function renderPrinciples(bs) {
  const out = [];
  const principles = [];
  let i = 0;

  while (i < bs.length && bs[i].type !== 'heading') { out.push(renderSimple(bs[i])); i++; }

  while (i < bs.length) {
    const b = bs[i];
    if (b.type === 'heading' && b.level === 3) {
      const [numRaw, ...titleParts] = b.text.split(/\s+—\s+/);
      const body = [];
      i++;
      while (i < bs.length && !(bs[i].type === 'heading' && bs[i].level === 3)) {
        body.push(bs[i].type === 'para'
          ? '<p class="principle-body">' + inline(bs[i].text) + '</p>'
          : renderSimple(bs[i]));
        i++;
      }
      principles.push(
        '      <div class="principle">\n' +
        '        <div class="principle-num">' + esc(numRaw.trim()) + '</div>\n' +
        '        <div class="principle-content">\n' +
        '          <div class="principle-title">' + inline(titleParts.join(' — ')) + '</div>\n' +
        '          ' + body.join('\n          ') + '\n' +
        '        </div>\n' +
        '      </div>');
    } else { out.push(renderSimple(bs[i])); i++; }
  }

  if (principles.length) out.push('    <div class="principles">\n' + principles.join('\n') + '\n    </div>');
  return out.join('\n');
}

// ── SECTION DISPATCH ──────────────────────────────────────────────────────
function renderSection(sec) {
  const bs = blocks(sec.body);

  // Bespoke renderings, keyed on section TITLE (durable across renumbering).
  if (/^the stack/i.test(sec.title)) return renderStackSection(bs);
  if (bs.some((b) => b.type === 'heading' && b.level === 3 && ROMAN.test(b.text.split(/\s+—\s+/)[0].trim()))) {
    return renderPrinciples(bs);
  }

  // General path: walk blocks, folding term runs into grids.
  const out = [];
  let lastHeading = '';
  let i = 0;
  while (i < bs.length) {
    if (bs[i].type === 'heading') { lastHeading = bs[i].text; out.push(renderSimple(bs[i])); i++; continue; }
    if (bs[i].type === 'para') {
      const taken = takeTermRun(bs, i);
      if (taken) { out.push(renderTermRun(taken.run, lastHeading)); i = taken.next; continue; }
    }
    out.push(renderSimple(bs[i]));
    i++;
  }
  return out.join('\n');
}

// ── REVISION RECORD ───────────────────────────────────────────────────────
// Read from the annotated rev-NN tags rather than written by hand, so the
// published record cannot drift from the history it describes. The tag
// ANNOTATION is the published sentence; the commit body stays free to be as
// long as it needs to be.
//
// This makes the build depend on git. That is a deliberate trade: a hand-kept
// list is exactly the kind of thing that silently falls behind, which is the
// failure this whole pipeline exists to prevent. The cost is that CI must
// check out tags — see fetch-depth in .github/workflows/deploy.yml.
//
// A PLACEHOLDER MESSAGE FAILS THE BUILD. The tags were first pushed saying
// only "Revision NN" and rewritten locally afterwards, so GitHub and every
// fresh clone still held the placeholders. Rebuilding from such a clone
// satisfies the stale-render check and publishes "Revision 06" as the note.
const PLACEHOLDER_NOTE = /^rev(ision)?[\s-]*(\d+|NN)\.?$/i;

function readRevisions() {
  let raw;
  try {
    raw = execFileSync('git', [
      'for-each-ref', 'refs/tags/rev-*',
      '--sort=-refname',
      '--format=%(refname:short)\t%(taggerdate:short)\t%(contents:subject)',
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    problems.push('could not read git tags — the revision record would be silently omitted');
    return [];
  }

  const rows = raw.trim().split('\n').filter(Boolean).map((line) => {
    const [tag, date, ...rest] = line.split('\t');
    return { num: tag.replace(/^rev-/, ''), date, note: rest.join('\t').trim() };
  });

  if (!rows.length) {
    problems.push(
      'no rev-* tags found. A shallow clone has no tags: CI needs ' +
      'fetch-depth: 0 on actions/checkout, and locally `git fetch --tags`.'
    );
    return [];
  }
  for (const r of rows) {
    if (!r.note) problems.push('tag rev-' + r.num + ' is unannotated — its note would publish blank');
    if (PLACEHOLDER_NOTE.test(r.note)) {
      problems.push(
        'tag rev-' + r.num + ' has the placeholder message "' + r.note + '", which would publish as its note. ' +
        'If the real sentence is already on GitHub, run `git fetch --tags --force`; ' +
        'otherwise re-tag with it and push the tag.'
      );
    }
    if (!r.date) problems.push('tag rev-' + r.num + ' is lightweight, not annotated (no tagger date)');
  }
  return rows;
}

function renderRevisions(rows) {
  if (!rows.length) return '';
  const entries = rows.map((r) =>
    '      <div class="rev-entry">\n' +
    '        <div class="rev-num">' + esc(r.num) + '</div>\n' +
    '        <div class="rev-date">' + esc(r.date) + '</div>\n' +
    '        <div class="rev-note">' + inline(r.note) + '</div>\n' +
    '      </div>').join('\n');
  return '  <div class="revrec">\n' +
    '    <div class="rule"></div>\n' +
    '    <div class="revrec-title">// REVISION RECORD</div>\n' +
    entries + '\n' +
    '  </div>';
}

// ── ASSEMBLE ──────────────────────────────────────────────────────────────
const front = parseFrontMatter();
const contents = parseContents();
const sections = parseSections();

// INTEGRITY CHECKS — the build fails rather than publishing a broken document.
if (sections.length === 0) problems.push('no `## NN // Title` sections found');

const sectionSlugs = new Set(sections.map((s) => '#' + slug(s.num + ' // ' + s.title)));
for (const c of contents) {
  if (!sectionSlugs.has(c.href)) {
    problems.push('Contents entry "' + c.label + '" points at ' + c.href + ', which no section produces');
  }
}
if (contents.length !== sections.length) {
  problems.push('Contents lists ' + contents.length + ' entries but the document has ' + sections.length + ' sections');
}
for (const s of sections) {
  if (!/^\d{2}$/.test(s.num)) problems.push('section "' + s.title + '" has a malformed number: ' + s.num);
}

const revision = (front.find((r) => r.key === 'REVISION') || {}).val || '??';

const revisions = readRevisions();

// The front matter and the tags must agree about what revision this is. Bumping
// REVISION without tagging (or tagging without bumping) leaves the document
// claiming one thing and its own record showing another.
if (revisions.length && revisions[0].num !== revision) {
  problems.push(
    'front matter says REVISION ' + revision + ' but the newest tag is rev-' +
    revisions[0].num + '. Tag this revision, or correct the front matter.'
  );
}

const sidenav = '<nav class="sidenav">\n' +
  sections.map((s) => '  <a href="#s' + s.num + '">' + s.num + '</a>').join('\n') +
  '\n</nav>';

const toc = '    <div class="toc">\n' +
  '      <div class="toc-title">// CONTENTS</div>\n' +
  '      <ul class="toc-list">\n' +
  contents.map((c) =>
    '        <li><a href="#s' + c.num + '"><span class="toc-num">' + c.num + '</span> ' + inline(c.label) + '</a></li>'
  ).join('\n') + '\n' +
  '      </ul>\n' +
  '    </div>';

// Two anchors per section: #sNN (the design's own, used by the sidenav and the
// live page) and the markdown heading slug, so a link written against the .md
// still lands on the right place in the published page.
const sectionHtml = sections.map((s) =>
  '  <!-- ══ ' + s.num + ' ════════════════════════════════════════════════ -->\n' +
  '  <section class="section" id="s' + s.num + '">\n' +
  '    <div class="rule"></div>\n' +
  '    <div class="section-header" id="' + slug(s.num + ' // ' + s.title) + '">\n' +
  '      <span class="section-num">' + s.num + ' //</span>\n' +
  '      <span class="section-title">' + inline(s.title) + '</span>\n' +
  '    </div>\n\n' +
  renderSection(s) + '\n' +
  '  </section>'
).join('\n\n');

const subtitle = (raw.match(/^\*\*(A Field Guide.*?)\*\*$/m) || [])[1] || '';

// ── REPORT ────────────────────────────────────────────────────────────────
if (problems.length) {
  console.error('\n  CODEX BUILD FAILED\n');
  for (const p of problems) console.error('   x ' + p);
  console.error('');
  process.exit(1);
}

const output = readFileSync(TPL, 'utf8')
  .replace('<!--SIDENAV-->', sidenav)
  .replace('<!--SUBTITLE-->', esc(subtitle))
  .replace('<!--STATUS_GRID-->', renderStatusGrid(front))
  .replace('<!--TOC-->', toc)
  .replace('<!--SECTIONS-->', sectionHtml)
  .replace('<!--REVISIONS-->', renderRevisions(revisions))
  .replace('<!--REVISION-->', esc(revision));

const count = (cls) => (output.match(new RegExp('class="' + cls + '[ "]', 'g')) || []).length;

console.log('\n  THE VOIDLINE CODEX — revision ' + revision);
console.log('  ' + sections.length + ' sections | ' + contents.length +
  ' contents entries | all anchors resolve | ' + revisions.length + ' revisions tagged\n');
console.log('  components emitted:');
for (const c of ['principle', 'stack-card', 'signal-type', 'aperture-card', 'term-entry', 'lex-entry', 'spectrum']) {
  console.log('    ' + String(count(c)).padStart(3) + '  ' + c);
}
console.log('    ' + String((output.match(/<blockquote>/g) || []).length).padStart(3) + '  blockquote');

if (CHECK_ONLY) {
  console.log('\n  --check: no files written\n');
} else {
  writeFileSync(OUT, output, 'utf8');
  console.log('\n  wrote ' + OUT + ' (' + (output.length / 1024).toFixed(1) + ' KB)\n');
}
