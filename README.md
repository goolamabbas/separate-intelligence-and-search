# Choose Your AI. Choose How It Searches.

Built-in web search handles casual lookups fine. If you do serious research, hit paywalled company data or blocked registries, or run unbundled $0–$10/month workspaces like OpenCode and Command Code, spend 5 minutes wiring hosted MCP search directly—then carry that same research layer across every AI app you use.

> **When to skip this guide:** On casual local shopping (Singapore decaf coffee beans), built-in search in Claude.ai Web and Claude Code already found **9 to 12 of 18+ local roasters** ([evidence](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08)). If that is good enough for your work, stop here—or use the [1-click directory path](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/#start-simple-1-click-directory-connectors).

Built-in search stops at paywalled data and blocked registries—it tells you so, then leaves you there. On structured company growth, blocked public registries, and PDF/JS extraction inside open-weight workspaces, hosted MCP search crosses walls that even frontier agents cannot brute-force.

We tested **15 UK startups founded in 2023+ (<50 employees) building AI for compliance, KYC/AML, or accounting** with headcount and 1-year growth:

| Surface tested (8–9 December 2026) | Strict qualifiers | Verified 1-yr (YoY) growth | Runtime & cost | What happened |
| --- | --- | --- | --- | --- |
| **Claude.ai Web built-in** (`Opus 5.5` medium) | 15 returned *(3 missing URLs, 4 missing headcounts)* | **0 / 15 tracked** (`14/15` `not found`; 1 hand-estimated) | Consumer chat | Admitted LinkedIn blocks reading and headcount history is paywalled. |
| **Claude Code built-in** (`Opus 5.5`, CLI) | **12 / 15** *(3 borderline excluded)* | **0 / 15** (`not found` on all 15) | **204.5 s** · 74 turns · **$1.15** | Brute-forced 73 web calls without fabricating growth; still hit the same wall. |
| **Claude.ai Web + 1-click Exa plugin** (`Opus 5.5`) | 15 returned *(hit iteration cap)* | **10 / 15** YoY | **about 195 s** · 60 searches · **$0.50** | Reached growth data, **but** signed-in 1-click Exa exposes billable `agent_run` by default and silently escalated to a `$0.50` `high`-effort Agent run. |
| **Scoped Exa Search MCP** *(0 `agent_run`)* | **15 / 15** E2E Codex *(16/20 in 1 raw call)* | **13 / 15** E2E *(11/16 YoY + 2 MoM raw)* | **303.4 s** E2E (18 Search calls) · **0.82 s** raw 1-call (~`$0.007` starter credits) | Balanced 5/5/5 map with corroborated YoY growth and zero `$0.50` Agent escalation. |

**Independent 5-company spot-check:** 5/5 current headcounts matched public LinkedIn/filings within 0–1 people—including **Diligent** (`18`, `+157.1%` YoY vs. `19` on LinkedIn) and **AuditBot** (`10`, `+233.3%` YoY, directly corroborated by UK Companies House FY25 accounts showing 2 staff). Watch for small-base or stealth-exit artifacts: **Condukt** (`25` vs. `26` on LinkedIn) shows `+2400%` YoY from exiting stealth in Nov 2025 rather than 25× payroll growth.

**[Wire hosted MCP in 5 minutes](#wire-hosted-mcp-directly)** · **[Raw transcripts & spot-check](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08)** · **[Read the full guide](docs/README.md)**

## Two more live walls (and where built-in tools win)

### Blocked public registries (`ClinicalTrials.gov`, India Phase 3 Type 2 diabetes)

| Surface tested | Exact count verified? | Coverage & notes |
| --- | --- | --- |
| **ChatGPT Web built-in** (30 Nov) | No | Blocked; returned 3 third-party scraper mirrors and handed back a raw API URL. |
| **Claude.ai Web built-in** (`Opus 5.5`, 9 Dec) | No | Blocked on search page and API; study pages returned empty templates (`6/17` partial, **`1/6`** active India recruiting confirmed). |
| **Claude Code CLI built-in** (`Opus 5.5`, 8 Dec) | **Yes** | **`17/17` study-level and `6/6` active India recruiting** in `66.1 s` (`$0.19`) via direct `WebFetch` of the open v2 JSON API (also flagged 3 fuzzy non-T2D obesity matches). |
| **Parallel free custom MCP** (`https://mcp.parallel.ai/mcp`) | **Yes** | **`17/17`** in **1 call (`$0`, about 1–2 s)**—works directly inside **Claude.ai Web (including Claude Free)** and `$0–$10/month` open-weight apps. |

*[ClinicalTrials.gov summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) · [Claude Web & Claude Code baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08)*

### Open-weight workspace (`OpenCode v2.4.5`, `DeepSeek-V4.1-Flash`, 9 Dec 2026)

Holding one low-cost open-weight model constant on a three-part Singapore/India clean-energy brief (official LTA + MNRE PDFs, 3 practitioner podcast quotes, 10 startups with YoY growth):

| Arm (9 December 2026) | Wall time | Turns / calls | Fetch failures | Model cost | Startup YoY growth |
| --- | --- | --- | --- | --- | --- |
| **Arm A:** Bare model | 25 s | 4 / 0 | N/A | $0.0042 | 0 / 10 (stale policy) |
| **Arm B:** OpenCode native Parallel + `webfetch` | 106 s | 15 / 40 | **2 / 8** (`404` + 0-char shell) | $0.0325 | 3 / 10 |
| **Arm C:** OpenCode native Exa + `webfetch` | 104 s | 19 / 32 | **3 / 8** (`403` portal, PDF error, 0-char shell) | $0.0240 | 9 / 10 |
| **Arm D:** Parallel + Scoped Exa MCP + `v0.12.15` | **41 s** | **6 / 10** | **0 / 4** *(live MNRE PDF + portal in 1 batch)* | **$0.0100** | **10 / 10** |

*[9 Dec `v0.12.15` rerun logs](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09) · [Full A/B/C/D case study](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/)*

## Wire hosted MCP directly

This guide compares five web providers (**Exa, Parallel, Keenable, Octen, Perplexity**) plus read-only **X** neutrally. **MCP** (Model Context Protocol) lets you connect the same hosted search URL across every AI app you use—giving your assistant three clean modes: **Search**, **Fetch** (PDFs & JS pages), and **Calibrated Decisions** (typed probabilities over conflicting pages, such as *"Is EU ETIAS live today?"* → `0.18`).

### 1. Connect hosted MCP URLs (5 minutes)

Skip stripped 1-click directory plugins when you want live registries, calibrated decisions, Exa filters, or control over billable Agent runs:

- **Claude (Web, Desktop, Cowork):** Open **Customize → Connectors → Add custom connector** and paste:
  - **Parallel (no account):** `https://mcp.parallel.ai/mcp` — web search, clean PDF/JS fetch, free public registries (ClinicalTrials.gov, PubMed), and standalone `web_decisions`.
  - **Scoped Exa (keyless, or append `&login` for `$10/mo` free credits):** `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa` — company/people/transcript indexes, domain/date filters, and Exa Decisions at `$0` extra Search fee, **excluding** billable `agent_tools` so Claude cannot silently fire `$0.50` Agent runs.
  - **Claude Free 1-slot rule:** Claude Free includes **one** custom remote MCP connector—spend it on **Parallel** if you need blocked registries, clean PDFs, and standalone `web_decisions`, or on **Scoped Exa** if your main job is structured company/startup mapping and filtered Decisions.
- **OpenCode, Command Code, Codex, Claude Code, Cursor, Grok Build, Droid:** Add the same hosted URLs (`https://mcp.parallel.ai/mcp`, `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`, `https://api.keenable.ai/mcp`, `https://mcp.octen.ai/mcp`, `https://api.perplexity.ai/mcp`). In Codex CLI & ChatGPT Desktop's **Work** tab, prefer `bearer_token_env_var` over `env_http_headers` and use `https://api.keenable.ai/mcp-public` for keyless Keenable. See the [full connection guide & local MCP self-audit](https://goolamabbas.github.io/separate-intelligence-and-search/guide/connecting-providers/).
- **ChatGPT (Web & Desktop):** Custom remote MCP URLs on ChatGPT Web require a paid plan (ChatGPT Desktop's **Work** tab reads local `~/.codex/config.toml`). On **ChatGPT Free and Go**, 1-click directory plugins are the only route—covering basic web search and Exa lookup, while omitting Parallel registries, calibrated decisions, and Exa filters (and exposing billable Exa Agent tools once signed in).

### 2. Run one verification test

Run one test below in a fresh chat with your hosted MCP enabled and check the tool activity pill to confirm your provider ran—not built-in web search or a silent `agent_run`.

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

**Test 3 — Audit my local multi-harness MCP setup (local agents: Codex, Claude Code, Droid, OpenCode, Command Code, Grok Build):**

```text
Audit my local MCP setup for [list your AI apps, e.g. Codex / ChatGPT Desktop Work tab, Claude Code, OpenCode, Command Code, Droid, Grok Build] across [Exa, Parallel, Keenable, Octen, Perplexity, X]. Do not make any billable search or fetch calls—inspect local configs and read-only tool lists only.

1. Inspect my local MCP configs, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Confirm Exa exposes web_search_advanced_exa (opt-in URL, not bare /mcp or a shadowing plugin) and Parallel exposes web_decisions + free registries (direct mcp.parallel.ai/mcp).
3. Catch auth clashes (static Authorization headers overriding OAuth, hardcoded keys vs. bearer_token_env_var in Codex, keyless Keenable /mcp-public) and summarize exact proposed fixes before editing anything.
```

Once verified, browse the [28 copyable prompts](https://goolamabbas.github.io/separate-intelligence-and-search/guide/research-prompts/), compare all providers in the [provider reference](https://goolamabbas.github.io/separate-intelligence-and-search/guide/choosing-providers/), or add the [optional routing skill below](#what-the-optional-skill-adds).

## Do more with less

- **Unbundled $0–$10/month workspaces:** [OpenCode](https://opencode.ai/desktop) (free models or $10/month Go) and [Command Code](https://commandcode.ai/docs/desktop) ($1/month Go and $10/month GOAT; cards, UPI, Alipay, WeChat Pay, crypto) ship as desktop apps and CLIs powered by strong open-weight models without a frontier-lab search stack. Wiring free hosted MCP (Parallel, Exa starter credits, or Keenable's 100k/month) gives them clean PDF/JS extraction and structured data at **no extra cost** on ordinary queries.
- **Multi-harness $20–$200/month setups:** Frontier subscriptions buy stronger models, not portable search. Connecting the same hosted MCP URLs across Claude, Codex/ChatGPT, Cursor, Grok Build, and OpenCode keeps your research layer identical wherever you work—you pay only when you deliberately invoke delegated multi-step agents or commercial partner datasets.

[Compare provider free tiers, global workspace plans, and paid upgrades →](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## What the optional skill adds

Once you run external search across one or more harnesses, the free **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.12.15`, plain-text Markdown only—zero code, zero telemetry) teaches your assistant which provider and parameters to pick automatically:

- **Routes by actual capability:** Sends company/headcount maps to Exa `category:company`, PDFs/JS portals and free registries to Parallel, point-in-time queries to Keenable, and calibrated judgment checks to Exa Decisions, Parallel `web_decisions`, or Perplexity `criteria`.
- **Cuts turns, cost, and surprise bills:** In our 9 Dec OpenCode `DeepSeek-V4.1-Flash` test (`v0.12.15`), it finished in **6 turns, 10 calls, 41 s, and $0.010** (`0` PDF/JS fetch errors, `10/10` YoY growth); verified **6/6 PASS** on Codex (`gpt-6.2-sol`) and OpenCode (`deepseek-v4.1-flash`), blocking unconfirmed high-cost Agent runs and scheduled monitors/automations.

**[Explore multi-provider-research on GitHub →](https://github.com/goolamabbas/multi-provider-research)**

<details class="plain-details" id="quick-install">
<summary>Install the optional skill (ZIP upload or 1-line prompt) <span>+</span></summary>
<div class="prose">

- **ZIP upload (Claude Web/Desktop/Cowork & compatible GUI apps):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest), enable **Create and edit files** under **Settings → Capabilities**, and upload via **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Local agents & CLIs** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` for the current folder only, or follow [manual installation](https://github.com/goolamabbas/multi-provider-research#manual-installation).

</div>
</details>
