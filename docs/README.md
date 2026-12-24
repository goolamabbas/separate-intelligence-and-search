# Choosing research tools for your AI assistant

*Your assistant finds a venue with a ramp. You need a step-free route to a Saturday workshop. Would you book it?*

> Earlier reference material. For the current story and connection instructions, [read the Living Guide](https://goolamabbas.github.io/separate-intelligence-and-search/). You can ask your assistant for help or follow the manual steps. I recommend signing in or using an API key when you [connect a provider](https://goolamabbas.github.io/separate-intelligence-and-search/#connect).

[Connect a search tool](../README.md#wire-hosted-mcp-directly) · [Who does the thinking?](#who-does-the-thinking) · [Guide contents](#how-the-guide-is-organized)

You have time for one call. Which of these two fictional venues gets it?

- **Alder** — “The only way to the workshop room is up one flight of stairs.”
- **Birch** — “A ramp leads from the street to reception.”

![At Birch the ramp reaches reception. The route from reception to the workshop room is unknown.](assets/birch-route.svg)

<details>
<summary>Which call could change your decision?</summary>

**Call Birch.** Can guests get from reception to the room without steps on Saturday? If there’s a lift, will it be running? Alder’s listing already rules it out.

If the venue’s own access page settles the whole route for Saturday, stop searching for access information. Save the call for anything still uncertain, such as availability on your date.

</details>

[Try the one-room prompt](#check-one-room) with your current assistant. If it can’t open the source, paste the relevant text. A failed download tells you nothing about the room.

**Guide refreshed:** 16 December 2026. Check each provider’s linked docs for live schemas and current rates.

<a id="source-retrieval-vs-provider-written-answers"></a>

## Who does the thinking?

You’ve got one setup guide open. Tomorrow you’ll have 300. **Which part of the investigation would you hand over?** You want tutorials a friend can finish without installing anything.

1. **Find.** Have your assistant open the setup instructions for each tutorial. If you already have the full text, skip the search.
2. **Evaluate.** Your assistant can read a few guides. For hundreds, a decision model can sort each into “installation optional or unnecessary”, “installation required” or “unclear”. Your app can then queue the unclear cases for follow-up.
3. **Verify.** Check the passages behind a few recommendations and rejections. “Lesson one runs in your browser” leaves the rest of the course open. Check the later lessons before recommending it.

If one page settles the question, stop there. If several sources disagree and you need someone to follow the leads, a research agent can investigate and return a sourced report. Agree on the cost and stopping point first.

[Understanding Decision Models](https://goolamabbas.github.io/curated-skills/understanding-decision-models/) lets you check a local events listing yourself, then compare your judgment with five models. Does “register online” mean you can attend from home?

### What if you have 30 workshop rooms?

A search provider can return pages for your assistant to read. With [Exa Decisions](https://goolamabbas.github.io/curated-skills/skills/exa-decision/#try-a-room-search), the same search can also return a probability for each yes/no question over the evidence it found. A booking app can use those numbers to order its review queue.

A listing that says “stairs only” and one that describes a ramp just to reception could both score poorly for a complete step-free route. **Check the passage before ruling a room out.** Only the second listing leaves a useful question for the venue.

![Three ways to compare rooms. The provider can return pages, judgments or a report. Your assistant checks the evidence and you choose whom to call.](assets/source-processing-and-answer-generation.svg)

Why did the same Saturday hire question get **99%** and **49.5%**? [Compare the two recorded Exa searches](https://goolamabbas.github.io/curated-skills/skills/exa-decision/#did-the-venue-change-its-mind). Comparing the excerpts reveals which detail disappeared. The percentages alone can’t tell you.

See [how to choose a provider](choosing-providers.md#retrieval-and-provider-side-synthesis) and [how to separate a search from a judgment](research-prompts.md#calibrated-decisions-judgment-over-evidence).

<details>
<summary>Where would you stop for a two-year warranty?</summary>

Your team will use the equipment commercially. Open the warranty exclusions. “For household use only” would settle it. If the terms leave commercial use unclear, ask the supplier for written confirmation.

Think of a decision you make often. Which missing fact would change your next action? Who could verify it?

</details>

## How the guide is organized

Use these references with any assistant that supports remote MCP, including Claude, ChatGPT, Codex, OpenCode, Command Code, Grok Build, Google Antigravity and Droid.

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

## Try a short verification prompt

Once one provider is connected, start with a plain request that names the tool and asks for verifiable links:

```text
Use [my connected search provider] to answer this question: [YOUR QUESTION]

Prefer primary and official sources. Link the exact pages you relied on, keep reported facts separate from interpretation, and tell me if anything important could not be verified.
```

For ready-to-paste examples, see the [Prompt library](research-prompts.md#four-starters) or the [hosted MCP verification tests](../README.md#wire-hosted-mcp-directly).

## Add the optional research skill

The optional **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill (`v0.16.3`, plain-text Markdown only) adds a tested routing playbook across one or many connected providers:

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

### Check one room

Paste a listing or its link above this request.

```text
Does the venue document a step-free route from the street to this workshop room on Saturdays? Quote the passage that settles it. If part of the route is missing, name it. If needed and you can search, check the venue’s own access page once. Then stop and tell me what I still need to ask, if anything.
```

### Recorded comparisons

- **[8–9 Dec 2026 UK AI startups verification summary & 2 raw transcripts](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/uk-startups-2026-12-08):** Compares Claude.ai Web (`0/15` tracked growth), Claude Code (`12/15` strict qualifiers, `0/15` YoY, 74 turns / `$1.15`), Claude.ai Web + 1-click Exa (`10/15` YoY, silently escalated to `$0.50` `agent_run`), and Codex + Scoped Exa Search MCP + skill (`15/15` qualifiers, `12/15` direct YoY + 1 undated estimate in `303 s` / 18 Search calls; `16/20` qualifiers, `11/16` YoY in 1 raw `0.82 s` call with no skill)—with a 5-company public spot-check.
- **[8–9 Dec 2026 paid Claude.ai Web & Claude Code (`opus-5-5`) built-in baselines](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/claude-code-baseline-2026-12-08):** **Claude.ai Web** was blocked on ClinicalTrials.gov's search and API (`6/17` partial, `1/6` India recruiting), found `9` of 18+ Singapore decaf roasters, and returned `14/15` `not found` on UK startup growth; **Claude Code** solved ClinicalTrials.gov via its open JSON API (`17/17`, `66.1 s`), brute-forced `12` decaf roasters in 105 turns / `$1.19`, and still hit `0/15` YoY growth on UK startups. Also see [30 Nov ClinicalTrials.gov](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30) and [30 Nov Singapore decaf](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30).
- **[Controlled A/B/C/D test: OpenCode + `DeepSeek-V4.1-Flash` (`v0.12.15` & `v0.12.2`)](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/):** On 9 Dec (`v0.12.15`, [memos & verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clean-energy-abcd-2026-12-09)), Parallel + Scoped Exa MCP + skill finished in **`41 s`, `6` turns, `10` calls, `$0.010`, `0` fetch errors across 4 fetch calls, and `10/10` YoY growth** vs. `104–106 s`, `15–19` turns, and `2–3` PDF/portal failures on OpenCode's native search.
- **[Understanding Glamsterdam (published multi-provider guide)](https://goolamabbas.github.io/understanding-glamsterdam/) ([method breakdown](https://goolamabbas.github.io/understanding-glamsterdam/method.html)):** Technical protocol guide built using **2 of 6 connected providers** (Exa and authenticated X) in **6 retrieval calls**, showing the smallest-sufficient-subset principle in practice.

## Continue reading

- **Compare the five web providers and X:** [Choosing an external research provider](choosing-providers.md)
- **Set one up in your app:** [Installing and testing external research providers](connecting-providers.md)
- **Copy a prompt:** [Research prompt cookbook](research-prompts.md)
- **Compare free tiers and budgets:** [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)
