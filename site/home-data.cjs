// Single source of truth for homepage structured data and live skill version.
// Checked for version parity across README.md and docs/ by scripts/check-site.mjs.
const SKILL_VERSION = 'v0.12.17';

const QUESTION_CLASSES = [
  {
    title: 'Filtered market & entity screening',
    body: 'Find companies, people, or filings matching multiple criteria (size, date, growth, niche) instead of top blog lists.',
  },
  {
    title: 'Exact counts from official databases',
    body: 'Query clinical registries, scientific papers, SEC filings, and local places directly instead of scraping mirrors.',
  },
  {
    title: 'Hard-to-read primary sources',
    body: 'Extract clean text from official PDFs, JS-heavy portals, long specifications, and podcast transcripts.',
  },
  {
    title: 'Date-bounded & confidence-scored checks',
    body: 'Search strict time windows, inspect archived pages, or score candidates with calibrated probabilities.',
  },
];

const BENCHMARK_TABS = [
  {
    id: 'startups',
    defaultSelected: true,
    tabLabel: 'Company screening',
    tabStat: '0/15 → 12/15 growth',
    lead: '<strong>15 UK AI startups</strong> (founded 2023+, under 50 staff) in compliance, KYC/AML, or accounting, with 1-year headcount growth.',
    gridAria: 'UK startups built-in vs hosted MCP comparison',
    baseline: {
      label: 'BUILT-IN SEARCH · CLAUDE WEB &amp; CLAUDE CODE',
      heading: '0 / 15 tracked growth · hit the LinkedIn paywall',
      bullets: [
        '<strong>Claude.ai Web (<code>Opus 5.5</code>):</strong> Returned <code>14/15</code> <code>not found</code> (<code>0/15</code> tracked), admitting LinkedIn blocks reading and growth history is paywalled.',
        '<strong>Claude Code (<code>Opus 5.5</code>):</strong> Spent <strong>205 s, 74 turns, 73 tool calls (55 fetches), and $1.15</strong>—still <strong>0 / 15</strong> YoY growth.',
        '<strong>1-click Exa trap:</strong> Signed-in 1-click Exa in Claude Web reached growth (<code>10/15</code>) but silently fired a <strong>$0.50 Agent run</strong> (60 searches, charged against Exa credits/usage).',
      ],
    },
    external: {
      label: 'CODEX + SCOPED EXA MCP + SKILL · SEARCH ONLY',
      heading: '15 / 15 strict matches · 12 / 15 YoY (+1 estimate)',
      bullets: [
        '<strong>Direct company index:</strong> End-to-end Codex + scoped Exa Search + skill delivered 15 strict matches and <strong>12 / 15</strong> direct YoY figures (+1 undated estimate) in <strong>303 s / 18 Search calls</strong> (plus 17 local shell/workspace calls; model tokens unpriced), with zero Agent runs. <em>(1 raw <code>web_search_exa</code> call with no skill took <strong>0.82 s</strong> for 16/20 qualifiers, 11/16 YoY.)</em>',
        '<strong>Spot-check (8 Dec 1-call Exa index):</strong> 5/5 sampled headcounts matched LinkedIn within 1 person; growth held for <strong>4 / 5</strong> (<a href="https://auditbot.co/">AuditBot</a> <strong>+233%</strong> backed by UK Companies House FY25 accounts; <a href="https://godiligent.ai/">Diligent</a> <strong>+157%</strong> by YC/seed history; one <code>+2400%</code> stealth-exit artifact). <em>On fast-growing teams in the Codex E2E table, Exa snapshots lagged live LinkedIn by 2–15 staff (e.g., Zango 26 vs. 41).</em>',
        '<strong>Runs inside starter credits:</strong> Ordinary Search uses Exa’s free <strong>$10/month</strong> credits.',
      ],
    },
    note: '<strong>Note:</strong> Exa growth figures are LinkedIn-derived estimates (tiny or post-stealth teams can show inflated percentages), and the end-to-end Codex arm also had the routing skill and local memory loaded. Full 4-arm details, 2 transcripts, and 1-click Exa export live in the <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08">8–9 Dec verification summary ↗</a>.',
    primaryAction: { href: '#start', selectPrompt: 'panel-prompt-startups', label: 'Run this startup test ↓' },
    evidenceLink: { href: 'https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08', label: 'Verification summary &amp; spot-check ↗' },
  },
  {
    id: 'registry',
    defaultSelected: false,
    tabLabel: 'Official databases',
    tabStat: '6/17 → 17/17 live',
    lead: '<strong>Every Phase 3 Type 2 diabetes trial</strong> currently recruiting in India on ClinicalTrials.gov, with exact count and NCT IDs.',
    gridAria: 'ClinicalTrials.gov consumer chat vs hosted MCP comparison',
    baseline: {
      label: 'CONSUMER CHAT BUILT-IN · CHATGPT &amp; CLAUDE WEB',
      heading: 'Blocked on search &amp; API · no exact count',
      bullets: [
        '<strong>ChatGPT Web (30 Nov):</strong> Returned only <strong>3 partial matches</strong> from third-party mirrors and handed back a raw API URL to count by hand.',
        '<strong>Claude.ai Web (<code>Opus 5.5</code>, 9 Dec):</strong> Blocked on search and API; returned <strong>6 / 17</strong> study-level matches and confirmed only <strong>1 / 6</strong> active India sites.',
        '<strong>Honest exception:</strong> <strong>Claude Code CLI</strong> <em>did</em> reach the open v2 JSON API directly (<strong>17/17</strong> in 66 s)—consumer web chats hit the block.',
      ],
    },
    external: {
      label: 'PARALLEL HOSTED MCP · FREE, NO ACCOUNT',
      heading: '17 / 17 live records · 1 call ($0)',
      bullets: [
        '<strong>Direct registry query:</strong> Matched the live ClinicalTrials.gov API <strong>100%</strong> (<code>17/17</code> study-level, <code>5/5</code> active India on 30 Nov) in one free call with official NCT IDs and links.',
        '<strong>Any custom-MCP client:</strong> Tested in Factory Droid (30 Nov); paste <code>https://mcp.parallel.ai/mcp</code> into any app with a custom MCP slot, including Claude Free—1-click directory plugins omit registries.',
        '<strong>Same free access covers:</strong> PubMed, bioRxiv, ChEMBL, Medicare, and the US NPI Registry.',
      ],
    },
    note: '<strong>Evidence:</strong> Ground truth had 5 active India sites on 30 Nov (Parallel test) and 6 on 8–9 Dec (Claude tests). See <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30">30 Nov summary ↗</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08">8–9 Dec Claude baselines ↗</a>.',
    primaryAction: { href: '#start', selectPrompt: 'panel-prompt-registry', label: 'Run this registry test ↓' },
    evidenceLink: { href: 'https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08', label: '8–9 Dec Claude baselines ↗' },
  },
  {
    id: 'opencode',
    defaultSelected: false,
    tabLabel: 'Multi-source brief',
    tabStat: '0 fetch errors · 41 s',
    lead: '<strong>3-part clean-energy brief</strong> (LTA &amp; MNRE PDFs, 3 practitioner quotes, 10 startups) held constant on <strong><code>DeepSeek-V4.1-Flash</code></strong> in OpenCode.',
    gridAria: 'OpenCode native search vs MCP + skill comparison',
    baseline: {
      label: 'OPENCODE NATIVE SEARCH + WEBFETCH · 9 DEC',
      heading: '104–106 s · 15–19 turns · failed PDFs &amp; portals',
      bullets: [
        '<strong>Broken official fetches:</strong> Local <code>webfetch</code> failed <strong>2–3 of 8 URLs</strong> (Arm B: <code>404</code> + silent <code>0</code>-char shell; Arm C: <code>403</code> on India’s solar portal, PDF error on MNRE’s guidelines, <code>0</code>-char shell).',
        '<strong>More turns, higher spend:</strong> Used <strong>32–40 calls</strong> (<code>$0.024–$0.033</code>) and pulled all 3 quotes from one show (<em>Volts</em>).',
        '<strong>Uneven startup growth:</strong> Returned <strong>3 / 10</strong> YoY growth on native Parallel and <strong>9 / 10</strong> on native Exa.',
      ],
    },
    external: {
      label: 'PARALLEL + SCOPED EXA MCP + v0.12.15 SKILL · 9 DEC',
      heading: 'Read the PDF &amp; portal native fetch couldn’t · 41 s',
      bullets: [
        '<strong>Clean PDF &amp; JS extraction:</strong> Read live LTA pages, India’s solar portal, and the official MNRE PDF in <strong>1 batched fetch</strong> with <strong>0 fetch errors</strong> across 4 fetch calls (one stale cached page caught &amp; cross-checked).',
        '<strong>Faster &amp; leaner:</strong> Finished in <strong>6 turns / 10 calls ($0.010)</strong>—<strong>83–85% fewer cache tokens</strong> than native search.',
        '<strong>Complete evidence:</strong> Pulled <strong>3 quotes across 2 shows</strong> (vs. 1 show on native) and <strong>10 / 10</strong> startups with tracked YoY growth.',
      ],
    },
    note: '<strong>Honest limit:</strong> Single run per arm, with the optional skill loaded; the same-day pre-fix <code>v0.12.14</code> run took 116 s and 3/10 YoY before an 18-word routing fix. Full tables and memos live in the <a href="__GUIDE__clean-energy-case-study/">A/B/C/D case study →</a> and <a href="https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09">9 Dec memos &amp; summary ↗</a>.',
    primaryAction: { href: '__GUIDE__clean-energy-case-study/', selectPrompt: null, label: 'Read the full A/B/C/D case study →' },
    evidenceLink: { href: 'https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09', label: '9 Dec memos &amp; summary ↗' },
  },
];

