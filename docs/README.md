# Choosing research tools for your AI assistant

*A practical guide to pairing your favorite AI assistant with dedicated search and retrieval tools.*

[← Start with the introduction](../README.md)

Choose the best intelligence you can afford (from a free chat plan or a $1–$10/month workspace to a $20–$200/month frontier subscription) and never let that choice restrict the web coverage or datasets you can reach. Dedicated search providers plug into any of them for free or pennies, and you only pay for deeper search or commercial datasets if and when you need them.

Flagship AI assistants already ship with capable built-in web search for quick lookups. Dedicated research providers become valuable when you need wider market coverage, structured company or registry records, calibrated probability checks over conflicting pages, stricter date and domain controls, or better search inside any MCP-capable app or lower-cost workspace.

Start with one provider that fits your app and question, verify that it actually ran, and inspect the links it returns. You do not need the optional routing skill to use any provider.

**Guide refreshed:** 8 December 2026. Check each provider's linked documentation for live schemas and current rates.

## How the guide is organized

Pick the page that matches where you are:

| Page | Use it when you want to… |
| --- | --- |
| [**Choosing providers**](choosing-providers.md) | Compare what Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X each do well, without vendor hype or rankings. |
| [**Connecting providers**](connecting-providers.md) | Set up a free provider in ChatGPT, Claude, OpenCode, Command Code, Cursor, Grok Bot, or any other MCP-capable app or agent, plus optional advanced MCP configuration. |
| [**Research prompts**](research-prompts.md) | Copy practical prompts for everyday research, provider-specific tasks, or stricter audit boundaries. |
| [**Costs and access**](costs.md) | Compare free recurring tiers, no-account endpoints, low-cost global workspaces, and when paying is worth it. |

## The simple 3-step workflow

1. **Keep the assistant you already use.** Your application (ChatGPT, Claude, OpenCode, Command Code, Cursor, Claude Code, Codex, or any other MCP-capable app) and model stay the same.
2. **Connect one provider for the gap you have.** Start with a free or no-account route such as Exa, Parallel, or Keenable. Add another provider only when a distinct capability calls for it.
3. **Inspect the evidence, not just the prose.** Open one or two returned links, check dates and qualifications, and confirm the connected provider actually handled the search.

![Research workflow: choose permitted tools, retrieve evidence, then report contributions and gaps.](assets/research-workflow.svg)

### Source retrieval vs. provider-written answers

Most providers offer up to three distinct kinds of operations:

- **Search and fetch (retrieval):** The provider finds relevant pages or structured records and hands the evidence to your chosen model to read and write the answer. This is the right default when you want your own assistant doing the reasoning.
- **Calibrated decisions (judgment over evidence):** Rather than dumping raw text into a chat model that sounds 100% confident even on thin or conflicting pages, specialized decision layers (Parallel `web_decisions`, Exa Decisions, or Perplexity Context `criteria`) return calibrated probabilities—or explicit refusals—so your assistant knows what the live web actually supports before recommending or searching deeper.
- **Agent or research modes (provider-side synthesis):** The provider runs its own internal model and workflow to produce a report, structured table, or cited answer (for example, Exa Agent, Parallel `web_research` / Deep Research, or Perplexity Ask / Reason / Research). These can be powerful for deep multi-step work, but they use the provider's model rather than yours and often carry higher per-run charges.

![Source preparation and provider-generated analysis are distinct operations; inspect the selected output mode.](assets/source-processing-and-answer-generation.svg)

