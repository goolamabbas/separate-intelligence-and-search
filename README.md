# Keep Your AI. Upgrade How It Searches.

When an AI assistant misses important sources, hands back thin or outdated links, or feels like it isn't doing a full sweep on a real research question, the bottleneck usually isn't the brain—it's the eyes. Paying for a pricier AI plan upgrades reasoning and writing, not how widely or clearly it searches the web. MCP lets your existing AI assistant connect to outside search tools and specialist databases. Spend 5 minutes setting it up and use the same tools across apps that support remote MCP, from Claude, Codex, Grok Build (formerly Cursor), Google Antigravity and Droid to $0–$10/month OpenCode and Command Code.

> **When to skip this guide:** Quick everyday lookups (like finding local coffee roasters)? Built-in Claude search already found **9–12 of 18+** on a local shopping test ([baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08)). If that covers your work—or if you live solely in non-MCP chats like Gemini Web or Microsoft Copilot—skip this guide (or try [1-click directory connectors](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#start-simple-1-click-directory-connectors)).

Same brain, upgraded eyes—four classes of research questions where external MCP search pulls ahead, followed by three live examples that show the gap.

## What external search unlocks

![Same brain, upgraded eyes: built-in search sees narrow fragments; hosted MCP gives your existing AI structured, full-clarity sources.](assets/brain-vs-eyes.webp)

- **Filtered market & entity screening:** Find companies, people, or filings matching multiple criteria (size, date, growth, niche) instead of top blog lists.
- **Exact counts from official databases:** Query clinical registries, scientific papers, SEC filings, and local places directly instead of scraping mirrors.
- **Hard-to-read primary sources:** Extract clean text from official PDFs, JS-heavy portals, long specifications, and podcast transcripts.
- **Date-bounded checks & shortlists:** Search strict time windows, inspect archived pages, or compare candidates against shared criteria.

| Question class & live test | Built-in search | Hosted MCP | Evidence |
| --- | --- | --- | --- |
| **1. Market & company screening** *(15 UK AI compliance/accounting startups, 8–9 Dec)* | **Claude.ai Web (`Opus 5.5`):** `14/15` `not found` (`0/15` tracked growth; LinkedIn paywalled). **Claude Code (`Opus 5.5`):** **`205 s`, 74 turns, 73 calls (`55` fetches), `$1.15`** → **`0/15`** YoY. *(1-click Exa in Claude Web reached `10/15` YoY but silently escalated to a `$0.50` / 60-search `agent_run`.)* | **Codex + Scoped Exa Search MCP + skill + local memory (`0` `agent_run`):** **`15/15`** strict matches, **`12/15`** direct YoY growth (+1 undated estimate) in `303 s` across `18` Search calls (+17 local shell/workspace calls; model tokens unpriced; `0.82 s` raw 1-call index lookup with no skill: `16/20` qualifiers, `11/16` YoY). Spot-check of 8 Dec 1-call Exa index: `5/5` headcounts within 1 person of LinkedIn; growth held for `4/5` (one post-stealth outlier; snapshots can lag fast-growing teams—see summary). | [Verification summary & transcripts](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08) |
| **2. Exact counts from official databases** *(`ClinicalTrials.gov`, India Phase 3 T2D)* | **ChatGPT Web (30 Nov):** blocked; `3` partial matches from third-party mirrors, no count. **Claude.ai Web (`Opus 5.5`, 9 Dec):** blocked on search & API; `6/17` partial (`1/6` active India). *(Exception: **Claude Code CLI** reached the open v2 JSON API directly and got `17/17` in `66 s`.)* | **Parallel hosted MCP (`$0`, no account):** **`17/17`** live records in **1 call** (tested in Factory Droid, 30 Nov; works in any custom-MCP client including Claude Free's 1 slot). Same free MCP covers PubMed, bioRxiv, ChEMBL, Medicare, and NPI. | [30 Nov summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) · [Claude baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08) |
| **3. Multi-source brief (PDFs, quotes & data)** *(`OpenCode`, `DeepSeek-V4.1-Flash`, 9 Dec)* | **Native Parallel / Exa + `webfetch`:** `104–106 s`, `15–19` turns (`$0.024–$0.033`), failed **2–3 of 8 fetches** (Arm B: `404` + 0-char shell; Arm C: `403` solar portal + MNRE PDF error + 0-char shell), `1` podcast, `3/10` (Parallel) & `9/10` (Exa) YoY. | **Parallel + Scoped Exa MCP + `v0.12.15` skill:** **Read the MNRE PDF & solar portal in 1 batch (`0` fetch errors across 4 fetch calls; one stale cached page caught & cross-checked)**, **`41 s`, `6` turns, `10` calls, `$0.010`**, `83–85%` fewer cache tokens, `3` quotes across `2` shows, **`10/10`** YoY. *(Single run with optional skill; same-day pre-fix `v0.12.14` took `116 s` and `3/10` before an 18-word fix.)* | [A/B/C/D case study](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/) · [9 Dec memos & summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09) |

**[Wire hosted MCP in 5 minutes](#wire-hosted-mcp-directly)** · **[Read the full guide](docs/README.md)**

## Wire hosted MCP directly

This guide compares five web providers (**Exa, Parallel, Keenable, Octen, Perplexity**) plus read-only **X** neutrally. **MCP** (Model Context Protocol) lets you connect a search provider to your AI apps. You can [choose how much to delegate](docs/README.md#who-does-the-thinking). Depending on the provider, ask for source pages, [judgments on specific questions](docs/research-prompts.md#calibrated-decisions-judgment-over-evidence) or a research report.

### 1. Connect hosted MCP URLs (5 minutes)

Skip stripped 1-click directory plugins that hide advanced filters and databases, or silently trigger paid research runs. Two starter URLs cover the research classes above (see [all 5 hosted MCP URLs](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#choose-an-access-route) for Keenable, Octen, Perplexity, and X):

- **Parallel hosted MCP (no account — Search, clean PDF/JS Fetch, free public registries):**
  `https://mcp.parallel.ai/mcp`
- **Scoped Exa hosted MCP (keyless, or append `&login` for `$10/mo` free credits — company/transcript indexes, filters & Decisions, excluding billable `agent_tools`):**
  `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`

*(Also want **Keenable** at `https://api.keenable.ai/mcp` — `100k/mo` free; `/mcp-public` keyless in Codex/Antigravity — or **Octen**, **Perplexity**, or **X**? See [all 5 hosted MCP URLs](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#choose-an-access-route).)*

Where to paste them:
- **Claude (Web, Desktop, Cowork):** **Customize → Connectors → Add custom connector**. **Claude Free** includes one custom slot—use it for **Parallel** (blocked registries & PDFs) or **Scoped Exa** (company growth, filters & Decisions without `$0.50` Agent runs).
- **Any remote-MCP coding tool or CLI (OpenCode, Command Code, Codex, Claude Code, Grok Build, Google Antigravity, Droid):** Add the same URLs in MCP settings or CLI (`bearer_token_env_var` in `~/.codex/config.toml` for Codex & ChatGPT Desktop **Work** tab). See the [full connection guide & local MCP self-audit](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).
- **ChatGPT (Web & Desktop):** Custom MCP on ChatGPT Web requires a paid plan (Desktop **Work** tab uses `~/.codex/config.toml`). **ChatGPT Free & Go** are limited to [1-click directory plugins](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#start-simple-1-click-directory-connectors) (no Parallel registries or Exa filters; signed-in Exa may expose billable Agent tools).

### 2. Run one verification test

Start a **fresh chat** so built-in search does not carry over, confirm the tool activity indicator names your connected search provider (not built-in web search or an unexpected paid agent run), and swap in your own topic once verified.

**Test 1 — Screen companies by criteria (Scoped Exa MCP):**

```text
Use my connected Exa Search tool only (web_search_exa or web_search_advanced_exa—do not call agent_run and do not use built-in web search). If Exa Search is not connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. Do not guess missing fields—mark them as "not found".
```

**Test 2 — Query an official database (Parallel hosted MCP `https://mcp.parallel.ai/mcp`):**

```text
Use my connected Parallel hosted MCP registry search (not built-in web search or a Search-only directory plugin). If Parallel's live registry search is not connected, stop and tell me.

Query ClinicalTrials.gov for Phase 3 interventional clinical trials for Type 2 diabetes that are currently RECRUITING in India. Give the exact total count of matching recruiting studies right now (or state explicitly if you cannot verify the exact count), plus a table with exact NCT ID, brief title, lead sponsor, start date, and direct clinicaltrials.gov/study/NCT... link. Do not guess counts or NCT IDs.
```

**Test 3 — Audit my local MCP setup (Codex, Claude Code, Droid, OpenCode, Command Code, Grok Build, Antigravity):**

```text
Audit my local MCP setup for [list your AI apps, e.g. Codex / ChatGPT Desktop Work tab, Claude Code, OpenCode, Command Code, Droid, Grok Build] across [Exa, Parallel, Keenable, Octen, Perplexity, X]. Do not make any billable search or fetch calls—inspect local configs and read-only tool lists only.

1. Inspect my local MCP configs, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Confirm Exa exposes web_search_advanced_exa (opt-in URL, not bare /mcp or a shadowing plugin) and Parallel exposes free public registries (direct mcp.parallel.ai/mcp).
3. Confirm Keenable (search_web_pages), Octen (search; note ?toolsets=search), Perplexity (perplexity_search, perplexity_context), and X (?read_only=true) have no duplicate plugin/user-MCP collisions.
4. Catch auth clashes (static Authorization headers overriding OAuth, hardcoded keys vs. bearer_token_env_var in Codex, keyless Keenable /mcp-public) and summarize exact proposed fixes before editing anything.
```

Once verified, browse the [28 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/), compare all providers in the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/), or add the [optional routing skill below](#what-the-optional-skill-adds).

## Do more with less

- **Unbundled $0–$10/month workspaces:** [OpenCode](https://opencode.ai/desktop) (free models or $10/month Go) and [Command Code](https://commandcode.ai/docs/desktop) ($1/month Go and $10/month GOAT; cards, UPI, Alipay, WeChat Pay, crypto) ship as desktop apps and CLIs powered by open-weight models without a frontier-lab search stack. Free hosted MCP upgrades them at **no extra cost** on ordinary queries.
- **Multi-harness $20–$200/month setups:** Frontier plans buy stronger models, not portable search. Wiring the same hosted MCP URLs across any remote-MCP app—Claude, Codex/ChatGPT, Grok Build, Google Antigravity, Droid, OpenCode, and Command Code—keeps your research layer identical everywhere.

[Compare provider free tiers, workspace plans, and paid upgrades →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## What the optional skill adds

Once you run external search across one or more AI apps, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.14.0`, plain-text Markdown only—zero code, zero telemetry) teaches your assistant which provider and parameters to pick automatically:

- **Routes by capability & translates queries automatically:** Sends company/headcount maps to Exa `category:company`, PDFs/JS portals and free registries to Parallel, point-in-time queries to Keenable, and scoring requests to Exa Decisions, Parallel Decisions or Perplexity `criteria`—while handling topic-vs.-goal splitting, positive semantic phrasing, and freshness vs. publication-date filters behind the scenes.
- **Cuts turns, cost, and unexpected credit burn:** Verified on OpenCode `DeepSeek-V4.1-Flash` (`v0.12.15`: `41 s`, `6` turns, `10` calls, `$0.010`, `0` fetch errors, `10/10` YoY) and [`6/6 PASS` behavioral evals](https://github.com/goolamabbas/multi-provider-research/blob/main/VERIFICATION.md) on Codex (`gpt-6.2-sol`, `v0.12.13`) and OpenCode (`deepseek-v4.1-flash`, `v0.12.14`), blocking unconfirmed Agent runs and scheduled monitors/automations.

**[Explore multi-provider-research on GitHub →](https://github.com/goolamabbas/multi-provider-research)**

<details class="plain-details" id="quick-install">
<summary>Install the optional skill (ZIP upload or 1-line prompt) <span>+</span></summary>
<div class="prose">

- **ZIP upload (Claude Web/Desktop/Cowork & GUI apps):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest), enable **Create and edit files** under **Settings → Capabilities**, and upload via **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Local agents & CLIs** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Grok Build, Google Antigravity, Droid, Windsurf): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` for the current folder only, or follow [manual installation](https://github.com/goolamabbas/multi-provider-research#manual-installation).

</div>
</details>
