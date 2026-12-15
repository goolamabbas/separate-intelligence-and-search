// Build the public introduction from README.md and site/home-data.cjs.
// Usage: npm run build
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { marked } = require('marked');
const {
  SKILL_VERSION,
  QUESTION_CLASSES,
  BENCHMARK_TABS,
  STARTER_URLS,
  PROVIDERS,
} = require('./home-data.cjs');

const hashFile = name => crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, name))).digest('hex').slice(0, 8);
const styleHash = hashFile('style.css');
const scriptHash = hashFile('script.js');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const guide = 'https://goolamabbas.github.io/separate-intelligence-and-search/guide/';
const out = path.join(root, '_site');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });

const sections = {};
for (const part of source.split(/^## /m).slice(1)) {
  const [title, ...body] = part.split('\n');
  sections[title] = body.join('\n').trim();
}
const render = s => marked.parse(
  s.replaceAll('(#wire-hosted-mcp-directly)', '(#start)')
    .replaceAll('(#what-the-optional-skill-adds)', '(#optional-skill)')
    .replaceAll('(docs/README.md)', `(${guide})`)
    .replaceAll('(assets/', '(assets/')
);
const setup = sections['Wire hosted MCP directly'].split(/^### /m).slice(1).map(x => {
  const [title, ...body] = x.split('\n');
  return { title, body: body.join('\n') };
});
const openingParagraphs = source.split('## What external search unlocks')[0].trimEnd().split('\n\n');
if (openingParagraphs.length < 4) throw new Error('Expected at least 4 opening paragraphs in README.md');
const audience = openingParagraphs[1];
const introFraming = openingParagraphs[3];
const prompts = [...setup[1].body.matchAll(/```text\n([\s\S]*?)```/g)].map(m => m[1].trim());
if (prompts.length !== 3) throw new Error(`Expected 3 verification prompts in README.md, found ${prompts.length}`);
const [startupsPrompt, registryPrompt, auditPrompt] = prompts;
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const withGuide = s => s.replaceAll('__GUIDE__', guide);

const questionCardsHtml = QUESTION_CLASSES.map(q =>
  `<div class="question-card"><strong>${escape(q.title)}</strong><p>${escape(q.body)}</p></div>`
).join('\n');

const tabButtonsHtml = BENCHMARK_TABS.map(t =>
  `<button type="button" class="tab-btn" role="tab" id="tab-case-${t.id}" aria-selected="${t.defaultSelected ? 'true' : 'false'}" aria-controls="panel-case-${t.id}" data-tab-target="panel-case-${t.id}">${t.tabLabel} <span>${t.tabStat}</span></button>`
).join('\n');

const tabPanelsHtml = BENCHMARK_TABS.map(t => {
  const hiddenAttr = t.defaultSelected ? '' : ' hidden';
  const baseBullets = t.baseline.bullets.map(b => `<li>${withGuide(b)}</li>`).join('');
  const extBullets = t.external.bullets.map(b => `<li>${withGuide(b)}</li>`).join('');
  const primaryAttr = t.primaryAction.selectPrompt ? ` data-select-prompt="${t.primaryAction.selectPrompt}"` : '';
  return `<div class="tab-panel" role="tabpanel" id="panel-case-${t.id}" aria-labelledby="tab-case-${t.id}"${hiddenAttr}>
<div class="prose case-lead"><p>${t.lead}</p></div>
<div class="compare-grid" aria-label="${t.gridAria}">
<div class="compare-card compare-baseline"><span class="compare-label">${t.baseline.label}</span><h3>${t.baseline.heading}</h3><ul>${baseBullets}</ul></div>
<div class="compare-card compare-external"><span class="compare-label">${t.external.label}</span><h3>${t.external.heading}</h3><ul>${extBullets}</ul></div>
</div>
<p class="compare-note-line">${withGuide(t.note)}</p>
<p class="case-try"><a href="${withGuide(t.primaryAction.href)}"${primaryAttr}>${t.primaryAction.label}</a><span aria-hidden="true">·</span><a class="case-evidence" href="${t.evidenceLink.href}">${t.evidenceLink.label}</a></p>
</div>`;
}).join('\n');

const urlCardsHtml = STARTER_URLS.map(u =>
  `<div class="url-card">
<div class="url-head"><span>${u.heading}</span><button type="button" data-copy-kind="url" data-copy-target="url-${u.id}" data-status-target="status-url-${u.id}">Copy URL <span aria-hidden="true">⧉</span></button></div>
<pre id="url-${u.id}">${u.url}</pre>
<p id="status-url-${u.id}" class="copy-status url-status" role="status" aria-live="polite"></p>
</div>`
).join('\n');

