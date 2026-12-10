#!/usr/bin/env node
/**
 * Static QA verifier for _site/ and source docs.
 * Run via: npm run check
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const siteDir = path.join(root, '_site');
const baseUrl = 'https://goolamabbas.github.io/separate-intelligence-and-search/';
const retiredRelPaths = new Set([
  'guide/exa-ultra-case-study/index.html',
  'guide/india-saas-case-study/index.html',
  'guide/tinyfish-beginner/index.html',
]);

if (!fs.existsSync(siteDir)) {
  console.error('FAIL: _site/ not found. Run `npm run build` first.');
  process.exit(1);
}

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out.sort();
}

const errors = [];
const htmlFiles = walkHtml(siteDir);
const idsByFile = new Map();

for (const f of htmlFiles) {
  const rel = path.relative(siteDir, f);
  const html = fs.readFileSync(f, 'utf8');
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  idsByFile.set(f, ids);

  // 1. No <del> tags (catches accidental GFM paired single tildes ~...~)
  const delMatches = [...html.matchAll(/<del\b[^>]*>[\s\S]*?<\/del>/gi)];
  if (delMatches.length > 0) {
    errors.push(`${rel}: found ${delMatches.length} <del> tag(s) (write "about ..." instead of paired ~...~): ${delMatches[0][0].slice(0, 80)}`);
  }

  // 2. No raw extensionless LICENSE links
  for (const m of html.matchAll(/\bhref="([^"]*\bLICENSE)"/g)) {
    errors.push(`${rel}: raw extensionless LICENSE link (${m[1]})`);
  }

  // 3. Required meta tags and clean canonical URLs on active (non-retired) pages
  if (!retiredRelPaths.has(rel)) {
    const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
    if (!canonMatch) {
      errors.push(`${rel}: missing <link rel="canonical">`);
    } else if (canonMatch[1].endsWith('index.html')) {
      errors.push(`${rel}: canonical URL should not end with index.html (${canonMatch[1]})`);
    }
    if (!/<meta\s+property="og:image"\s+content="[^"]+"/i.test(html)) {
      errors.push(`${rel}: missing og:image meta tag`);
    }
    if (!/<meta\s+name="twitter:card"\s+content="summary_large_image"/i.test(html)) {
      errors.push(`${rel}: missing twitter:card=summary_large_image meta tag`);
    }
  }
}

// 4. Internal links and fragment anchors across all HTML files
for (const f of htmlFiles) {
  const rel = path.relative(siteDir, f);
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\bhref="([^"]+)"/g)) {
    const href = m[1];
    if (!href || href === '#' || href.startsWith('mailto:') || href.startsWith('javascript:')) continue;
    let targetFile = null;
    let anchor = null;
    if (href.startsWith('#')) {
      targetFile = f;
      anchor = href.slice(1);
    } else if (href.startsWith(baseUrl)) {
      const [p, a] = href.slice(baseUrl.length).split('#');
      anchor = a || null;
      const cand = path.join(siteDir, p.split('?')[0]);
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) targetFile = cand;
      else if (fs.existsSync(path.join(cand, 'index.html'))) targetFile = path.join(cand, 'index.html');
      else errors.push(`${rel}: broken site link ${href}`);
    } else if (!/^https?:\/\//.test(href)) {
      const [p, a] = href.split('#');
      anchor = a || null;
      const cand = path.resolve(path.dirname(f), p.split('?')[0]);
      if (fs.existsSync(cand) && fs.statSync(cand).isFile()) targetFile = cand;
      else if (fs.existsSync(path.join(cand, 'index.html'))) targetFile = path.join(cand, 'index.html');
      else errors.push(`${rel}: broken relative link ${href}`);
    }
    if (targetFile && anchor) {
      const ids = idsByFile.get(targetFile);
      if (!ids || !ids.has(anchor)) {
        errors.push(`${rel}: broken anchor #${anchor} in ${path.relative(siteDir, targetFile)} (href="${href}")`);
      }
    }
  }
}

// 5. No leaked internal builder shorthand in user-facing source pages
const shorthandRe = /\b(Step\s*0?[12]|Card\s*0?[1-4]|Brief\s*[1-4]|Phase\s*[AB])\b/g;
const sourceFiles = [
  path.join(root, 'README.md'),
  path.join(root, 'site/build.cjs'),
  path.join(root, 'site/home-data.cjs'),
  ...fs.readdirSync(path.join(root, 'docs')).filter((n) => n.endsWith('.md')).map((n) => path.join(root, 'docs', n)),
];
for (const sf of sourceFiles) {
  const lines = fs.readFileSync(sf, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    const matches = [...line.matchAll(shorthandRe)];
    if (matches.length > 0) {
      errors.push(`${path.relative(root, sf)}:${idx + 1}: leaked internal shorthand (${matches.map((x) => x[0]).join(', ')})`);
    }
  });
}

// 6. Standing invariants: Structured company data (UK startups) default tab + synchronized 28-prompt count + og-card.png exists
const indexHtml = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
if (!indexHtml.includes('id="tab-case-startups" aria-selected="true"')) {
  errors.push('_site/index.html: Structured company data (tab-case-startups) must remain the default active comparison tab');
}
if (!fs.existsSync(path.join(siteDir, 'assets/og-card.png'))) {
  errors.push('_site/assets/og-card.png: social card missing from built assets');
}
const cookbookHtml = fs.readFileSync(path.join(siteDir, 'guide/research-prompts/index.html'), 'utf8');
const patternCount = (cookbookHtml.match(/class="pattern"/g) || []).length;
if (patternCount !== 28) {
  errors.push(`_site/guide/research-prompts/index.html: expected 28 indexed prompts, found ${patternCount}`);
}

// 7. Rendered-HTML Markdown leaks, retired terminology drift, and homepage H1/title/OG parity
for (const f of htmlFiles) {
  const rel = path.relative(siteDir, f);
  if (retiredRelPaths.has(rel)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const noCode = html.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '').replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');
  for (const m of noCode.matchAll(/<(title|h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const visible = m[2].replace(/<[^>]+>/g, '');
    if (visible.includes('`')) {
      errors.push(`${rel}: literal backtick inside <${m[1]}> (${visible.slice(0, 80)})`);
    }
  }
  const strayItalic = noCode.match(/\*\([^)<>\n]{3,160}\)\*/);
  if (strayItalic) {
    errors.push(`${rel}: unrendered Markdown italic in HTML (${strayItalic[0].slice(0, 80)})`);
  }
}

