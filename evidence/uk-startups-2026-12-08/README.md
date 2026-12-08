# UK AI Compliance, KYC/AML & Accounting Startups (8 December 2026) — Verification Summary

This folder is a **verification summary** (not a full raw transcript log) comparing paid **Claude Code (`claude-opus-5-5`, built-in `WebSearch`/`WebFetch` only)** against a **single Exa company-index call (`web_search_exa`, `category:company`)** on the exact same market-map prompt (`BRIEF.txt`) on **8 December 2026**.

## Head-to-head results

| Metric | Claude Code built-in (`WebSearch` + `WebFetch`) | Exa 1-call (`web_search_exa`, `category:company`) |
| --- | --- | --- |
| **Model / engine** | `claude-opus-5-5` (aux `claude-haiku-5-5`), `--strict-mcp-config` empty | Exa Company Index (`web_search_exa`) |
| **Turns / tool calls** | **74 turns / 73 calls** (`18` WebSearch + `55` WebFetch) | **1 call** |
| **Wall-clock time** | **204.5 s** (3m 24s) | **0.82 s** (816 ms) |
| **Direct run cost** | **$1.15** (`$1.1456`) | **1 Exa search call** (inside free starter credits) |
| **Companies returned** | 15 | 20 (**19/20** live HTTP 200; 1 HTTP 503 excluded) |
| **Strict qualifying startups** | **12** (3 judgement calls/excluded: `Falkin`, `Acorda`, `Balance`) | **16** (4 borderline/down excluded: `AI Kapital`, `eyeDP`, `Validat`, `ComplyControl`) |
| **Overlap (`A ∩ B`)** | — | **3** (`Diligent`, `Condukt`, `Vivox AI`) |
| **New unique strict qualifiers** | — | **13** (**25** combined unique strict qualifiers: `12 + 16 − 3`) |
| **1-year (YoY) headcount growth** | **0 / 15** (`not found` on all 15) | **11 / 16** strict qualifiers (**+ 2 MoM = 13 / 16** tracked growth) |

## Side-by-side on the 3 overlapping startups

| Company | Website | Claude Code built-in | Exa 1-call |
| --- | --- | --- | --- |
| **Diligent** | `godiligent.ai` | 2023 · 10 emp (YC — stale) · `not found` | 2023 · **18 emp** · **+157.1% YoY** · `$3.06M` funding |
| **Condukt** | `condukt.co` | 2023 · 26 emp (LI) · `not found` | 2023 · **25 emp** · **+2400.0% YoY** (`+8.7% MoM`) |
| **Vivox AI** | `vivox.ai` | 2024 · 8 emp (LI) · `not found` | 2024 · **9 emp** · **+33.3% YoY** |

## Transparent exclusions & notes

- **Claude Code built-in (3 of 15 excluded from strict count):** `Falkin` (founding year unverified on startup/press pages), `Acorda` (fraud-signal network, not explicitly AI), and `Balance` (AI-enabled accounting firm rather than software for accounting teams). Claude Code did not fabricate growth figures and explicitly reported `not found` on all 15 rows.
- **Exa 1-call (4 of 20 excluded from strict count):** `AI Kapital` (`aikapital.co.uk` returned HTTP 503; band-only headcount), `eyeDP` (general AI document verification rather than dedicated compliance/KYC/AML/accounting), `Validat Limited` (payment infrastructure + AML, AI not emphasized), and `ComplyControl` (`Xdata Group Ltd` product line/subsidiary). One included startup (`Firmcheck`, `+8.3% YoY`) is strong UK AML software for accountants with lighter AI framing (15 strict qualifiers if excluded).
- **Reference check (`web_search_advanced_exa`):** A second 1-call reference check ran in `1.24s` and returned 18/20 identical entities (15 strict qualifiers) with deeper profile metadata; single-call `web_search_exa` already returned every required field.
- **Estimate caveat:** Exa's headcount and growth figures are tracked profile estimates, not audited filings—verify key accounts before outreach.

## Files in this folder

- `BRIEF.txt` — exact prompt run on both arms.
- `summary.json` — structured counts, exclusions, overlap table, and live URL checks.