const STARTER_URLS = [
  {
    id: 'parallel',
    heading: 'PARALLEL · NO ACCOUNT · CLEAN PAGE/PDF READS &amp; DATABASES',
    url: 'https://mcp.parallel.ai/mcp',
  },
  {
    id: 'exa',
    heading: 'SCOPED EXA · FILTERS &amp; CONFIDENCE SCORING (NO PAID AGENT RUNS)',
    url: 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa',
  },
];

const PROVIDERS = [
  {
    name: 'Exa',
    anchor: 'exa',
    summary: 'Semantic discovery, company/people YoY indexes, transcripts, Search-integrated Decisions.',
    badge: '$10/mo free credits',
    paid: false,
  },
  {
    name: 'Parallel',
    anchor: 'parallel',
    summary: 'Clean web &amp; PDF/JS fetch, free public registries, batch enrichment.',
    badge: 'No account',
    paid: false,
  },
  {
    name: 'Keenable',
    anchor: 'keenable',
    summary: 'High-recall long-page passages, date &amp; point-in-time index search (<code>query_time</code>).',
    badge: '100k free/mo',
    paid: false,
  },
  {
    name: 'Octen',
    anchor: 'octen',
    summary: 'Multi-angle search, news, business cards &amp; SEC filings, local places, UI design.',
    badge: '$5 signup balance',
    paid: false,
  },
  {
    name: 'Perplexity',
    anchor: 'perplexity',
    summary: 'Fast search, archived URL snapshots (<code>snapshot_as_of</code>), known-URL yes/no scoring.',
    badge: 'Paid API org',
    paid: true,
  },
  {
    name: 'X (Twitter)',
    anchor: 'optional-authenticated-x-native-evidence',
    summary: 'Live posts, threads, X Articles, and saved bookmarks via read-only MCP/<code>xurl</code>.',
    badge: 'Paid X API',
    paid: true,
  },
];

module.exports = {
  SKILL_VERSION,
  QUESTION_CLASSES,
  BENCHMARK_TABS,
  STARTER_URLS,
  PROVIDERS,
};
