# Choosing research tools for your AI assistant

*Reference guide for pairing any AI app that supports remote MCP (such as Claude, Codex/ChatGPT, OpenCode, Command Code, Grok Build (formerly Cursor), Google Antigravity, or Droid) with hosted MCP search and retrieval.*

[← Home & 5-minute setup](../README.md)

Use the [5-minute hosted MCP setup on the homepage](../README.md#wire-hosted-mcp-directly) to get running; the pages below are the deeper reference for comparing providers, troubleshooting multi-app configs, copying prompts, and estimating costs across `$0–$10/month` open-weight workspaces and `$20–$200/month` frontier plans.

**Guide refreshed:** 15 December 2026. Check each provider's linked docs for live schemas and current rates.

## How the guide is organized

| Page | Use it when you want to… |
| --- | --- |
| [**Choosing providers**](choosing-providers.md) | Compare Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X neutrally by capability. |
| [**Connecting providers**](connecting-providers.md) | Copy hosted MCP URLs, CLI commands, Codex/Work-tab config fixes, and the local multi-app self-audit prompt. |
| [**Research prompts**](research-prompts.md) | Copy 28 task-ready prompts, calibrated decision templates, and strict retrieval-only audit clauses. |
| [**Costs and access**](costs.md) | Compare free starter tiers, `$0–$10/month` global workspaces, and when paid/delegated modes are worth it. |

## Workflow

1. **Wire hosted MCP directly for the gap you have.** Start with one or two scoped remote URLs ([homepage setup](../README.md#wire-hosted-mcp-directly)) rather than stripped 1-click directory plugins.
2. **Confirm the provider actually ran.** Check the tool activity indicator (not built-in web search or an unexpected paid agent run), and open two returned primary links.
3. **Add the optional skill when running repeatable or multi-provider research.** You do not need the skill to start.

![Research workflow: choose permitted tools, retrieve evidence, then report contributions and gaps.](assets/research-workflow.svg)

<a id="source-retrieval-vs-provider-written-answers"></a>

### Who does the thinking?

You have 30 rooms on your shortlist for a Saturday workshop. Guests need a step-free route from the street to the room. **Which venues should you call first?**

Your assistant can already read the listings and compare them. What changes when a search provider can also make a judgment? With Exa Decisions, for example, **the search results can include a probability for each yes/no question**. A booking app can use that number to sort rooms for review without having to pick a number out of a chat reply.

Depending on your connection, you can choose how much to delegate.

- **Search and fetch.** The provider finds the venue pages. Your assistant reads them for Saturday hire and step-free access.
- **Decisions.** The provider answers a specific question for each room, such as “Does the listing describe a step-free route?” Your assistant [checks the passages](research-prompts.md#calibrated-decisions-judgment-over-evidence) before recommending a call.
- **Research agent.** The provider investigates both requirements and returns a comparison. Your assistant checks the sources and flags gaps. This can cost more per run.

![Three ways to compare rooms. The provider can return pages, judgments or a report. Your assistant checks the evidence and you choose whom to call.](assets/source-processing-and-answer-generation.svg)

Suppose one listing says “stairs only” and another says nothing about access. Both could get a low score. **Call the second venue.** A phone call could settle the missing detail. The first listing already rules that room out.

Read the full breakdown in [Choosing providers](choosing-providers.md#retrieval-and-provider-side-synthesis).

## Try a short verification prompt

Once one provider is connected, start with a plain request that names the tool and asks for verifiable links:

```text
Use [my connected search provider] to answer this question: [YOUR QUESTION]

Prefer primary and official sources. Link the exact pages you relied on, keep reported facts separate from interpretation, and tell me if anything important could not be verified.
```

For ready-to-paste examples, see the [Prompt library](research-prompts.md#four-starters) or the [hosted MCP verification tests](../README.md#wire-hosted-mcp-directly).

## Add the optional research skill

The optional **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.14.0`, plain-text Markdown only) adds a tested routing playbook across one or many connected providers:

- **ZIP upload (Claude Web/Desktop/Cowork & GUI apps):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest), enable **Create and edit files** under **Settings → Capabilities**, and upload via **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Local agents & CLIs** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Grok Build, Google Antigravity, Droid, Windsurf): paste:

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

- **[8–9 Dec 2026 UK AI startups verification summary & 2 raw transcripts](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08):** Compares Claude.ai Web (`0/15` tracked growth), Claude Code (`12/15` strict qualifiers, `0/15` YoY, 74 turns / `$1.15`), Claude.ai Web + 1-click Exa (`10/15` YoY, silently escalated to `$0.50` `agent_run`), and Codex + Scoped Exa Search MCP + skill (`15/15` qualifiers, `12/15` direct YoY + 1 undated estimate in `303 s` / 18 Search calls; `16/20` qualifiers, `11/16` YoY in 1 raw `0.82 s` call with no skill)—with a 5-company public spot-check.
- **[8–9 Dec 2026 paid Claude.ai Web & Claude Code (`opus-5-5`) built-in baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08):** **Claude.ai Web** was blocked on ClinicalTrials.gov's search and API (`6/17` partial, `1/6` India recruiting), found `9` of 18+ Singapore decaf roasters, and returned `14/15` `not found` on UK startup growth; **Claude Code** solved ClinicalTrials.gov via its open JSON API (`17/17`, `66.1 s`), brute-forced `12` decaf roasters in 105 turns / `$1.19`, and still hit `0/15` YoY growth on UK startups. Also see [30 Nov ClinicalTrials.gov](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) and [30 Nov Singapore decaf](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30).
- **[Controlled A/B/C/D test: OpenCode + `DeepSeek-V4.1-Flash` (`v0.12.15` & `v0.12.2`)](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/):** On 9 Dec (`v0.12.15`, [memos & verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09)), Parallel + Scoped Exa MCP + skill finished in **`41 s`, `6` turns, `10` calls, `$0.010`, `0` fetch errors across 4 fetch calls, and `10/10` YoY growth** vs. `104–106 s`, `15–19` turns, and `2–3` PDF/portal failures on OpenCode's native search.
- **[Understanding Glamsterdam (published multi-provider guide)](https://goolamabbas.github.io/understanding-glamsterdam/) ([method breakdown](https://goolamabbas.github.io/understanding-glamsterdam/method.html)):** Technical protocol guide built using **2 of 6 connected providers** (Exa and authenticated X) in **6 retrieval calls**, showing the smallest-sufficient-subset principle in practice.

## Continue reading

- **Compare the five web providers and X:** [Choosing an external research provider](choosing-providers.md)
- **Set one up in your app:** [Installing and testing external research providers](connecting-providers.md)
- **Copy a prompt:** [Research prompt cookbook](research-prompts.md)
- **Compare free tiers and budgets:** [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)