const retiredTermRe = /\b(Level\s+[12]|Grok\s+Bot|harness-neutral)\b/gi;
const driftFiles = [
  path.join(root, 'README.md'),
  path.join(root, 'site/home-data.cjs'),
  ...fs.readdirSync(path.join(root, 'site')).filter((n) => n.startsWith('build') && n.endsWith('.cjs') && n !== 'build-retired-pages.cjs').map((n) => path.join(root, 'site', n)),
  ...fs.readdirSync(path.join(root, 'docs')).filter((n) => n.endsWith('.md')).map((n) => path.join(root, 'docs', n)),
];
for (const df of driftFiles) {
  const lines = fs.readFileSync(df, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    const matches = [...line.matchAll(retiredTermRe)];
    if (matches.length > 0) {
      errors.push(`${path.relative(root, df)}:${idx + 1}: retired phrasing drift (${matches.map((x) => x[0]).join(', ')})`);
    }
  });
}

const normHeading = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim().toLowerCase();
const homeH1 = indexHtml.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
const homeTitle = indexHtml.match(/<title>([\s\S]*?)<\/title>/i)?.[1];
const homeOgTitle = indexHtml.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i)?.[1];
if (!homeH1 || !homeTitle || !homeOgTitle || normHeading(homeH1) !== normHeading(homeTitle) || normHeading(homeH1) !== normHeading(homeOgTitle)) {
  errors.push(`_site/index.html: homepage <h1>, <title>, and og:title must stay aligned (h1="${homeH1 || ''}", title="${homeTitle || ''}", og:title="${homeOgTitle || ''}")`);
}
// 8. Live skill version parity across site/home-data.cjs, README.md, docs/README.md, and docs/research-prompts.md
const { createRequire } = await import('node:module');
const requireCjs = createRequire(import.meta.url);
const { SKILL_VERSION } = requireCjs(path.join(root, 'site', 'home-data.cjs'));
for (const relDoc of ['README.md', 'docs/README.md', 'docs/research-prompts.md']) {
  const txt = fs.readFileSync(path.join(root, relDoc), 'utf8');
  if (!txt.includes(SKILL_VERSION)) {
    errors.push(`${relDoc}: missing live skill version ${SKILL_VERSION} from site/home-data.cjs`);
  }
}
// 9. Duplicate element IDs, local asset references (img/script/stylesheet), and leaked GitHub back-links
for (const f of htmlFiles) {
  const rel = path.relative(siteDir, f);
  const html = fs.readFileSync(f, 'utf8');
  const seenIds = new Set();
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    if (seenIds.has(m[1])) errors.push(`${rel}: duplicate id="${m[1]}"`);
    seenIds.add(m[1]);
  }
  for (const m of html.matchAll(/<(?:img|script)\b[^>]*\bsrc="([^"]+)"|<link\b[^>]*rel="stylesheet"[^>]*\bhref="([^"]+)"/gi)) {
    const ref = m[1] || m[2];
    if (!ref || /^https?:\/\/|^data:/.test(ref)) continue;
    const target = path.resolve(path.dirname(f), ref.split('?')[0].split('#')[0]);
    if (!fs.existsSync(target)) errors.push(`${rel}: missing local asset ${ref}`);
  }
  if (!retiredRelPaths.has(rel) && rel !== 'index.html') {
    if (html.includes('← Home &amp; 5-minute setup') || html.includes('← Home & 5-minute setup')) {
      errors.push(`${rel}: leaked GitHub back-link in rendered guide page`);
    }
    if (/<p><a [^>]*>Choosing research tools for your AI assistant<\/a><\/p>/.test(html)) {
      errors.push(`${rel}: leaked standalone GitHub README link inside guide opening`);
    }
  }
}
if (errors.length > 0) {
  console.error(`Site QA FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`Site QA OK: ${htmlFiles.length} HTML files, 0 <del> tags, 0 broken links/anchors, 0 shorthand leaks, ${patternCount} cookbook prompts, all active meta tags verified.`);
