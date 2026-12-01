# Choose Your AI. Choose How It Searches.

AI labs compete primarily on intelligence, so their built-in web search is tuned to be fast and good enough for quick questions—not deep coverage or structured data. Connect a dedicated search provider to whatever AI you can afford (from free plans to $200/month subscriptions) for wider coverage, primary sources, and structured datasets, with several offering free access to their search indexes. Setup takes a couple of minutes, even if you never write a line of code.

Built-in search in flagship tools like ChatGPT or Claude already handles quick lookups well—in our late-November checks, ChatGPT passed Wayback lookups on a single help page, clean public PDF extraction, and quick news questions. Where a single bundled search falls short is **breadth across independent primary sites** and **structured discovery**—because an AI subscription subsidizes both intelligence and search, while dedicated search providers compete purely on coverage and clean page parsing.

To see that gap on a completely everyday question—using plain general web search with no special databases—we asked for a local shopping shortlist: **currently in-stock roasted decaf whole coffee beans sold directly on Singapore specialty coffee roasters’ own online stores (150g–250g bags preferred, no marketplaces), quoting each roaster’s decaffeination method, exact bag size, and SGD price directly from its product page.**

| What we compared (30 November 2026) | ChatGPT built-in search & fetch only | Parallel + Exa + Keenable (free general web search) |
| --- | --- | --- |
| **Verified in-stock local roasters (standard 150g–250g bags)** | **6 roasters** (`Cafe Specialists`, `Zero Coffee`, `Huggs`, `Allpress SG`, `Tiong Hoe`, `Common Man`), plus **Bacha Coffee**’s 11 CO₂-decaf 100g sachets (**7 roasters / 17 coffees** total) | **15 roasters / 16 coffees (`2.5×` standard-bag shortlist)** — every one ChatGPT verified **plus 9 more** |
| **Notable local options missed or skipped** | Headlined `Cafe Specialists` (cached `S$12.90`, live `S$14.00`, process `Not stated`); **0 Swiss Water** local roasters verified | Verified **[Parchmen & Co](https://www.parchmen.co/products/decaf-colombia-excelso)** (`S$12.00`/150g entry bag), **[Foreword Coffee](https://forewordcoffee.com/products/colombia-tolima-decaf)** (`S$16.35`/200g), and Singapore’s only verified Swiss Water pick (**[Cowpresso](https://cowpressocoffee.sg/products/decaf-colombia-maragogipe)**, `S$18.00`/250g) |
| **Store pages ChatGPT dropped or missed** | Declined **3** (`Cowpresso` bag-size menus unreadable, `Sarnies` 250g price unreadable, `PPP Coffee` backorder notice) and completely missed **6** others | Verified all **3** ChatGPT declined (`Cowpresso` ×2, `Sarnies`, `PPP Coffee`) plus all **6** it missed (`Parchmen & Co`, `Foreword`, `Kings Cart`, `Dutch Colony`, `Coffee N' U`, `Flip`) |
| **Provider coverage in the combined log** | Single bundled search engine | Across our combined run, **Exa** appeared on **14 of 15** roasters, **Parallel** on **11**, and **Keenable** on **3** (including Sarnies’ direct store URL) |

**A quick caveat:** cached reads on *both* sides lagged one live price move (Cafe Specialists rose from S$12.90 to S$14.00 on 30 Nov), and we pooled three free providers here to see full market coverage—[below](#start-with-a-question-and-one-provider), you only need to connect **one** to start. [Inspect the prompt, ChatGPT transcript, and verification summary →](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30)

**[Connect a free search provider](#start-with-a-question-and-one-provider)** · **[Read the full guide](docs/README.md)**

## The pieces, in plain language

Plain-English translations for the words you will see across the guide:

| Term | What it means here |
| --- | --- |
| **Model** | The AI brain that reads your question, weighs the evidence, and writes the answer—such as GPT, Claude, Gemini, or open-weight models like DeepSeek. |
| **Application** | The app where you chat and plug in tools (sometimes called a harness)—such as ChatGPT, Claude, OpenCode, Command Code, or Cursor. |
| **Provider** | A dedicated search service that finds web pages, reads PDFs, or pulls structured datasets for your AI—such as Exa, Parallel, Keenable, Octen, or Perplexity. |
| **Plugin, connector, or MCP** | The plug that links your AI app to a search provider. ChatGPT calls them plugins, Claude calls them connectors, and many AI apps and agents use **MCP**, a universal standard for connecting tools to AI. |
| **Skill** | A free research playbook you can add to your AI app so it picks the right search parameters, batches page reads, and verifies sources automatically. |

**Search** finds the right pages. **Fetch (retrieval)** reads the full page or PDF so your AI can quote it accurately. Some providers also offer delegated research modes that run the provider’s own model to write a report instead of your chosen assistant.

In this guide, your **intelligence stack** means your application and models. Your **search and retrieval stack** means the tools you connect to find and read sources. The skill helps the assistant decide how to use those tools.

## Why choose them separately?

- **Wider coverage and structured indexes:** One bundled search only shows one slice of the web. Dedicated company, filing, paper, and transcript indexes uncover more of the market with structured fields attached.
- **Control where it looks:** Limit search to official sites, recent dates, full PDFs, or public records instead of relying on whatever top snippets a built-in search pulls back.
- **Strong search on accessible $0–$10/month plans:** Global workspaces like OpenCode and Command Code (available as desktop apps and CLIs) offer a range of plans—including $0–$10/month tiers accessible in emerging markets—powered by fast-improving open-weight models rather than a frontier-lab search stack, and work well for everyday research and writing even if you never code. Connect one free search provider at no extra cost.

You can keep the assistant whose writing and reasoning you already like and add a research capability only when a task calls for it. Some providers also offer their own generated analysis, which is different from retrieving sources for your chosen model to interpret.

## Four questions to try

Once a search provider is connected, you can use it for everyday work and personal projects, not just coding. Each starter below names the route it needs and links straight to a copy-paste prompt in the cookbook:

- **What the web said before a date (Keenable — free, no card, directory or MCP):** Search across the live web index *as it stood on a past date* (`query_time`) when you need historical coverage across many sites—not just a single Wayback-archived URL. [Time-machine prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-what-the-web-or-a-page-said-before-a-past-date).
- **Buyers, competitors & startups (Exa — $10/month free credits, no card, directory or MCP):** Map startups with headcount and growth—in our 28 Nov UK compliance/accounting startup check, one free Exa call expanded ChatGPT’s shortlist from **15 → 34 (`2.3×`)** with tracked growth on **13/20** vs. `not found` on 12/15—or find domain experts and positioning. [Market-map prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#build-a-startup-market-map) · [Buyer & positioning prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#research-what-buyers-want-and-how-competitors-position-a-product) · [Find experts & speakers](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#find-domain-experts-or-speakers).
- **Live public registries & official PDFs (Parallel or Keenable — free; custom MCP URL on Claude Free or MCP apps for registries):** Query live registries like ClinicalTrials.gov and PubMed directly for free (`https://mcp.parallel.ai/mcp`; paid plans on ChatGPT web)—in our 30 Nov India Phase 3 diabetes trial check, Parallel returned **17/17 study-level matches (5 with India sites actively recruiting)** where ChatGPT built-in admitted it could not verify the count and returned 3 mirror links ([verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30))—or give local open-weight workspaces clean PDF extraction. [Live registry lookup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#look-up-a-structured-registry-record) · [PDF & policy check](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#read-one-long-page-or-pdf-cleanly).
- **Local places & day-of-week hours (Octen — $5 free signup, reviews; Parallel Places — custom MCP, hours):** Check day-of-week opening hours, ratings, and recent visitor caveats instead of stale “Top 10” blogs—then confirm critical hours on the venue’s official page. [Local places & hours prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-local-places-and-current-hours).

Browse all 26 short prompts in the [prompt cookbook](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) (including reverse image lookup, personal X bookmarks, API pricing/credit checks, and public-company filings), or [connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).

## Start with a question and one provider

The full guide compares five web search providers (Exa, Parallel, Keenable, Octen, and Perplexity) plus authenticated X neutrally. To try the idea with no credit card, start with **Parallel** (works without an account), **Exa** ($10/month free credits, no card), or **Keenable** (100,000 free requests/month, no card).

### 1. Connect Parallel, Exa, or Keenable in your app

**Not sure which to pick? Start with Parallel** (general web search, no account needed) **or Exa** (company and ICP lists, $10/month free credits, no card). Two clicks, nothing to download:

- **ChatGPT (Web, Desktop, Mobile — including Free):** Install the [Parallel app](https://openai.com/business/plugins/parallel-search/) (no account), [Exa plugin](https://chatgpt.com/plugins/exa?open_in_app) (free account, no card), or **Keenable** in OpenAI’s directory.
- **Claude (Web, Desktop, Cowork, Mobile — including Free):** In a new chat, click **+** → **Add connector**, then connect [Parallel Search](https://claude.com/marketplace/connectors/parallel-search) (no account; Search & Fetch), **Exa** (free account), or **Keenable Web Search**. *(For Parallel’s free ClinicalTrials/PubMed registries, add `https://mcp.parallel.ai/mcp` as a custom connector instead—works on Claude Free and MCP apps; ChatGPT web requires a paid plan for custom MCP.)*

**Two quick notes:** Turn connectors **off** for everyday emails or brainstorming so you don’t burn free chat limits. On **Keenable**’s free tier, stick to public topics (it uses free-tier searches to improve retrieval).

<details class="plain-details">
<summary>Using another AI app (OpenCode, Command Code, Cursor, Grok Bot, etc.) or a CLI? <span>+</span></summary>
<div class="prose">

- **Paste one connector URL into your app’s tool/MCP settings:** `https://mcp.parallel.ai/mcp` (no account; includes free registries), `https://mcp.exa.ai/mcp` (free search/fetch, or add `?login` for a free account’s US$10/month credit), or `https://api.keenable.ai/mcp` (free keyless / 100k/month with account).
- **Need app-by-app steps or terminal commands?** See the [full connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/) for OpenCode, Command Code, Cursor, Claude Code, Codex, Grok Bot, and CLI one-liners.

</div>
</details>

Using a different assistant, or want to compare all five providers first? See the [connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/) and [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/).

### 2. Pick a ready-made test and run it twice (connector ON vs. OFF)

No need to invent a topic from scratch—pick one of the ready-to-paste tests below (or use your own question), run it in a fresh chat with your connector **ON**, then run it again with the connector **OFF** (deleting the first line) and compare the links and coverage side by side.

**Test 1 — Everyday local shopping (works with Parallel, Exa, or Keenable):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Find currently in-stock roasted decaf whole coffee beans sold directly on local specialty coffee roasters' own online stores in Singapore (no marketplaces or blog listicles; swap in your own city if you prefer). Give a table with roaster name, exact coffee name, direct product URL, decaffeination method quoted from the page, smallest 150g–250g whole-bean bag price, and stock status. Only include product pages you actually opened and verified.
```

**Test 2 — Sales & ICP company list (best with Exa’s free company index):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams (swap in your own target region or ICP if you prefer). For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does.
```

**Test 3 — Live public registry check (Parallel custom MCP `https://mcp.parallel.ai/mcp` — Claude Free & MCP apps; paid ChatGPT plans):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Query ClinicalTrials.gov for Phase 3 interventional clinical trials for Type 2 diabetes that are currently RECRUITING in India. Give the exact total count of matching recruiting studies right now (or state explicitly if you cannot verify the exact count), plus a table with exact NCT ID, brief title, lead sponsor, start date, and direct clinicaltrials.gov/study/NCT... link. Do not guess counts or NCT IDs.
```

**Test 4 — Your own topic (any connected provider):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Research: [MY TOPIC — e.g., kids' STEM toys: what parents complain about most, what is trending right now, and how the top 5 brands position their products].

Prefer primary sources (real customer discussions, official product or policy pages, or firsthand interviews) over generic blog listicles. Include direct links, keep verified facts separate from estimates, and tell me if anything could not be verified.
```

- **Chat 1 (connector ON):** Open a fresh chat with your connector enabled, paste the prompt, and check the tool activity above the answer to confirm your provider ran (not generic “Searched the web”).
- **Chat 2 (connector OFF):** Open a fresh chat with the connector turned off, paste the same prompt **without that first line**, and compare what each list found.

Once you see how it compares on your own work, browse the [26 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) or the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/). When you use external search regularly and want your assistant to choose better parameters automatically, you can add the [free optional skill below](#what-the-optional-skill-adds).

## What the optional skill adds

**Connector vs. skill, in plain English:** A **connector** gives your AI access to a search tool (like handing someone a phone). A **skill** is an optional checklist that teaches it how to use that tool well. **You can skip this completely until you use external search regularly.**

When you are ready, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.6`) adds a tested research playbook across Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X:

- **Gets more from even a single provider:** Reaches for structured company and people indexes, clean PDF fetchers, date filters, local reviews, and free public registries instead of treating every tool like a plain search box.
- **Cuts wasted turns and model cost:** Batches page reads, reuses snippets when they already answer the question, and avoids redundant searches (in the [controlled OpenCode test below](#see-the-approach-in-practice), tested on `v0.12.2`, pairing connected MCP tools with the skill finished in 9 turns and 18 calls—40–44% fewer turns than built-in search).
- **Coordinates multiple providers cleanly:** Gives each tool a distinct job when you connect more than one, without duplicating searches or blurring sources.
- **Warns before paid runs and checks evidence:** Flags failed reads or gaps honestly, keeps primary sources separate from provider-written summaries, and warns before launching paid delegated research or partner datasets.

It is an instruction package only (you still connect your own free or paid provider) and works in any app supporting the open Agent Skills standard or single-skill ZIP uploads.

**[Explore multi-provider-research on GitHub →](https://github.com/goolamabbas/multi-provider-research)**

<details class="plain-details" id="quick-install">
<summary>Ready to add the optional skill? Show install steps (ZIP upload or 1-line prompt) <span>+</span></summary>
<div class="prose">

- **Point-and-click ZIP upload (no terminal needed):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest) and upload it in any GUI app that accepts single-skill ZIP uploads. For example, in **Claude** (Web, Desktop, or Cowork—Free through Enterprise plans), turn on **Create and edit files** under **Settings → Capabilities**, then open **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf, or any other Agent Skills-compatible client): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` to install only in the current folder, or follow the [manual installation guide](https://github.com/goolamabbas/multi-provider-research#manual-installation). Then start a fresh chat and ask your assistant to use `multi-provider-research`.

</div>
</details>

## Do more with less

- **Start for free:** Connect a free search provider (Parallel, Exa, or Keenable) to **Claude Free**, **ChatGPT Free**, or **OpenCode’s free models**. Reading pages still counts toward your chat’s message allowance, so keep connectors off for everyday emails or brainstorming and toggle them on only when you need real research.
- **Stay at $1–$10/month:** Global workspaces like [Command Code](https://commandcode.ai/docs/desktop) (desktop app and CLI; plans starting at $1/month Go and $10/month GOAT; accepts cards, UPI, Alipay, WeChat Pay, and crypto) and [OpenCode](https://opencode.ai/desktop) (desktop app and CLI; free models, or $10/month Go alongside higher tiers) offer entry price points accessible in emerging markets where $20–$200/month frontier subscriptions are steep. They deliver strong intelligence for the price through fast-improving open-weight models, and their desktop apps double as regular chat apps even if you never code. Unlike frontier labs (OpenAI, Anthropic, Google, xAI), they do not bundle a full built-in search stack—so adding a free search provider upgrades their research at **no extra cost** on ordinary queries.
- **Already paying $20–$200/month?** Higher tiers buy more intelligence and usage, not a different search index. Keeping your current plan and plugging in a free dedicated search provider adds wider coverage and structured data at **no extra cost** on ordinary queries; only delegated multi-step runs and commercial partner datasets cost real money.

[Compare provider free tiers, low-cost apps, and when paying is worth it →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## See the approach in practice

We gave one open-weight model (`DeepSeek-V4.1-Flash` in OpenCode) the same three-part clean-energy and EV brief four ways: bare model, OpenCode’s built-in Parallel search, OpenCode’s built-in Exa search, and connected Parallel + Exa with the optional routing skill.

- **Fewer turns, lower cost:** Finished in **9 turns** and **18 calls** for **$0.020** in model cost (40–44% fewer turns than built-in search; **free** for search on starter tiers, about $0.067 at list rates).
- **Clean official PDFs and portals:** **0 fetch errors** across 7 live URLs, including an official government PDF and a JavaScript-rendered solar portal where built-in fetching failed or returned empty pages.
- **Richer primary evidence:** Pulled **3/3 verbatim podcast quotes** and **10/10 startups with 1-year headcount growth** (compared with 0/10 on built-in Parallel and 7/10 on built-in Exa).

**[Read the controlled A/B/C/D worked example →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/)**

You do not need two providers to start: connect one free provider first and add a second only when a distinct job calls for it. Full memos, configs, and raw logs are published in the repository for inspection.

## Go deeper

- **[Multi-provider-research on GitHub](https://github.com/goolamabbas/multi-provider-research):** the skill package, installation instructions, and routing rules.
- **[Choosing research tools for your AI assistant](docs/README.md):** the detailed guide and copyable prompts, including examples that combine providers.
- **[My newsletter introduction](https://paragraph.com/@yusufg-ai-web3-curated-topics/a-practical-guide-to-choosing-external-research-tools-for-ai-agents):** more context on the approach.
- **[Artificial Analysis Search Index](https://artificialanalysis.ai/agents/search-api):** a benchmark resource to explore alongside your own task-based testing.

**Start with a question, connect one suitable provider, and inspect the evidence. Add the optional skill when reusable guidance would help.**
