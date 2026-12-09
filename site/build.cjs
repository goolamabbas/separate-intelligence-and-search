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
const openingParagraphs=source.split('**[Wire hosted MCP in 5 minutes]')[0].trimEnd().split('\n\n');
const audience=openingParagraphs[1];
const introFraming=openingParagraphs[3];
const prompts=[...setup[1].body.matchAll(/```text\n([\s\S]*?)```/g)].map(m=>m[1].trim());
const startupsPrompt=prompts[0];
const registryPrompt=prompts[1];
const auditPrompt=prompts[2];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="Wire hosted MCP search into Claude, Codex, OpenCode, Command Code, Cursor, or Droid to get past paywalled company data, blocked registries, and weak built-in PDF fetching."><link rel="canonical" href="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:type" content="website"><meta property="og:title" content="Choose Your AI. Choose How It Searches."><meta property="og:description" content="Built-in search stops at paywalled data and blocked registries. Wire hosted MCP search once and carry it across every AI app and budget."><meta property="og:url" content="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:image" content="https://goolamabbas.github.io/separate-intelligence-and-search/assets/og-card.png"><meta property="og:image:alt" content="Choose your AI. Choose how it searches. Separate intelligence and search guide."><meta name="twitter:card" content="summary_large_image"><title>Choose Your AI. Choose How It Searches.</title><link rel="stylesheet" href="style.css?v=${styleHash}"></head>
<body><a class="skip" href="#main">Skip to content</a>

