# Controlled A/B/C/D test: OpenCode + an open-weight model (v0.12.15 & v0.12.2)

[← Home & 5-minute setup](../README.md)

## Latest rerun: 9 December 2026 (OpenCode v2.4.5 + v0.12.15)

Re-running the exact same brief on **OpenCode `v2.4.5`** + **`DeepSeek-V4.1-Flash-1017-Fast`** ([memos & verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09)):

| Metric (9 Dec 2026, single run per arm) | Arm A: Bare | Arm B: Native Parallel + `webfetch` | Arm C: Native Exa + `webfetch` | Arm D: Parallel + Scoped Exa MCP + `v0.12.15` skill |
| --- | --- | --- | --- | --- |
| **Wall-clock time** | 25 s | 106 s | 104 s | **41 s** |
| **Agent turns / calls** | 4 / 0 | 15 / 40 | 19 / 32 | **6 / 10** |
| **Fetch failures** | N/A | **2 / 8** (`404` + 0-char shell) | **3 / 8** (`403` portal, PDF error, 0-char shell) | **0 across 4 fetch calls** (1 batched Parallel fetch of 4 gov/PDF URLs + 3 Exa podcast fetches; 1 stale cached page caught & cross-checked) |
| **Cache-read tokens** | 20.2k | 1.83M | 1.60M | **270k** *(83–85% less)* |
| **Model cost (reported)** | $0.0042 | $0.0325 | $0.0240 | **$0.0100** |
| **Part 2: Verbatim quotes** | 0 / 3 | 3 / 3 (**1 show:** *Volts*) | 3 / 3 (**1 show:** *Volts*) | **3 / 3 across 2 shows** (*Volts* ×1, Modo Energy *Transmission* ×2) |
| **Part 3: 10 startups + YoY** | 0 / 10 | 10 / 10, **3 / 10 YoY** | 10 / 10, **9 / 10 YoY** | **10 / 10, 10 / 10 YoY** |

*Honest limit:* Single run per arm, with the optional skill loaded. An initial same-day `v0.12.14` run took `116 s`, `17` turns, `31` calls (`$0.0342`), and `3/10` YoY because Parallel's new `companies.search` diverted Part 3 from Exa `category:company`; an 18-word routing fix shipped in `v0.12.15` produced the `41 s / 6 turns / 10/10 YoY` result above. The full original 29 November `v0.12.2` study follows below for historical continuity.

What actually changes when you hold a fast, low-cost open-weight model constant and compare OpenCode's built-in environment-variable search shortcuts (both **Parallel** and **Exa**) against **Parallel + Exa over MCP with `multi-provider-research`**?

On **29 November 2026**, we ran the same three-part Singapore and India clean-energy and EV research brief four times in **OpenCode v2.4.2** using **`DeepSeek-V4.1-Flash-1017-Fast`** (`isoquant/deepseek-v4.1-flash-1017-fast`, 1M context, tools and reasoning enabled):

1. **Arm A (Bare model):** No web search, no `webfetch`, no MCP servers, no skills.
2. **Arm B (OpenCode native `websearch: "parallel"` + built-in `webfetch`):** OpenCode's environment-variable search shortcut pinned to Parallel, no MCP servers, no skills.
3. **Arm C (OpenCode native `websearch: "exa"` + built-in `webfetch`):** OpenCode's environment-variable search shortcut pinned to Exa, no MCP servers, no skills.
4. **Arm D (Parallel + Exa MCP + `multi-provider-research` `v0.12.2`):** Native `websearch` and local `webfetch` disabled; remote Parallel and Exa MCP servers enabled (`codemode: false` so every call is logged transparently) with the lean `v0.12.2` routing skill.

To keep all four runs hermetically isolated, every arm ran with `opencode run --standalone --archived` in its own directory with `shell`, `execute`, `automation_*`, `edit`, `subagent`, and global `octen` MCP disabled.

[Choosing research tools for your AI assistant](README.md)

## The brief we tested

Each run received the same three-part brief (Arm D added only *"Use the `@multi-provider-research` skill. Do not use any provider other than the connected Parallel and Exa MCP servers."*):