const providerCardsHtml = PROVIDERS.map(p =>
  `<div class="provider-card"><strong><a href="${guide}choosing-providers/#${p.anchor}">${p.name}</a></strong><p>${p.summary}</p><span${p.paid ? ' class="paid-pill"' : ''}>${p.badge}</span></div>`
).join('');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="Same brain, upgraded eyes. Wire hosted MCP search once and carry deeper search, clean PDF reads, and specialized databases across any AI app that supports remote MCP—including Claude, Codex, OpenCode, Command Code, Grok Build (formerly Cursor), Google Antigravity, and Droid."><link rel="canonical" href="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:type" content="website"><meta property="og:title" content="Keep Your AI. Upgrade How It Searches."><meta property="og:description" content="Same brain, upgraded eyes. Wire hosted MCP search once and carry deeper search, clean page reads, and specialized databases across any remote-MCP AI app and budget."><meta property="og:url" content="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:image" content="https://goolamabbas.github.io/separate-intelligence-and-search/assets/og-card.png"><meta property="og:image:alt" content="Keep your AI. Upgrade how it searches. Same brain, upgraded eyes — Separate intelligence and search guide."><meta name="twitter:card" content="summary_large_image"><title>Keep Your AI. Upgrade How It Searches.</title><link rel="stylesheet" href="style.css?v=${styleHash}"></head>
<body><a class="skip" href="#main">Skip to content</a>