<header class="masthead wrap"><a class="brand" href="#"><span class="brand-mark" aria-hidden="true">↗</span> Separate intelligence & search</a><nav aria-label="Main navigation"><a href="#budget">Any AI budget</a><a href="#optional-skill">Optional skill</a><a href="${guide}">Detailed guide</a></nav></header>
<main id="main">
<section class="hero wrap"><div class="eyebrow"><span></span> FOR RESEARCHERS, BUILDERS &amp; MULTI-HARNESS USERS · BY YUSUF GOOLAMABBAS</div><h1>Choose your AI.<br>Choose <em>how it searches.</em></h1><div class="hero-bottom"><p>${escape(audience)}</p><div class="actions"><a class="button" href="#start">Wire hosted MCP in 5 minutes <span aria-hidden="true">→</span></a><span class="cta-note">Free starter tiers · Claude, Codex, OpenCode, Command Code, Cursor &amp; Droid</span><a class="text-link" href="#idea">See where built-in search hits the wall <span aria-hidden="true">↓</span></a></div></div>
<div class="skip-callout"><strong>When to skip this guide:</strong> On casual everyday shopping (Singapore decaf coffee beans), built-in search in Claude.ai Web and Claude Code already found <strong>9 to 12 of 18+ local roasters</strong> (<a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">baselines</a>). If that is good enough for your work, skip this guide—or use the <a href="${guide}connecting-providers/#start-simple-1-click-directory-connectors">1-click directory path</a>.</div>
</section>
<section class="section wrap idea idea-text" id="idea"><div><span class="eyebrow">WHERE BUILT-IN SEARCH HITS THE WALL · 3 LIVE BENCHMARKS (NOV–DEC 2026)</span><h2>Built-in search stops at paywalled data and blocked registries.<br>It tells you so, then leaves you there.</h2><div class="prose">${render(introFraming)}</div>
<div class="tab-group" data-tab-group="cases">
<div class="tab-bar" role="tablist" aria-label="Choose a benchmark comparison">
<button type="button" class="tab-btn" role="tab" id="tab-case-startups" aria-selected="true" aria-controls="panel-case-startups" data-tab-target="panel-case-startups">Structured company data <span>0/15 → 13/15 YoY</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-registry" aria-selected="false" aria-controls="panel-case-registry" data-tab-target="panel-case-registry">Blocked public registries <span>1/6 → 17/17</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-opencode" aria-selected="false" aria-controls="panel-case-opencode" data-tab-target="panel-case-opencode">Open-weight workspace <span>41 s · 6 turns</span></button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-startups" aria-labelledby="tab-case-startups">
<div class="prose case-lead"><p>Prompt: <strong>15 UK startups (founded 2023+, under 50 employees) building AI for compliance, KYC/AML, or accounting</strong>, with employee count and 1-year headcount growth.</p></div>
<div class="table-scroll" tabindex="0" role="region" aria-label="UK startups four-surface comparison">
<table class="baseline-table">
<thead><tr><th>Surface (8–9 Dec 2026)</th><th>Strict qualifiers</th><th>Verified 1-yr growth</th><th>Runtime &amp; cost</th><th>What happened</th></tr></thead>
<tbody>
<tr><td><strong>Claude.ai Web built-in</strong> (<code>Opus 5.5</code>)</td><td>15 returned <em>(3 missing URLs, 4 missing staff)</em></td><td><strong>0 / 15 tracked</strong> (<code>14/15</code> not found)</td><td>Consumer chat</td><td>Admitted LinkedIn blocks reading and headcount history is paywalled.</td></tr>
<tr><td><strong>Claude Code CLI built-in</strong> (<code>Opus 5.5</code>)</td><td><strong>12 / 15</strong> <em>(3 borderline excluded)</em></td><td><strong>0 / 15</strong> (all <code>not found</code>)</td><td><strong>204.5 s</strong> · 74 turns · <strong>$1.15</strong></td><td>Brute-forced 73 web calls without fabricating growth; hit the same wall.</td></tr>
<tr><td><strong>Claude.ai Web + 1-click Exa</strong> (<code>Opus 5.5</code>)</td><td>15 returned <em>(hit iteration cap)</em></td><td><strong>10 / 15</strong> YoY</td><td>about <strong>195 s</strong> · 60 searches · <strong>$0.50</strong></td><td>Reached growth data, <strong>but</strong> 1-click Exa exposes billable <code>agent_run</code> by default and silently escalated.</td></tr>
<tr class="row-highlight"><td><strong>Scoped Exa Search MCP</strong> <em>(0 <code>agent_run</code>)</em></td><td><strong>15 / 15</strong> E2E Codex <em>(16/20 raw 1-call)</em></td><td><strong>13 / 15</strong> E2E <em>(11/16 YoY + 2 MoM raw)</em></td><td><strong>303.4 s</strong> E2E (18 Search) · <strong>0.82 s</strong> raw 1-call (about $0.007 starter credits)</td><td>Balanced 5/5/5 map with corroborated YoY growth and zero $0.50 Agent escalation.</td></tr>
</tbody>
</table>
</div>
<div class="loss-callout"><span class="loss-label">INDEPENDENT 5-COMPANY SPOT-CHECK</span><p><strong>5 / 5 current headcounts matched public LinkedIn/filings within 0–1 people</strong>—including <a href="https://godiligent.ai/">Diligent</a> (<code>18</code>, <strong>+157.1% YoY</strong> vs. 19 on LinkedIn) and <a href="https://auditbot.co/">AuditBot</a> (<code>10</code>, <strong>+233.3% YoY</strong>, corroborated by UK Companies House FY25 accounts showing 2 staff). Watch for small-base or stealth-exit artifacts: Condukt (<code>25</code> vs. 26 on LinkedIn) shows <code>+2400%</code> YoY from exiting stealth in Nov 2025, not 25× payroll growth.</p></div>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-startups">Run this startup test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">Raw transcripts &amp; 5-company spot-check ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-registry" aria-labelledby="tab-case-registry" hidden>
<div class="prose case-lead"><p>Prompt: <strong>Every Phase 3 interventional Type 2 diabetes trial currently recruiting in India on ClinicalTrials.gov</strong>, with exact count, NCT ID, and sponsor.</p></div>
<div class="table-scroll" tabindex="0" role="region" aria-label="ClinicalTrials.gov four-surface comparison">
<table class="baseline-table">
<thead><tr><th>Surface tested</th><th>Exact count?</th><th>Coverage &amp; runtime</th><th>What happened</th></tr></thead>
<tbody>
<tr><td><strong>ChatGPT Web built-in</strong> (30 Nov)</td><td>No</td><td><strong>3</strong> third-party scraper mirrors</td><td>Admitted built-in fetch could not read filtered results; handed back a raw JSON API URL.</td></tr>
<tr><td><strong>Claude.ai Web built-in</strong> (<code>Opus 5.5</code>, 9 Dec)</td><td>No</td><td><strong>6 / 17</strong> partial · <strong>1 / 6</strong> India recruiting</td><td>Blocked on search page and API; study pages returned empty templates; stale third-party start date.</td></tr>
<tr><td><strong>Claude Code CLI built-in</strong> (<code>Opus 5.5</code>, 8 Dec)</td><td><strong>Yes</strong></td><td><strong>17 / 17</strong> · <strong>6 / 6</strong> India recruiting (<strong>66.1 s · $0.19</strong>)</td><td>Queried the open v2 JSON API directly via <code>WebFetch</code> and flagged 3 fuzzy non-T2D matches.</td></tr>
<tr class="row-highlight"><td><strong>Parallel free custom MCP</strong> (<code>mcp.parallel.ai/mcp</code>)</td><td><strong>Yes</strong></td><td><strong>17 / 17</strong> in <strong>1 call ($0, about 1–2 s)</strong></td><td>Works directly inside <strong>Claude.ai Web (including Claude Free)</strong> and $0–$10/mo apps; also covers PubMed, bioRxiv, ChEMBL, Medicare, and NPI.</td></tr>
</tbody>
</table>
</div>
<div class="loss-callout"><span class="loss-label">HONEST SURFACE SPLIT</span><p><strong>Frontier coding agents can hit open JSON APIs directly</strong> (Claude Code solved this in 66 s), while <strong>both ChatGPT Web and Claude.ai Web were blocked</strong>. Parallel’s free hosted MCP gives consumer chat UIs (including Claude Free) and open-weight workspaces direct 1-call registry access.</p></div>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-registry">Run this registry test ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">30 Nov summary ↗</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-opencode" aria-labelledby="tab-case-opencode" hidden>
<div class="prose case-lead"><p>Prompt: <strong>3-part Singapore &amp; India clean-energy brief</strong> (LTA &amp; MNRE PDFs, 3 practitioner podcast quotes, 10 startups with YoY growth) held constant on <strong><code>DeepSeek-V4.1-Flash</code></strong> in <strong>OpenCode v2.4.5</strong> (9 Dec 2026).</p></div>
<div class="table-scroll" tabindex="0" role="region" aria-label="OpenCode A/B/C/D four-arm comparison">
<table class="baseline-table">
<thead><tr><th>Arm (9 Dec 2026)</th><th>Wall time</th><th>Turns / calls</th><th>Fetch errors</th><th>Model cost</th><th>Startup YoY</th></tr></thead>
<tbody>
<tr><td><strong>Arm A:</strong> Bare model</td><td>25 s</td><td>4 / 0</td><td>N/A</td><td>$0.0042</td><td>0 / 10 (stale policy)</td></tr>
<tr><td><strong>Arm B:</strong> OpenCode native Parallel + <code>webfetch</code></td><td>106 s</td><td>15 / 40</td><td><strong>2 / 8</strong> (404 + 0-char shell)</td><td>$0.0325</td><td>3 / 10</td></tr>
<tr><td><strong>Arm C:</strong> OpenCode native Exa + <code>webfetch</code></td><td>104 s</td><td>19 / 32</td><td><strong>3 / 8</strong> (403 portal, PDF error, 0-char)</td><td>$0.0240</td><td>9 / 10</td></tr>
<tr class="row-highlight"><td><strong>Arm D:</strong> Parallel + Scoped Exa MCP + <code>v0.12.15</code></td><td><strong>41 s</strong></td><td><strong>6 / 10</strong></td><td><strong>0 / 4</strong> (MNRE PDF + portal in 1 batch)</td><td><strong>$0.0100</strong></td><td><strong>10 / 10</strong></td></tr>
</tbody>
</table>
</div>
<div class="loss-callout"><span class="loss-label">WHY BUNDLED SEARCH STILL UNDERPERFORMS MCP</span><p>Even when OpenCode bundles Parallel or Exa natively, its local <code>webfetch</code> fails on government PDFs and JS portals (<code>403</code>, <code>Unsupported application/pdf</code>, silent <code>0</code>-char shells). Wiring the same providers over MCP + <code>v0.12.15</code> cut wall time <strong>2.5×</strong>, turns <strong>60–68%</strong>, cache-read tokens <strong>83–85%</strong>, and model cost to <strong>$0.010</strong>.</p></div>
<p class="case-try"><a href="${guide}clean-energy-case-study/">Read the full A/B/C/D case study →</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec v0.12.15 logs ↗</a></p>
</div>
</div>
</div></section>
<section class="start-band" id="start"><div class="wrap"><span class="eyebrow">5-MINUTE MCP SETUP</span><div class="section-heading"><h2>Wire hosted MCP directly.<br>Run one verification test.</h2><p>Skip stripped 1-click directory plugins when you want live registries, calibrated decisions, Exa filters, or control over billable Agent runs.</p></div><div class="steps"><div class="step connect-step"><div class="step-title"><span class="step-number">01</span><span><h3>Connect hosted MCP URLs (5 minutes)</h3><p>Paste the scoped remote URL once—no local server to run, and the same endpoints work across every MCP-capable app.</p></span></div>
<div class="tab-group connect-tabs" data-tab-group="connect-app">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose your AI app">
<button type="button" class="tab-btn" role="tab" id="tab-connect-claude" aria-selected="true" aria-controls="panel-connect-claude" data-tab-target="panel-connect-claude">Claude (Web / Desktop / Cowork)</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-other" aria-selected="false" aria-controls="panel-connect-other" data-tab-target="panel-connect-other">OpenCode, Command Code, Codex, Claude Code &amp; Cursor</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-chatgpt" aria-selected="false" aria-controls="panel-connect-chatgpt" data-tab-target="panel-connect-chatgpt">ChatGPT (Web &amp; Desktop)</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-claude" aria-labelledby="tab-connect-claude">
<div class="step-body prose">
<p class="connect-lead"><strong>Claude (Web, Desktop, Cowork — including Free):</strong> Go to <strong>Customize → Connectors → Add custom connector</strong> and paste a hosted MCP URL:</p>
<ul>
<li><strong>Parallel (no account):</strong> <code>https://mcp.parallel.ai/mcp</code> — web search, clean PDF/JS fetch, free public registries (ClinicalTrials.gov, PubMed), and standalone <code>web_decisions</code>.</li>
<li><strong>Scoped Exa (keyless, or append <code>&amp;login</code> for $10/mo free credits):</strong> <code>https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</code> — company/people/transcript indexes, domain/date filters, and Exa Decisions at $0 extra Search fee, <strong>excluding</strong> billable <code>agent_tools</code>.</li>
<li><strong>Claude Free 1-slot guidance:</strong> Claude Free allows <strong>one</strong> custom remote MCP connector. Spend it on <strong>Parallel</strong> for blocked registries, PDFs, and standalone <code>web_decisions</code>—or on <strong>Scoped Exa</strong> for company/headcount maps and filtered Decisions.</li>
<li><strong>Why skip 1-click directory connectors here:</strong> Parallel’s directory connector omits registries and <code>web_decisions</code>; Exa’s signed-in directory connector omits <code>web_search_advanced_exa</code> and silently escalated our 9 Dec UK startup test to a <strong>$0.50</strong> <code>high</code>-effort <code>agent_run</code>.</li>
</ul>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-other" aria-labelledby="tab-connect-other" hidden>
<div class="step-body prose">
<p class="connect-lead"><strong>OpenCode, Command Code, Codex, Claude Code, Cursor, Grok Build, Droid, or any MCP client:</strong> Add these Streamable HTTP endpoints directly:</p>
<ul>
<li><strong>Parallel (no account):</strong> <code>https://mcp.parallel.ai/mcp</code> — web search, clean PDF/JS fetch, free registries, standalone <code>web_decisions</code>.</li>
<li><strong>Scoped Exa (keyless or <code>&amp;login</code> for $10/mo free credits):</strong> <code>https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</code> — filters, company/people/transcript indexes, and Exa Decisions without surprise Agent runs (add <code>,agent_tools&amp;login</code> only if you want Agent).</li>
<li><strong>Keenable (100k free req/mo, no card):</strong> <code>https://api.keenable.ai/mcp</code> (use <code>/mcp-public</code> for keyless Codex/Antigravity; public topics unless your org has zero data retention).</li>
<li><strong>Codex &amp; ChatGPT Desktop Work tab:</strong> Prefer <code>bearer_token_env_var</code> over <code>env_http_headers</code> in <code>~/.codex/config.toml</code> so OAuth keychain fallback does not break Bearer auth.</li>
</ul>
<p class="connect-more">CLI one-liners for Claude Code, Command Code, OpenCode, Octen, Perplexity, and X live in the <a href="${guide}connecting-providers/">full connection guide →</a></p>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-chatgpt" aria-labelledby="tab-connect-chatgpt" hidden>
<div class="step-body prose">
<p class="connect-lead"><strong>ChatGPT (Web &amp; Desktop):</strong> Custom remote MCP URLs on ChatGPT Web require a <strong>paid plan</strong>; ChatGPT Desktop’s <strong>Work</strong> tab reads local <code>~/.codex/config.toml</code>.</p>
<ul>
<li><strong>Paid ChatGPT Web / Desktop Work tab:</strong> Add <code>https://mcp.parallel.ai/mcp</code> or scoped Exa (<code>https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</code>) under a distinct name (such as <code>Exa Advanced</code>) and invoke with <code>@</code> in a fresh chat.</li>
<li><strong>ChatGPT Free &amp; Go:</strong> 1-click directory plugins (<a href="https://chatgpt.com/plugins/exa?open_in_app">Exa</a>, <a href="https://openai.com/business/plugins/parallel-search/">Parallel</a>, Keenable) are the only route—enough for basic search and fetch, while omitting Parallel registries, calibrated decisions, and Exa’s advanced filters (and exposing billable Exa Agent once signed in).</li>
</ul>
</div>
</div>
</div>
<p class="privacy-note"><strong>Privacy boundary:</strong> This site is static documentation—nothing you search passes through it. Connected providers receive only the search terms or URLs your assistant sends; start with public topics on free tiers.</p>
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
<section class="wrap provider-section" aria-label="Neutral provider overview"><div class="provider-strip provider-strip-compact"><div class="provider-strip-head"><div><span class="eyebrow">FIVE WEB PROVIDERS + X · NEUTRAL BY CAPABILITY</span><p><strong>MCP</strong> (Model Context Protocol) lets you plug any provider below into every app you use—covering <strong>Search</strong>, clean <strong>Fetch</strong>, and <a href="${guide}research-prompts/#calibrated-decisions-judgment-over-evidence"><strong>Calibrated Decisions</strong></a> (<em>“Is EU ETIAS live today?”</em> → <code>0.18</code>).</p></div><a href="${guide}choosing-providers/">Compare all providers →</a></div><div class="provider-grid provider-grid-compact"><div class="provider-card"><strong><a href="${guide}choosing-providers/#exa">Exa</a></strong><p>Semantic discovery, company/people YoY indexes, transcripts, Search-integrated Decisions.</p><span>$10/mo free credits</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#parallel">Parallel</a></strong><p>Clean web &amp; PDF/JS fetch, free registries, standalone Decisions, batch jobs.</p><span>No account</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#keenable">Keenable</a></strong><p>High-recall long-page passages, date &amp; point-in-time index search (<code>query_time</code>).</p><span>100k free/mo</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#octen">Octen</a></strong><p>Multi-angle search, news, business cards &amp; SEC filings, local places, UI design.</p><span>$5 signup balance</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#perplexity">Perplexity</a></strong><p>Fast search, archived URL snapshots (<code>snapshot_as_of</code>), URL yes/no scoring.</p><span class="paid-pill">Paid API org</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#optional-authenticated-x-native-evidence">X (Twitter)</a></strong><p>Live posts, threads, X Articles, and your saved bookmarks via read-only MCP/<code>xurl</code>.</p><span class="paid-pill">Paid X API</span></div></div></div></section>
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
