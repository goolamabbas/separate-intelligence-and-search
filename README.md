# Choose Your AI. Choose How It Searches.

Built-in web search handles casual lookups fine. Spend 5 minutes wiring hosted MCP search once, and every AI app you use—from Claude and Codex to $0–$10/month OpenCode and Command Code—gets past paywalled data, blocked registries, and broken PDF fetchers.

> **When to skip this guide:** On casual shopping (Singapore decaf coffee beans), built-in Claude search already found **9–12 of 18+ local roasters** ([baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08)). If that covers your work, skip this guide—or use [1-click directory connectors](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#start-simple-1-click-directory-connectors).

Hosted MCP search crosses those walls in 5 minutes—and travels with you across Claude, Codex, OpenCode, Command Code, Cursor, and Droid.

## Three walls built-in search hits

### 1. Paywalled company data (UK AI startups, 8–9 Dec 2026)

Prompt: 15 UK startups (founded 2023+, under 50 staff) building AI for compliance, KYC/AML, or accounting, with 1-year headcount growth.

- **Built-in search hit the paywall:** **Claude.ai Web (`Opus 5.5`)** returned `14/15` `not found` (`0/15` tracked growth), admitting LinkedIn blocks reading and growth history is paywalled. **Claude Code (`Opus 5.5`)** spent **74 turns and $1.15** and still returned **`0/15`** YoY growth. Default **1-click Exa** in Claude Web reached growth (`10/15`) but silently fired a **`$0.50` `high`-effort Agent run** (60 searches) instead of ordinary Search.
- **Scoped Exa Search MCP unlocked it cleanly:** End-to-end Codex + scoped Exa Search (`0` `agent_run`) delivered **`15/15`** strict matches and **`13/15`** YoY growth inside starter credits—with 5/5 spot-checked headcounts matching LinkedIn/filings within 1 person (e.g., **Diligent** `+157%`, **AuditBot** `+233%` backed by UK Companies House). *Note: Exa growth figures are LinkedIn-derived estimates; tiny or post-stealth teams can show inflated percentages.* ([Raw transcripts & spot-check](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08))

### 2. Blocked public registries (`ClinicalTrials.gov`, India Phase 3 T2D)

- **Consumer chat apps were blocked:** **ChatGPT Web** returned 3 third-party scraper mirrors and no count; **Claude.ai Web (`Opus 5.5`)** was blocked on both search and API, confirming only **`1/6`** active India sites (`6/17` partial). *(Honest exception: **Claude Code CLI** reached the open v2 JSON API directly and got `17/17` in 66 s.)*
- **Parallel hosted MCP returned `17/17` in 1 free call (`$0`):** Works directly inside **Claude.ai Web (including Claude Free)** and `$0–$10/month` open-weight apps, covering ClinicalTrials.gov, PubMed, bioRxiv, ChEMBL, Medicare, and NPI. ([30 Nov summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) · [8–9 Dec Claude baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08))

### 3. Open-weight workspaces (`OpenCode`, `DeepSeek-V4.1-Flash`, 9 Dec 2026)

- **Native OpenCode search struggled on PDFs & portals:** Built-in Parallel and Exa took **104–106 s** and **15–19 turns** (`$0.024–$0.033`), failed **2–3 of 8 fetches** (`403` on India's solar portal, PDF error on MNRE's guidelines, silent `0`-char shells), and pulled all quotes from one podcast.
- **Parallel + Scoped Exa MCP + `v0.12.15` skill swept every metric:** Finished in **41 s, 6 turns, 10 calls, and $0.010**—with **0 fetch errors** across live LTA pages, India's solar portal, and the MNRE PDF in 1 batch, 3 distinct podcasts, and **`10/10`** YoY startup growth. ([Full A/B/C/D case study](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/) · [9 Dec logs](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09))

**[Wire hosted MCP in 5 minutes](#wire-hosted-mcp-directly)** · **[Read the full guide](docs/README.md)**

## Wire hosted MCP directly

This guide compares five web providers (**Exa, Parallel, Keenable, Octen, Perplexity**) plus read-only **X** neutrally. **MCP** (Model Context Protocol) lets you plug one hosted search URL into every AI app you use—giving your assistant **Search**, clean **Fetch** (PDFs & JS portals), and **Search-integrated Decisions** (Exa) or **known-URL yes/no checks** (Perplexity).

### 1. Connect hosted MCP URLs (5 minutes)

Skip 1-click directory plugins when you want live registries, Exa filters/Decisions, or control over billable Agent runs:

- **Parallel hosted MCP (no account — Search, clean PDF/JS Fetch, free public registries):**
  `https://mcp.parallel.ai/mcp`
- **Scoped Exa hosted MCP (keyless, or append `&login` for `$10/mo` free credits — company/transcript indexes, filters & Decisions, excluding billable `agent_tools`):**
  `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`
- **Keenable hosted MCP (`100k` free req/mo, no card — long-page passages & point-in-time index queries; public topics unless your org has ZDR):**
  `https://api.keenable.ai/mcp` *(use `/mcp-public` for keyless Codex)*

Where to paste them:
- **Claude (Web, Desktop, Cowork):** **Customize → Connectors → Add custom connector**. **Claude Free** includes one custom slot—use it for **Parallel** (blocked registries & PDFs) or **Scoped Exa** (company growth, filters & Decisions without `$0.50` Agent runs).
- **OpenCode, Command Code, Codex, Claude Code, Cursor, Grok Build, Droid:** Add the same URLs in MCP settings or CLI (`bearer_token_env_var` in `~/.codex/config.toml` for Codex & ChatGPT Desktop **Work** tab). See the [full connection guide & local MCP self-audit](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).
- **ChatGPT (Web & Desktop):** Custom MCP on ChatGPT Web requires a paid plan (Desktop **Work** tab uses `~/.codex/config.toml`). **ChatGPT Free & Go** are limited to [1-click directory plugins](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#start-simple-1-click-directory-connectors) (no Parallel registries or Exa filters; signed-in Exa exposes billable Agent tools).

### 2. Run one verification test

Confirm the tool activity pill names your hosted MCP provider—not built-in web search or a silent `agent_run`.

**Test 1 — Structured UK startup market map (Scoped Exa MCP):**

```text
Use my connected Exa Search tool only (web_search_exa or web_search_advanced_exa—do not call agent_run and do not use built-in web search). If Exa Search is not connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. Do not guess missing fields—mark them as "not found".
```

**Test 2 — Live public registry check (Parallel hosted MCP `https://mcp.parallel.ai/mcp`):**

```text
Use my connected Parallel hosted MCP registry search (not built-in web search or a Search-only directory plugin). If Parallel's live registry search is not connected, stop and tell me.

Query ClinicalTrials.gov for Phase 3 interventional clinical trials for Type 2 diabetes that are currently RECRUITING in India. Give the exact total count of matching recruiting studies right now (or state explicitly if you cannot verify the exact count), plus a table with exact NCT ID, brief title, lead sponsor, start date, and direct clinicaltrials.gov/study/NCT... link. Do not guess counts or NCT IDs.
```

**Test 3 — Audit my local multi-harness MCP setup (Codex, Claude Code, Droid, OpenCode, Command Code, Grok Build):**

```text
Audit my local MCP setup for [list your AI apps, e.g. Codex / ChatGPT Desktop Work tab, Claude Code, OpenCode, Command Code, Droid, Grok Build] across [Exa, Parallel, Keenable, Octen, Perplexity, X]. Do not make any billable search or fetch calls—inspect local configs and read-only tool lists only.

1. Inspect my local MCP configs, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Confirm Exa exposes web_search_advanced_exa (opt-in URL, not bare /mcp or a shadowing plugin) and Parallel exposes free public registries (direct mcp.parallel.ai/mcp).
3. Catch auth clashes (static Authorization headers overriding OAuth, hardcoded keys vs. bearer_token_env_var in Codex, keyless Keenable /mcp-public) and summarize exact proposed fixes before editing anything.
```

Once verified, browse the [28 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/), compare all providers in the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/), or add the [optional routing skill below](#what-the-optional-skill-adds).

## Do more with less

- **Unbundled $0–$10/month workspaces:** [OpenCode](https://opencode.ai/desktop) (free models or $10/month Go) and [Command Code](https://commandcode.ai/docs/desktop) ($1/month Go and $10/month GOAT; cards, UPI, Alipay, WeChat Pay, crypto) ship as desktop apps and CLIs powered by open-weight models without a frontier-lab search stack. Free hosted MCP upgrades them at **no extra cost** on ordinary queries.
- **Multi-harness $20–$200/month setups:** Frontier plans buy stronger models, not portable search. Wiring the same hosted MCP URLs across Claude, Codex/ChatGPT, Cursor, Grok Build, and OpenCode keeps your research layer identical everywhere.

[Compare provider free tiers, workspace plans, and paid upgrades →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## What the optional skill adds

Once you run external search across one or more harnesses, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.15`, plain-text Markdown only—zero code, zero telemetry) teaches your assistant which provider and parameters to pick automatically:

- **Routes by capability:** Sends company/headcount maps to Exa `category:company`, PDFs/JS portals and free registries to Parallel, point-in-time queries to Keenable, and calibrated judgment checks to Exa Decisions or Perplexity `criteria`.
- **Cuts turns, cost, and surprise bills:** Verified on OpenCode `DeepSeek-V4.1-Flash` (`41 s`, `6` turns, `10` calls, `$0.010`, `0` fetch errors, `10/10` YoY) and `6/6 PASS` on Codex (`gpt-6.2-sol`) and OpenCode, blocking unconfirmed Agent runs and scheduled monitors/automations.

**[Explore multi-provider-research on GitHub →](https://github.com/goolamabbas/multi-provider-research)**

<details class="plain-details" id="quick-install">
<summary>Install the optional skill (ZIP upload or 1-line prompt) <span>+</span></summary>
<div class="prose">

- **ZIP upload (Claude Web/Desktop/Cowork & GUI apps):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest), enable **Create and edit files** under **Settings → Capabilities**, and upload via **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Local agents & CLIs** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` for the current folder only, or follow [manual installation](https://github.com/goolamabbas/multi-provider-research#manual-installation).

</div>
</details>