<header class="masthead wrap"><a class="brand" href="#"><span class="brand-mark" aria-hidden="true">↗</span> Separate intelligence & search</a><nav aria-label="Main navigation"><a href="#budget">Any AI budget</a><a href="#optional-skill">Optional skill</a><a href="${guide}">Detailed guide</a></nav></header>
<main id="main">
<section class="hero wrap"><div class="eyebrow"><span></span> FOR RESEARCHERS, BUILDERS &amp; POWER USERS · BY YUSUF GOOLAMABBAS</div><h1>Keep your AI.<br>Upgrade <em>how it searches.</em></h1><div class="hero-bottom"><p>${escape(audience)}</p><div class="actions"><a class="button" href="#start">Connect search tools in 5 minutes <span aria-hidden="true">→</span></a><span class="cta-note">Free starter tiers · Works across every MCP app</span><a class="text-link" href="#idea">See what external search unlocks <span aria-hidden="true">↓</span></a></div></div>
<div class="skip-callout"><strong>When to skip this guide:</strong> Quick everyday lookups (like finding local coffee roasters)? Built-in Claude search already found <strong>9–12 of 18+</strong> on a local shopping test (<a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">baselines</a>). If that covers your work—or if you live solely in non-MCP chats like Gemini Web or Microsoft Copilot—skip this guide (or try <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click connectors</a>).</div>
</section>
<section class="section wrap idea idea-text" id="idea"><div><span class="eyebrow">WHAT EXTERNAL SEARCH UNLOCKS</span><h2>Built-in search handles quick lookups.<br>It hits a wall on real research.</h2><div class="prose">${render(introFraming)}</div>
<figure class="brain-eyes-figure"><img src="assets/brain-vs-eyes.webp" alt="Left: an unaided eye connected to a brain sees narrow, blurry web fragments. Right: the same brain and eye with a precision optical lens sees crisp structured documents, tables, and charts." width="1280" height="577" loading="lazy"><figcaption><strong>Same brain, upgraded eyes:</strong> Built-in search sees narrow fragments; hosted MCP gives your existing AI structured, full-clarity sources.</figcaption></figure>
<div class="question-grid" aria-label="Four classes of research questions unlocked by hosted MCP search">
${questionCardsHtml}
</div>
<p class="tab-intro"><strong>Three live examples</strong> comparing built-in search against hosted MCP:</p>
<div class="tab-group" data-tab-group="cases">
<div class="tab-bar" role="tablist" aria-label="Choose a live research example">
${tabButtonsHtml}
</div>
${tabPanelsHtml}
</div>
</div></section>
<section class="start-band" id="start"><div class="wrap"><span class="eyebrow">5-MINUTE MCP SETUP</span><div class="section-heading"><h2>Wire hosted MCP directly.<br>Run one verification test.</h2><p>Copy a hosted URL once—skip stripped 1-click directory plugins that hide advanced filters and databases, or silently trigger paid research runs.</p></div><div class="steps"><div class="step connect-step"><div class="step-title"><span class="step-number">01</span><span><h3>Copy a starter hosted MCP URL &amp; add it to your app</h3><p>No local server to run. These two starter URLs work in any AI app that supports remote MCP—such as Claude, Codex, OpenCode, Command Code, Grok Build (formerly Cursor), Google Antigravity, and Droid.</p></span></div>
<div class="url-grid">
${urlCardsHtml}
</div>
<p class="url-more-line">Want point-in-time search (Keenable), SEC filings/places/UI design (Octen), archived snapshots (Perplexity), or X? <a href="${guide}connecting-providers/#choose-an-access-route">See all 5 hosted MCP URLs →</a></p>
<div class="tab-group connect-tabs" data-tab-group="connect-app">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose your AI app">
<button type="button" class="tab-btn" role="tab" id="tab-connect-claude" aria-selected="true" aria-controls="panel-connect-claude" data-tab-target="panel-connect-claude">Claude (Web / Desktop / Cowork)</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-other" aria-selected="false" aria-controls="panel-connect-other" data-tab-target="panel-connect-other">Coding tools &amp; CLIs</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-chatgpt" aria-selected="false" aria-controls="panel-connect-chatgpt" data-tab-target="panel-connect-chatgpt">ChatGPT (Web &amp; Desktop)</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-claude" aria-labelledby="tab-connect-claude">
<div class="step-body prose">
<p class="connect-lead"><strong>Customize → Connectors → Add custom connector</strong> → paste one of the URLs above (append <code>&amp;login</code> to Exa for your $10/month free credits).</p>
<ul>
<li><strong>Claude Free 1-slot rule:</strong> You get <strong>one</strong> custom remote MCP slot—spend it on <strong>Parallel</strong> for blocked registries and clean PDFs, or on <strong>Scoped Exa</strong> for company growth, filters, and Exa Decisions without silent $0.50 Agent runs.</li>
<li><strong>Skip 1-click directory plugins for these jobs:</strong> Parallel’s directory plugin omits registries; signed-in 1-click Exa omits <code>web_search_advanced_exa</code> and enables billable <code>agent_run</code> by default.</li>
</ul>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-other" aria-labelledby="tab-connect-other" hidden>
<div class="step-body prose">
<p class="connect-lead">Works in any Streamable HTTP remote-MCP client—including <strong>OpenCode, Command Code, Codex, Claude Code, Grok Build, Google Antigravity, Droid, and Cline</strong>. Add <strong>Keenable</strong> at <code>https://api.keenable.ai/mcp</code> for 100k req/mo free (use <code>/mcp-public</code> keyless in Codex/Antigravity).</p>
<ul>
<li><strong>Codex CLI &amp; ChatGPT Desktop Work tab:</strong> Use <code>bearer_token_env_var</code> (not <code>env_http_headers</code>) in <code>~/.codex/config.toml</code> so OAuth fallback does not break Bearer auth.</li>
<li><strong>Need CLI one-liners or Octen / Perplexity / X URLs?</strong> See the <a href="${guide}connecting-providers/">full connection guide →</a></li>
</ul>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-chatgpt" aria-labelledby="tab-connect-chatgpt" hidden>
<div class="step-body prose">
<p class="connect-lead">Custom remote MCP URLs on ChatGPT Web require a <strong>paid plan</strong>; ChatGPT Desktop’s <strong>Work</strong> tab reads local <code>~/.codex/config.toml</code>.</p>
<ul>
<li><strong>Paid ChatGPT Web:</strong> Add a custom connector under a distinct name (such as <code>Exa Advanced</code>) and invoke with <code>@</code> in a fresh chat.</li>
<li><strong>ChatGPT Free &amp; Go:</strong> Limited to <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click directory plugins</a> (basic search/fetch only; no Parallel registries or Exa filters; signed-in Exa may expose billable Agent tools).</li>
</ul>
</div>
</div>
</div>
</div><div class="step prompt-step"><div class="step-title"><span class="step-number">02</span><span><h3>Run one verification test</h3><p>Start a <strong>fresh chat</strong> so built-in search doesn’t carry over, confirm the tool indicator names your connected provider (not built-in search or a paid agent run), and swap in your own topic once verified.</p></span></div>
<div class="tab-group prompt-tabs" data-tab-group="prompts">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose a verification prompt">
<button type="button" class="tab-btn" role="tab" id="tab-prompt-startups" aria-selected="true" aria-controls="panel-prompt-startups" data-tab-target="panel-prompt-startups">Screen companies by criteria</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-registry" aria-selected="false" aria-controls="panel-prompt-registry" data-tab-target="panel-prompt-registry">Query an official database</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-audit" aria-selected="false" aria-controls="panel-prompt-audit" data-tab-target="panel-prompt-audit">Audit my local MCP setup</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-startups" aria-labelledby="tab-prompt-startups">
<div class="prompt"><div class="prompt-toolbar"><span>SCREEN COMPANIES BY CRITERIA · SCOPED EXA MCP (NO PAID AGENT RUNS)</span><button id="copy-prompt-startups" data-copy-target="research-prompt-startups" data-status-target="copy-status-startups" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-startups">${escape(startupsPrompt)}</pre></div>
<p id="copy-status-startups" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-registry" aria-labelledby="tab-prompt-registry" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>QUERY AN OFFICIAL DATABASE · PARALLEL HOSTED MCP (ANY CUSTOM-MCP CLIENT)</span><button id="copy-prompt-registry" data-copy-target="research-prompt-registry" data-status-target="copy-status-registry" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-registry">${escape(registryPrompt)}</pre></div>
<p id="copy-status-registry" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-audit" aria-labelledby="tab-prompt-audit" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>READ-ONLY MULTI-APP AUDIT · CODEX / CLAUDE CODE / OPENCODE / DROID</span><button id="copy-prompt-audit" data-copy-target="research-prompt-audit" data-status-target="copy-status-audit" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-audit">${escape(auditPrompt)}</pre></div>
<p id="copy-status-audit" class="copy-status" role="status" aria-live="polite"></p>
</div>
</div>
</div></div><p class="dated-note">${marked.parseInline(setup[1].body.trim().split('\n\n').at(-1).replaceAll('(#what-the-optional-skill-adds)', '(#optional-skill)'))}</p></div></section>
<section class="wrap provider-section" aria-label="Neutral provider overview"><div class="provider-strip provider-strip-compact"><div class="provider-strip-head"><div><span class="eyebrow">FIVE WEB PROVIDERS + X · NEUTRAL BY CAPABILITY</span><p>With <strong>MCP</strong>, you can <a href="${guide}#who-does-the-thinking">choose how much to delegate</a>. Depending on the provider, ask for source pages, <a href="${guide}research-prompts/#calibrated-decisions-judgment-over-evidence">judgments on specific questions</a> or a research report. <em>Benchmarks above test Exa and Parallel; the others are documented from official docs and live checks.</em></p></div><a href="${guide}choosing-providers/">Compare all providers →</a></div><div class="provider-grid provider-grid-compact">${providerCardsHtml}</div></div></section>
<section class="section wrap budget" id="budget"><div><span class="eyebrow">PORTABLE ACROSS BUDGETS &amp; APPS</span><h2>Any AI budget.<br>Same deep search.</h2></div><div><p class="lead">Decouple what you spend on models from the search coverage and datasets you reach—whether you run $0–$10/month open-weight workspaces or multiple frontier subscriptions.</p><div class="prose">${render(sections['Do more with less'])}</div></div></section>
<section class="section wrap skill-section" id="optional-skill"><div><span class="eyebrow">OPTIONAL ROUTING PLAYBOOK (${SKILL_VERSION})</span><h2>One research playbook<br>across every AI app.</h2><p class="lead">Skip until you use external search regularly—then load one plain-text skill so any remote-MCP app (Claude, Codex, OpenCode, Command Code, Grok Build, Google Antigravity, Droid) follows the same routing and cost gates.</p></div><div class="skill-copy prose">${render(sections['What the optional skill adds'])}</div></section>
</main><footer class="wrap"><div><strong>Separate intelligence & search</strong><p>A practical guide by Yusuf Goolamabbas.</p></div><div><a href="${guide}">Full guide</a><a href="${guide}research-prompts/">28 prompts</a><a href="https://github.com/goolamabbas/separate-intelligence-and-search">GitHub source ↗</a><a href="https://goolamabbas.substack.com/p/keep-your-ai-upgrade-how-it-searches">Newsletter intro ↗</a></div></footer><script src="script.js?v=${scriptHash}"></script></body></html>`;

fs.writeFileSync(path.join(out, 'index.html'), html);
for (const name of ['style.css', 'script.js']) fs.copyFileSync(path.join(__dirname, name), path.join(out, name));
for (const name of ['og-card.png', 'brain-vs-eyes.webp']) fs.copyFileSync(path.join(root, 'assets', name), path.join(out, 'assets', name));
console.log('Built _site/ from README.md and site/home-data.cjs');

require('./build-guide.cjs');
require('./build-cookbook.cjs');
require('./build-choosing.cjs');
require('./build-connecting.cjs');
require('./build-clean-energy-case.cjs');
require('./build-retired-pages.cjs');
require('./build-costs.cjs');
require('./external-links.cjs');
require('./site-navigation.cjs');
