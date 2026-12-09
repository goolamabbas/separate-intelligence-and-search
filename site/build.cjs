// Build the public introduction from the repository README.
// Usage: npm run build
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const {marked}=require('marked');
const hashFile=name=>crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,name))).digest('hex').slice(0,8);
const styleHash=hashFile('style.css');
const scriptHash=hashFile('script.js');
const root=path.resolve(__dirname,'..');const source=fs.readFileSync(path.join(root,'README.md'),'utf8');
const guide='https://goolamabbas.github.io/separate-intelligence-and-search/guide/';
const out=path.join(root,'_site');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(path.join(out,'assets'),{recursive:true});
const sections={};for(const part of source.split(/^## /m).slice(1)){const [title,...body]=part.split('\n');sections[title]=body.join('\n').trim();}
const render=s=>marked.parse(s.replaceAll('(#wire-hosted-mcp-directly)', '(#start)').replaceAll('(#what-the-optional-skill-adds)', '(#optional-skill)').replaceAll('(docs/README.md)',`(${guide})`).replaceAll('(assets/','(assets/'));
const setup=sections['Wire hosted MCP directly'].split(/^### /m).slice(1).map(x=>{const [title,...body]=x.split('\n');return {title,body:body.join('\n')}});
const openingParagraphs=source.split('## Three walls built-in search hits')[0].trimEnd().split('\n\n');
const audience=openingParagraphs[1];
const introFraming=openingParagraphs[3];
const prompts=[...setup[1].body.matchAll(/```text\n([\s\S]*?)```/g)].map(m=>m[1].trim());
const startupsPrompt=prompts[0];
const registryPrompt=prompts[1];
const auditPrompt=prompts[2];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="Wire hosted MCP search into Claude, Codex, OpenCode, Command Code, Cursor, or Droid to get past paywalled company data, blocked registries, and broken PDF fetchers."><link rel="canonical" href="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:type" content="website"><meta property="og:title" content="Choose Your AI. Choose How It Searches."><meta property="og:description" content="Built-in search stops at paywalled data and blocked registries. Wire hosted MCP search once and carry it across every AI app and budget."><meta property="og:url" content="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:image" content="https://goolamabbas.github.io/separate-intelligence-and-search/assets/og-card.png"><meta property="og:image:alt" content="Choose your AI. Choose how it searches. Separate intelligence and search guide."><meta name="twitter:card" content="summary_large_image"><title>Choose Your AI. Choose How It Searches.</title><link rel="stylesheet" href="style.css?v=${styleHash}"></head>
<body><a class="skip" href="#main">Skip to content</a>

<header class="masthead wrap"><a class="brand" href="#"><span class="brand-mark" aria-hidden="true">↗</span> Separate intelligence & search</a><nav aria-label="Main navigation"><a href="#budget">Any AI budget</a><a href="#optional-skill">Optional skill</a><a href="${guide}">Detailed guide</a></nav></header>
<main id="main">
<section class="hero wrap"><div class="eyebrow"><span></span> FOR POWER USERS, RESEARCHERS &amp; MULTI-HARNESS SETUPS · BY YUSUF GOOLAMABBAS</div><h1>Choose your AI.<br>Choose <em>how it searches.</em></h1><div class="hero-bottom"><p>${escape(audience)}</p><div class="actions"><a class="button" href="#start">Wire hosted MCP in 5 minutes <span aria-hidden="true">→</span></a><span class="cta-note">Free starter tiers · Works across every MCP app</span><a class="text-link" href="#idea">See the 3 walls built-in search hits <span aria-hidden="true">↓</span></a></div></div>
<div class="skip-callout"><strong>When to skip this guide:</strong> On casual shopping (Singapore decaf), built-in Claude search already found <strong>9–12 of 18+ local roasters</strong> (<a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">baselines</a>). If that covers your work, skip this guide—or use <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click connectors</a>.</div>
</section>
<section class="section wrap idea idea-text" id="idea"><div><span class="eyebrow">WHERE BUILT-IN SEARCH STOPS · 3 LIVE BENCHMARKS</span><h2>Built-in search stops at paywalled data and blocked registries.<br>It tells you so, then leaves you there.</h2><div class="prose">${render(introFraming)}</div>
<div class="tab-group" data-tab-group="cases">
<div class="tab-bar" role="tablist" aria-label="Choose a benchmark comparison">
<button type="button" class="tab-btn" role="tab" id="tab-case-startups" aria-selected="true" aria-controls="panel-case-startups" data-tab-target="panel-case-startups">Paywalled company data <span>0/15 → 13/15 YoY</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-registry" aria-selected="false" aria-controls="panel-case-registry" data-tab-target="panel-case-registry">Blocked registries <span>1/6 → 17/17</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-opencode" aria-selected="false" aria-controls="panel-case-opencode" data-tab-target="panel-case-opencode">Open-weight workspace <span>41 s · $0.01</span></button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-startups" aria-labelledby="tab-case-startups">
<div class="prose case-lead"><p><strong>15 UK AI startups</strong> (founded 2023+, under 50 staff) in compliance, KYC/AML, or accounting, with 1-year headcount growth.</p></div>
<div class="compare-grid" aria-label="UK startups built-in vs hosted MCP comparison">
<div class="compare-card compare-baseline"><span class="compare-label">BUILT-IN SEARCH · CLAUDE WEB &amp; CLAUDE CODE</span><h3>0 / 15 tracked growth · hit the LinkedIn paywall</h3><ul><li><strong>Claude.ai Web (<code>Opus 5.5</code>):</strong> Returned <code>14/15</code> <code>not found</code>, admitting LinkedIn blocks reading and growth history is paywalled.</li><li><strong>Claude Code (<code>Opus 5.5</code>):</strong> Spent <strong>74 turns and $1.15</strong> crawling 73 pages—still <strong>0 / 15</strong> YoY growth.</li><li><strong>1-click Exa trap:</strong> Default signed-in 1-click Exa in Claude Web reached growth (<code>10/15</code>) but silently fired a <strong>$0.50 Agent run</strong> (60 searches).</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">SCOPED EXA SEARCH MCP · NO AGENT_RUN</span><h3>15 / 15 strict matches · 13 / 15 YoY growth</h3><ul><li><strong>Direct company index:</strong> End-to-end Codex + scoped Exa Search delivered a balanced 15-company list with <strong>13 / 15</strong> YoY growth and zero $0.50 Agent calls.</li><li><strong>Spot-checked against public records:</strong> 5/5 current headcounts matched LinkedIn/filings within 1 person (e.g., <a href="https://godiligent.ai/">Diligent</a> <strong>+157%</strong>, <a href="https://auditbot.co/">AuditBot</a> <strong>+233%</strong> backed by UK Companies House).</li><li><strong>Runs inside starter credits:</strong> Ordinary Search uses Exa’s free <strong>$10/month</strong> credits—no Agent bill required.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Note:</strong> Exa growth figures are LinkedIn-derived estimates (tiny or post-stealth teams can show inflated percentages). Full 4-arm timings, raw transcripts, and spot-checks live in the <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">8–9 Dec evidence log ↗</a>.</p>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-startups">Run this startup test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">Raw transcripts &amp; spot-check ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-registry" aria-labelledby="tab-case-registry" hidden>
<div class="prose case-lead"><p><strong>Every Phase 3 Type 2 diabetes trial</strong> currently recruiting in India on ClinicalTrials.gov, with exact count and NCT IDs.</p></div>
<div class="compare-grid" aria-label="ClinicalTrials.gov consumer chat vs hosted MCP comparison">
<div class="compare-card compare-baseline"><span class="compare-label">CONSUMER CHAT BUILT-IN · CHATGPT &amp; CLAUDE WEB</span><h3>Blocked on search &amp; API · no exact count</h3><ul><li><strong>ChatGPT Web:</strong> Returned only <strong>3</strong> third-party scraper mirrors and handed back a raw API URL to count by hand.</li><li><strong>Claude.ai Web (<code>Opus 5.5</code>):</strong> Blocked on search and API; returned <strong>6 / 17</strong> partial matches and confirmed only <strong>1 / 6</strong> active India sites.</li><li><strong>Honest exception:</strong> <strong>Claude Code CLI</strong> <em>did</em> reach the open v2 JSON API directly (<strong>17/17</strong> in 66 s)—consumer web chats hit the block.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL HOSTED MCP · FREE, NO ACCOUNT</span><h3>17 / 17 live records · 1 call ($0)</h3><ul><li><strong>Direct registry query:</strong> Matched the live ClinicalTrials.gov API <strong>100%</strong> in one free call with official NCT IDs and direct links.</li><li><strong>Unblocks Claude Free:</strong> Paste <code>https://mcp.parallel.ai/mcp</code> into Claude Free’s custom connector slot—1-click directory plugins omit registries.</li><li><strong>Same free access covers:</strong> PubMed, bioRxiv, ChEMBL, Medicare, and the US NPI Registry.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Evidence:</strong> Full surface breakdown across ChatGPT Web, Claude.ai Web, Claude Code, and Parallel MCP in <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">30 Nov summary ↗</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a>.</p>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-registry">Run this registry test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-opencode" aria-labelledby="tab-case-opencode" hidden>
<div class="prose case-lead"><p><strong>3-part clean-energy brief</strong> (LTA &amp; MNRE PDFs, 3 practitioner quotes, 10 startups) held constant on <strong><code>DeepSeek-V4.1-Flash</code></strong> in OpenCode.</p></div>
<div class="compare-grid" aria-label="OpenCode native search vs MCP + skill comparison">
<div class="compare-card compare-baseline"><span class="compare-label">OPENCODE NATIVE SEARCH + WEBFETCH · 9 DEC</span><h3>104–106 s · 15–19 turns · broken PDFs &amp; portals</h3><ul><li><strong>Failed official fetches:</strong> Local <code>webfetch</code> failed <strong>2–3 of 8 URLs</strong> (<code>403</code> on India’s solar portal, PDF error on MNRE’s guidelines, silent <code>0</code>-char shells).</li><li><strong>More turns, higher spend:</strong> Used <strong>32–40 calls</strong> (<code>$0.024–$0.033</code>) and collapsed all 3 quotes onto a single podcast.</li><li><strong>Uneven startup growth:</strong> Returned <strong>3 / 10</strong> YoY growth on native Parallel and <strong>9 / 10</strong> on native Exa.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL + SCOPED EXA MCP + v0.12.15 SKILL · 9 DEC</span><h3>41 s · 6 turns · $0.01 · 0 fetch errors</h3><ul><li><strong>Clean PDF &amp; JS extraction:</strong> Read live LTA pages, India’s solar portal, and the official MNRE PDF in <strong>1 batched fetch</strong> with <strong>0 errors</strong>.</li><li><strong>2.5× faster, 60–68% fewer turns:</strong> Finished in <strong>10 calls</strong> for <strong>1 penny</strong> of model cost—under 1/6th the cache tokens of native search.</li><li><strong>Complete evidence:</strong> Pulled <strong>3 distinct podcasts</strong> and <strong>10 / 10</strong> startups with tracked YoY growth.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Evidence:</strong> Controlled 4-arm rerun verified 9 December 2026 on <code>v0.12.15</code>—full tables and unedited memos in the <a href="${guide}clean-energy-case-study/">A/B/C/D case study →</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec logs ↗</a>.</p>
<p class="case-try"><a href="${guide}clean-energy-case-study/">Read the full A/B/C/D case study →</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec v0.12.15 logs ↗</a></p>
</div>
</div>
</div></section>
<section class="start-band" id="start"><div class="wrap"><span class="eyebrow">5-MINUTE MCP SETUP</span><div class="section-heading"><h2>Wire hosted MCP directly.<br>Run one verification test.</h2><p>Copy a hosted URL once—skip stripped 1-click directory plugins when you want live registries, Exa filters/Decisions, or control over billable Agent runs.</p></div><div class="steps"><div class="step connect-step"><div class="step-title"><span class="step-number">01</span><span><h3>Copy a hosted MCP URL &amp; add it to your app</h3><p>No local server to run. The same two URLs work across Claude, OpenCode, Command Code, Codex, Claude Code, Cursor, and Droid.</p></span></div>
<div class="url-grid">
<div class="url-card">
<div class="url-head"><span>PARALLEL · NO ACCOUNT · SEARCH, PDF/JS FETCH &amp; FREE REGISTRIES</span><button type="button" data-copy-target="url-parallel" data-status-target="status-url-parallel">Copy URL <span aria-hidden="true">⧉</span></button></div>
<pre id="url-parallel">https://mcp.parallel.ai/mcp</pre>
<p id="status-url-parallel" class="copy-status url-status" role="status" aria-live="polite"></p>
</div>
<div class="url-card">
<div class="url-head"><span>SCOPED EXA · KEYLESS OR &amp;login ($10/MO FREE) · FILTERS &amp; DECISIONS, NO AGENT_RUN</span><button type="button" data-copy-target="url-exa" data-status-target="status-url-exa">Copy URL <span aria-hidden="true">⧉</span></button></div>
<pre id="url-exa">https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</pre>
<p id="status-url-exa" class="copy-status url-status" role="status" aria-live="polite"></p>
</div>
</div>
<div class="tab-group connect-tabs" data-tab-group="connect-app">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose your AI app">
<button type="button" class="tab-btn" role="tab" id="tab-connect-claude" aria-selected="true" aria-controls="panel-connect-claude" data-tab-target="panel-connect-claude">Claude (Web / Desktop / Cowork)</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-other" aria-selected="false" aria-controls="panel-connect-other" data-tab-target="panel-connect-other">OpenCode, Command Code, Codex, Claude Code &amp; Cursor</button>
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
<p class="connect-lead">Paste the same Streamable HTTP URLs into MCP settings (or add <strong>Keenable</strong> at <code>https://api.keenable.ai/mcp</code> for 100k free req/mo; use <code>/mcp-public</code> in Codex).</p>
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
<li><strong>ChatGPT Free &amp; Go:</strong> Limited to <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click directory plugins</a> (basic search/fetch only; no Parallel registries or Exa filters; signed-in Exa exposes billable Agent tools).</li>
</ul>
</div>
</div>
</div>
</div><div class="step prompt-step"><div class="step-title"><span class="step-number">02</span><span><h3>Run one verification test</h3><p>Confirm the tool activity pill names your hosted MCP provider—not built-in web search or a silent <code>agent_run</code>.</p></span></div>
<div class="tab-group prompt-tabs" data-tab-group="prompts">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose a verification prompt">
<button type="button" class="tab-btn" role="tab" id="tab-prompt-startups" aria-selected="true" aria-controls="panel-prompt-startups" data-tab-target="panel-prompt-startups">UK startups &amp; YoY growth</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-registry" aria-selected="false" aria-controls="panel-prompt-registry" data-tab-target="panel-prompt-registry">Live public registry</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-audit" aria-selected="false" aria-controls="panel-prompt-audit" data-tab-target="panel-prompt-audit">Audit local MCP configs</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-startups" aria-labelledby="tab-prompt-startups">
<div class="prompt"><div class="prompt-toolbar"><span>STRUCTURED COMPANY MAP · SCOPED EXA MCP (0 AGENT_RUN)</span><button id="copy-prompt-startups" data-copy-target="research-prompt-startups" data-status-target="copy-status-startups" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-startups">${escape(startupsPrompt)}</pre></div>
<p id="copy-status-startups" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-registry" aria-labelledby="tab-prompt-registry" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>LIVE PUBLIC REGISTRY · PARALLEL HOSTED MCP (CLAUDE FREE / MCP APPS)</span><button id="copy-prompt-registry" data-copy-target="research-prompt-registry" data-status-target="copy-status-registry" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-registry">${escape(registryPrompt)}</pre></div>
<p id="copy-status-registry" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-audit" aria-labelledby="tab-prompt-audit" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>READ-ONLY MULTI-HARNESS AUDIT · CODEX / CLAUDE CODE / OPENCODE / DROID</span><button id="copy-prompt-audit" data-copy-target="research-prompt-audit" data-status-target="copy-status-audit" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-audit">${escape(auditPrompt)}</pre></div>
<p id="copy-status-audit" class="copy-status" role="status" aria-live="polite"></p>
</div>
</div>
</div></div><p class="dated-note">${marked.parseInline(setup[1].body.trim().split('\n\n').at(-1).replaceAll('(#what-the-optional-skill-adds)', '(#optional-skill)'))}</p></div></section>
<section class="wrap provider-section" aria-label="Neutral provider overview"><div class="provider-strip provider-strip-compact"><div class="provider-strip-head"><div><span class="eyebrow">FIVE WEB PROVIDERS + X · NEUTRAL BY CAPABILITY</span><p><strong>MCP</strong> lets you plug any provider below into every app you use—covering <strong>Search</strong>, clean <strong>Fetch</strong>, and <a href="${guide}research-prompts/#calibrated-decisions-judgment-over-evidence"><strong>Search-integrated Decisions</strong></a> (Exa) or known-URL yes/no checks (Perplexity).</p></div><a href="${guide}choosing-providers/">Compare all providers →</a></div><div class="provider-grid provider-grid-compact"><div class="provider-card"><strong><a href="${guide}choosing-providers/#exa">Exa</a></strong><p>Semantic discovery, company/people YoY indexes, transcripts, Search-integrated Decisions.</p><span>$10/mo free credits</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#parallel">Parallel</a></strong><p>Clean web &amp; PDF/JS fetch, free public registries, batch enrichment.</p><span>No account</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#keenable">Keenable</a></strong><p>High-recall long-page passages, date &amp; point-in-time index search (<code>query_time</code>).</p><span>100k free/mo</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#octen">Octen</a></strong><p>Multi-angle search, news, business cards &amp; SEC filings, local places, UI design.</p><span>$5 signup balance</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#perplexity">Perplexity</a></strong><p>Fast search, archived URL snapshots (<code>snapshot_as_of</code>), known-URL yes/no scoring.</p><span class="paid-pill">Paid API org</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#optional-authenticated-x-native-evidence">X (Twitter)</a></strong><p>Live posts, threads, X Articles, and saved bookmarks via read-only MCP/<code>xurl</code>.</p><span class="paid-pill">Paid X API</span></div></div></div></section>
<section class="section wrap budget" id="budget"><div><span class="eyebrow">PORTABLE ACROSS BUDGETS &amp; HARNESSES</span><h2>Any AI budget.<br>Same deep search.</h2></div><div><p class="lead">Decouple what you spend on models from the search coverage and datasets you reach—whether you run $0–$10/month open-weight workspaces or multiple frontier subscriptions.</p><div class="prose">${render(sections['Do more with less'])}</div></div></section>
<section class="section wrap skill-section" id="optional-skill"><div><span class="eyebrow">OPTIONAL ROUTING PLAYBOOK (v0.12.15)</span><h2>One research playbook<br>across every harness.</h2><p class="lead">Skip until you use external search regularly—then load one plain-text skill so Claude, Codex, OpenCode, Command Code, Cursor, and Droid follow the same routing and cost gates.</p></div><div class="skill-copy prose">${render(sections['What the optional skill adds'])}</div></section>
</main><footer class="wrap"><div><strong>Separate intelligence & search</strong><p>A practical guide by Yusuf Goolamabbas.</p></div><div><a href="${guide}">Full guide</a><a href="${guide}research-prompts/">28 prompts</a><a href="https://github.com/goolamabbas/separate-intelligence-and-search">GitHub source ↗</a><a href="https://paragraph.com/@yusufg-ai-web3-curated-topics/a-practical-guide-to-choosing-external-research-tools-for-ai-agents">Newsletter intro ↗</a></div></footer><script src="script.js?v=${scriptHash}"></script></body></html>`;
fs.writeFileSync(path.join(out,'index.html'),html);
for (const name of ['style.css','script.js']) fs.copyFileSync(path.join(__dirname,name),path.join(out,name));
for (const asset of ['intelligence-and-search.png','og-card.png']) fs.copyFileSync(path.join(root,'assets',asset),path.join(out,'assets',asset));
console.log('Built _site/ from README.md');

require('./build-guide.cjs');

require('./build-cookbook.cjs');

require('./build-choosing.cjs');

require('./build-connecting.cjs');

require("./build-ultra-case.cjs");

require("./build-clean-energy-case.cjs");

require("./build-retired-pages.cjs");

require("./build-costs.cjs");

require("./external-links.cjs");

require("./site-navigation.cjs");
