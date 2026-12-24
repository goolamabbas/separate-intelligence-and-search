# Keep your AI. Upgrade how it searches.

I used to think only the developers who built an AI app could choose its search engine. Then I discovered I could choose for myself.

[Read **Separate Intelligence and Search** from the beginning](https://goolamabbas.github.io/separate-intelligence-and-search/)

![The same brain looks through different lenses at documents, charts and tables.](assets/brain-vs-eyes.webp)

## Wire hosted MCP directly

You can [ask your assistant to help with setup](connect.md) or follow the manual steps in the guide. I recommend connecting one provider through MCP by signing in or using an API key. Check which tools and free allowances your account includes. Where a provider allows keyless access, the optional skill can use it on a best-effort basis. You can start with one connection and stop there.

[Compare six providers](https://goolamabbas.github.io/separate-intelligence-and-search/#providers) · [Connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/#connect) · [Explore six discoveries](https://goolamabbas.github.io/separate-intelligence-and-search/#discover)

## What the optional skill adds

I wrote [multi-provider-research](https://github.com/goolamabbas/multi-provider-research) to help my assistant choose among the tools it can reach. It works with one connection or several.

[Installation options](https://goolamabbas.github.io/separate-intelligence-and-search/#skill) · [Release v0.16.1](https://github.com/goolamabbas/multi-provider-research/releases/tag/v0.16.1)

## Research records

The comparisons below describe particular setups on the dates shown. Models, tools, access and instructions varied. The linked records explain what each run can establish.

| Question class & live test | Built-in search | Hosted MCP | Evidence |
| --- | --- | --- | --- |
| **1. Market & company screening** *(15 UK AI compliance/accounting startups, 8–9 Dec)* | **Claude.ai Web (`Opus 5.5`):** `14/15` `not found` (`0/15` tracked growth; LinkedIn paywalled). **Claude Code (`Opus 5.5`):** **`205 s`, 74 turns, 73 calls (`55` fetches), `$1.15`** → **`0/15`** YoY. *(1-click Exa in Claude Web reached `10/15` YoY but silently escalated to a `$0.50` / 60-search `agent_run`.)* | **Codex + Scoped Exa Search MCP + skill + local memory (`0` `agent_run`):** **`15/15`** strict matches, **`12/15`** direct YoY growth (+1 undated estimate) in `303 s` across `18` Search calls (+17 local shell/workspace calls; model tokens unpriced; `0.82 s` raw 1-call index lookup with no skill: `16/20` qualifiers, `11/16` YoY). Spot-check of 8 Dec 1-call Exa index: `5/5` headcounts within 1 person of LinkedIn; growth held for `4/5` (one post-stealth outlier; snapshots can lag fast-growing teams—see summary). | [Verification summary & transcripts](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08) |
| **2. Exact counts from official databases** *(`ClinicalTrials.gov`, India Phase 3 T2D)* | **ChatGPT Web (30 Nov):** blocked; `3` partial matches from third-party mirrors, no count. **Claude.ai Web (`Opus 5.5`, 9 Dec):** blocked on search & API; `6/17` partial (`1/6` active India). *(Exception: **Claude Code CLI** reached the open v2 JSON API directly and got `17/17` in `66 s`.)* | **Parallel hosted MCP (`$0`, no account):** **`17/17`** live records in **1 call** (tested in Factory Droid, 30 Nov; works in any custom-MCP client including Claude Free's 1 slot). Same free MCP covers PubMed, bioRxiv, ChEMBL, Medicare, and NPI. | [30 Nov summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) · [Claude baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08) |
| **3. Multi-source brief (PDFs, quotes & data)** *(`OpenCode`, `DeepSeek-V4.1-Flash`, 9 Dec)* | **Native Parallel / Exa + `webfetch`:** `104–106 s`, `15–19` turns (`$0.024–$0.033`), failed **2–3 of 8 fetches** (Arm B: `404` + 0-char shell; Arm C: `403` solar portal + MNRE PDF error + 0-char shell), `1` podcast, `3/10` (Parallel) & `9/10` (Exa) YoY. | **Parallel + Scoped Exa MCP + `v0.12.15` skill:** **Read the MNRE PDF & solar portal in 1 batch (`0` fetch errors across 4 fetch calls; one stale cached page caught & cross-checked)**, **`41 s`, `6` turns, `10` calls, `$0.010`**, `83–85%` fewer cache tokens, `3` quotes across `2` shows, **`10/10`** YoY. *(Single run with optional skill; same-day pre-fix `v0.12.14` took `116 s` and `3/10` before an 18-word fix.)* | [A/B/C/D case study](docs/clean-energy-case-study.md) · [9 Dec memos & summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09) |

[More evidence](evidence/) · [Earlier reference material](docs/README.md) · [Build the site](site/README.md)
