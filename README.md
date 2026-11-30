# Choose Your AI. Choose How It Searches.

AI labs compete primarily on intelligence, so their built-in web search is tuned to be fast and good enough for quick questions—not deep coverage or structured data. Connect a dedicated search provider to whatever AI you can afford (from free plans to $200/month subscriptions) for wider coverage, primary sources, and structured datasets, with several offering free access to their search indexes. Setup takes a couple of minutes, even if you never write a line of code.

Built-in search in flagship tools like ChatGPT or Claude already handles quick lookups well (on 28 November 2026, ChatGPT’s GPT-6.2 Astra passed three everyday checks: timestamped podcast quotes, five recent UK startups, and a quiet Notion PDF-export deprecation). Where it falls short is structured discovery—because an AI subscription subsidizes both intelligence and search, while a dedicated search provider’s entire business depends on deeper indexes and cleaner retrieval.

To see that gap in practice, we asked for a real market map: **15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting, including founding year, employee count, and 1-year headcount growth.**

| What we compared (28 November 2026) | ChatGPT built-in search (GPT-6.2 Astra) | Exa company search (1 call, free tier) |
| --- | --- | --- |
| **Qualifying UK startups found** | 15 startups (5 drawn from Y Combinator profiles) | **20 startups** (founded 2023–2025, 2–17 employees) in one call |
| **Overlap between the two lists** | Only **1 company overlapped** ([Diligent](https://godiligent.ai/)) | **19 startups** built-in search never surfaced |
| **1-year headcount growth** | **`not found` on 12 of 15** (2 undated Growjo estimates; 1 FY2024–FY2025 filing) | Tracked **1-year growth on 10 of 20** (plus monthly growth on 3 newer startups) |
| **On the overlapping company ([Diligent](https://godiligent.ai/))** | 10 employees (YC profile); 1-year growth: `not found` | **17 employees**, **`+157.1% YoY`**, 5-country split, **$3.06M** across 3 dated rounds |

Exa's headcount and growth figures are tracked profile estimates rather than audited payroll filings, so you still check key facts before acting on them. What changed is coverage and structure: a single free call more than doubled the real market map and returned structured company records that general web snippets did not have.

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

- **What a page said before it changed (Keenable — free, no card, directory or MCP):** Check what a pricing, refund, or help page actually showed on a past date when a company quietly edits fees or rules. [Time-machine prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-what-the-web-or-a-page-said-before-a-past-date).
- **Buyers, competitors & startups (Exa — $10/month free credits, no card, directory or MCP):** Map startups with headcount and growth, find verified domain experts and speakers, or research how competing brands position their products. [Market-map prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#build-a-startup-market-map) · [Buyer & positioning prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#research-what-buyers-want-and-how-competitors-position-a-product) · [Find experts & speakers](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#find-domain-experts-or-speakers).
- **Official PDFs & live registries (Parallel or Keenable — free; custom MCP URL for registries):** Quote verbatim figures from dense bank or government PDFs, or query live public registries like ClinicalTrials.gov and PubMed directly for free (using Parallel’s custom MCP URL `https://mcp.parallel.ai/mcp`). [PDF & policy check](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#read-one-long-page-or-pdf-cleanly) · [Live registry lookup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#look-up-a-structured-registry-record).
- **Local places & day-of-week hours (Octen — $5 free signup, reviews; Parallel Places — custom MCP, hours):** Check day-of-week opening hours, ratings, and recent visitor caveats instead of stale “Top 10” blogs—then confirm critical hours on the venue’s official page. [Local places & hours prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-local-places-and-current-hours).

Browse all 26 short prompts in the [prompt cookbook](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) (including reverse image lookup, personal X bookmarks, API pricing/credit checks, and public-company filings), or [connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).

## Start with a question and one provider

The full guide compares five web search providers (Exa, Parallel, Keenable, Octen, and Perplexity) plus authenticated X neutrally. To try the idea with no credit card, start with **Parallel** (works without an account), **Exa** ($10/month free credits, no card), or **Keenable** (100,000 free requests/month, no card).

### 1. Connect Parallel, Exa, or Keenable in your app

**Pick your app—two clicks, nothing to download, no credit card:**

- **ChatGPT (Web, Desktop, Mobile — including Free):** Install the [Parallel app](https://openai.com/business/plugins/parallel-search/) (no account), [Exa plugin](https://chatgpt.com/plugins/exa?open_in_app) (free account, no card), or **Keenable** in OpenAI’s directory.
- **Claude (Web, Desktop, Cowork, Mobile — including Free):** In a new chat, click **+** → **Add connector**, then connect [Parallel Search](https://claude.com/marketplace/connectors/parallel-search) (no account; Search & Fetch), **Exa** (free account), or **Keenable Web Search**. *(For Parallel’s free ClinicalTrials/PubMed registries, add `https://mcp.parallel.ai/mcp` as a custom connector instead.)*

**Two quick notes:** Leave connectors **off** for everyday emails or brainstorming so you don’t burn free chat limits. If you use **Keenable** on standard tiers, keep queries to public facts (it uses standard-tier search trajectories to improve retrieval).

<details class="plain-details">
<summary>Using another AI app (OpenCode, Command Code, Cursor, Grok Bot, etc.) or a CLI? <span>+</span></summary>
<div class="prose">

- **Paste one connector URL into your app’s tool/MCP settings:** `https://mcp.parallel.ai/mcp` (no account; includes free registries), `https://mcp.exa.ai/mcp` (free search/fetch, or add `?login` for a free account’s US$10/month credit), or `https://api.keenable.ai/mcp` (free keyless / 100k/month with account).
- **Need app-by-app steps or terminal commands?** See the [full connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/) for OpenCode, Command Code, Cursor, Claude Code, Codex, Grok Bot, and CLI one-liners.

</div>
</details>

Using a different assistant, or want to compare all five providers first? See the [connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/) and [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/).

### 2. Run your own topic twice (connector ON vs. OFF)

Start a fresh chat with your new connector enabled, swap in any real question from your own work or life, and paste this prompt:

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Research: [MY TOPIC — e.g., kids' STEM toys: what parents complain about most, what is trending right now, and how the top 5 brands position their products].

Prefer primary sources (real customer discussions, official product or policy pages, or firsthand interviews) over generic blog listicles. Include direct links, keep verified facts separate from estimates, and tell me if anything could not be verified.
```

**Now test the contrast:** start a fresh chat with your connector turned **OFF**, paste the same prompt **without that first line**, and compare the links and depth side by side. On the first chat, open the tool activity above the answer to confirm your provider ran (not generic “Searched the web”).

**Match the test to the provider:** **Keenable** shines on past-date page checks and long-document passages; **Parallel** shines on official PDFs, policy pages, and free public registries (via custom MCP URL `https://mcp.parallel.ai/mcp`); **Exa** shines on company/people lists and interview transcripts.

<details class="plain-details">
<summary>No topic handy? Paste a ready-made test (company list or policy check) <span>+</span></summary>
<div class="prose">

**Option A — Company list (plays to Exa’s company index):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Build a market map of 10 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does.
```

**Option B — Primary-source policy check (plays to Parallel or Keenable):**

```text
Use my connected external search provider (not built-in web search). If none is connected, stop and tell me.

Check the current RBI rules for recurring e-mandates on cards and UPI in India. Give the official rbi.org.in direction name, reference number, date, the general per-transaction rupee cap without extra authentication (AFA), any higher category limits, and direct source links.
```

</div>
</details>

Once you see how it compares on your own work, browse the [24 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) or the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/). When you use external search regularly and want your assistant to choose better parameters automatically, you can add the [free optional skill below](#what-the-optional-skill-adds).

## What the optional skill adds

**Connector vs. skill, in plain English:** A **connector** gives your AI access to a search tool (like handing someone a phone). A **skill** is an optional checklist that teaches it how to use that tool well. **You can skip this completely until you use external search regularly.**

When you are ready, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.5`) adds a tested research playbook across Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X:

- **Gets more from even a single provider:** Reaches for structured company and people indexes, clean PDF fetchers, date filters, local reviews, and free public registries instead of treating every tool like a plain search box.
- **Cuts wasted turns and model cost:** Batches page reads, reuses snippets when they already answer the question, and avoids redundant searches (in the [controlled OpenCode test below](#see-the-approach-in-practice), pairing connected MCP tools with the skill finished in 9 turns and 18 calls—40–44% fewer turns than built-in search).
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
