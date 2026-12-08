# Paid Claude Code Built-In `WebSearch` / `WebFetch` Baseline (8 December 2026) — Verification Summary

This folder is a **verification summary** (not a full raw transcript log) documenting how paid **Claude Code (`claude-opus-5-5`, Claude Pro, built-in `WebSearch` and `WebFetch` only, with `--strict-mcp-config` empty)** performed across all three homepage test prompts on **8 December 2026**.

> **Surface note:** This baseline tests **Claude Code** (a persistent coding agent that can run 100-turn crawl loops and call public JSON APIs directly). **Claude.ai Web consumer chat has not yet been tested separately** and does not run 100-turn `.js`/API loops the way Claude Code does.

## Results across all 3 prompts

| Prompt | Turns & calls | Time & model cost | Built-in result | Where dedicated search still wins |
| --- | --- | --- | --- | --- |
| **ClinicalTrials.gov (India Phase 3 T2D)** | 5 turns (`4` WebFetch) | **66.1 s · $0.189** | **17 / 17** study-level and **6 / 6** active India recruiting (**100%**), queried `clinicaltrials.gov/api/v2/studies` directly; also flagged 3 fuzzy non-T2D obesity studies (`NCT07321886`, `NCT07392190`, `NCT07784725`). | Parallel's free 1-call registry (`clinical_trials.search_trials`, `$0`, about 1–2s) still wins for consumer chat UIs (like ChatGPT Web), `$1–$10/month` open-weight models, and 1-call speed/reliability. |
| **Singapore decaf roasters (150g–250g)** | **105 turns** (`11` WebSearch + `93` WebFetch = **104 calls**) | **195.4 s · $1.19** | **12 roasters / 14 coffees** (found 2 valid roasters our 30 Nov run missed: `Cata Coffee` and `Jewel Coffee` Swiss Water; caught Cowpresso Maragogipe 404; conservatively excluded `Huggs` and `Gumption`). | Still missed **4 live in-stock roasters** (`Foreword Coffee`, `Allpress SG`, `Coffee N' U`, `Flip Coffee`) out of 16+ after 105 turns of brute-force domain/JSON crawling. |
| **UK AI compliance & accounting startups** | **74 turns** (`18` WebSearch + `55` WebFetch = **73 calls**) | **204.5 s · $1.15** | **12 strict qualifiers** (15 returned; 3 judgement calls/excluded) and **`0 / 15` verified 1-year headcount growth** (`not found` on all 15). | 1 Exa company-index call (`0.82s`) returned **16 strict qualifiers** (**13 new**, **25 combined**) with **`11 / 16` YoY growth** (`+2 MoM`). See [`../uk-startups-2026-12-08/`](../uk-startups-2026-12-08/). |

## Honest takeaway

Paid Claude Code (`claude-opus-5-5`) is substantially stronger than ChatGPT Web's 30 November built-in search—it can hit open REST/JSON APIs directly (`17/17` on ClinicalTrials.gov) and persist across 90+ storefront fetches. Dedicated search providers still earn their keep in three concrete ways:
1. **Structured private/derived fields** that open web search cannot assemble (e.g., `11/16` YoY headcount growth in `0.82s` vs. `0/15` in 74 turns / `$1.15`).
2. **Wider long-tail recall without 100-turn brute-force crawling** (covering missed local stores at a fraction of the turns, latency, and `$1.19` model spend).
3. **Consumer chat UIs and `$0–$10/month` open-weight workspaces**, which do not run 100-turn frontier-agent loops or direct JSON API queries out of the box.

## Files in this folder

- `summary.json` — structured metrics across all three prompts.
