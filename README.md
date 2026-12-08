# Choose Your AI. Choose How It Searches.

Better search amplifies whatever AI you can afford. Connect a free search tool in 30 seconds to give free and $1–$10/month open-weight tools frontier-grade web search—and catch what ChatGPT, Claude, or Grok built-in search quietly misses.

Built-in search passes quick lookups, so it feels “good enough.” The catch is what it silently leaves out—missed prospects in a sales list, skipped local shops, or scraper links instead of live records.

We asked for **currently in-stock roasted decaf whole beans sold directly on Singapore roasters’ own stores (150g–250g preferred, no marketplaces)**, with decaf method and SGD price.

| What we compared (30 November 2026) | ChatGPT built-in search & fetch only | Parallel + Exa + Keenable (free general web search) |
| --- | --- | --- |
| **Verified in-stock local roasters (standard 150g–250g bags)** | **6 roasters** (`Cafe Specialists`, `Zero Coffee`, `Huggs`, `Allpress SG`, `Tiong Hoe`, `Common Man`), plus **Bacha Coffee**’s 11 CO₂-decaf 100g sachets (**7 roasters / 17 coffees** total) | **15 roasters / 16 coffees (`2.5×` standard-bag shortlist)** — every one ChatGPT verified **plus 9 more** |
| **Notable local options missed or skipped** | Headlined `Cafe Specialists` (cached `S$12.90`, live `S$14.00`, process `Not stated`); **0 Swiss Water** local roasters verified | Verified **[Parchmen & Co](https://www.parchmen.co/products/decaf-colombia-excelso)** (`S$12.00`/150g entry bag), **[Foreword Coffee](https://forewordcoffee.com/products/colombia-tolima-decaf)** (`S$16.35`/200g), and Singapore’s only verified Swiss Water pick (**[Cowpresso](https://cowpressocoffee.sg/products/decaf-colombia-maragogipe)**, `S$18.00`/250g) |
| **Store pages ChatGPT dropped or missed** | Declined **3** (`Cowpresso` bag-size menus unreadable, `Sarnies` 250g price unreadable, `PPP Coffee` backorder notice) and completely missed **6** others | Verified all **3** ChatGPT declined (`Cowpresso` ×2, `Sarnies`, `PPP Coffee`) plus all **6** it missed (`Parchmen & Co`, `Foreword`, `Kings Cart`, `Dutch Colony`, `Coffee N' U`, `Flip`) |
| **Provider coverage in the combined log** | Single bundled search engine | Across our combined run, **Exa** appeared on **14 of 15** roasters, **Parallel** on **11**, and **Keenable** on **3** (appearance counts in one combined run, not a head-to-head test) |

**What built-in search quietly missed:** 60% of the local standard-bag market (9 of 15 roasters) stayed invisible, including the lowest entry bag (S$12/150g) and Singapore’s only verified Swiss Water decaf.

**Note:** Cached reads on *both* sides missed one live price change (Cafe Specialists rose from S$12.90 to S$14.00 on 30 Nov). We pooled three free providers here for full coverage, though you only need **one** to start below.

**[Connect a free search provider](#start-with-a-question-and-one-provider)** · **[Prompt & verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30)** · **[Read the full guide](docs/README.md)**

## The pieces, in plain language

| Term | What it means here |
| --- | --- |
| **Model** | The AI brain that reads your question, weighs the evidence, and writes the answer—such as GPT, Claude, Gemini, or open-weight models like DeepSeek. |
| **Application** | The app where you chat and plug in tools (sometimes called a harness)—such as ChatGPT, Claude, OpenCode, Command Code, or Cursor. |
| **Provider** | A dedicated search service that finds web pages, reads PDFs, or pulls structured datasets for your AI—such as Exa, Parallel, Keenable, Octen, or Perplexity. |
| **Plugin, connector, or MCP** | The plug linking your AI app to a search provider. ChatGPT calls them plugins, Claude calls them connectors, and many apps use **MCP**, a universal standard for connecting tools to AI. |
| **Skill** | A free research playbook you can add to your AI app so it picks better parameters, batches page reads, and verifies sources automatically. |

**Search** finds pages. **Fetch (retrieval)** reads full pages or PDFs so your AI can quote them accurately. **Calibrated decisions** score live evidence with calibrated probabilities (for example, *"Is EU ETIAS live today?"* → `0.18`, with the source link) or refuse when sources conflict. Some providers also offer delegated research modes that run their own model to write a report instead of your chosen assistant.

## Why choose them separately?

- **Wider coverage and structured indexes:** Dedicated company, filing, paper, and transcript indexes uncover more of the market with structured fields attached.
- **Control where it looks:** Limit search to official sites, recent dates, full PDFs, or public records instead of relying on top snippets.
- **Calibrated confidence, not just confident prose:** Dedicated decision layers (Parallel, Exa, Perplexity) return probabilities—or refuse when pages conflict—so shortlists do not drift and policy checks catch hidden exceptions. *(In our [8–9 Dec paid Claude `opus-5-5` baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08), **Claude.ai Web** was blocked on ClinicalTrials.gov’s search/API (`6/17` partial, `1/6` India recruiting), missed 9+ Singapore decaf roasters including the 4 cheapest bags (`9` found), and returned `14/15` `not found` for UK startup growth (`0/15` tracked); **Claude Code** reached `17/17` via the open JSON API, brute-forced `12` decaf roasters in 105 turns / $1.19, and still hit `0/15` YoY growth on UK startups in 74 turns / $1.15.)*
- **Strong search on accessible $0–$10/month plans:** Global workspaces like OpenCode and Command Code (desktop apps and CLIs) offer $0–$10/month tiers powered by fast-improving open-weight models—great for everyday research and writing even if you never code. Add one free search provider at no extra cost.

## Four questions to try

- **What the web said before a date (Keenable — free, no card, directory or MCP):** Search the web index *as it stood on a past date* (`query_time`) across many sites, not just one Wayback URL. [Time-machine prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-what-the-web-or-a-page-said-before-a-past-date).
- **Buyers, competitors & startups (Exa — $10/month free credits, no card, directory or MCP):** Map startups with headcount and growth—in our 8 Dec UK startup head-to-head ([verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08)), one free Exa call (`0.82 s`) returned **16 strict qualifiers (13 new; 12 → 25 combined)** with **11/16 YoY growth** (+2 MoM) vs. **0/15** from 74-turn paid Claude Code built-in search (`$1.15`). [Market-map prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#build-a-startup-market-map) · [Buyer & positioning prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#research-what-buyers-want-and-how-competitors-position-a-product) · [Find experts & speakers](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#find-domain-experts-or-speakers).
- **Live public registries & official PDFs (Parallel or Keenable — free; custom MCP URL on Claude Free or MCP apps for registries):** Query ClinicalTrials.gov and PubMed directly for free (`https://mcp.parallel.ai/mcp`; paid plans on ChatGPT web)—on 30 Nov, Parallel returned **5 trials actively recruiting in India (from 17 study-level matches)** where ChatGPT built-in returned 3 mirror links ([verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30)). [Live registry lookup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#look-up-a-structured-registry-record) · [PDF & policy check](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#read-one-long-page-or-pdf-cleanly).
- **Local places & day-of-week hours (Octen — $5 free signup; Parallel Places — custom MCP):** Check day-of-week hours, open/closed status, ratings, and visitor caveats instead of stale “Top 10” blogs. [Local places & hours prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-local-places-and-current-hours).

Browse all 28 short prompts in the [prompt cookbook](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) (including [calibrated shortlist screening & policy checks](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#calibrated-decisions-judgment-over-evidence)), or [connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).

## Start with a question and one provider

The guide compares five web providers (Exa, Parallel, Keenable, Octen, Perplexity) plus authenticated X neutrally. To start with no credit card, pick **Parallel** (no account), **Exa** ($10/month free credits), or **Keenable** (100k free requests/month).

### 1. Connect one free search tool (30 seconds)

**Nothing downloads to your device, no credit card, and you can switch it off in one click:**

- **ChatGPT (Web, Desktop, Mobile — including Free):** Open [Exa](https://chatgpt.com/plugins/exa?open_in_app) *(sales & company lists — free account)* or [Parallel](https://openai.com/business/plugins/parallel-search/) *(general search — no account)* in **Plugins**, turn it on, and start a new chat. **Keenable** (100k free/month; stick to public topics) is also listed. For live registries, calibrated decisions, or Exa filters later, see [Level 2 setup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#choose-an-access-route) (custom MCP URLs on ChatGPT web require a paid plan).
- **Claude (Web, Desktop, Cowork, Mobile — including Free):** New chat → **+** → **Add connector** → turn on [Parallel Search](https://claude.com/marketplace/connectors/parallel-search) *(no account)*, **Exa** *(free account)*, or **Keenable Web Search** *(100k free/month; public topics)*. For registries, calibrated decisions, or Exa filters, use [Level 2 setup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#choose-an-access-route) (Claude Free includes one custom remote MCP connector).
- **Other AI apps & CLIs (OpenCode, Command Code, Cursor, Grok Bot, Codex, Claude Code, Droid):** Paste `https://mcp.parallel.ai/mcp`, `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`, or `https://api.keenable.ai/mcp` into MCP settings—see the [connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).

**Tip & privacy:** Switch connectors off for everyday emails to save free chat limits. This page is only a guide—nothing you search passes through it; your AI app sends only the search query directly to the provider you pick. Start with public topics on free tiers.

### 2. Pick a ready-made test and run it twice (connector ON vs. OFF)

Pick one test below, run it in a fresh chat with your connector **ON**, then run it again with the connector **OFF** (deleting the first line) and compare.

**Test 1 — Everyday local shopping (works with Parallel, Exa, or Keenable):**

```text
Use my connected search plugin/provider (e.g., Parallel or Exa, not built-in web search). If none is connected, stop and tell me.

Find currently in-stock roasted decaf whole coffee beans sold directly on local specialty coffee roasters' own online stores in Singapore (no marketplaces or blog listicles; swap in your own city if you prefer). Give a table with roaster name, exact coffee name, direct product URL, decaffeination method quoted from the page, smallest 150g–250g whole-bean bag price, and stock status. Only include product pages you actually opened and verified.
```

**Test 2 — Sales & ICP company list (best with Exa’s free company index):**

```text
Use my connected search plugin/provider (e.g., Parallel or Exa, not built-in web search). If none is connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams (swap in your own target region or ICP if you prefer). For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does.
```

**Test 3 — Live public registry check (Parallel custom MCP `https://mcp.parallel.ai/mcp` — Claude Free & MCP apps; paid ChatGPT plans):**

```text
Use my connected Parallel custom MCP registry search (not built-in web search or a Search-only directory plugin). If Parallel's live registry search is not connected, stop and tell me.

Query ClinicalTrials.gov for Phase 3 interventional clinical trials for Type 2 diabetes that are currently RECRUITING in India. Give the exact total count of matching recruiting studies right now (or state explicitly if you cannot verify the exact count), plus a table with exact NCT ID, brief title, lead sponsor, start date, and direct clinicaltrials.gov/study/NCT... link. Do not guess counts or NCT IDs.
```

**Test 4 — Your own topic (any connected provider):**

```text
Use my connected search plugin/provider (e.g., Parallel or Exa, not built-in web search). If none is connected, stop and tell me.

Research: [MY TOPIC — e.g., kids' STEM toys: what parents complain about most, what is trending right now, and how the top 5 brands position their products].

Prefer primary sources (real customer discussions, official product or policy pages, or firsthand interviews) over generic blog listicles. Include direct links, keep verified facts separate from estimates, and tell me if anything could not be verified.
```

- **Chat 1 (ON):** Confirm the tool activity pill names your provider (not generic “Searched the web”). In ChatGPT, name the plugin directly if it falls back.
- **Chat 2 (OFF):** Paste the same prompt **without that first line** and compare what each list found.

Once you see the difference, browse the [28 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/), the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/), or add the [free optional skill below](#what-the-optional-skill-adds).

## What the optional skill adds

**Connector vs. skill:** A **connector** gives your AI a search tool; a **skill** is an optional checklist teaching it how to use that tool well. **Skip this until you use external search regularly.**

The free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.14`) adds a tested playbook across Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X:

- **Gets more from one provider:** Reaches for company/people indexes, clean PDF fetchers, date filters, local hours, and free public registries instead of a plain search box.
- **Cuts wasted turns and model cost:** Batches page reads and skips redundant searches (in the [OpenCode test below](#see-the-approach-in-practice), tested on `v0.12.2`, it finished in 9 turns / 18 calls—40–44% fewer turns than built-in search).
- **Coordinates multiple providers cleanly:** Gives each tool a distinct job without duplicating searches or blurring sources.
- **Warns before paid runs and checks evidence:** Flags gaps honestly, separates primary sources from summaries, and warns before paid delegated runs or partner datasets.

It is plain-text Markdown only—zero code, zero telemetry, and no server run by the author. Works in any app supporting Agent Skills or single-skill ZIP uploads.

**[Explore multi-provider-research on GitHub →](https://github.com/goolamabbas/multi-provider-research)**

<details class="plain-details" id="quick-install">
<summary>Ready to add the optional skill? Show install steps (ZIP upload or 1-line prompt) <span>+</span></summary>
<div class="prose">

- **Point-and-click ZIP upload (no terminal):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest) and upload it in any compatible GUI app (in **Claude** Web/Desktop/Cowork: turn on **Create and edit files** under **Settings → Capabilities**, then **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**).
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` for the current folder only, or see [manual installation](https://github.com/goolamabbas/multi-provider-research#manual-installation). Start a fresh chat and ask your assistant to use `multi-provider-research`.

</div>
</details>

## Do more with less

- **Start for free:** Connect Parallel, Exa, or Keenable to **Claude Free**, **ChatGPT Free**, or **OpenCode’s free models**. Keep connectors off for everyday emails so reading pages does not burn free chat limits.
- **Stay at $1–$10/month:** Global workspaces like [Command Code](https://commandcode.ai/docs/desktop) ($1/month Go and $10/month GOAT; cards, UPI, Alipay, WeChat Pay, crypto) and [OpenCode](https://opencode.ai/desktop) (free models or $10/month Go) ship as regular desktop chat apps and CLIs powered by open-weight models—great for everyday research even if you never code. Unlike frontier labs, they do not bundle a full search stack, so adding a free search provider upgrades them at **no extra cost**.
- **Already paying $20–$200/month?** Higher tiers buy more intelligence and usage, not a different search index. Plugging in a free search provider adds wider coverage and structured data at **no extra cost** on ordinary queries; only delegated runs and partner datasets cost real money.

[Compare provider free tiers, low-cost apps, and when paying is worth it →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## See the approach in practice

We gave one open-weight model (`DeepSeek-V4.1-Flash` in OpenCode) the same clean-energy and EV brief four ways: bare model, OpenCode’s built-in Parallel search, built-in Exa search, and connected Parallel + Exa with the optional skill (`v0.12.2`).

- **Fewer turns, lower cost:** **9 turns** and **18 calls** for **$0.020** model cost (40–44% fewer turns than built-in search; **free** on starter tiers, about $0.067 at list rates).
- **Clean official PDFs and portals:** **0 fetch errors** across 7 live URLs, including an official PDF and a JS-rendered solar portal where built-in fetching failed.
- **Richer primary evidence:** **3/3 verbatim podcast quotes** and **10/10 startups with 1-year headcount growth** (vs. 0/10 on built-in Parallel and 7/10 on built-in Exa).

**[Read the controlled A/B/C/D worked example →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/)**

You do not need two providers to start: connect one free provider first and add a second only when a distinct job calls for it.

## Go deeper

- **[Multi-provider-research on GitHub](https://github.com/goolamabbas/multi-provider-research):** skill package, install instructions, and routing rules.
- **[Choosing research tools for your AI assistant](docs/README.md):** full guide and 28 copyable prompts.
- **[My newsletter introduction](https://paragraph.com/@yusufg-ai-web3-curated-topics/a-practical-guide-to-choosing-external-research-tools-for-ai-agents):** background on the approach.
- **[Artificial Analysis Search Index](https://artificialanalysis.ai/agents/search-api):** benchmark resource alongside your own task-based testing.

**Start with a question, connect one suitable provider, and inspect the evidence. Add the optional skill when reusable guidance would help.**
