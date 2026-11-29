# Choose Your AI. Choose How It Searches.

AI labs compete primarily on intelligence, so their built-in web search is tuned to be fast and good enough for quick questions—not deep coverage or structured data. Connect a dedicated search provider to whatever AI you can afford ($0 free plans to $200 subscriptions) for wider coverage, primary sources, and structured datasets, often for $0 on free tiers. Setup takes a couple of minutes, even if you never write a line of code.

Built-in search in flagship tools like ChatGPT or Claude already handles quick lookups well (on 28 November 2026, ChatGPT’s GPT-6.2 Astra passed three everyday checks: timestamped podcast quotes, five recent UK startups, and a quiet Notion PDF-export deprecation). Where it falls short is structured discovery—because an AI subscription subsidizes both intelligence and search, while a dedicated search provider’s entire business depends on deeper indexes and cleaner retrieval.

To see that gap in practice, we asked for a real market map: **15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting, including founding year, employee count, and 1-year headcount growth.**

| What we compared (28 November 2026) | ChatGPT built-in search (GPT-6.2 Astra) | Exa company search (1 call, free tier) |
| --- | --- | --- |
| **Qualifying UK startups found** | 15 startups (5 drawn from Y Combinator profiles) | **20 startups** (founded 2023–2025, 2–17 employees) in one call |
| **Overlap between the two lists** | Only **1 company overlapped** ([Diligent](https://godiligent.ai/)) | **19 startups** built-in search never surfaced |
| **1-year headcount growth** | **`not found` on 12 of 15** (2 undated Growjo estimates; 1 FY2024–FY2025 filing) | Tracked **1-year growth on 10 of 20** (plus monthly growth on 3 newer startups) |
| **On the overlapping company ([Diligent](https://godiligent.ai/))** | 10 employees (YC profile); 1-year growth: `not found` | **17 employees**, **`+157.1% YoY`**, 5-country split, **$3.06M** across 3 dated rounds |

Exa's headcount and growth figures are tracked profile estimates rather than audited payroll filings, so you still check key facts before acting on them. What changed is coverage and structure: a single free call more than doubled the real market map and returned structured company records that general web snippets did not have.

**[Try it free in 2 minutes](#start-with-a-question-and-one-provider)** · **[Read the full guide](docs/README.md)**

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
- **Strong search on accessible $0–$10/month plans:** Global workspaces like OpenCode and Command Code (available as desktop apps and CLIs) offer a range of plans—including $0–$10/month tiers accessible in emerging markets—powered by fast-improving open-weight models rather than a frontier-lab search stack, and work well for everyday research and writing even if you never code. Connect one free search provider for $0 extra.

You can keep the assistant whose writing and reasoning you already like and add a research capability only when a task calls for it. Some providers also offer their own generated analysis, which is different from retrieving sources for your chosen model to interpret.

## Four questions to try

Once a search provider is connected, you can use it for everyday work and personal projects, not just coding. Each starter below links directly to a short, copy-paste prompt in the cookbook:

- **Podcasts, interviews & craft:** Search inside real podcast transcripts and practitioner interviews for exact quotes and methods instead of generic blog listicles. [Interview & transcript prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#find-firsthand-podcast-or-interview-quotes).
- **Buyers, competitors & startups:** Research what customers complain about and how competing brands position their products, map startups with headcount and growth, or find verified experts in one search. [Buyer & positioning prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#research-what-buyers-want-and-how-competitors-position-a-product) · [Market-map prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#build-a-startup-market-map) · [Find experts & speakers](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#find-domain-experts-or-speakers).
- **Official PDFs & live registries:** Read dense government circulars (such as RBI or tax PDFs) cleanly, or query live public registries like ClinicalTrials.gov and PubMed directly for $0. [PDF & policy check](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#read-one-long-page-or-pdf-cleanly) · [Live registry lookup](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#look-up-a-structured-registry-record).
- **Local places & honest reviews:** Check live opening hours, ratings, and recent customer reviews (not stale “Top 10” blogs) to catch practical details like weekend laptop rules or closures. [Local places & reviews prompt](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/#check-local-places-and-current-hours).

Browse all 23 short prompts in the [prompt cookbook](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) (including before-and-after page checks, public-company filings, and authenticated X threads), or [connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).

## Start with a question and one provider

The full guide compares five providers neutrally (Exa, Parallel, Keenable, Octen, and Perplexity). To try the idea with no credit card, start with **Parallel** (works without creating an account) or **Exa** (a free account gives you US$10 of free search credit each month, nothing to pay).

### 1. Connect Exa (or Parallel) in your app

- **ChatGPT (Web, Desktop, or Mobile — including Free plans):** Open [Exa in OpenAI’s directory](https://chatgpt.com/plugins/exa?open_in_app) and click Install (free account, no card), or install the [Parallel app](https://openai.com/business/plugins/parallel-search/) with no account needed (directory plugins work on Free plans too, subject to plan limits).
- **Claude (Web, Desktop, Cowork, or Mobile — including Free plans):** In a new chat, click **+** → **Add connector**, then connect **Exa** (asks you to sign in to a free account) or the [Parallel Search connector](https://claude.com/marketplace/connectors/parallel-search) (search and page reading with no Parallel account). Claude Free includes directory connectors plus one custom connector.

**Worried about hitting your free chat limit faster?** Leave connectors **off** for everyday emails, replies, and brainstorming, and toggle them **on** only when you need live research. Getting the right source in one turn often uses fewer messages than four follow-up prompts.

<details class="plain-details">
<summary>Using another MCP-capable app (OpenCode, Command Code, Cursor, etc.) or a terminal? <span>+</span></summary>
<div class="prose">

- **Any MCP-capable app (GUI, no terminal needed):** Paste `https://mcp.parallel.ai/mcp` (no account needed) or `https://mcp.exa.ai/mcp` (free search/fetch, or `?login` for your free account’s US$10 monthly credit) into your app’s MCP settings—for example, **Command Code** (**Settings → MCP**; [desktop app](https://commandcode.ai/docs/desktop)), **OpenCode** (pick a free model and run `/mcps`; [desktop app](https://opencode.ai/desktop)), **Cursor** (1-click marketplace), or any other MCP client.
- **Terminal / CLI 1-liners** (or add the same URL to your client’s MCP config):
  - Claude Code: `claude mcp add --transport http parallel https://mcp.parallel.ai/mcp`
  - Command Code CLI: `cmd mcp add --transport http --scope user parallel https://mcp.parallel.ai/mcp`
  - OpenCode CLI: `opencode mcp add parallel --global --url https://mcp.parallel.ai/mcp` (OpenCode also supports Exa and Parallel via `/connect` or API keys — see [OpenCode web search](https://opencode.ai/docs/websearch/))
- **Sign-in note:** The bare URLs above connect without signing in. If your app asks to authenticate or you want an account’s free monthly allowance, use `?login` or run `/mcp` (Command Code) / `/mcps` (OpenCode).

</div>
</details>

Using a different assistant, or want to compare all five providers first? See the [connection guide](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/) and [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/).

### 2. Run your own topic twice (connector ON vs. OFF)

Start a fresh chat with your new connector enabled, swap in any real question from your own work or life, and paste this prompt:

```text
Use my connected external search provider (not built-in web search) to research: [MY TOPIC — e.g., kids' STEM toys: what parents complain about most, what is trending right now, and how the top 5 brands position their products].

Prefer primary sources (real customer discussions, official product or policy pages, or firsthand interviews) over generic blog listicles. Include direct links, keep verified facts separate from estimates, and tell me if anything could not be verified. If no external search provider is connected, stop and tell me instead of falling back to built-in search.
```

**Now run the exact same question in a fresh chat with your connector turned OFF**, and compare the links and depth side by side. Open the tool activity above the first answer to confirm your provider ran (not generic “Searched the web”).

<details class="plain-details">
<summary>No topic handy? Paste a ready-made test (company list or policy check) <span>+</span></summary>
<div class="prose">

**Option A — Company list (plays to Exa’s company index):**

```text
Use my connected external search provider (not built-in web search) to build a market map of 10 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. If no external search provider is connected, stop and tell me instead of falling back to built-in search.
```

**Option B — Primary-source policy check (plays to Parallel or Keenable):**

```text
Use my connected external search provider (not built-in web search) to check the current RBI rules for recurring e-mandates on cards and UPI in India. Give the official rbi.org.in direction name, reference number, date, the general per-transaction rupee cap without extra authentication (AFA), any higher category limits, and direct source links. If no external search provider is connected, stop and tell me instead of falling back to built-in search.
```

</div>
</details>

Once you see how it compares on your own work, browse the [23 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/) or the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/). When you use external search regularly and want your assistant to choose better parameters automatically, you can add the [free optional skill below](#what-the-optional-skill-adds).

## What the optional skill adds

**Connector vs. skill, in plain English:** A **connector** gives your AI access to a search tool (like handing someone a phone). A **skill** is an optional checklist that teaches it how to use that tool well. **You can skip this completely until you use external search regularly.**

When you are ready, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.3`) adds a tested research playbook across Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X:

- **Gets more from even a single provider:** Reaches for structured company and people indexes, clean PDF fetchers, date filters, local reviews, and $0 public registries instead of treating every tool like a plain search box.
- **Cuts wasted turns and model cost:** Batches page reads, reuses snippets when they already answer the question, and avoids redundant searches (in the [worked example below](#see-the-approach-in-practice), it finished in 9 turns and 18 calls for $0.020 in model cost—40–44% fewer turns than native search).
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

- **Start at $0:** Connect a free search provider (Parallel, Exa, or Keenable) to **Claude Free**, **ChatGPT Free**, or **OpenCode’s free models**. Reading pages still counts toward your chat’s message allowance, so keep connectors off for everyday emails or brainstorming and toggle them on only when you need real research.
- **Stay at $1–$10/month:** Global workspaces like [Command Code](https://commandcode.ai/docs/desktop) (desktop app and CLI; plans starting at $1/month Go and $10/month GOAT; accepts cards, UPI, Alipay, WeChat Pay, and crypto) and [OpenCode](https://opencode.ai/desktop) (desktop app and CLI; free models, or $10/month Go alongside higher tiers) offer entry price points accessible in emerging markets where $20–$200 frontier subscriptions are steep. They deliver strong intelligence for the price through fast-improving open-weight models, and their desktop apps double as regular chat apps even if you never code. Unlike frontier labs (OpenAI, Anthropic, Google, xAI), they do not bundle a full built-in search stack—so adding a free search provider upgrades their research for **$0 extra** on ordinary queries.
- **Already paying $20–$200/month?** Higher tiers buy more intelligence and usage, not a different search index. Keeping your current plan and plugging in a free dedicated search provider adds wider coverage and structured data for **$0 extra** on ordinary queries; only delegated multi-step runs and commercial partner datasets cost real money.

Want proof on an affordable open-weight setup? In our [controlled OpenCode worked example below](#see-the-approach-in-practice), pairing one open-weight model (`DeepSeek-V4.1-Flash`) with free-tier Parallel + Exa MCP ran for **$0.020** in model cost with zero fetch errors across official PDFs, JS government portals, and podcast transcripts.

[Compare provider free tiers, low-cost apps, and when paying is worth it →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## See the approach in practice

We ran the same three-part Singapore and India clean-energy and EV brief (2026 LTA EEAI/VES rules, India PM Surya Ghar rooftop solar rules, 3 primary practitioner podcast quotes, and a 10-startup market map) four times on one open-weight model (`DeepSeek-V4.1-Flash-1017-Fast`) in OpenCode `v2.4.2`: bare model vs. OpenCode native `websearch` pinned to **Parallel** vs. native `websearch` pinned to **Exa** vs. Parallel + Exa MCP with `multi-provider-research` `v0.12.2`. The MCP + `v0.12.2` run finished in **9 turns** and **18 search/fetch calls** for **$0.020** in model cost (40–44% fewer turns and 40–50% fewer calls than both native arms; search about $0.067 at list rates, **$0 on free tiers**), had **0 fetch errors** across 7 live URLs including the official MNRE PDF and JS-rendered `pmsuryaghar.gov.in` (vs. 4/10 and 5/12 local `webfetch` failures or empty shells), pulled **3/3 verbatim quotes from 3 distinct podcasts**, and returned **10/10 startups with 1-year headcount growth** (vs. 0/10 on native Parallel and 7/10 on native Exa).

**[Read the controlled A/B/C/D worked example →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/)**

You do not need two providers to start: connect one free provider first and add a second only when a distinct job calls for it. Full memos, configs, and parsed JSONL logs are published in the repository for inspection.

## Go deeper

- **[Multi-provider-research on GitHub](https://github.com/goolamabbas/multi-provider-research):** the skill package, installation instructions, and routing rules.
- **[Choosing research tools for your AI assistant](docs/README.md):** the detailed guide and copyable prompts, including examples that combine providers.
- **[My newsletter introduction](https://paragraph.com/@yusufg-ai-web3-curated-topics/a-practical-guide-to-choosing-external-research-tools-for-ai-agents):** more context on the approach.
- **[Artificial Analysis Search Index](https://artificialanalysis.ai/agents/search-api):** a benchmark resource to explore alongside your own task-based testing.

**Start with a question, connect one suitable provider, and inspect the evidence. Add the optional skill when reusable guidance would help.**
