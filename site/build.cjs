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
const openingParagraphs=source.split('## What external search unlocks')[0].trimEnd().split('\n\n');
const audience=openingParagraphs[1];
const introFraming=openingParagraphs[3];
const prompts=[...setup[1].body.matchAll(/```text\n([\s\S]*?)```/g)].map(m=>m[1].trim());
const startupsPrompt=prompts[0];
const registryPrompt=prompts[1];
const auditPrompt=prompts[2];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="Built-in search handles quick lookups, then stalls on real research. Wire hosted MCP search once and carry deeper search, clean PDF reads, and specialized databases across Claude, Codex, OpenCode, Command Code, Cursor, Grok Build, and Droid."><link rel="canonical" href="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:type" content="website"><meta property="og:title" content="Keep Your AI. Upgrade How It Searches."><meta property="og:description" content="Built-in search handles quick lookups, then stalls on real research. Wire hosted MCP search once and carry deeper search, clean page reads, and specialized databases across every AI app and budget."><meta property="og:url" content="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:image" content="https://goolamabbas.github.io/separate-intelligence-and-search/assets/og-card.png"><meta property="og:image:alt" content="Keep your AI. Upgrade how it searches. Separate intelligence and search guide."><meta name="twitter:card" content="summary_large_image"><title>Keep Your AI. Upgrade How It Searches.</title><link rel="stylesheet" href="style.css?v=${styleHash}"></head>
<body><a class="skip" href="#main">Skip to content</a>