Read the full breakdown in [Choosing providers](choosing-providers.md#retrieval-and-provider-side-synthesis).

## Try a short prompt first

Once one provider is connected, you do not need a complicated prompt. Start with a plain request that names the tool and asks for verifiable links:

```text
Use [my connected search provider] to answer this question: [YOUR QUESTION]

Prefer primary and official sources. Link the exact pages you relied on, keep reported facts separate from interpretation, and tell me if anything important could not be verified.
```

For ready-to-paste examples across everyday topics, see the [Prompt library](research-prompts.md#four-starters) or the introduction's [four domain examples](../README.md#four-questions-to-try).

## Add the optional research skill

Connecting a provider gives your assistant access to it. The optional **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill adds a tested research playbook so you do not have to repeat routing rules in every prompt—whether you connect **one** provider or several. It helps an assistant pick the right parameters, batch page reads, check primary sources, and flag real gaps.

It is an instruction package only (you still connect your own free or paid provider) and works in any app supporting the open Agent Skills standard or single-skill ZIP uploads:

- **Point-and-click ZIP upload (no terminal needed):** Download the latest verified ZIP from [GitHub Releases](https://github.com/goolamabbas/multi-provider-research/releases/latest) and upload it in any GUI app that accepts single-skill ZIP uploads. For example, in **Claude** (Web, Desktop, or Cowork, on plans that support skill uploads), turn on **Create and edit files** under **Settings → Capabilities** (or **Organization settings → Plugins & skills** on Team/Enterprise), then open **Customize → Skills → `+` → `+ Create skill` → `Upload a skill`**.
- **Any app or agent with local file access** (OpenCode, Command Code, Claude Code, Codex, ChatGPT Desktop, Cursor, Droid, Windsurf, or any other Agent Skills-compatible client): paste:

```text
Install the multi-provider-research skill for all my projects by following https://raw.githubusercontent.com/goolamabbas/multi-provider-research/main/install.md
```

Omit `for all my projects` to install only in the current folder. Once installed, start a fresh session and ask:

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]
```

See the [GitHub repository](https://github.com/goolamabbas/multi-provider-research) for manual installation and release notes.

## Worked examples

Real runs help show what connected research looks like in practice, including where tools overlap and where they fall short:

- **[30 November 2026 everyday local shopping & registry tests](../README.md):** Side-by-side comparisons of ChatGPT built-in search against free dedicated providers—expanding a Singapore decaf coffee roaster shortlist from **6 → 15 (`2.5×`)** in standard 150g–250g bags (**7 → 15** counting Bacha’s 100g sachets) using pure general web search across Parallel, Exa, and Keenable ([verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/singapore-decaf-2026-11-30)), plus **5 trials actively recruiting in India (from 17 study-level ClinicalTrials.gov matches)** via Parallel’s free custom MCP where built-in search returned 3 mirror links ([verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/tree/main/evidence/clinical-trials-2026-11-30)), alongside our unpublished 28 Nov UK startup spot-check (`15 → 34` via Exa).
- **[Controlled A/B/C/D test: OpenCode + open-weight model + v0.12.2](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/):** Same `DeepSeek-V4.1-Flash-1017-Fast` model across bare, OpenCode native Parallel `websearch`, OpenCode native Exa `websearch`, and Parallel + Exa MCP with `multi-provider-research` `v0.12.2` (measured before calibrated-decision routing was added) on a Singapore + India clean-energy and EV brief (9 turns, $0.020 model cost, 0 PDF/JS fetch errors, 10/10 YoY startup growth, and exact tool logs).
- **[Understanding Glamsterdam (published multi-provider guide)](https://goolamabbas.github.io/understanding-glamsterdam/) ([method breakdown](https://goolamabbas.github.io/understanding-glamsterdam/method.html)):** A full technical protocol guide built in one AI app with one model using **2 of 6 connected providers** (Exa and authenticated X) in **6 retrieval calls**—showing the smallest-sufficient-subset principle in practice and catching stale official roadmap copy, expanded EIP scope, and primary audit numbers vs. vague headlines.

## Continue reading

- **Compare the five web providers and X:** [Choosing an external research provider](choosing-providers.md)
- **Set one up in your app:** [Installing and testing external research providers](connecting-providers.md)
- **Copy a prompt:** [Research prompt cookbook](research-prompts.md)
- **Compare free tiers and budgets:** [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)
