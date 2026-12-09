# Controlled 4-Arm OpenCode Rerun on `v0.12.15` (9 December 2026) — Memos & Verification Summary

Fresh rerun of the exact three-part Singapore & India clean-energy and EV brief (`../clean-energy-abcd/BRIEF.txt`) on **9 December 2026** in **OpenCode `v2.4.5`** holding **`isoquant/deepseek-v4.1-flash-1017-fast`** constant across all four arms, updating the 29 November `v0.12.2` baseline to **`multi-provider-research` `v0.12.15`**.

## Side-by-side results (9 December 2026)

| Metric | Arm A: Bare | Arm B: Native Parallel + `webfetch` | Arm C: Native Exa + `webfetch` | Arm D: Parallel + Scoped Exa MCP + `v0.12.15` |
| --- | --- | --- | --- | --- |
| **Wall-clock time** | 25 s | 106 s | 104 s | **41 s** *(2.5× faster than native arms)* |
| **Agent turns (steps)** | 4 | 15 | 19 | **6** *(60% fewer than B, 68% fewer than C)* |
| **Search / fetch calls** | 0 | 40 (`32` + `8`) | 32 (`24` + `8`) | **10** (`3` Parallel search + `3` Exa search + `1` batched Parallel fetch of 4 gov/PDF URLs + `3` Exa podcast fetches) |
| **Fetch failures / 0-char shells** | N/A | **2 / 8 failed** (`404` + silent 0-char shell) | **3 / 8 failed** (`403` `pmsuryaghar.gov.in`, `Unsupported application/pdf` MNRE PDF, 0-char shell) | **0 fetch errors across 4 fetch calls** (1 batched Parallel fetch of 4 gov/PDF URLs + 3 Exa podcast fetches; one stale cached OneMotoring page caught & cross-checked) |
| **Cache-read tokens** | 20.2k | 1.83M | 1.60M | **270k** *(83–85% less than native arms)* |
| **Model inference cost (reported)** | $0.0042 | $0.0325 | $0.0240 | **$0.0100** *(58–69% cheaper than native arms)* |
| **Part 2: Verbatim quotes** | 0 / 3 | 3 / 3 (**1 show:** *Volts*) | 3 / 3 (**1 show:** *Volts*) | **3 / 3 across 2 shows** (*Volts* ×1, Modo Energy *Transmission* ×2) |
| **Part 3: 10 startups + 1-yr YoY growth** | 0 / 10 | 10 / 10, **3 / 10 YoY** | 10 / 10, **9 / 10 YoY** | **10 / 10, 10 / 10 YoY** *(UK, NL, US, AU, 3× Singapore, India)* |

## Regression caught and fixed in `v0.12.15`

An initial 9 December Arm D run on `v0.12.14` took `116 s`, `17` turns, `31` calls (`$0.0342`), and returned only `3/10` YoY startup growth—even though `0` fetch errors held—because Parallel's newly added `companies.search` vertical lured the model away from Exa's `category:company` index. Adding an 18-word capability clarification to `SKILL.md` in **`v0.12.15`** restored Exa `category:company` routing and produced the **`41 s` / `6` turns / `10` calls / `$0.0100` / `10/10` YoY** result above.

## Files in this folder

- `summary.json` — structured metrics across Arms A–D (including the pre-fix `v0.12.14` Arm D run).
- `arm-a-bare.md`, `arm-b-native-parallel.md`, `arm-c-native-exa.md`, `arm-d-mcp-skill-v01215.md` — unedited generated memos.