<header class="masthead wrap"><a class="brand" href="#"><span class="brand-mark" aria-hidden="true">↗</span> Separate intelligence & search</a><nav aria-label="Main navigation"><a href="#budget">Any AI budget</a><a href="#optional-skill">Optional skill</a><a href="${guide}">Detailed guide</a></nav></header>
<main id="main">
<section class="hero wrap"><div class="eyebrow"><span></span> FOR RESEARCHERS, BUILDERS &amp; POWER USERS · BY YUSUF GOOLAMABBAS</div><h1>Keep your AI.<br>Upgrade <em>how it searches.</em></h1><div class="hero-bottom"><p>${escape(audience)}</p><div class="actions"><a class="button" href="#start">Wire hosted MCP in 5 minutes <span aria-hidden="true">→</span></a><span class="cta-note">Free starter tiers · Works across every MCP app</span><a class="text-link" href="#idea">See what external search unlocks <span aria-hidden="true">↓</span></a></div></div>
<div class="skip-callout"><strong>When to skip this guide:</strong> Quick everyday lookups (like finding local coffee roasters)? Built-in Claude search already found <strong>9–12 of 18+</strong> on a local shopping test (<a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">baselines</a>). If that covers your work, skip this guide—or use <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click connectors</a>.</div>
</section>
<section class="section wrap idea idea-text" id="idea"><div><span class="eyebrow">WHAT EXTERNAL SEARCH UNLOCKS</span><h2>Built-in search handles quick lookups.<br>It hits a wall on real research.</h2><div class="prose">${render(introFraming)}</div>
<div class="question-grid" aria-label="Four classes of research questions unlocked by hosted MCP search">
<div class="question-card"><strong>Filtered market &amp; entity screening</strong><p>Find companies, people, or filings matching multiple criteria (size, date, growth, niche) instead of top blog lists.</p></div>
<div class="question-card"><strong>Exact counts from official databases</strong><p>Query clinical registries, scientific papers, SEC filings, and local places directly instead of scraping mirrors.</p></div>
<div class="question-card"><strong>Hard-to-read primary sources</strong><p>Extract clean text from official PDFs, JS-heavy portals, long specifications, and podcast transcripts.</p></div>
<div class="question-card"><strong>Date-bounded &amp; confidence-scored checks</strong><p>Search strict time windows, inspect archived pages, or score candidates with calibrated probabilities.</p></div>
</div>
<p class="tab-intro"><strong>Three live examples</strong> comparing built-in search against hosted MCP:</p>
<div class="tab-group" data-tab-group="cases">
<div class="tab-bar" role="tablist" aria-label="Choose a live research example">
<button type="button" class="tab-btn" role="tab" id="tab-case-startups" aria-selected="true" aria-controls="panel-case-startups" data-tab-target="panel-case-startups">Company screening <span>0/15 → 12/15 growth</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-registry" aria-selected="false" aria-controls="panel-case-registry" data-tab-target="panel-case-registry">Official databases <span>6/17 → 17/17 live</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-opencode" aria-selected="false" aria-controls="panel-case-opencode" data-tab-target="panel-case-opencode">Multi-source brief <span>0 fetch errors · 41 s</span></button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-startups" aria-labelledby="tab-case-startups">
<div class="prose case-lead"><p><strong>15 UK AI startups</strong> (founded 2023+, under 50 staff) in compliance, KYC/AML, or accounting, with 1-year headcount growth.</p></div>
<div class="compare-grid" aria-label="UK startups built-in vs hosted MCP comparison">
<div class="compare-card compare-baseline"><span class="compare-label">BUILT-IN SEARCH · CLAUDE WEB &amp; CLAUDE CODE</span><h3>0 / 15 tracked growth · hit the LinkedIn paywall</h3><ul><li><strong>Claude.ai Web (<code>Opus 5.5</code>):</strong> Returned <code>14/15</code> <code>not found</code> (<code>0/15</code> tracked), admitting LinkedIn blocks reading and growth history is paywalled.</li><li><strong>Claude Code (<code>Opus 5.5</code>):</strong> Spent <strong>74 turns, 73 tool calls (55 fetches), and $1.15</strong>—still <strong>0 / 15</strong> YoY growth.</li><li><strong>1-click Exa trap:</strong> Signed-in 1-click Exa in Claude Web reached growth (<code>10/15</code>) but silently fired a <strong>$0.50 Agent run</strong> (60 searches, charged against Exa credits/usage).</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">CODEX + SCOPED EXA MCP + SKILL · SEARCH ONLY</span><h3>15 / 15 strict matches · 12 / 15 YoY (+1 estimate)</h3><ul><li><strong>Direct company index:</strong> End-to-end Codex + scoped Exa Search + skill delivered 15 strict matches and <strong>12 / 15</strong> direct YoY figures (+1 undated estimate) in <strong>303 s / 18 Search calls</strong>, with zero Agent runs. <em>(1 raw <code>web_search_exa</code> call with no skill took <strong>0.82 s</strong> for 16/20 qualifiers, 11/16 YoY.)</em></li><li><strong>Spot-check:</strong> 5/5 headcounts matched LinkedIn within 1 person; growth held for <strong>4 / 5</strong> (<a href="https://godiligent.ai/">Diligent</a> <strong>+157%</strong>, <a href="https://auditbot.co/">AuditBot</a> <strong>+233%</strong> backed by UK Companies House; one <code>+2400%</code> stealth-exit artifact).</li><li><strong>Runs inside starter credits:</strong> Ordinary Search uses Exa’s free <strong>$10/month</strong> credits.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Note:</strong> Exa growth figures are LinkedIn-derived estimates (tiny or post-stealth teams can show inflated percentages), and the end-to-end Codex arm also had the routing skill and local memory loaded. Full 4-arm details, 2 transcripts, and 1-click Exa export live in the <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">8–9 Dec verification summary ↗</a>.</p>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-startups">Run this startup test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">Verification summary &amp; spot-check ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-registry" aria-labelledby="tab-case-registry" hidden>
<div class="prose case-lead"><p><strong>Every Phase 3 Type 2 diabetes trial</strong> currently recruiting in India on ClinicalTrials.gov, with exact count and NCT IDs.</p></div>
<div class="compare-grid" aria-label="ClinicalTrials.gov consumer chat vs hosted MCP comparison">
<div class="compare-card compare-baseline"><span class="compare-label">CONSUMER CHAT BUILT-IN · CHATGPT &amp; CLAUDE WEB</span><h3>Blocked on search &amp; API · no exact count</h3><ul><li><strong>ChatGPT Web (30 Nov):</strong> Returned only <strong>3 partial matches</strong> from third-party mirrors and handed back a raw API URL to count by hand.</li><li><strong>Claude.ai Web (<code>Opus 5.5</code>, 9 Dec):</strong> Blocked on search and API; returned <strong>6 / 17</strong> study-level matches and confirmed only <strong>1 / 6</strong> active India sites.</li><li><strong>Honest exception:</strong> <strong>Claude Code CLI</strong> <em>did</em> reach the open v2 JSON API directly (<strong>17/17</strong> in 66 s)—consumer web chats hit the block.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL HOSTED MCP · FREE, NO ACCOUNT</span><h3>17 / 17 live records · 1 call ($0)</h3><ul><li><strong>Direct registry query:</strong> Matched the live ClinicalTrials.gov API <strong>100%</strong> (<code>17/17</code> study-level, <code>5/5</code> active India on 30 Nov) in one free call with official NCT IDs and links.</li><li><strong>Any custom-MCP client:</strong> Tested in Factory Droid (30 Nov); paste <code>https://mcp.parallel.ai/mcp</code> into any app with a custom MCP slot, including Claude Free—1-click directory plugins omit registries.</li><li><strong>Same free access covers:</strong> PubMed, bioRxiv, ChEMBL, Medicare, and the US NPI Registry.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Evidence:</strong> Ground truth had 5 active India sites on 30 Nov (Parallel test) and 6 on 8–9 Dec (Claude tests). See <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">30 Nov summary ↗</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a>.</p>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-registry">Run this registry test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-opencode" aria-labelledby="tab-case-opencode" hidden>
<div class="prose case-lead"><p><strong>3-part clean-energy brief</strong> (LTA &amp; MNRE PDFs, 3 practitioner quotes, 10 startups) held constant on <strong><code>DeepSeek-V4.1-Flash</code></strong> in OpenCode.</p></div>
<div class="compare-grid" aria-label="OpenCode native search vs MCP + skill comparison">
<div class="compare-card compare-baseline"><span class="compare-label">OPENCODE NATIVE SEARCH + WEBFETCH · 9 DEC</span><h3>104–106 s · 15–19 turns · failed PDFs &amp; portals</h3><ul><li><strong>Broken official fetches:</strong> Local <code>webfetch</code> failed <strong>2–3 of 8 URLs</strong> (Arm B: <code>404</code> + silent <code>0</code>-char shell; Arm C: <code>403</code> on India’s solar portal, PDF error on MNRE’s guidelines, <code>0</code>-char shell).</li><li><strong>More turns, higher spend:</strong> Used <strong>32–40 calls</strong> (<code>$0.024–$0.033</code>) and pulled all 3 quotes from one show (<em>Volts</em>).</li><li><strong>Uneven startup growth:</strong> Returned <strong>3 / 10</strong> YoY growth on native Parallel and <strong>9 / 10</strong> on native Exa.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL + SCOPED EXA MCP + v0.12.15 SKILL · 9 DEC</span><h3>Read the PDF &amp; portal native fetch couldn’t · 41 s</h3><ul><li><strong>Clean PDF &amp; JS extraction:</strong> Read live LTA pages, India’s solar portal, and the official MNRE PDF in <strong>1 batched fetch</strong> with <strong>0 fetch errors</strong> across 4 fetch calls (one stale cached page caught &amp; cross-checked).</li><li><strong>Faster &amp; leaner:</strong> Finished in <strong>6 turns / 10 calls ($0.010)</strong>—<strong>83–85% fewer cache tokens</strong> than native search.</li><li><strong>Complete evidence:</strong> Pulled <strong>3 quotes across 2 shows</strong> (vs. 1 show on native) and <strong>10 / 10</strong> startups with tracked YoY growth.</li></ul></div>
</div>
<p class="compare-note-line"><strong>Honest limit:</strong> Single run per arm, with the optional skill loaded; the same-day pre-fix <code>v0.12.14</code> run took 116 s and 3/10 YoY before an 18-word routing fix. Full tables and memos live in the <a href="${guide}clean-energy-case-study/">A/B/C/D case study →</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec memos &amp; summary ↗</a>.</p>
<p class="case-try"><a href="${guide}clean-energy-case-study/">Read the full A/B/C/D case study →</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec memos &amp; summary ↗</a></p>
</div>
</div>
</div></section>
<section class="start-band" id="start"><div class="wrap"><span class="eyebrow">5-MINUTE MCP SETUP</span><div class="section-heading"><h2>Wire hosted MCP directly.<br>Run one verification test.</h2><p>Copy a hosted URL once—skip stripped 1-click directory plugins that hide advanced filters and databases, or silently trigger paid research runs.</p></div><div class="steps"><div class="step connect-step"><div class="step-title"><span class="step-number">01</span><span><h3>Copy a starter hosted MCP URL &amp; add it to your app</h3><p>No local server to run. These two starter URLs cover the research classes above across Claude, Codex, OpenCode, Command Code, Cursor, Grok Build, and Droid.</p></span></div>
<div class="url-grid">
<div class="url-card">
<div class="url-head"><span>PARALLEL · NO ACCOUNT · CLEAN PAGE/PDF READS &amp; DATABASES</span><button type="button" data-copy-target="url-parallel" data-status-target="status-url-parallel">Copy URL <span aria-hidden="true">⧉</span></button></div>
<pre id="url-parallel">https://mcp.parallel.ai/mcp</pre>
<p id="status-url-parallel" class="copy-status url-status" role="status" aria-live="polite"></p>
</div>
<div class="url-card">
<div class="url-head"><span>SCOPED EXA · FILTERS &amp; CONFIDENCE SCORING (NO PAID AGENT RUNS)</span><button type="button" data-copy-target="url-exa" data-status-target="status-url-exa">Copy URL <span aria-hidden="true">⧉</span></button></div>
<pre id="url-exa">https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</pre>
<p id="status-url-exa" class="copy-status url-status" role="status" aria-live="polite"></p>
</div>
</div>
<p class="url-more-line">Want point-in-time search (Keenable), SEC filings/places/UI design (Octen), archived snapshots (Perplexity), or X? <a href="${guide}connecting-providers/#choose-an-access-route">See all 5 hosted MCP URLs →</a></p>
<div class="tab-group connect-tabs" data-tab-group="connect-app">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose your AI app">
<button type="button" class="tab-btn" role="tab" id="tab-connect-claude" aria-selected="true" aria-controls="panel-connect-claude" data-tab-target="panel-connect-claude">Claude (Web / Desktop / Cowork)</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-other" aria-selected="false" aria-controls="panel-connect-other" data-tab-target="panel-connect-other">OpenCode, Command Code, Codex, Claude Code, Cursor, Grok Build &amp; Droid</button>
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
<p class="connect-lead">Paste the same Streamable HTTP URLs into MCP settings (or add <strong>Keenable</strong> at <code>https://api.keenable.ai/mcp</code> for 100k req/mo with a free account; use <code>/mcp-public</code> in Codex).</p>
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
</div><div class="step prompt-step"><div class="step-title"><span class="step-number">02</span><span><h3>Run one verification test</h3><p>Confirm the tool activity indicator names your connected search provider—not built-in web search or an unexpected paid agent run.</p></span></div>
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
<section class="wrap provider-section" aria-label="Neutral provider overview"><div class="provider-strip provider-strip-compact"><div class="provider-strip-head"><div><span class="eyebrow">FIVE WEB PROVIDERS + X · NEUTRAL BY CAPABILITY</span><p><strong>MCP</strong> lets you plug any provider below into every app you use—covering <strong>Search</strong>, clean <strong>Fetch</strong>, and <a href="${guide}research-prompts/#calibrated-decisions-judgment-over-evidence"><strong>Calibrated Decisions</strong></a>. <em>Benchmarks above test Exa and Parallel; the others are documented from official docs and live checks.</em></p></div><a href="${guide}choosing-providers/">Compare all providers →</a></div><div class="provider-grid provider-grid-compact"><div class="provider-card"><strong><a href="${guide}choosing-providers/#exa">Exa</a></strong><p>Semantic discovery, company/people YoY indexes, transcripts, Search-integrated Decisions.</p><span>$10/mo free credits</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#parallel">Parallel</a></strong><p>Clean web &amp; PDF/JS fetch, free public registries, batch enrichment.</p><span>No account</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#keenable">Keenable</a></strong><p>High-recall long-page passages, date &amp; point-in-time index search (<code>query_time</code>).</p><span>100k free/mo</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#octen">Octen</a></strong><p>Multi-angle search, news, business cards &amp; SEC filings, local places, UI design.</p><span>$5 signup balance</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#perplexity">Perplexity</a></strong><p>Fast search, archived URL snapshots (<code>snapshot_as_of</code>), known-URL yes/no scoring.</p><span class="paid-pill">Paid API org</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#optional-authenticated-x-native-evidence">X (Twitter)</a></strong><p>Live posts, threads, X Articles, and saved bookmarks via read-only MCP/<code>xurl</code>.</p><span class="paid-pill">Paid X API</span></div></div></div></section>
<section class="section wrap budget" id="budget"><div><span class="eyebrow">PORTABLE ACROSS BUDGETS &amp; HARNESSES</span><h2>Any AI budget.<br>Same deep search.</h2></div><div><p class="lead">Decouple what you spend on models from the search coverage and datasets you reach—whether you run $0–$10/month open-weight workspaces or multiple frontier subscriptions.</p><div class="prose">${render(sections['Do more with less'])}</div></div></section>
<section class="section wrap skill-section" id="optional-skill"><div><span class="eyebrow">OPTIONAL ROUTING PLAYBOOK (v0.12.15)</span><h2>One research playbook<br>across every harness.</h2><p class="lead">Skip until you use external search regularly—then load one plain-text skill so Claude, Codex, OpenCode, Command Code, Cursor, Grok Build, and Droid follow the same routing and cost gates.</p></div><div class="skill-copy prose">${render(sections['What the optional skill adds'])}</div></section>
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
