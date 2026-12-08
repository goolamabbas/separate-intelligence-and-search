# Choosing an external research provider

[← Start with the introduction](../README.md)

This guide covers five dedicated search providers—[Exa](https://exa.ai/), [Parallel](https://parallel.ai/), [Keenable](https://keenable.ai/), [Octen](https://octen.ai/), and [Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)—plus optional authenticated X access.

Search is a fast-moving race, and these services overlap significantly. Rather than declaring permanent winners, this page explains **what each provider distinctly brings to the table**, how its free or paid access works, and when to reach for it.

**Scope (MCP-first, CLI-augmented):** This guide leads with what each provider exposes over **hosted MCP** so the same setup works across everyday chat apps without a terminal. In AI apps that can invoke both MCP and shell commands in a single run (such as Claude Code, Droid, OpenCode, or Command Code), you can pair MCP with a provider's CLI—like [`parallel-cli`](https://docs.parallel.ai/integrations/cli) (which adds FindAll and bulk enrichment), Perplexity's [`pplx`](https://docs.perplexity.ai/docs/cli/overview) CLI, or [`xurl`](https://github.com/xdevplatform/xurl) for X—when a capability lives in the CLI or API rather than MCP.

**Note on live changes:** Providers update their MCP tools, search modes, and pricing frequently. Use this page for durable strengths and trade-offs, and follow the linked official docs for live schemas and current rates. See [Connecting providers](connecting-providers.md#choose-an-access-route) for setup and [Costs and access](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/#provider-allowances-and-access) for free tiers.

[Choosing research tools for your AI assistant](README.md)

## Quick chooser

Start with the capability your question actually needs:

| If you need… | Good starting point | Why it fits |
| --- | --- | --- |
| Primary engineering write-ups, technical forums/notes, company lists, people/role discovery, research papers, conference/podcast transcripts, or live flight schedules/status | **Exa** | Built-in semantic search plus structured company, people, paper, podcast, and flight indexes; $10/month free credits with no card. |
| Clean web/PDF excerpts, specialized registries, or structured batch list enrichment | **Parallel** | No-account ("keyless") MCP and 1-click app installs; strong technical/financial/legal excerpts, PDF/JS page fetch, free public registry lookup, and FindAll / Task Group batch tools. |
| High-recall general web search, long-document passages, clean PDF/JS page fetch, or point-in-time index queries | **Keenable** | Dynamic passage selection across long pages, clean PDF and JS-page fetch, `query_time` historical index search, and 100,000 free monthly requests (no card). |
| Broad multi-angle discovery, harder fact lookups, current news, business cards & SEC filings, local places, UI/slide design references, or image search | **Octen** | Dedicated tools for Broad Search, Premier deeper retrieval, News, Business (with SEC filings), Place, Design (screenshots, styles, HTML), Image, fast URL lookup (Pulse), and optional Search Agent synthesis. |
| A quick cited answer/reasoning pass, or archived URL snapshots (`snapshot_as_of`) | **Perplexity** | Combines raw Search + URL Context reading (including archived snapshots) with optional Ask, Reason, and Research synthesis modes. |
| Calibrated probability checks, consistent shortlist screening, or catching conflicting/stale pages | **Parallel**, **Exa**, or **Perplexity** | Standalone decisions (Parallel: free keyless, `$1/1k` signed in), Decisions inside filtered Search (Exa: `$0` added to Search), or yes/no checks on known URLs (Perplexity Context: Decisions input tokens on top of per-URL fee). |
| Original posts, thread clarifications, trends, or your own saved bookmarks on X | [**Authenticated X**](#optional-authenticated-x-native-evidence) | Web search cannot reliably substitute for authenticated X data or your personal bookmarks. |

**Just want to try the concept in two minutes without a credit card?** Start with **Exa**, **Parallel**, or **Keenable**. All three work through 1-click connectors or no-account (keyless) MCP endpoints with no payment method required.

## Retrieval and provider-side synthesis

Every provider here lets your assistant fetch evidence, and several also offer provider-side synthesis (running their own model to write an answer or report):

| Mode | What happens | Good default for |
| --- | --- | --- |
| **Search & Fetch (retrieval)** | Provider returns ranked links, excerpts, structured records, or clean page text. **Your chosen assistant** reads them and writes the answer. | Everyday lookups, comparing primary docs, keeping reasoning in your preferred model. |
| **Calibrated Decisions (judgment over evidence)** | Provider runs a specialized judgment model to return typed yes/no, choice, or rating probabilities alongside citations—standalone (**Parallel `web_decisions`**, early release: free keyless, `$1/1k` signed in), integrated directly into filtered Search (**Exa Decisions**, `$0` added to Search), or integrated into known-URL Fetch (**Perplexity Context `criteria`**, 1–5 yes/no checks billed as Decisions input tokens). **Your assistant** plans, thresholds, and decides what to fetch next. | Screening shortlists on shared criteria, policy checks with hidden catches, or gating follow-up searches ([prompt framework & examples](research-prompts.md#calibrated-decisions-judgment-over-evidence))—not open-ended summaries or exact fact extraction. |
| **Agent / Research (provider synthesis)** | Provider runs its own model and multi-step workflow, returning a finished answer, comparison, or structured table. | Deep multi-source reports, large list enrichment, or partner datasets accessed through an agent endpoint. |

Two practical rules keep you out of trouble:

1. **Watch for cost jumps.** Ordinary Search and Fetch calls cost fractions of a cent (or sit inside free tiers). Delegated research runs (Exa Agent Ultra, Parallel Deep Research / FindAll, Perplexity Research) can cost dollars per run. Check budget controls before launching them.
2. **Verify material claims.** Even a great provider-written summary is synthesis, not a primary source. Open the cited link when a specific number, date, or policy caveat matters.

If you need strict "assistant-only synthesis" (disabling default provider cards, storylines, or prompted fetch summaries), see the optional control clauses in the [Prompt library](research-prompts.md#model-boundary).

## Exa

**Best for:** Semantic discovery ("find pages *like* this or matching these criteria")—especially primary engineering write-ups, technical forums/notes, audits, and conference or podcast transcripts—structured company and people search, research papers, and optional deep enrichment via Exa Agent and Connect partners.

**Free & easy start:** Official 1-click plugin/connector in **ChatGPT**, **Claude**, **Cursor**, **Grok Build**, and **VS Code**, plus keyless MCP (`https://mcp.exa.ai/mcp`) in any MCP-capable app. Free Starter accounts get **$10/month in recurring credits plus a $10 onboarding bonus with no credit card required**.

<span id="specialized-search-indexes"></span>
<span id="describe-the-evidence-you-want"></span>
### Where Exa stands out

- **Semantic & structured discovery:** Exa's search index understands natural-language descriptions of the ideal source, not just keywords—making it strong for primary engineering write-ups, technical forums/notes, audits, and conference talks alongside general web research. Its built-in [Data Index](https://exa.ai/docs/search/data/overview) covers companies (`category:company`), people (`category:people`), financial filings and earnings calls, research papers/patents/clinical trials/FDA approvals, legal/OFAC/government contracts, code and package registries, cybersecurity (CVE/GHSA), news, and live flight schedules/status—returning structured fields (like employee counts, workforce growth, and funding rounds) inside ordinary Search calls without needing an Agent run or Connect partner. *(Note: keyless and 1-click Exa connections omit `web_search_advanced_exa`—though signed-in connections enable billable Agent tools by default. Explicit `category`, domain, date, freshness, and `decisions` controls require opting into `web_search_advanced_exa` via `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`, keyless or with `,agent_tools&login` / API key.)*
- <span id="podcast-transcripts-through-search"></span>**Podcast transcripts & primary interviews:** Ordinary Exa Search can search inside indexed podcast transcripts (via Exa Library) and surface verbatim passages and timestamps, useful for creative research or founder interviews. Coverage varies by show, so a missing result does not mean an interview never existed.
- **Live flight schedules, boards & status (ordinary Search, no Connect needed):** Ordinary Exa Search (including no-account MCP `web_search_exa`, at no extra cost) surfaces structured [Exa Flights](https://exa.ai/blog/flights) pages at `exa.ai/library/flights/...` covering 650 airlines, 4,200 airports, 37M rolling 12-month schedules, 4M daily live statuses (updated in about a minute for gates, terminals, baggage claim, delays, and diversions), airport departure/arrival boards, and nonstop or 1-to-2-stop routes with indicative lowest economy USD fares. Pages are template-rendered directly from Exa's flight graph and can be re-fetched on the same URL for live updates (note that bare flight-number status queries can still rank FlightStats ahead of Exa's URL).
- **Calibrated judgment integrated directly into Search ([Exa Decisions](https://exa.ai/docs/search/decisions)):** Runs inside `web_search_advanced_exa` (opt-in via `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`) in the same call as your search query—keeping domain, date, category, and freshness filters while returning both ranked results and up to 100 typed yes/no, choice, or rating probabilities at `$0` extra Search fee (see the [prompt framework](research-prompts.md#calibrated-decisions-judgment-over-evidence)).
- **Auto vs. Lite search modes:** `auto` is the general-purpose default; `lite` is faster and cheaper using cached content when live freshness isn't needed.
- <span id="request-places-content-during-search"></span>**Exa Fetch & Places note:** Use Exa Fetch when search highlights miss surrounding context on a known URL; on JavaScript-rendered single-page apps, check that Fetch returned real page text rather than a short navigation shell (and fall back to Parallel or Keenable Fetch if needed). For Exa Library Places results, request content during Search where supported rather than relying on a follow-up Fetch.
- **Direct-API Snapshot & Dynamic Highlights (paid/beta):** Programmatic API users also get [Exa Snapshot](https://exa.ai/docs/search/snapshot) (`snapshotAsOf`, gated to paid Developer with a rolling 5-month / 100-request cap or Enterprise; blocked on free Starter) and [Dynamic Highlights](https://exa.ai/docs/search/highlights) (research preview behind the `Exa-Beta: dynamic-highlights-2026-08-28` header). Neither is exposed on Exa's default MCP tool list.

<span id="when-agent-ultra-is-worth-it"></span>
### Exa Agent, Connect partners, and Ultra (optional)

- **Exa Agent** handles multi-step research, list-building, and structured JSON outputs when a single search isn't enough. It requires sign-in or an API key.
- **Exa Connect** plugs specialized third-party datasets into Exa Agent without separate vendor contracts—including **Similarweb** (website traffic and audience overlap), **Fiber.ai** (B2B firmographics), **Financial Datasets** (US public-company filings and financials), **Baselayer** (US business verification), **Particle** (podcast analytics), **Polymarket** (prediction-market odds; $0 partner fee), **Macrobond** (global macroeconomic time series; $0 partner fee), **Affiliate.com** (shopping), and **Jinko** (real-time bookable airfare offers, hotel rooms/rates, and trip shopping, whereas schedules, boards, and live flight status live in ordinary Search above). Paid partner calls carry additive charges on top of Agent usage.
- **When Agent Ultra is worth it:** Ultra is Exa's highest-effort Agent mode for hard, comprehensive list-building where completeness outweighs speed and cost (runs can take minutes and have a $20 default cap unless a budget limit is set via the API). Keep ordinary lookups on Search and Fetch. See [Inside one Exa Ultra research run](https://goolamabbas.github.io/separate-intelligence-and-search/guide/exa-ultra-case-study/) for a transparent walkthrough.

**Official docs:** [Exa MCP](https://exa.ai/docs/reference/exa-mcp) · [Data Index](https://exa.ai/docs/search/data/overview) · [Exa Pricing](https://exa.ai/pricing) · [Exa Library](https://exa.ai/library) · [Exa Agent](https://exa.ai/docs/agent/quickstart) · [Exa Connect](https://exa.ai/docs/agent/connect/overview) · [Exa Flights](https://exa.ai/blog/flights)

## Parallel

**Best for:** Objective-shaped web excerpts from primary technical, financial, legal, and healthcare documents; clean Markdown extraction from PDFs and JavaScript-heavy pages; no-account MCP testing; live public registry and local-place lookups; and batch list building or enrichment.

**Free & easy start:** Official 1-click installs at [parallel.ai/mcp](https://parallel.ai/mcp) for **Claude**, **ChatGPT**, **Cursor**, **VS Code**, and **Grok Bot**, plus no-account ("keyless") MCP (`https://mcp.parallel.ai/mcp`) in any MCP-capable app—**no account and no API key** for `web_search`, `web_fetch`, `web_decisions`, `fast`-mode `image_search`, free public registries, and `fast`-mode Places. Organizations with a card on file receive **$5/month in free credits**.

### Where Parallel stands out

- **Objective + keyword search:** Parallel's `web_search` takes both a natural-language goal (`objective`) and short keyword queries, returning focused excerpts tuned for AI reasoning across technical/engineering, finance, legal, and healthcare sources.
- **Strong page & PDF extraction:** `web_fetch` reads up to 20 URLs per call and handles PDFs and JS-heavy sites reliably, returning either targeted excerpts (recommended default) or full Markdown.
- **Public registries, consumer tools & connection surfaces:** Tool lists depend on which Parallel surface you connect. The 1-click directory connector currently exposes `web_search` and `web_fetch` only. Direct hosted MCP (`https://mcp.parallel.ai/mcp`) works without an account for `find_verticals` / `search_vertical` (free public registries like ClinicalTrials.gov, PubMed, bioRxiv, ChEMBL, CMS Medicare, and NPI Registry, plus `fast`-mode Places for venue hours, ratings, and distance without customer reviews), `fast`-mode `image_search`, and standalone `web_decisions` (no-account search-and-decide tool returning up to 100 typed probability/choice/score answers plus citations without configuring search filters). Signing in unlocks full-mode image and place search plus **Shopping**, **Flights**, and **Hotels** lookups through the same registry tools. The ChatGPT app may expose flight/product tools without public registries.
- **Same-call research, entity discovery & batch workflows:** Signing in also unlocks `web_research` (a cited answer in one call). For structured market maps or bulk enrichment, **FindAll** (verified entity discovery against explicit criteria), **Entity Search** (fast synchronous company/people lists), and **Task Group** / `enrich` live in the [Parallel CLI](https://docs.parallel.ai/integrations/cli) (`parallel-cli`) and API—not in no-account `web_search` MCP.

**Official docs:** [Parallel MCP Hub](https://parallel.ai/mcp) · [Parallel MCP 2.0 Overview](https://parallel.ai/blog/parallel-mcp-2) · [MCP Quickstart](https://docs.parallel.ai/integrations/mcp/quickstart) · [Parallel Pricing](https://docs.parallel.ai/getting-started/pricing) · [Parallel CLI](https://docs.parallel.ai/integrations/cli)

## Keenable

**Best for:** High-recall general web search, pulling exact relevant passages from long documents without blowing up your context window, clean Markdown fetch for PDFs and JS-rendered pages, date-controlled and point-in-time (`query_time`) search, and generous free monthly volume.

**Free & easy start:** Listed in **Claude's Connectors Directory** (`Keenable Web Search`) and **ChatGPT's Plugins Directory**, with 1-click installs for **Cursor** and **VS Code**, plus no-account ("keyless") MCP (subject to shared per-IP hourly limits that may change) in any MCP-capable app. Signing up for a free account (no credit card required) unlocks **100,000 free requests per month** with no hourly cap.

### Where Keenable stands out

- **Dynamic snippets across long documents:** Instead of returning just the first paragraph of a page, Keenable selects the most relevant passages from across long documents, often answering policy or technical questions without needing a separate fetch.
- **Precise date & point-in-time controls:** Supports `published_after` / `published_before`, index-date filters (`acquired_after` / `acquired_before`), and `query_time` to search the web index as it stood at a specific past date. On breaking technical topics, `published_after` can skew toward syndicated news rewrites, so pair it with domain filters or pivot to another provider when primary specs are missing.
- **Clean Fetch:** `fetch_page_content` returns clean Markdown for up to 10 URLs without an account (20 with an API key), including PDFs and JavaScript-rendered pages (raise `max_chars` above the 20,000-character batch default for long PDFs or multi-URL reads, and use `max_age_hours: 0` for a guaranteed live read; unindexed pages fall back to live fetch automatically). `get_billing` is listed on every connection (public list prices keyless; organization balance once signed in).
- **Privacy note to know up front:** Keenable logs queries, URLs, prompts, and results on keyless and default-policy accounts. Keep queries to public facts unless your organization has zero data retention.

**Official docs:** [Keenable MCP Server](https://docs.keenable.ai/mcp-server) · [Keenable Pricing](https://keenable.ai/pricing) · [Best Practices](https://docs.keenable.ai/best-practices) · [Search Trajectories](https://keenable.ai/blog/trajectories-in-improvements-out)

## Octen

**Best for:** Multi-angle discovery (`Broad Search`), deeper-retrieval lookups (`Web Search Premier`), fast official-URL lookups (`Pulse`), current news, structured business and local place records, real UI/slide design references (`Design Search`), visual/reference-image search, and low pay-as-you-go pricing.

**Free & easy start:** Available in **Claude's Connectors Directory** (`OctenAI`), **ChatGPT's Plugins Directory**, and hosted MCP (`https://mcp.octen.ai/mcp`), requiring account sign-in or an API key (no keyless tier). New accounts receive **$5 in free balance** upon registration; Pulse starts at **$0.10–$0.20 per 1,000 calls** and standard Web Search at **$1 per 1,000 calls**.

### Where Octen stands out

- **Specialized operations in one MCP:** Rather than one generic search box, Octen separates **Pulse** (`lite` for fast URLs/titles, or `standard` for highlights and 1st-result full content), **Search** (low-latency lookup), **Web Search Premier** (deeper retrieval and reranking for hard-to-find facts or niche pages), **Broad Search** (multi-angle expansion), **News Search**, **Business Search** (company/person entity cards, SEC EDGAR filing `records`, and ranked sources), **Place Search** (local venue cards with day-of-week hours, open/closed status, ratings, review counts, and optional web pages for recent commentary), **Design Search** (real web pages, app screens, and slides with colors, fonts, and section HTML), **Image Search** (text or reference-image lookup), **Extract** (`standard`, `advanced`, or `auto` page reading), optional provider-side **Search Agent** (`search_agent`, multi-step cited or JSON answers at $0.05–$0.50 per task), and invite-only beta **Video Search**.
- **Full content built into Search:** On pay-as-you-go, requesting full page text alongside Web, Broad, or Premier Search includes the first 10 results free (`$0.50/1k` beyond that; 1st result free on Pulse `standard`), avoiding extra extraction calls. Flat-rate Search Plans bill every full-content result at `$0.50/1k` with no free allowance.
- **What to watch:** Broad Search can run multiple billable sub-queries under the hood; News Search storylines and Business entity cards ignore domain/date filters applied to ranked links, and entity cards can lag recent earnings releases—corroborate key figures in underlying sources. On niche technical or protocol queries, general web results can lean toward syndicated news rewrites; if primary specs, audits, or practitioner write-ups are missing, pivot to another provider (such as Exa, Parallel, or Keenable).

*(Search Agent and hosted-MCP Business SEC `records` verified live on 8 December 2026.)*

**Official docs:** [Octen MCP Server](https://docs.octen.ai/integrations/octen-mcp-server) · [Octen Pricing](https://docs.octen.ai/overview/pricing) · [Octen Skills](https://docs.octen.ai/integrations/octen-skills)

## Perplexity

**Best for:** Pairing fast ranked web search (`Search`) and clean URL reading (`Context`, including historical archived snapshots) with optional provider-generated synthesis (`Ask`, `Reason`, and `Research`) inside one hosted MCP server.

**Access & billing note:** Perplexity's hosted MCP (`https://api.perplexity.ai/mcp`) supports OAuth sign-in or an API key, but **requires an API organization with billing enabled** (there is no keyless free tier, and a consumer Perplexity Pro subscription does not cover API/MCP usage). Paid Search rates are low once funded: **$1/1,000** for Fast Search, **$5/1,000** for standard Web Search, and **$1/1,000 URLs** for Context.

<span id="fast-or-standard-search"></span>
<span id="read-known-urls-with-context"></span>
### Where Perplexity stands out

- **Fast vs. standard Search (`search_type`):** Use `fast` ($1/1k) for routine lookups and `web` ($5/1k) for harder, ambiguous questions—both return ranked sources without a generated narrative so your own assistant does the writing.
- **Context, Time Machine & URL scoring (`snapshot_as_of`, `criteria`):** `perplexity_context` reads 1–50 known URLs as clean Markdown or focused highlights, with `max_age_seconds: 0` for a live read, `snapshot_as_of` for an archived copy as of a past cutoff date, or optional `criteria` for 1–5 yes/no probability checks directly over those supplied URLs. On JavaScript-rendered single-page apps, check that `status: ok` returned real body text rather than a short title or navigation shell (and fall back to Parallel or Keenable Fetch if needed).
- **Built-in synthesis tiers when you want them:** `perplexity_ask` (quick cited answer), `perplexity_reason` (structured comparison/trade-offs), and `perplexity_research` (deep literature-style investigation) run Perplexity's own Agent API presets rather than your assistant's model. Inspect cited sources before relying on generated prose.

**Official docs:** [Perplexity MCP Server](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) · [Perplexity Pricing](https://docs.perplexity.ai/docs/getting-started/pricing) · [Fast Search](https://docs.perplexity.ai/docs/search/fast-search) · [Context Quickstart](https://docs.perplexity.ai/docs/context/quickstart) · [Perplexity CLI (`pplx`)](https://docs.perplexity.ai/docs/cli/overview)

## Optional: authenticated X-native evidence

General web search cannot reliably read live X threads, exact timestamps, counts, or your own saved bookmarks. When a task depends on what people actually posted on X, connect an authenticated read-only X interface—either **[xurl](https://github.com/xdevplatform/xurl)** or X's official read-only MCP endpoint (`https://api.x.com/mcp?read_only=true`).

Keep X research read-only unless you separately authorize posting, replying, or bookmark edits, and check which developer account is billed for X API usage.

## Combining providers without duplicating work

Start with **one** provider. Add a second only when it fills a distinct job—for example:

- **Exa** for company/people discovery or podcast transcripts + **Parallel** for deep PDF extraction or batch list enrichment.
- **Keenable** for high-volume general web passages + **Exa** for semantic company records.
- **Octen** for broad multi-angle news or local places + **authenticated X** for direct reactions from primary voices.

Avoid sending the same query to three providers by default unless you explicitly want cross-coverage (as in a market map).

## Other tools to explore

This guide focuses on five core search providers to stay practical and maintainable. Two adjacent tools are also worth exploring depending on your workflow:

- **[Firecrawl](https://www.firecrawl.dev/):** Strong for crawling sites, structured web scraping, and specialist document extraction.
- **[TinyFish](https://www.tinyfish.ai/):** Combines web search and page reading with interactive browser automation for sites that require clicking or navigation.

## Continue reading

- [Connecting and testing providers](connecting-providers.md)
- [Research prompt cookbook](research-prompts.md)
- [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## Official documentation

- [Exa MCP](https://exa.ai/docs/reference/exa-mcp)
- [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart)
- [Keenable MCP](https://docs.keenable.ai/mcp-server)
- [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server)
- [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server)
- [xurl (X CLI)](https://github.com/xdevplatform/xurl)
- [X MCP](https://docs.x.com/tools/mcp)
- [Choosing research tools (overview)](README.md)