- **Part 1 (Official 2026 policy rules, primary sources required):** Singapore's 2026 EV purchase incentives (`lta.gov.sg` / `onemotoring.lta.gov.sg` rules for EEAI and VES, exact SGD caps, ARF discount, S$0 ARF floor, expiry dates, and what changes on 1 January 2027) plus India's PM Surya Ghar residential rooftop solar subsidy (MNRE / `pmsuryaghar.gov.in` CFA rupee tiers, GHS/RWA cap, outlay, household target, and direct official `.gov.in` or PDF circular links).
- **Part 2 (Primary practitioner voices):** 2 to 3 named quotes from 2025–2026 podcast transcripts, conference talks, or engineering/operator write-ups (no generic news roundups or AI-summary mirror pages) explaining the biggest practical bottleneck for home batteries, virtual power plants (VPPs), or vehicle-to-grid (V2G) deployments.
- **Part 3 (Structured startup market map):** 10 startups founded in 2022 or later with fewer than 100 employees building home battery, VPP, smart EV charging, or residential solar financing/operations products, including website, HQ, founding year, employee count, 1-year headcount growth where available, focus area, and a 1-sentence summary.

## Side-by-side results (29 November 2026)

| Metric | Arm A: Bare model | Arm B: Native `websearch: "parallel"` + `webfetch` | Arm C: Native `websearch: "exa"` + `webfetch` | Arm D: Parallel + Exa MCP + `v0.12.2` skill |
| --- | --- | --- | --- | --- |
| **Wall-clock time** | 70 s | 261 s | 191 s *(uncontended retry; 1st concurrent run timed out at 360 s)* | **220 s** |
| **Agent turns (steps)** | 3 | 15 | 16 | **9** *(40% fewer than B, 44% fewer than C)* |
| **Search / fetch calls** | 0 | 36 (`26` websearch + `10` webfetch) | 30 (`18` websearch + `12` webfetch) | **18** (`5` Parallel search + `11` Exa search + `2` batched Parallel fetches across **7 URLs**) |
| **Fetch failures & silent empty shells** | N/A | **4 / 10 failed** (`2` errors incl. unsupported PDF + `2` silent `0`-char shells on `pmsuryaghar.gov.in` and `transcripts.volts.wtf`) | **5 / 12 failed** (`3` errors incl. unsupported PDF + `2` silent `0`-char shells on `pmsuryaghar.gov.in`) | **0 / 2 batch fetch errors, 0 empty shells** (fetched `pmsuryaghar.gov.in` and live `mnre.gov.in` PDF directly) |
| **Input / cache-read tokens** | 13.8k / 0.6k | 520.3k / 1.07M | 233.2k / 0.92M | **243.5k / 361.3k** *(66% less cache than B, 61% less than C)* |
| **Model inference cost (reported)** | $0.0043 | $0.0332 | $0.0215 | **$0.0203** *(39% cheaper than B, 6% cheaper than C)* |
| **Est. search API cost (list rates)** | $0.00 | about $0.026 *(about $0.059 total)* | about $0.090 *(about $0.112 total; **$0** on Exa's free tier)* | **about $0.067** *(about $0.087 total; **$0 search out of pocket** on free tiers)* |
| **Singapore 2026 EV rules (LTA/NEA)** | Stale (recalled S$20k EEAI, S$25k VES) | Verified directly from LTA / OneMotoring | Verified directly from LTA / OneMotoring | **Verified directly from LTA / OneMotoring** |
| **India PM Surya Ghar (MNRE PDF + portal)** | Memory only (unverified for 2026, no PDF) | Snippets only (`webfetch` errored on PDF; `0` chars on portal) | Snippets only (`webfetch` errored on PDF; `0` chars twice on portal) | **Direct fetch of both `pmsuryaghar.gov.in` and `mnre.gov.in` guidelines PDF** |
| **Part 2: Primary practitioner quotes** | 0 / 3 (refused to invent) | 2 verbatim (*Volts*) + 1 host summary (PT1 PDF errored) | 3 / 3 verbatim, all from 1 podcast (*Volts*) | **3 / 3 verbatim across 3 distinct podcasts** (*Modo Energy*, *Volts*, *RiDERgy*) |
| **Part 3: 10 startups (2022+, <100 staff) + 1-yr growth** | 0 / 10 verified | 10 / 10 startups, **0 / 10** YoY growth | 10 / 10 startups, **7 / 10** YoY growth *(0 APAC)* | **10 / 10 startups, 10 / 10 YoY growth** *(incl. Singapore, India, and Thailand)* |

## What this 4-arm test separated

Because OpenCode lets you enable either `parallel` or `exa` through environment variables (`websearch.provider`), running **both** native arms side by side against **Parallel + Exa MCP + `v0.12.2`** cleanly isolates what comes from the search provider itself versus what comes from MCP and the routing skill:

1. **The provider effect (Native Exa vs. Native Parallel):** Even behind OpenCode's flat native `websearch` tool, **Arm C (Exa)** returned **7 of 10** YoY headcount growth figures and **3 of 3** verbatim *Volts* podcast transcripts, whereas **Arm B (Parallel)** returned **0 of 10** YoY growth figures. That proves a large share of structured startup-growth coverage comes from having **Exa's company index** in the loop.
2. **What MCP + `v0.12.2` unlocked over BOTH native arms:**
   - **Real PDF and JS-portal extraction (0 errors vs. 4/10 and 5/12 failures):** OpenCode's local `webfetch` hit the exact same wall in both Arm B and Arm C. It returned `0` characters on JavaScript-rendered `pmsuryaghar.gov.in` in both runs (twice in Arm C) and threw `Unsupported fetched file content type: application/pdf` on official PDFs (`CFA_structure20240307.pdf` and the PT1 transcript PDF). In Arm D, **Parallel's server-side `web_fetch`** read all **7 URLs** in **2 batched calls**—including `pmsuryaghar.gov.in` (`990` excerpt chars), the live `mnre.gov.in` guidelines PDF (`8,083` excerpt chars), LTA's news release, OneMotoring's tax table, and all 3 podcast transcript pages—with **0 errors and 0 empty shells**.
   - **Half the calls, 40–44% fewer turns, and lower model cost:** Arm D finished in **9 turns** and **18 search/fetch calls** (vs. 15 turns / 36 calls in Arm B and 16 turns / 30 calls in Arm C), cutting cache-read tokens by 61–66% and model cost to **$0.0203**.
   - **Two providers working together cleanly:** Arm D loaded `SKILL.md` (`6.3 KB`) and read only `references/parallel.md` (`3.4 KB`) and `references/exa.md` (`3.8 KB`), staying 100% retrieval-first (`0` delegated `web_research` calls). It used Parallel for official `.gov` / PDF sources and batch page fetching, and Exa `category:company` plus semantic transcript search for practitioner quotes and startups—producing **3 distinct podcasts** and **10 of 10 YoY growth figures** across Europe, the US, and Asia-Pacific.

**Practical rule for OpenCode users:** Native `websearch` via `/connect` or environment variables is a convenient 30-second shortcut for quick single-provider lookups (and picking Exa already gives you strong startup and transcript snippets). Connect providers over **MCP** whenever you need reliable PDF and JS-portal extraction, batched page reads, structured search parameters, or two providers collaborating in one session.

## What Arm D actually verified

- **Singapore EV incentives (2026 vs. 2027):** From the **8 September 2025** LTA/NEA joint release, LTA circular `VRL/16/2025`, and OneMotoring's Vehicle Tax Structure page (updated **26 October 2026**): **EEAI** pays **45% off ARF capped at S$7,500** for fully electric passenger cars registered 1 January–31 December 2026 and **ceases on 1 January 2027**. **VES Band A** (BEV-only; hybrids moved to neutral Band B) pays **S$22,500** in 2026 and drops to **S$20,000** in 2027, reducing the combined maximum ARF offset from **S$30,000 to S$20,000**, while the **S$0 minimum ARF floor** for BEVs remains through 31 December 2027.
- **India PM Surya Ghar (2026):** Verified directly from `pmsuryaghar.gov.in` and the MNRE guidelines PDF: **₹30,000** for 1 kW, **₹60,000** for 2 kW, and **₹78,000** capped at 3 kW and above (+10% in special-category states/UTs); **GHS/RWA common facilities** (including EV charging) receive **₹18,000/kWp** up to **500 kWp** at **3 kWp per household** (Arm D explicitly caught that this is a capacity cap rather than a flat rupee ceiling, tagging ₹90 lakh at 500 kWp as illustrative arithmetic); **₹75,021 crore** outlay, **1 crore** household target, funded through **31 March 2027**.
- **3 primary practitioner quotes across 3 distinct shows (all fetched via `parallel_web_fetch`):**
  1. **Zach Dell** (Co-founder & CEO, Base Power) on *Transmission* (Modo Energy, 14 Apr 2025) — installation, commissioning, and billing execution as the core bottleneck.
  2. **Nick Chaset** (CEO, Octopus Energy US) on *Volts* (7 Nov 2025) — fragmented multi-app homeowner and utility ecosystems destroying flexibility value.
  3. **Davide De Michino** (Enel X / CharIN) on *Smart Charge by RiDERgy* Ep. 29 (10 Oct 2025) — V2G chargers being regulated as generators, country by country and DSO by DSO.
- **10 verified startups (founded 2022+, <100 employees, 10/10 with YoY headcount growth):** `Axle Energy` (UK, 2023, +83%), `Fever Energy` (SE, 2022, +9.5%), `MyGrid` (BE, 2022, −25%), `Haven Energy` (US, 2022, +45%), `Zerofy` (US, 2022, −16.7%), `Coral` (US, 2023, +66.7%), `Prets` (NL, 2023, +53.8%), `Sunollo` (Singapore, 2023, +33.3%), `ChargingAdda` (India, 2023, +300%), and `CHOSEN Digital` (Thailand, 2022, +25%), explicitly excluding larger names (`Base Power`, about 484–518 staff; `Lunar Energy`, about 224 staff).

## Honest limits and audit notes

- **Single run per arm & wall-clock variance:** This is a single-run snapshot on one open-weight model and one brief. Although Arm D used the fewest turns (`9`) and fewest tool calls (`18`), its wall-clock time (`220 s`) was slightly slower than Arm C's uncontended retry (`191 s`), reflecting normal model/API latency variance across individual runs.
- **Arm C retry & keyless Exa rate-limit lesson:** During an initial concurrent test, Arm C timed out at `360 s` while sharing Exa's keyless endpoint; the table reports Arm C's clean uncontended retry (`191 s`). In that same initial concurrent pass, an earlier **keyless** Arm D run hit Exa's shared free rate limit (`-32000`) after 8 searches, prompting `v0.12.2` to fall back cleanly to Parallel and still finish in `163 s` with `0` fetch errors and `5/10` YoY growth (preserved in `summary.json` under `arm-d-mcp-skill-keyless`). The practical takeaway: keyless Exa (`https://mcp.exa.ai/mcp`) is great for a 2-minute single-query test, while signing in to Exa's free no-card account ($10/month credits) avoids shared rate limits on multi-query research sessions.
- **Estimated search API spend:** Search API costs are estimated from published 29 November 2026 rate cards (`26` Parallel fast searches in Arm B; `18` Exa searches in Arm C; `5` Parallel searches + `7` Parallel extract URLs + `11` Exa searches in Arm D). At list rates, Arm D's combined model + search cost (about $0.087) sits between Arm B (about $0.059) and Arm C (about $0.112), while fitting inside free starter tiers ($0 search out of pocket).
- **Third-party headcount estimates:** LinkedIn, Exa, Dealroom, and Tracxn employee counts are directional estimates, not audited payroll filings (for small teams, one or two hires swing YoY percentage sharply—for example, +300% on 4 employees).

## Inspect the saved artifacts

All non-secret inputs, configs, unedited memos, and parsed JSONL metrics live in the repository under [`evidence/clean-energy-abcd-2026-12-09/`](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09) (**9 Dec `v0.12.15` rerun**) and [`evidence/clean-energy-abcd/`](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd) (**29 Nov `v0.12.2` baseline**):

- [`BRIEF.txt`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/BRIEF.txt) — Exact brief sent to all four arms
- [`arm-a-bare.md`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/arm-a-bare.md), [`arm-b-native-parallel.md`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/arm-b-native-parallel.md), [`arm-c-native-exa.md`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/arm-c-native-exa.md), [`arm-d-mcp-skill.md`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/arm-d-mcp-skill.md) — Unedited generated memos
- [`summary.json`](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/clean-energy-abcd/summary.json) — Parsed turn counts, token totals, model costs, fetch outputs, and error ledgers (including the earlier keyless Arm D run)
- [`configs/`](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd/configs) — Exact secret-free `opencode.jsonc` isolation configs for Arms A, B, C, and D

The earlier 28 November 2026 three-arm India SaaS benchmark remains archived in the repository under [`evidence/india-saas-benchmark/`](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/india-saas-benchmark).

## Continue reading

- [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)
- [Connecting and testing providers](connecting-providers.md)
- [Choosing an external research provider](choosing-providers.md)
- [Research prompt cookbook](research-prompts.md)
