# Choosing research tools for your AI assistant

*A practical guide to pairing your favorite AI assistant with dedicated search and retrieval tools.*

[← Start with the introduction](../README.md)

Choose the best intelligence you can afford (from a free chat plan or a $1–$10/month workspace to a $20–$200/month frontier subscription) without letting that limit the web coverage or datasets you can reach. Dedicated search providers plug into any of them for free or pennies; you only pay for deeper search or partner datasets when needed.

Flagship assistants handle quick lookups well. Dedicated providers matter when you need wider market coverage, structured company or registry records, calibrated probability checks over conflicting pages, stricter date/domain controls, or strong search inside any MCP-capable app or lower-cost workspace. Start with one provider, confirm it ran, and inspect the links it returns. The optional routing skill is not required.

**Guide refreshed:** 9 December 2026. Check each provider's linked docs for live schemas and current rates.

## How the guide is organized

| Page | Use it when you want to… |
| --- | --- |
| [**Choosing providers**](choosing-providers.md) | Compare Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X neutrally. |
| [**Connecting providers**](connecting-providers.md) | Set up a free provider in ChatGPT, Claude, OpenCode, Command Code, Cursor, Grok Bot, or any MCP-capable app, plus Level 2 custom MCP URLs. |
| [**Research prompts**](research-prompts.md) | Copy 28 short prompts for everyday tasks, provider-specific tools, or stricter audit boundaries. |
| [**Costs and access**](costs.md) | Compare free recurring tiers, no-account endpoints, low-cost global workspaces, and when paying is worth it. |

## The simple 3-step workflow

1. **Keep the assistant you already use.** Your application and model stay the same.
2. **Connect one provider for the gap you have.** Start with a free or no-account route (Exa, Parallel, or Keenable). Add another only when a distinct job calls for it.
3. **Inspect the evidence, not just the prose.** Open one or two returned links, check dates and caveats, and confirm the connected provider handled the search.

![Research workflow: choose permitted tools, retrieve evidence, then report contributions and gaps.](assets/research-workflow.svg)

### Source retrieval vs. provider-written answers

Providers offer up to three distinct operation types:

- **Search and fetch (retrieval):** Returns links, excerpts, structured records, or clean page text for **your chosen model** to read and write the answer. Best default when you want your own assistant doing the reasoning.
- **Calibrated decisions (judgment over evidence):** Specialized judgment layers (Parallel `web_decisions`, Exa Decisions, or Perplexity Context `criteria`) return calibrated probabilities—or explicit refusals—so your assistant knows what live pages support before recommending or searching deeper.
- **Agent or research modes (provider-side synthesis):** Runs the provider's own model and multi-step workflow (Exa Agent, Parallel `web_research` / Deep Research, Perplexity Ask / Reason / Research) for deeper reports or batch enrichment, usually at higher per-run cost.

![Source preparation and provider-generated analysis are distinct operations; inspect the selected output mode.](assets/source-processing-and-answer-generation.svg)

Read the full breakdown in [Choosing providers](choosing-providers.md#retrieval-and-provider-side-synthesis).

## Try a short prompt first

Once one provider is connected, start with a plain request that names the tool and asks for verifiable links:

```text
Use [my connected search provider] to answer this question: [YOUR QUESTION]

Prefer primary and official sources. Link the exact pages you relied on, keep reported facts separate from interpretation, and tell me if anything important could not be verified.
```

For ready-to-paste examples, see the [Prompt library](research-prompts.md#four-starters) or the [hosted MCP verification tests](../README.md#wire-hosted-mcp-directly).

## Add the optional research skill

The optional **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill adds a tested research playbook so you do not have to repeat routing rules—whether you connect **one** provider or several. It is plain-text instructions only (you still connect your own free or paid provider):

- **Point-and-click ZIP upload (no terminal needed):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest) and upload it in any GUI app that accepts single-skill ZIP uploads (for example, in **Claude** Web/Desktop/Cowork: turn on **Create and edit files** under **Settings → Capabilities**, then **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**).
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` to install only in the current folder. Then start a fresh session and ask:

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]
```

See the [GitHub repository](https://github.com/goolamabbas/multi-provider-research) for manual installation and release notes.

## Worked examples

- **[8–9 Dec 2026 UK AI startups 4-arm raw log & spot-check](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08):** Compares Claude.ai Web (`0/15` tracked growth), Claude Code (`12/15` strict qualifiers, `0/15` YoY, 74 turns / `$1.15`), Claude.ai Web + 1-click Exa (`10/15` YoY, silently escalated to `$0.50` `agent_run`), and Scoped Exa Search MCP (`15/15` qualifiers, `13/15` YoY E2E in Codex; `16/20` qualifiers, `11/16` YoY in 1 raw `0.82 s` call)—with a 5-company public spot-check.
- **[8–9 Dec 2026 paid Claude.ai Web & Claude Code (`opus-5-5`) built-in baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08):** **Claude.ai Web** was blocked on ClinicalTrials.gov's search and API (`6/17` partial, `1/6` India recruiting), found `9` of 18+ Singapore decaf roasters, and returned `14/15` `not found` on UK startup growth; **Claude Code** solved ClinicalTrials.gov via its open JSON API (`17/17`, `66.1 s`), brute-forced `12` decaf roasters in 105 turns / `$1.19`, and still hit `0/15` YoY growth on UK startups. Also see [30 Nov ClinicalTrials.gov](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) and [30 Nov Singapore decaf](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30).
- **[Controlled A/B/C/D test: OpenCode + `DeepSeek-V4.1-Flash` (`v0.12.15` & `v0.12.2`)](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/):** On 9 Dec (`v0.12.15`, [raw logs](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09)), Parallel + Scoped Exa MCP finished in **`41 s`, `6` turns, `10` calls, `$0.010`, `0` fetch errors, and `10/10` YoY growth** vs. `104–106 s`, `15–19` turns, and `2–3` PDF/portal failures on OpenCode's native search.
- **[Understanding Glamsterdam (published multi-provider guide)](https://goolamabbas.github.io/understanding-glamsterdam/) ([method breakdown](https://goolamabbas.github.io/understanding-glamsterdam/method.html)):** Technical protocol guide built using **2 of 6 connected providers** (Exa and authenticated X) in **6 retrieval calls**, showing the smallest-sufficient-subset principle in practice.

## Continue reading

- **Compare the five web providers and X:** [Choosing an external research provider](choosing-providers.md)
- **Set one up in your app:** [Installing and testing external research providers](connecting-providers.md)
- **Copy a prompt:** [Research prompt cookbook](research-prompts.md)
- **Compare free tiers and budgets:** [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)
