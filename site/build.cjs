// Build the public introduction from the repository README.
// Usage: npm run build
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const {marked}=require('marked');
const hashFile=name=>crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,name))).digest('hex').slice(0,8);
const styleHash=hashFile('style.css');
const scriptHash=hashFile('script.js');
const root=path.resolve(__dirname,'..');const source=fs.readFileSync(path.join(root,'README.md'),'utf8');
const guide='https://goolamabbas.github.io/separate-intelligence-and-search/guide/';
const skill='https://github.com/goolamabbas/multi-provider-research';
const out=path.join(root,'_site');
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(path.join(out,'assets'),{recursive:true});
const sections={};for(const part of source.split(/^## /m).slice(1)){const [title,...body]=part.split('\n');sections[title]=body.join('\n').trim();}
const render=s=>marked.parse(s.replaceAll('(#start-with-a-question-and-one-provider)', '(#start)').replaceAll('(#see-the-approach-in-practice)', '(#worked-example-title)').replaceAll('(docs/README.md)',`(${guide})`).replaceAll('(assets/','(assets/'));
const setup=sections['Start with a question and one provider'].split(/^### /m).slice(1).map(x=>{const [title,...body]=x.split('\n');return {title,body:body.join('\n')}});
const openingParagraphs=source.split('**[Connect a free search provider]')[0].trimEnd().split('\n\n');
const audience=openingParagraphs[1];
const introFraming=openingParagraphs[2];
const shoppingQuestion=openingParagraphs[3];
const introCaveat=openingParagraphs.at(-1);
const prompts=[...setup[1].body.matchAll(/```text\n([\s\S]*?)```/g)].map(m=>m[1].trim());
const shoppingPrompt=prompts[0];
const salesPrompt=prompts[1];
const registryPrompt=prompts[2];
const customPrompt=prompts[3];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const html=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="description" content="Choose your AI assistant and its search tools separately. Keep the AI you like and connect a dedicated search provider for free when you need wider coverage or structured data."><link rel="canonical" href="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:type" content="website"><meta property="og:title" content="Choose Your AI. Choose How It Searches."><meta property="og:description" content="Your AI subscription pays for intelligence first and bundles search as an add-on. Keep the assistant you like and connect a dedicated search provider for free."><meta property="og:url" content="https://goolamabbas.github.io/separate-intelligence-and-search/"><meta property="og:image" content="https://goolamabbas.github.io/separate-intelligence-and-search/assets/og-card.png"><meta property="og:image:alt" content="Choose your AI. Choose how it searches. Separate intelligence and search guide."><meta name="twitter:card" content="summary_large_image"><title>Choose Your AI. Choose How It Searches.</title><link rel="stylesheet" href="style.css?v=${styleHash}"></head>
<body><a class="skip" href="#main">Skip to content</a>

<header class="masthead wrap"><a class="brand" href="#"><span class="brand-mark" aria-hidden="true">↗</span> Separate intelligence & search</a><nav aria-label="Main navigation"><a href="#budget">Any AI budget</a><a href="#optional-skill">Optional skill</a><a href="${guide}">Detailed guide</a></nav></header>
<main id="main">
<section class="hero wrap"><div class="eyebrow"><span></span> A practical guide by Yusuf Goolamabbas</div><h1>Choose your AI.<br>Choose <em>how it searches.</em></h1><div class="hero-bottom"><p>${escape(audience)}</p><div class="actions"><a class="button" href="#start">Connect a free search tool <span aria-hidden="true">→</span></a><span class="cta-note">Free to try · No credit card · 30-second setup</span><a class="text-link" href="#idea">See why “good enough” misses half the answer <span aria-hidden="true">↓</span></a></div></div>
</section>
<section class="section wrap idea idea-text" id="idea"><div><span class="eyebrow">WHY “GOOD ENOUGH” ISN’T GOOD ENOUGH · 3 LIVE TESTS</span><h2>Built-in search sounds confident<br>while silently missing half the list.</h2><div class="prose">${render(introFraming)}</div>
<div class="tab-group" data-tab-group="cases">
<div class="tab-bar" role="tablist" aria-label="Choose a side-by-side comparison">
<button type="button" class="tab-btn" role="tab" id="tab-case-shopping" aria-selected="true" aria-controls="panel-case-shopping" data-tab-target="panel-case-shopping">Everyday shopping <span>6 → 15</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-sales" aria-selected="false" aria-controls="panel-case-sales" data-tab-target="panel-case-sales">Sales &amp; ICP list <span>12 → 25</span></button>
<button type="button" class="tab-btn" role="tab" id="tab-case-registry" aria-selected="false" aria-controls="panel-case-registry" data-tab-target="panel-case-registry">Live public registry <span>3 → 5 recruiting</span></button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-shopping" aria-labelledby="tab-case-shopping">
<div class="prose case-lead">${render(shoppingQuestion)}</div>
<div class="compare-grid" aria-label="Side-by-side comparison on Singapore decaf coffee roasters">
<div class="compare-card compare-baseline"><span class="compare-label">CHATGPT BUILT-IN SEARCH ONLY · 30 NOV 2026</span><h3>6 local roasters (standard bags) · 0 Swiss Water</h3><ul><li>Verified <strong>6 local roasters</strong> in 150g–250g bags, plus <strong>Bacha</strong>’s 11 100g sachets (<strong>7 roasters / 17 coffees</strong>).</li><li>Headlined <strong>Cafe Specialists</strong> at stale <strong>S$12.90</strong> (live: <strong>S$14.00</strong>, method <code>Not stated</code>).</li><li>Declined <strong>3</strong> (Cowpresso, Sarnies, PPP Coffee) and completely missed <strong>6 others</strong>.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL + EXA + KEENABLE · FREE GENERAL SEARCH</span><h3>15 local roasters (2.5× list) · includes Swiss Water</h3><ul><li>Verified <strong>15 local roasters (16 coffees)</strong> in 150g–250g bags—every one ChatGPT verified <strong>plus 9 more</strong>.</li><li>Found a lower entry bag (<a href="https://www.parchmen.co/products/decaf-colombia-excelso">Parchmen &amp; Co</a> S$12/150g) and Singapore’s only verified Swiss Water pick (<a href="https://cowpressocoffee.sg/products/decaf-colombia-maragogipe">Cowpresso</a> S$18/250g).</li><li><strong>Plain general web search:</strong> across our combined log, Exa appeared on 14 of 15 roasters, Parallel 11, and Keenable 3 (appearance counts in one run, not a head-to-head test).</li></ul></div>
</div>
<div class="loss-callout"><span class="loss-label">WHAT BUILT-IN SEARCH QUIETLY MISSED</span><p><strong>60% of the local standard-bag market (9 of 15 roasters) stayed invisible</strong>, including the lowest entry bag (S$12/150g) and Singapore’s only verified Swiss Water decaf.</p></div>
<div class="prose compare-note">${render(introCaveat)}</div>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-shopping">Try this shopping test right now ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30">Prompt &amp; verification summary ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-sales" aria-labelledby="tab-case-sales" hidden>
<div class="prose case-lead"><p>We asked for <strong>15 UK startups (founded 2023+, under 50 employees) building AI for compliance, KYC/AML, or accounting</strong>, with employee count and 1-year headcount growth.</p></div>
<div class="compare-grid" aria-label="Side-by-side comparison on UK AI compliance and accounting startups">
<div class="compare-card compare-baseline"><span class="compare-label">CLAUDE CODE BUILT-IN (OPUS 5.5) · 8 DEC 2026</span><h3>12 strict qualifiers · 0/15 YoY growth</h3><ul><li>Spent <strong>74 turns, 73 calls, 204.5 s, and $1.15</strong> to return 15 startups (<strong>12 strict qualifiers</strong>; 3 judgement calls/excluded).</li><li>Returned <strong><code>not found</code> on 15 of 15</strong> for 1-year headcount growth.</li><li>On <a href="https://godiligent.ai/">Diligent</a> (1 of 3 overlaps): stale <strong>10 employees</strong> (YC) and <strong><code>not found</code></strong> for growth.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">EXA COMPANY SEARCH · 1 FREE CALL · 0.82 S</span><h3>16 strict qualifiers (13 new · 25 total) · 11/16 YoY</h3><ul><li>Returned <strong>16 strict qualifiers</strong> in <strong>0.82 s</strong> (4 borderline/down excluded; 19/20 live HTTP 200)—<strong>13 new</strong> startups, expanding the shortlist <strong>12 → 25</strong>.</li><li>Tracked growth on <strong>13 of 16</strong> strict qualifiers (<strong>11</strong> with 1-year YoY growth plus <strong>2</strong> with monthly growth).</li><li>On <a href="https://godiligent.ai/">Diligent</a>: <strong>18 employees</strong>, <strong>+157.1% YoY</strong>, and <strong>$3.06M</strong> total funding.</li></ul></div>
</div>
<div class="loss-callout"><span class="loss-label">WHAT BUILT-IN SEARCH QUIETLY MISSED</span><p><strong>Built-in search spent 74 turns ($1.15) and still returned 0/15 YoY headcount growth</strong>, while 1 free Exa call in 0.82 s added 13 new qualifying startups and 11/16 YoY growth.</p></div>
<div class="prose compare-note"><p><strong>Note:</strong> 8 December 2026 head-to-head (<a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">verification summary</a>). Exa’s headcount and growth numbers are tracked profile estimates, not audited filings—verify key accounts before outreach.</p></div>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-sales">Try this sales &amp; ICP test right now ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">Prompt &amp; verification summary ↗</a></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-case-registry" aria-labelledby="tab-case-registry" hidden>
<div class="prose case-lead"><p>We asked for <strong>every Phase 3 Type 2 diabetes trial currently recruiting in India on ClinicalTrials.gov</strong>, with exact count, NCT ID, and sponsor.</p></div>
<div class="compare-grid" aria-label="Side-by-side comparison on live ClinicalTrials.gov registry lookup">
<div class="compare-card compare-baseline"><span class="compare-label">CHATGPT BUILT-IN SEARCH ONLY · 30 NOV 2026</span><h3>Could not verify count · 3 mirror links</h3><ul><li>Admitted built-in fetch <strong>could not read filtered results or <code>totalCount</code></strong> on ClinicalTrials.gov.</li><li>Returned only <strong>3 partial matches</strong> from third-party scraper mirrors (<code>trials.publicdato.com</code>, <code>findtrial.co</code>).</li><li>Handed back a raw JSON API URL to open and count manually.</li></ul></div>
<div class="compare-card compare-external"><span class="compare-label">PARALLEL FREE MCP · LIVE CLINICALTRIALS.GOV</span><h3>5 recruiting in India (17 registry matches)</h3><ul><li>Queried <strong>ClinicalTrials.gov directly for free</strong>, matching the live API <strong>100%</strong> (<strong>5/5</strong> actively recruiting in India across <strong>17/17</strong> study-level matches).</li><li>Returned official <strong>NCT IDs, sponsors, start dates, and direct <code>clinicaltrials.gov</code> links</strong>.</li><li>Same free access covers <strong>PubMed, bioRxiv, ChEMBL, Medicare, and the US NPI Registry</strong>.</li></ul></div>
</div>
<div class="loss-callout"><span class="loss-label">WHAT BUILT-IN SEARCH QUIETLY MISSED</span><p><strong>0 of 17 official ClinicalTrials.gov records were verified directly</strong>; built-in search returned 3 third-party mirrors and handed back a raw API link to count by hand.</p></div>
<div class="prose compare-note"><p><strong>Note:</strong> Live registries use Parallel’s custom MCP URL (<code>https://mcp.parallel.ai/mcp</code>). That works on Claude Free and MCP apps (ChatGPT web requires a paid plan).</p></div>
<p class="case-try"><a href="#start" data-select-prompt="panel-prompt-registry">Try this live registry test right now ↓</a><span aria-hidden="true">·</span><a class="case-evidence" href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">Prompt &amp; verification summary ↗</a></p>
</div>
</div>
</div></section>
<section class="start-band" id="start"><div class="wrap"><span class="eyebrow">TRY IT IN 30 SECONDS</span><div class="section-heading"><h2>Connect once.<br>Run one test.</h2><p>Nothing downloads to your device—flip one free connector on inside your AI app, then paste a ready-made test below.</p></div><div class="steps"><div class="step connect-step"><div class="step-title"><span class="step-number">01</span><span><h3>${escape(setup[0].title.replace(/^\d+\. /,''))}</h3><p>Pick the AI app you already use—nothing installs on your computer or phone, and you can switch it off in one click.</p></span></div>
<div class="tab-group connect-tabs" data-tab-group="connect-app">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose your AI app">
<button type="button" class="tab-btn" role="tab" id="tab-connect-chatgpt" aria-selected="true" aria-controls="panel-connect-chatgpt" data-tab-target="panel-connect-chatgpt">ChatGPT</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-claude" aria-selected="false" aria-controls="panel-connect-claude" data-tab-target="panel-connect-claude">Claude</button>
<button type="button" class="tab-btn" role="tab" id="tab-connect-other" aria-selected="false" aria-controls="panel-connect-other" data-tab-target="panel-connect-other">Other AI apps &amp; CLIs</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-chatgpt" aria-labelledby="tab-connect-chatgpt">
<div class="step-body prose">
<p class="connect-lead"><strong>ChatGPT (Web, Desktop, Mobile — including Free):</strong> No URL to paste, no credit card, nothing downloads to your device.</p>
<ul>
<li><strong>Turn on one free plugin:</strong> Open <a href="https://chatgpt.com/plugins/exa?open_in_app">Exa</a> <em>(best for sales &amp; company lists — free account, no card)</em> or <a href="https://openai.com/business/plugins/parallel-search/">Parallel</a> <em>(general web search — no account)</em> in <strong>ChatGPT’s Plugins directory</strong> and turn the plugin on, then start a new chat. Done.</li>
<li><strong>More free options:</strong> <strong>Keenable</strong> (100k free requests/month, no card; stick to public topics unless your org has zero data retention) is also in ChatGPT’s Plugins directory. Want free live registries, calibrated decisions, or Exa’s advanced filters later? See <a href="${guide}connecting-providers/#choose-an-access-route">Level 2 setup</a> (custom MCP URLs on ChatGPT web require a paid plan).</li>
<li><strong>Tip:</strong> Switch connectors off for everyday emails or brainstorming so you do not spend free chat limits.</li>
</ul>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-claude" aria-labelledby="tab-connect-claude" hidden>
<div class="step-body prose">
<p class="connect-lead"><strong>Claude (Web, Desktop, Cowork, Mobile — including Free):</strong> No URL to paste, no credit card, nothing downloads to your device.</p>
<ul>
<li><strong>Switch on one free connector:</strong> Start a new chat → click <strong>+</strong> → <strong>Add connector</strong> → turn on <a href="https://claude.com/marketplace/connectors/parallel-search">Parallel Search</a> <em>(no account)</em> or <strong>Exa</strong> <em>(free account, no card)</em>. Done.</li>
<li><strong>More free options:</strong> <strong>Keenable Web Search</strong> (100k free requests/month, no card; stick to public topics unless your org has zero data retention) is also in Claude’s connectors. Want free live registries, calibrated decisions, or Exa’s advanced filters later? Follow <a href="${guide}connecting-providers/#choose-an-access-route">Level 2 setup</a> (Claude Free supports one custom remote MCP connector).</li>
<li><strong>Tip:</strong> Switch connectors off for everyday emails or brainstorming so you do not spend free chat limits.</li>
</ul>
</div>
</div>
<div class="tab-panel" role="tabpanel" id="panel-connect-other" aria-labelledby="tab-connect-other" hidden>
<div class="step-body prose">
<p class="connect-lead"><strong>OpenCode, Command Code, Cursor, Grok Bot, Codex, Claude Code, Droid, or any MCP-compatible app:</strong> Paste one hosted MCP URL—no local software to install.</p>
<ul>
<li><strong>Parallel (no account, no card):</strong> <code>https://mcp.parallel.ai/mcp</code> — web search, clean PDF reading, free live registries, and calibrated decisions.</li>
<li><strong>Exa (keyless or $10/month free credits, no card):</strong> <code>https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa</code> — semantic search, company/people/podcast indexes, filters, and Decisions.</li>
<li><strong>Keenable (100k free requests/month, no card):</strong> <code>https://api.keenable.ai/mcp</code> — high-recall passages and point-in-time queries (stick to public topics unless your org has zero data retention).</li>
</ul>
<p class="connect-more">Need screenshots or config snippets for your app? See the <a href="${guide}connecting-providers/">full connection guide →</a></p>
</div>
</div>
</div>
<p class="privacy-note"><strong>Privacy &amp; how it works:</strong> This page is only a guide—nothing you search passes through it. When you switch a connector on, your AI app sends only the web search query directly to the independent search provider you pick (not your full chat history). Start with public topics on free tiers rather than private personal or client data.</p>
</div><div class="step prompt-step"><div class="step-title"><span class="step-number">02</span><span><h3>${escape(setup[1].title.replace(/^\d+\. /,''))}</h3><p>Pick a ready-to-paste test below—run it once with your connector on, once with it off, and compare.</p></span></div>
<div class="tab-group prompt-tabs" data-tab-group="prompts">
<div class="tab-bar tab-bar-dark" role="tablist" aria-label="Choose a ready-to-paste test prompt">
<button type="button" class="tab-btn" role="tab" id="tab-prompt-shopping" aria-selected="true" aria-controls="panel-prompt-shopping" data-tab-target="panel-prompt-shopping">Everyday shopping</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-sales" aria-selected="false" aria-controls="panel-prompt-sales" data-tab-target="panel-prompt-sales">Sales &amp; ICP list</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-registry" aria-selected="false" aria-controls="panel-prompt-registry" data-tab-target="panel-prompt-registry">Live registry</button>
<button type="button" class="tab-btn" role="tab" id="tab-prompt-custom" aria-selected="false" aria-controls="panel-prompt-custom" data-tab-target="panel-prompt-custom">Your own topic</button>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-shopping" aria-labelledby="tab-prompt-shopping">
<div class="prompt"><div class="prompt-toolbar"><span>EVERYDAY SHOPPING · WORKS WITH PARALLEL, EXA, OR KEENABLE</span><button id="copy-prompt-shopping" data-copy-target="research-prompt-shopping" data-status-target="copy-status-shopping" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-shopping">${escape(shoppingPrompt)}</pre></div>
<p id="copy-status-shopping" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-sales" aria-labelledby="tab-prompt-sales" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>SALES &amp; ICP LIST · BEST WITH EXA (FREE CREDITS)</span><button id="copy-prompt-sales" data-copy-target="research-prompt-sales" data-status-target="copy-status-sales" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-sales">${escape(salesPrompt)}</pre></div>
<p id="copy-status-sales" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-registry" aria-labelledby="tab-prompt-registry" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>LIVE PUBLIC REGISTRY · PARALLEL CUSTOM MCP (CLAUDE FREE / MCP APPS)</span><button id="copy-prompt-registry" data-copy-target="research-prompt-registry" data-status-target="copy-status-registry" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-registry">${escape(registryPrompt)}</pre></div>
<p id="copy-status-registry" class="copy-status" role="status" aria-live="polite"></p>
</div>
<div class="tab-panel" role="tabpanel" id="panel-prompt-custom" aria-labelledby="tab-prompt-custom" hidden>
<div class="prompt"><div class="prompt-toolbar"><span>YOUR OWN TOPIC · ANY CONNECTED PROVIDER</span><button id="copy-prompt-custom" data-copy-target="research-prompt-custom" data-status-target="copy-status-custom" type="button">Copy prompt <span aria-hidden="true">⧉</span></button></div><pre id="research-prompt-custom">${escape(customPrompt)}</pre></div>
<p id="copy-status-custom" class="copy-status" role="status" aria-live="polite"></p>
</div>
</div>
<ul class="run-twice"><li><strong>Chat 1 (plugin/connector ON):</strong> Open a fresh chat with your plugin or connector enabled and paste the prompt. In ChatGPT, if it still falls back to built-in search, name the plugin directly (e.g., “Use Parallel…” or “Use Exa…”), and check the tool activity above the answer to confirm your provider ran (not generic “Searched the web”).</li><li><strong>Chat 2 (connector OFF):</strong> Open a fresh chat with the connector turned off, paste the same prompt <strong>without that first line</strong>, and compare what each list found.</li></ul></div></div><p class="dated-note">${marked.parseInline(setup[1].body.trim().split('\n\n').at(-1).replaceAll('(#what-the-optional-skill-adds)', '(#optional-skill)'))}</p></div></section>
<section class="wrap choice-section" aria-label="How the assistant uses research tools"><div class="choice-map" aria-label="Two separate choices, working together"><div class="choice"><div class="choice-label">01 / YOUR INTELLIGENCE</div><h2>The assistant you like.</h2><p>Interprets your question.<br> Reasons with evidence. Writes the answer.</p><div class="tags"><span>Your application</span><span>Your model</span></div></div><div class="map-join" aria-hidden="true">+</div><div class="choice search-choice"><div class="choice-label">02 / YOUR RESEARCH TOOLS</div><h2>The evidence you need.</h2><p>Finds relevant sources.<br> Retrieves the content for your assistant.</p><div class="tags"><span>Search</span><span>Retrieve</span><span>Verify</span></div></div><div class="map-caption"><span class="connector-line" aria-hidden="true"></span><p>Your application connects the tools. Your chosen model writes the answer using the sources they return.</p></div></div>
<div class="provider-strip" aria-label="Research providers overview"><div class="provider-strip-head"><div><span class="eyebrow">MEET THE RESEARCH PROVIDERS</span><p>Five web search providers plus X—plug any one into your AI with a 1-click toggle or connector link.</p></div><a href="${guide}choosing-providers/">Compare all providers →</a></div><div class="provider-grid"><div class="provider-card"><strong><a href="${guide}choosing-providers/#exa">Exa</a></strong><p>Semantic discovery, company &amp; people indexes, transcripts, Search-integrated Decisions.</p><span>$10/mo free credits</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#parallel">Parallel</a></strong><p>Clean web &amp; PDF reading, free registries, standalone Decisions, batch jobs.</p><span>No account, no card</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#keenable">Keenable</a></strong><p>High-recall passages from long pages, date &amp; point-in-time index queries.</p><span>100k free/mo, no card</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#octen">Octen</a></strong><p>Multi-angle discovery, news, business cards &amp; SEC filings, local places &amp; design.</p><span>$5 free signup balance</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#perplexity">Perplexity</a></strong><p>Fast web search, archived URL snapshots, URL yes/no scoring, optional synthesis.</p><span class="paid-pill">Paid account required</span></div><div class="provider-card"><strong><a href="${guide}choosing-providers/#optional-authenticated-x-native-evidence">X (Twitter)</a></strong><p>Live posts, fast-moving discussions, threads &amp; your saved bookmarks inside X’s walled garden.</p><span class="paid-pill">Paid X API, read-only</span></div></div></div></section>
<section class="section wrap budget" id="budget"><div><span class="eyebrow">WORKS AT ANY AI SPEND</span><h2>Any AI budget.<br>Same deep search.</h2></div><div><p class="lead">What you spend on AI intelligence should never restrict the search coverage or datasets you can reach. Dedicated search plugs into every tier, and several providers let you search for free.</p><div class="prose">${render(sections['Do more with less'])}</div></div></section>
<section class="section wrap examples" id="examples"><span class="eyebrow">QUESTIONS FOR YOUR INTERESTS AND WORK</span><h2>What would you like to find out?</h2><p class="lead">Four everyday tasks where dedicated search unlocks capabilities built-in web toggles do not have—even if you never write code.</p><div class="example-grid"><div class="example-card" id="creative-project"><span class="why-num">01</span><h3>What the web said before a date</h3><span class="card-route">Keenable · free, no card · directory or MCP</span><p>Search across the web index <em>as it stood on a past date</em> (<code>query_time</code>) when you need historical coverage across many sites—not just one Wayback-archived URL.</p><a href="${guide}research-prompts/#check-what-the-web-or-a-page-said-before-a-past-date">Time-machine prompt →</a></div><div class="example-card"><span class="why-num">02</span><h3>Buyers, competitors &amp; startups</h3><span class="card-route">Exa · $10/mo free credits, no card · directory or MCP</span><p>Map startups with headcount and growth—in our 8 Dec UK startup test, 1 free Exa call (0.82 s) returned <strong>16 strict qualifiers (13 new; 12 → 25 total)</strong> with <strong>11/16 YoY growth</strong> vs. <strong>0/15</strong> from 74-turn Claude Code built-in search ($1.15).</p><div class="example-links"><a href="${guide}research-prompts/#build-a-startup-market-map">Market-map prompt →</a><a href="${guide}research-prompts/#research-what-buyers-want-and-how-competitors-position-a-product">Buyer &amp; positioning prompt →</a><a href="${guide}research-prompts/#find-domain-experts-or-speakers">Find experts &amp; speakers →</a><a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">8 Dec summary ↗</a></div></div><div class="example-card"><span class="why-num">03</span><h3>Live public registries &amp; official PDFs</h3><span class="card-route">Parallel or Keenable · free · custom MCP (Claude Free / MCP apps) for registries</span><p>Query ClinicalTrials.gov or PubMed directly for free (on 30 Nov, Parallel’s custom MCP returned <strong>5 trials actively recruiting in India, from 17 study-level matches</strong>, where ChatGPT built-in could not verify the count and returned 3 mirror links), or give local open-weight tools clean PDF extraction.</p><div class="example-links"><a href="${guide}research-prompts/#look-up-a-structured-registry-record">Live registry lookup →</a><a href="${guide}research-prompts/#read-one-long-page-or-pdf-cleanly">PDF &amp; policy check →</a><a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">30 Nov summary ↗</a></div></div><div class="example-card"><span class="why-num">04</span><h3>Local places &amp; day-of-week hours</h3><span class="card-route">Octen ($5 free signup) · Parallel Places (custom MCP)</span><p>Check day-of-week opening hours, open/closed status, ratings, and linked visitor caveats instead of stale “Top 10” blogs—then confirm critical hours on the venue’s official page.</p><a href="${guide}research-prompts/#check-local-places-and-current-hours">Local places &amp; hours prompt →</a></div></div><p class="examples-foot"><a href="${guide}research-prompts/">Browse all 28 short prompts in the cookbook →</a></p></section>
<section class="terms-band"><div class="wrap"><div class="section-heading"><div><span class="eyebrow">THE PIECES, IN PLAIN LANGUAGE</span><h2>A few terms. No prerequisites.</h2></div><p>Plain-English translations for the words you will see across the guide.</p></div><div class="terms-grid">${[...sections['The pieces, in plain language'].matchAll(/^\| \*\*(.*?)\*\* \| (.*?) \|$/gm)].filter(m=>m[1]!=='Skill').map((m,i)=>`<div class="term"><span class="term-number">0${i+1}</span><h3>${m[1]}</h3><p>${marked.parseInline(m[2])}</p></div>`).join('')}</div><p class="terms-note"><strong>Search</strong> finds the right pages. <strong>Fetch (retrieval)</strong> reads the full page or PDF so your AI can quote it accurately. <a href="${guide}research-prompts/#calibrated-decisions-judgment-over-evidence"><strong>Calibrated decisions</strong></a> score live evidence with calibrated probabilities (for example, <em>“Is EU ETIAS live today?”</em> → <code>0.18</code>, with the source link) or refuse when sources conflict, so your assistant knows what is verified before acting. Some providers also offer <a href="${guide}choosing-providers/#retrieval-and-provider-side-synthesis">delegated research modes</a> that run the provider’s own model to write a report instead of your chosen assistant.</p></div></section>
<section class="section wrap skill-section" id="optional-skill"><div><span class="eyebrow">OPTIONAL RESEARCH PLAYBOOK</span><h2>Get far more from<br>every search tool.</h2><p class="lead">You do not need this to start. Add it later once you use external search regularly and want repeatable results across one provider or five.</p></div><div class="skill-copy prose">${render(sections['What the optional skill adds'])}</div></section>
<section class="worked-example wrap" aria-labelledby="worked-example-title"><span class="eyebrow">A WORKED EXAMPLE</span><h2 id="worked-example-title">See the approach in practice.</h2><div class="prose">${render(sections['See the approach in practice'])}</div></section>
<section class="next wrap"><span class="eyebrow">WHEN YOU’RE READY TO GO DEEPER</span><h2>Go deeper when you’re ready.</h2><p>Compare all five web search providers plus X, browse 28 copyable prompts, or add the free research skill.</p><div class="next-grid"><a href="${guide}"><span>01 / THE DETAILED GUIDE</span><h3>Dive into the full guide.</h3><p>Neutral comparisons of all five web search providers plus X, step-by-step app setup, 28 copyable prompts, and free vs. paid costs.</p><b aria-hidden="true">→</b></a><a href="#quick-install"><span>02 / OPTIONAL SKILL (v0.12.14)</span><h3>Upgrade how your AI searches.</h3><p>Jump straight to the point-and-click ZIP upload (Claude Web, Desktop, or Cowork and compatible apps) or the 1-line install prompt for local agents—works with one provider or many.</p><b aria-hidden="true">↑</b></a></div></section>
</main><footer class="wrap"><div><strong>Separate intelligence & search</strong><p>A practical guide by Yusuf Goolamabbas.</p></div><div><a href="https://github.com/goolamabbas/separate-intelligence-and-search">View source on GitHub ↗</a><a href="https://paragraph.com/@yusufg-ai-web3-curated-topics/a-practical-guide-to-choosing-external-research-tools-for-ai-agents">Newsletter introduction ↗</a><a href="https://artificialanalysis.ai/agents/search-api">Search benchmark ↗</a></div></footer><script src="script.js?v=${scriptHash}"></script></body></html>`;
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
