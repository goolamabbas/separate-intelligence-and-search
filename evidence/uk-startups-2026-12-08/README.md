# UK AI Compliance, KYC/AML & Accounting Startups (8–9 December 2026) — Verification Summary & 2 Raw Transcripts

This folder publishes sanitized raw transcripts (`transcript-claude-code-builtin.md`, `transcript-codex-exa-e2e.md`), a 5-company independent public spot-check (`growth-spotcheck.json`), and structured counts (`summary.json`) across **four** ways of running the exact UK startup market-map brief (`BRIEF.txt`):

1. **Claude.ai Web built-in (`Claude Opus 5.5` medium, 9 Dec):** consumer web chat, web search ON, connectors OFF.
2. **Claude Code CLI built-in (`claude-opus-5-5`, 8 Dec):** persistent coding agent, built-in `WebSearch` + `WebFetch` only, `--strict-mcp-config` empty.
3. **Claude.ai Web + 1-click Exa directory connector (`Opus 5.5` medium, 9 Dec):** default signed-in directory plugin.
4. **Scoped Exa Search MCP (`web_search_exa` / `web_search_advanced_exa`, 0 `agent_run`):** tested both as a **1-call raw index lookup** (`0.82 s`, 8 Dec) and **end-to-end inside Codex CLI (`gpt-6.2-sol`)** (`303.4 s`, 9 Dec, balancing 5 Accounting / 5 KYC-AML / 5 RegTech).

## Four-arm comparison

| Arm | Strict qualifying startups | Verified 1-yr (YoY) growth | Wall-clock time & cost | Key finding |
| --- | --- | --- | --- | --- |
| **Claude.ai Web built-in** (`Opus 5.5` medium, 9 Dec) | 15 returned *(3 missing URLs, 4 missing headcounts, 4 ranges)* | **0 / 15 tracked** (`14/15` `not found`; 1 hand-estimated `≈ +188%` for Adclear) | Consumer chat | Explicitly stated *"LinkedIn blocks page reading and the data sites put headcount history behind a paywall."* |
| **Claude Code built-in** (`Opus 5.5`, 8 Dec) | **12 / 15** *(3 borderline/excluded: `Falkin`, `Acorda`, `Balance`)* | **0 / 15** (`not found` on all 15) | **204.5 s** · 74 turns / 73 calls · **$1.15** | Did not fabricate growth; hit the same open-web paywall after 74 turns. |
| **Claude.ai Web + 1-click Exa plugin** (`Opus 5.5` medium, 9 Dec) | 15 returned *(hit iteration cap)* | **10 / 15** YoY | **~195 s** · **60 searches · $0.50** | Reached LinkedIn-derived growth, **but** signed-in 1-click Exa exposes billable `agent_run` by default, so Claude escalated to a `high`-effort Agent run instead of ordinary Search. |
| **Codex + Scoped Exa MCP + skill** *(0 `agent_run`)* | **15 / 15** E2E Codex *(16 / 20 in 1 raw call with no skill, 19/20 HTTP 200)* | **12 / 15** direct YoY (+1 undated estimate) *(11 / 16 YoY + 2 MoM raw)* | **303.4 s** E2E Codex (18 Search calls) · **0.82 s** raw 1-call (about `$0.007`, free starter credits) | Balanced 5/5/5 map without silent `$0.50` Agent escalation; note Codex E2E also loaded the `multi-provider-research` skill and local memory, while the raw 1-call lookup used no skill or memory. |

## Independent 5-company spot-check (`growth-spotcheck.json`)

We independently checked all 3 overlap companies (`Diligent`, `Condukt`, `Vivox AI`) plus `AuditBot` and `Sax AI` against LinkedIn, UK Companies House, Y Combinator, PitchBook, Dealroom, and funding announcements:

| Company | Exa headcount & YoY | Independent public evidence | Honest verdict |
| --- | --- | --- | --- |
| **Diligent** (`godiligent.ai`) | **18** (`+157.1%` YoY) | LinkedIn/TipRanks Nov 2026: **19**; earlier YC S23: **10**; $2.5M–$2.95M Seed Mar 2026 | **Verified** (within 1 person; post-seed growth corroborated) |
| **AuditBot** (`auditbot.co`) | **10** (`+233.3%` YoY) | LinkedIn Nov 2026: **10** (exact); Companies House CRN `15415170` FY25 accounts: **2 staff** | **Verified** (directly backed by statutory accounts) |
| **Sax AI** (`hiresax.ai`) | **11** (`+57.1%` YoY, `-8.3%` MoM) | LinkedIn Nov 2026: **12**; Companies House CRN `16190451` (inc. Jan 2025) | **Verified** (matches LinkedIn `12 -> 11` MoM) |
| **Vivox AI** (`vivox.ai`) | **9** (`+33.3%` YoY) | LinkedIn Nov 2026: **8**; Companies House CRN `15567874` (inc. Mar 2024) | **Verified** (within 1 person; plausible for seed team) |
| **Condukt** (`condukt.co`) | **25** (`+2400.0%` YoY) | LinkedIn Dec 2026: **26**; Companies House CRN `14526763` FY25: **10 staff**; exited stealth Nov 2025 | **Headcount accurate (25 vs. 26); `+2400%` is a stealth-exit base effect** (`1 -> 25` public LinkedIn profiles, not 25× payroll). Do not cite raw without this caveat. |

## Files in this folder

- `BRIEF.txt` — exact prompt.
- `summary.json` — structured metrics across all four arms and exclusions.
- `growth-spotcheck.json` — independent 5-company verification record.
- `transcript-claude-code-builtin.md` — sanitized raw transcript of the 8 Dec Claude Code built-in run.
- `transcript-codex-exa-e2e.md` — sanitized raw transcript of the 9 Dec Codex + scoped Exa Search MCP + skill end-to-end run.
- `claude-web-1click-exa.md` — recorded run summary of the 9 Dec Claude.ai Web 1-click Exa `agent_run` escalation (`$0.50`, 60 searches).
