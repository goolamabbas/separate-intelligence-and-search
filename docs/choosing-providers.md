# Choosing an external research provider

[← Home & 5-minute setup](../README.md)

This guide compares five web search providers—[Exa](https://exa.ai/), [Parallel](https://parallel.ai/), [Keenable](https://keenable.ai/), [Octen](https://octen.ai/), and [Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)—plus optional authenticated X access. Rather than declaring winners, it explains **what each provider distinctly brings**, how access works, and when to reach for it.

**Scope:** Leads with **hosted MCP** so the same setup works in every MCP-capable app. Agents with shell access can pair MCP with provider CLIs—[`parallel-cli`](https://docs.parallel.ai/integrations/cli) (FindAll/enrichment), Perplexity's [`pplx`](https://docs.perplexity.ai/docs/cli/overview), or [`xurl`](https://github.com/xdevplatform/xurl) for X—when a capability lives outside MCP. Check linked official docs for live schemas and rates; see [Connecting providers](connecting-providers.md#choose-an-access-route) for setup and [Costs and access](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/#provider-allowances-and-access) for pricing.

[Choosing research tools for your AI assistant](README.md)

## Quick chooser

| If you need… | Good starting point | Why it fits |
| --- | --- | --- |
| Primary engineering write-ups, technical forums, company/people/job lists, filings/earnings/macro, legal/health/science, places/transit/flights, or podcasts | **Exa** | Semantic search plus 27 structured Exa Library collections inside ordinary Search; $10/month free credits, no card. |
| Clean web/PDF excerpts, live public registries, consumer lookups (Places/Shopping/Flights/Hotels), or batch enrichment | **Parallel** | No-account ("keyless") MCP; strong PDF/JS fetch, free live registries + `fast` Places, authed Shopping/Flights/Hotels, and FindAll / Task Group batch tools. |
| High-recall web search, long-document passages, clean PDF/JS fetch, or point-in-time index queries | **Keenable** | Dynamic passage selection across long pages, PDF/JS fetch, `query_time` historical index search, and 100k free monthly requests (no card). |
| Multi-angle discovery, harder fact lookups, current news, business cards & SEC filings, local places, UI/slide design references, or image search | **Octen** | Dedicated tools for Broad, Premier, News, Business (SEC filings), Place, Design (screenshots, styles, HTML), Image, fast URL lookup (Pulse), and optional Search Agent. |
| Quick cited answer/reasoning, or archived URL snapshots (`snapshot_as_of`) | **Perplexity** | Combines raw Search + URL Context reading (including archived snapshots) with optional Ask, Reason, and Research synthesis. |
| Calibrated probability checks inside search/fetch, shortlist screening, or catching conflicting pages | **Exa** or **Perplexity** | Decisions inside filtered Search (Exa: `$0` added to Search) or 1–5 yes/no checks on known URLs (Perplexity Context). |
| Original posts, thread clarifications, trends, or saved bookmarks on X | [**Authenticated X**](#optional-authenticated-x-native-evidence) | Web search cannot substitute for authenticated X data or personal bookmarks. |

**Start with hosted MCP:** Copy the two starter hosted URLs on the [homepage](https://goolamabbas.github.io/separate-intelligence-and-search/#start) (or all five in [Connecting providers](connecting-providers.md#choose-an-access-route)) rather than stripped 1-click directory plugins.

## Retrieval and provider-side synthesis

| Mode | What happens | Good default for |
| --- | --- | --- |
| **Search & Fetch (retrieval)** | Returns links, excerpts, structured records, or clean page text for **your chosen assistant** to read and write the answer. | Comparing primary docs, structured lookups, keeping reasoning in your model. |
| **Calibrated Decisions (judgment over evidence)** | Returns typed yes/no, choice, or rating probabilities plus citations inside filtered Search (**Exa Decisions**) or on known URLs (**Perplexity Context `criteria`**). **Your assistant** thresholds and decides what to fetch next. | Screening shortlists on shared criteria, policy checks with hidden catches, or gating follow-ups ([examples](research-prompts.md#calibrated-decisions-judgment-over-evidence))—not open-ended summaries. |
| **Agent / Research (provider synthesis)** | Provider runs its own model and multi-step workflow to return a finished report or structured table. | Deep multi-source reports, large list enrichment, or partner datasets. |

**Why calibrated decisions change agentic search (Retrieve → Judge → Act):** Traditional search loops dump raw snippets into your main assistant to read, weigh, and guess—burning context tokens and inviting confident prose when pages disagree or say nothing. Embedding a calibrated judgment layer turns search into a **decision primitive**: **(1) Retrieve** filtered live pages, **(2) Judge** them into calibrated probabilities or explicit refusals, and **(3) Act** in your main AI on clear thresholds (pass high confidence, drop clear fails, and re-search or flag the uncertain middle band).

**Two rules:** Watch for cost jumps on delegated runs (check budget controls first), and open primary links before relying on any provider-written summary. For strict assistant-only synthesis, see the [model boundary clause](research-prompts.md#model-boundary).

## Exa

**Best for:** Semantic discovery (primary engineering write-ups, technical forums, audits, podcast transcripts), structured company/people/paper/flight indexes, and optional deep enrichment via Exa Agent and Connect partners.

**Access:** Scoped hosted MCP URL ([setup](connecting-providers.md#choose-an-access-route)) for filters, Decisions, and control over `agent_run` (1-click directory connectors also exist for ChatGPT/Claude/Grok Build (formerly Cursor), but omit `web_search_advanced_exa` and may enable billable `agent_run` by default). Free Starter accounts get **$10/month recurring credits + $10 bonus, no card**.

<span id="specialized-search-indexes"></span>
<span id="describe-the-evidence-you-want"></span>
### Where Exa stands out

- **Semantic discovery & Exa Library (27 collections in ordinary Search):** Understands natural-language descriptions of the ideal source, not just keywords—phrase preferences positively ([search habits](research-prompts.md#how-to-ask-better-search-questions)) and prefix regulatory or official-rule queries with *"Prefer a specific primary or official answer page."* [Exa Library](https://exa.ai/library) spans 27 structured collections across 9 domains inside ordinary Search (upgraded on Exa 3.1 at no extra cost): companies/people/jobs (`category:company` with LinkedIn-derived headcount, YoY growth, funding), earnings calls/slide decks/SEC filings/13F holdings, macro indicators (World Bank, BLS, IMF, OECD, Eurostat, FRED), legal/court/PACER/patents, health (drugs, FDA/EMA, *weekly-updated* clinical trials), science (UniProt/AlphaFold, ClinVar), and live data (Places with hours/ratings/busiest times/reviews, Transit stops/lines, Flights, weather, podcasts). Target Library cards explicitly with `includeDomains: ["exa.ai"]` when needed; use Parallel's live registry API when exact real-time clinical-trial recruiting counts matter. Explicit `category`, domain, date, freshness, and `decisions` controls require the scoped hosted MCP URL (`web_search_advanced_exa`; note `objective` is live on `web_search_exa` and REST `/search`, not yet on `web_search_advanced_exa`).
- <span id="podcast-transcripts-through-search"></span><span id="request-places-content-during-search"></span>**Podcasts, Places & Flights:** Ordinary Exa Search pulls indexed podcast transcripts (with speaker/timestamps; coverage varies by show), Places cards automatically in Auto/Lite (request content during Search rather than follow-up Fetch), and [Exa Flights](https://exa.ai/blog/flights) pages (`exa.ai/library/flights/...`) with live statuses and airport boards.
- **Calibrated judgment inside Search ([Exa Decisions](https://exa.ai/docs/search/decisions)):** Powered by TypeSafe's Jev model inside `web_search_advanced_exa` alongside domain, date, category, and freshness filters, returning ranked links plus up to 100 typed yes/no, choice, or rating probabilities (or explicit refusals) at `$0` extra Search fee. Over hosted MCP today, Exa is the only search provider that embeds calibrated judgment directly inside filtered web Search (by contrast, Perplexity Context `criteria` scores known URLs you already have, and Parallel `web_decisions` is a separate standalone decision tool). For building deeper Exa Decisions workflows or `decisions` + `outputSchema` pipelines, see the dedicated [Exa Decisions guide](https://goolamabbas.github.io/curated-skills/skills/exa-decision/index.html).
- **Auto vs. Lite & Fetch:** `auto` is default; `lite` is faster/cheaper from cache. Check that Exa Fetch returns real body text on JS-heavy SPAs (fall back to Parallel or Keenable Fetch if needed).
- **Direct-API Snapshot & Dynamic Highlights:** Programmatic API adds [Snapshot](https://exa.ai/docs/search/snapshot) (`snapshotAsOf`, paid Developer 5-month/100-request cap or Enterprise) and [Dynamic Highlights](https://exa.ai/docs/search/highlights) (`Exa-Beta: dynamic-highlights-2026-08-28`). Neither is on default MCP.
- **What to watch:** Company headcount and YoY growth are LinkedIn-derived estimates—tiny or post-stealth teams can show inflated percentages (verify key accounts before outreach). Signed-in 1-click Exa enables billable `agent_run` by default; use the scoped URL to keep ordinary Search predictable.

<span id="when-agent-ultra-is-worth-it"></span>
### Exa Agent, Connect partners, and Ultra (optional)

- **Exa Agent** runs multi-step research and structured JSON list-building (requires sign-in or API key).
- **Exa Connect** adds metered third-party datasets inside Agent: **Similarweb** (web traffic), **Fiber.ai** (B2B firmographics), **Financial Datasets** (US public filings), **Baselayer** (US business verification), **Particle** (podcast analytics), **Polymarket** (prediction odds; $0 partner fee), **Macrobond** (macro time series; $0 partner fee), **Affiliate.com** (shopping), and **Jinko** (bookable airfare/hotels, distinct from Exa Flights schedules above).
- **Agent Ultra:** Highest-effort mode for comprehensive list-building ($20 default cap unless an API budget cap is set; see our [archived 26 Sep Exa Ultra run](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/archive/exa-ultra-case-study) for a $11.66 / 92-search example).

**Official docs:** [Exa MCP](https://exa.ai/docs/reference/exa-mcp) · [Best Practices](https://exa.ai/docs/search/best-practices) · [Library](https://exa.ai/library) · [Data Index](https://exa.ai/docs/search/data/overview) · [Pricing](https://exa.ai/pricing) · [Agent](https://exa.ai/docs/agent/quickstart) · [Connect](https://exa.ai/docs/agent/connect/overview)

## Parallel

**Best for:** Objective-shaped excerpts from primary technical, financial, legal, and healthcare docs; clean Markdown from PDFs and JS-heavy pages; no-account MCP testing; free live public registries; and batch enrichment.

**Access:** 1-click installs at [parallel.ai/mcp](https://parallel.ai/mcp) or no-account ("keyless") MCP (`https://mcp.parallel.ai/mcp`). Orgs with a card on file receive **$5/month free credits**.

### Where Parallel stands out

- **Objective + keyword search:** `web_search` takes both a natural-language `objective` and keyword queries, returning focused excerpts tuned for AI reasoning.
- **Strong page & PDF extraction:** `web_fetch` reads up to 20 URLs per call and handles PDFs and JS-heavy sites reliably (excerpts by default, or full Markdown).
- **Public registries, consumer tools & connection surfaces:** Direct hosted MCP (`https://mcp.parallel.ai/mcp`) works without an account for `find_verticals` / `search_vertical`—covering free live registries (ClinicalTrials.gov, PubMed, bioRxiv, ChEMBL, CMS Medicare, NPI Registry) and `fast`-mode **Places** (weekly hours, rating tier, `open_now`)—plus `fast`-mode `image_search` and an optional standalone `web_decisions` endpoint. Signing in unlocks `advanced` Places, **Shopping** (46 markets), **Flights** (itineraries + booking links), **Hotels**, full `image_search`, and `web_research` (directory plugins have historically exposed `web_search` and `web_fetch` only—verify live before relying on them for registries or consumer lookups).
- **Batch workflows:** **FindAll** (verified entity discovery), **Entity Search**, and **Task Group** / `enrich` live in [`parallel-cli`](https://docs.parallel.ai/integrations/cli) and the API rather than keyless `web_search` MCP.
- **What to watch:** Parallel's `companies.search` dataset does not provide tracked YoY headcount growth (use Exa `category:company` when connected), and cached fetches can lag live price/policy edits—confirm fast-changing pages with live fetch enabled.

**Official docs:** [Parallel MCP Hub](https://parallel.ai/mcp) · [MCP Quickstart](https://docs.parallel.ai/integrations/mcp/quickstart) · [Pricing](https://docs.parallel.ai/getting-started/pricing) · [Parallel CLI](https://docs.parallel.ai/integrations/cli)

## Keenable

**Best for:** High-recall general web search, dynamic passages from long documents, clean PDF/JS fetch, point-in-time (`query_time`) index queries, and generous free monthly volume.

**Access:** Claude Connectors (`Keenable Web Search`), ChatGPT Plugins, Grok Build/VS Code 1-click, or no-account ("keyless") MCP (shared per-IP hourly limits). Free account (no card) unlocks **100,000 free requests/month** with no hourly cap.

### Where Keenable stands out

- **Dynamic passages across long docs:** Selects the most relevant passages from deep inside long pages, often answering policy or technical questions without a separate fetch.
- **Precise date & point-in-time controls:** Supports `published_after`/`published_before`, `acquired_after`/`acquired_before`, and `query_time` (search the web index as it stood on a past date). On breaking technical topics, pair `published_after` with domain filters or pivot if syndicated rewrites dominate.
- **Clean Fetch:** `fetch_page_content` returns Markdown for up to 10 URLs keyless (20 with API key), handling PDFs and JS pages (raise `max_chars` above the 20,000-char batch default for long PDFs; `max_age_hours: 0` forces a live read). `get_billing` reports list prices keyless or org balance when signed in.
- **Privacy note:** Keenable logs queries, URLs, and results on keyless and default-policy accounts—stick to public facts unless your org has zero data retention.

**Official docs:** [Keenable MCP](https://docs.keenable.ai/mcp-server) · [Pricing](https://keenable.ai/pricing) · [Best Practices](https://docs.keenable.ai/best-practices)

## Octen

**Best for:** Multi-angle discovery (`Broad`), deeper retrieval (`Premier`), fast official-URL lookup (`Pulse`), news, business cards & SEC filings, local places, UI/slide design references, and image search.

**Access:** Claude Directory (`OctenAI`), ChatGPT Plugins, or hosted MCP (`https://mcp.octen.ai/mcp`), requiring sign-in or API key (no keyless tier). New accounts get **$5 free balance**; Pulse starts at **$0.10–$0.20/1k** and Web Search at **$1/1k**.

### Where Octen stands out

- **Specialized operations in one MCP:** **Pulse** (`lite` URLs or `standard` highlights + 1st full-content result), **Search**, **Web Search Premier** (deeper retrieval/reranking), **Broad Search** (multi-angle expansion), **News**, **Business** (entity cards, SEC EDGAR `records`, ranked links), **Place** (day-of-week hours, open/closed status, ratings, review counts, optional web pages), **Design** (real web/app/slide references with colors, fonts, HTML), **Image** (text or reference-image lookup), **Extract** (`standard`/`advanced`/`auto`), optional **Search Agent** (`$0.05–$0.50/task`), and invite-only beta **Video Search**.
- **Full content built into Search:** Pay-as-you-go includes the first 10 full-content results free (`$0.50/1k` after; 1st result free on Pulse `standard`). Flat-rate Search Plans bill all full-content results at `$0.50/1k`.
- **What to watch:** Broad Search runs multiple billable sub-queries; News storylines and Business entity cards ignore link-level domain/date filters and can lag recent earnings—verify key figures in underlying filings. Pivot if niche technical queries return syndicated rewrites. *(Search Agent and hosted-MCP Business SEC `records` verified live 8 December 2026.)*

**Official docs:** [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) · [Pricing](https://docs.octen.ai/overview/pricing) · [Octen Skills](https://docs.octen.ai/integrations/octen-skills)

## Perplexity

**Best for:** Fast ranked web search (`Search`) and clean URL reading (`Context`, including archived snapshots) paired with optional provider-generated synthesis (`Ask`, `Reason`, `Research`) in one hosted MCP server.

**Access:** Hosted MCP (`https://api.perplexity.ai/mcp`) via OAuth or API key on a **funded API organization** (no keyless tier; consumer Pro does not cover API/MCP). Rates: **$1/1k** Fast Search, **$5/1k** Web Search, **$1/1k URLs** Context.

<span id="fast-or-standard-search"></span>
<span id="read-known-urls-with-context"></span>
### Where Perplexity stands out

- **Fast vs. standard Search (`search_type`):** `fast` ($1/1k) for routine lookups, `web` ($5/1k) for ambiguous questions—both return ranked sources for your own assistant.
- **Context, Time Machine & URL scoring (`snapshot_as_of`, `criteria`):** `perplexity_context` reads 1–50 known URLs as Markdown or highlights, with `max_age_seconds: 0` for live reads, `snapshot_as_of` for archived copies as of a past date, or `criteria` for 1–5 yes/no probability checks over those URLs. On JS-heavy SPAs, confirm `status: ok` returned real body text rather than a short nav shell.
- **Built-in synthesis presets:** `perplexity_ask` (quick answer), `perplexity_reason` (trade-offs), and `perplexity_research` (deep investigation) run Perplexity's own Agent API presets—inspect cited sources before relying on generated prose.

**Official docs:** [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) · [Pricing](https://docs.perplexity.ai/docs/getting-started/pricing) · [Fast Search](https://docs.perplexity.ai/docs/search/fast-search) · [Context](https://docs.perplexity.ai/docs/context/quickstart) · [CLI (`pplx`)](https://docs.perplexity.ai/docs/cli/overview)

## Optional: authenticated X-native evidence

Web search cannot reliably read live X threads, timestamps, counts, or your saved bookmarks. Connect an authenticated read-only X interface—**[xurl](https://github.com/xdevplatform/xurl)** or X's read-only MCP (`https://api.x.com/mcp?read_only=true`)—and check which developer account is billed before running queries.

## Combining providers without duplicating work

Start with **one** provider; add a second only for a distinct job—for example, **Exa** (company/podcast discovery) + **Parallel** (PDF extraction or batch enrichment), **Keenable** (high-volume passages) + **Exa** (company records), or **Octen** (news/local places) + **authenticated X** (primary voices). Avoid duplicating the same query across three providers unless you explicitly want cross-coverage.

## Other tools to explore

- **[Firecrawl](https://www.firecrawl.dev/):** Site crawling, structured scraping, and specialist document extraction.
- **[TinyFish](https://www.tinyfish.ai/):** Web search and page reading paired with interactive browser automation.

## Continue reading

- [Connecting and testing providers](connecting-providers.md) · [Research prompt cookbook](research-prompts.md) · [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## Official documentation

- [Exa MCP](https://exa.ai/docs/reference/exa-mcp) · [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) · [Keenable MCP](https://docs.keenable.ai/mcp-server) · [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) · [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) · [xurl](https://github.com/xdevplatform/xurl) · [X MCP](https://docs.x.com/tools/mcp) · [Guide overview](README.md)
