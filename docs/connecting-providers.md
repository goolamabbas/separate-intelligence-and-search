# Installing and testing external research providers

[← Start with the introduction](../README.md)

Connect one search provider to the AI assistant you already use, run one real question, and verify that the provider actually handled the search. You do not need the optional routing skill to use any provider.

**Privacy & billing check before connecting:** When your assistant calls a connected provider, that provider receives the search terms (or URL) your assistant sends. Start with public topics, and check whether your chosen route uses a free allowance or bills an API account. [Compare free tiers and costs](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/#provider-allowances-and-access).

[Choosing research tools for your AI assistant](README.md)

## Quick setup by assistant

Already signed in to your assistant? Pick a route below to try your first free search with no credit card when starting with Exa, Parallel, or Keenable. The apps below are common examples—any other MCP-capable AI app or agent can connect using the hosted URLs in [Choose an access route](#choose-an-access-route).

### ChatGPT (Web, Desktop, or Codex)

- **Exa (plugin + skills):** Open [chatgpt.com/plugins/exa](https://chatgpt.com/plugins/exa?open_in_app), click Install, and sign in to Exa when prompted (free Starter accounts get $10/month in credits, no card).
- **Parallel (no account required):** Open [Parallel in OpenAI’s directory](https://openai.com/business/plugins/parallel-search/) and click Install to use Search and Fetch without creating a Parallel account.
- **Keenable:** Search for **Keenable** in OpenAI's Plugins Directory, or connect via custom MCP if your workspace supports it.

*Plan & feature note:* 1-click directory plugins work across plans including ChatGPT Free and Go (subject to plan limits), but both Exa’s and Parallel’s directory plugins expose Search and Fetch only. Adding a custom remote MCP URL on ChatGPT web—needed for Parallel’s free registries and `web_decisions` (`https://mcp.parallel.ai/mcp`) or Exa’s filters and Decisions (`https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`)—requires a paid ChatGPT plan.

### Claude (Web, Desktop, or Cowork)

1. Start a new chat and click **+** (bottom left) -> **Add connector** (or **Customize -> Connectors**).
2. Search for **Exa**, **Parallel**, or **Keenable Web Search** and click **Connect**.
3. Start a new chat and toggle the connector on if needed.

In Claude's directory, 1-click **Exa** (free account) and **Parallel Search** (no account) expose Search and Fetch only—they omit calibrated decisions and Exa’s advanced filters. To unlock them, choose **Add custom connector** and paste `https://mcp.parallel.ai/mcp` (free public registries, `fast` image search, and standalone `web_decisions`, no account) or `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa` (adds Exa filters and Decisions; append `&login` for OAuth and your $10/month free credits). The same custom-connector route works for Perplexity (`https://api.perplexity.ai/mcp`) or any other remote MCP server below. *Free-plan note:* Claude Free includes directory connectors plus one custom remote MCP connector, subject to Free message limits.

### Cursor & VS Code

- **One-click marketplace / deeplinks:** Install **Exa** from the [Cursor Marketplace](https://cursor.com/marketplace/exa) (or use the 1-click links on [Exa MCP](https://exa.ai/docs/reference/exa-mcp)), **Parallel** from [parallel.ai/mcp](https://parallel.ai/mcp), or **Keenable** from [docs.keenable.ai/mcp-server](https://docs.keenable.ai/mcp-server).
- **Config file (any MCP provider):** Add the provider's remote URL under `mcpServers` in `~/.cursor/mcp.json` (Cursor) or `servers` in `.vscode/mcp.json` (VS Code).

### Grok Bot / Grok Build

- **Parallel in Grok Bot:** Install via the 1-click plugin link on [parallel.ai/mcp](https://parallel.ai/mcp) (`x.ai/bot/plugin/698`).
- **Exa in Grok Build:** Run `/marketplace`, select **exa**, press `i`, then run `/mcp` to sign in (free monthly credits included).

<span id="claude-code-connect-directly-to-exa"></span>
### Any MCP-capable app, desktop workspace, or CLI (OpenCode, Command Code, Claude Code, Codex, and more)

Any app or agent that supports remote MCP servers can paste the hosted URLs in [Choose an access route](#choose-an-access-route) directly—no local server process required. Non-programmers can use a regular desktop GUI without touching a terminal:

- **Command Code** ([desktop app](https://commandcode.ai/docs/desktop) for macOS, Windows, Linux, plus CLI): Open the account menu -> **Settings -> MCP**, paste a hosted remote MCP URL (`https://mcp.parallel.ai/mcp` or `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`), and test the connection.
- **OpenCode** ([desktop app](https://opencode.ai/desktop) for macOS, Windows, Linux, plus TUI/CLI): Start with free built-in models (no account needed) or connect a plan, then run `/mcps` in a chat to manage MCP servers (or `/connect` for native web search).
- **Any other MCP-capable app or IDE** (such as Cursor, VS Code, Droid, Windsurf, Goose, or Cherry Studio): Add a Streamable HTTP / remote MCP server using the same hosted URL (`https://mcp.parallel.ai/mcp`, `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`, `https://api.keenable.ai/mcp`, etc.).

Prefer a terminal? Connect a hosted remote MCP server in one command (or add the same URL to your client's MCP config):

```bash
# Claude Code (keyless; Exa URL opts into filters + Decisions — add ,agent_tools&login for OAuth + Agent)
claude mcp add --transport http parallel https://mcp.parallel.ai/mcp
claude mcp add --transport http exa 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'
claude mcp add --transport http keenable https://api.keenable.ai/mcp

# Command Code (add --scope user for all projects; run /mcp inside a session for OAuth/status)
cmd mcp add --transport http --scope user parallel https://mcp.parallel.ai/mcp
cmd mcp add --transport http --scope user exa 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'

# OpenCode (add --global for all projects; check status with `opencode mcp list` or `/mcps`)
opencode mcp add parallel --global --url https://mcp.parallel.ai/mcp
opencode mcp add exa --global --url 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'
```

- **Codex CLI & ChatGPT Desktop Work tab (`~/.codex/config.toml`):** Use `codex mcp add <name> --url <url> --bearer-token-env-var <ENV_VAR>` (for example `EXA_API_KEY` or `PARALLEL_API_KEY` in `~/.zshenv`). Prefer `bearer_token_env_var` over `env_http_headers` so ChatGPT Desktop's Work tab uses Bearer auth cleanly instead of falling back to an empty OAuth keychain entry. For keyless Keenable in Codex, use `https://api.keenable.ai/mcp-public`.
- **Claude Code plugin:** Exa is also available as an official plugin (`claude plugin install exa@claude-plugins-official`).
- **OpenCode native web search (quick shortcut vs. MCP):** For quick single-provider lookups without MCP, OpenCode natively supports Exa (`EXA_API_KEY`) and Parallel (`PARALLEL_API_KEY`) via `/connect` or environment variables—see [OpenCode Web Search](https://opencode.ai/docs/websearch/). For multi-page research, government/PDF reading, or combining two providers in one session, connect them via **MCP** instead (see our [OpenCode A/B/C/D worked example](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/#what-this-4-arm-test-separated)).
- **No-account ("keyless") vs. OAuth note:** Keyless endpoints (no account or API key needed: `mcp.parallel.ai/mcp`, `mcp.exa.ai/mcp`, `api.keenable.ai/mcp`) connect without signing in. If a client flags `needs authentication` or you want an account's free monthly allowance, switch to the `?login` URL and sign in via `/mcp` (Command Code) or `/mcps` (OpenCode). Note that Command Code hides MCP tools while in `plan` mode.

## Verify it actually ran

An installed connector can still be bypassed if your assistant quietly falls back to its built-in web search. Start a **fresh chat** and paste this ready-to-run prompt (works with any connected search provider):

```text
Use my connected external search provider (not built-in web search) to build a market map of 10 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, KYC/AML, or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. If no external search provider is connected, stop and tell me instead of falling back to built-in search.
```

**How to confirm it worked:**
- Look at the tool activity pill above the answer: you should see the provider's name (such as **Exa**, **Parallel**, or **Keenable**) or a tool name like `web_search_exa`, `web_search`, or `search_web_pages`—not a generic "Searched the web" label.
- Open two returned links and verify the company details match what the assistant wrote.
- **10-second calibrated-decisions check:** Ask *"Which tools are exposed on my connected Exa, Parallel, or Perplexity MCP servers right now?"* Look for `web_search_advanced_exa` (Exa Decisions — missing on bare `mcp.exa.ai/mcp` and 1-click directory connectors), `web_decisions` (Parallel — missing on 1-click directory connectors), or `perplexity_context` (Perplexity — supports 1–5 yes/no `criteria`).

## Choose an access route

<span id="keenable-connection-readiness"></span>
<span id="parallel-connection-readiness"></span>
<span id="octen-setup"></span>
Most readers start at **Level 1** (30-second 1-click connectors) and upgrade to **Level 2** (custom hosted MCP URL) when they want calibrated decisions, free public registries, or advanced filters:

| Stage | How you connect | What you get on Exa & Parallel |
| --- | --- | --- |
| **Level 1: 30-second start** *(all free plans)* | 1-click directory plugin or connector | Wider web coverage, clean PDF/page fetch, and Exa company/people records—enough for the `6 -> 15` roaster and `15 -> 34` startup tests. |
| **Level 2: Full capability** *(Claude Free & MCP apps; paid ChatGPT web)* | Custom hosted MCP URL (`mcp.parallel.ai/mcp` and Exa `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`) | Unlocks **Calibrated Decisions** (Exa Decisions + Parallel `web_decisions`), **free public registries** (ClinicalTrials.gov, PubMed), **Places & Image Search**, and **Exa domain/date/category/freshness filters**. |

Every provider below offers a hosted remote MCP server, which is the simplest cross-app setup because you do not need to run a local process.

| Provider | Hosted MCP URL | Auth & free-access boundary | Official setup docs |
| --- | --- | --- | --- |
| **Exa** | `https://mcp.exa.ai/mcp` (opt-in URL for filters & Decisions: `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`; add `,agent_tools&login` for OAuth + Agent) | Bare URL and 1-click connectors expose Search/Fetch only. Opting into `web_search_advanced_exa` works keyless (direct IPv4) or authenticated. Free account gives **$10/mo credits + $10 bonus (no card)** and unlocks Agent. | [Exa MCP](https://exa.ai/docs/reference/exa-mcp) |
| **Parallel** | `https://mcp.parallel.ai/mcp` (`?login` for OAuth) | **No account / no key** for Search, Fetch, Decisions, `fast` Image Search, free public registries, and `fast` Places. Sign in for `web_research`, Shopping, Flights, and Hotels ($5/mo credits with card on file). | [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) |
| **Keenable** | `https://api.keenable.ai/mcp` (`/mcp-oauth` for browser sign-in; `/mcp-public` for no-account Codex/Antigravity) | No-account ("keyless"): shared per-IP hourly limits (may change). Free account (no card): **100,000 req/mo** with no hourly cap. | [Keenable MCP](https://docs.keenable.ai/mcp-server) |
| **Octen** | `https://mcp.octen.ai/mcp` (or `?toolsets=search` for search/extract only) | Requires account sign-in (also in Claude Directory as `OctenAI` and ChatGPT Plugins) or API key. New accounts start with **$5 free balance**. | [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) |
| **Perplexity** | `https://api.perplexity.ai/mcp` | Requires OAuth sign-in or API key billed to a **funded API organization** (consumer Pro does not cover MCP/API). | [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) |
| **X (optional)** | `https://api.x.com/mcp?read_only=true` or `xurl` | Read-only MCP omits write tools; requires X OAuth scopes and developer account billing. | [X MCP](https://docs.x.com/tools/mcp) · [xurl](https://github.com/xdevplatform/xurl) |

### Troubleshooting common hiccups

1. **Assistant still used built-in search:** Start a brand-new chat, confirm the connector is toggled on in that chat, and name the provider explicitly in your prompt (e.g., *"Use Exa Search..."*).
2. **403 / 429 on keyless Exa MCP:** Keyless Exa requires direct IPv4 and uses shared free rate limits. Switch to OAuth (`&login`) or create a free API key ($10/mo credits, no card).
3. **Tools missing after editing a config file:** Fully restart your app or reload MCP servers, and check whether an explicit `?tools=...` query parameter replaced the server's default tool list.
4. **ChatGPT custom MCP naming, `@`, and Work vs. Chat tabs:** ChatGPT reserves exact directory names like `Exa`—give a custom Exa MCP plugin a distinct name (such as `Exa Advanced`), install it under **Plugins**, and select it with `@` in a fresh regular chat. In ChatGPT Desktop, the **Work** tab reads local `~/.codex/config.toml` (use `bearer_token_env_var` rather than `env_http_headers`), whereas the **Chat** tab uses cloud **Plugins**.

## Advanced setup (agents with local file access, custom MCP, and project rules)

Skip this section if 1-click connectors already cover what you need.

### Provider CLIs & custom MCP options

- **Provider CLIs:** Agents with terminal access can combine MCP with a provider's CLI (for example, [Parallel CLI](https://docs.parallel.ai/integrations/cli) for `FindAll` list-building, `keenable configure-mcp --all`, or [Octen CLI](https://docs.octen.ai/integrations/octen-cli) (`octen configure-mcp --all` and direct search/extract commands)).
- **Custom tool lists & headers:** Exa (`?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa,agent_tools&login` — omit `,agent_tools&login` for keyless Search/Fetch/Decisions), Parallel (`?tools=...` plus `x-parallel-mcp-config`), and Octen (`?toolsets=search` or `?tools=...`) let power users customize exposed tools and defaults. Quote URLs containing `?` or `&` in shells, and keep API keys in environment variables—never in prompts or repo files.
- <span id="verify-ultra-controls-before-starting"></span>**Budget controls for delegated runs:** Before launching high-effort provider research (such as Exa Agent Ultra or Parallel Deep Research), inspect whether your MCP integration exposes budget or stop controls. A spending cap written in prompt text is not an enforced API limit.

### Let your local agent audit and fix your MCP setup

Configuring multiple search providers cleanly across desktop apps and terminals is tedious because each app handles plugins, OAuth, and environment variables differently. If you use a local agent (such as Claude Code, Codex, Droid, Grok Build, OpenCode, or Command Code), paste this prompt and let it inspect your configs first—without changing anything until you approve:

```text
Audit my local MCP setup for [list the AI apps you use, e.g. Codex / ChatGPT Desktop Work tab, Grok Build Desktop & TUI, Droid, Claude Code, OpenCode, or Command Code] across the search providers I want to use: [Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X].

1. Inspect my local MCP config files, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Check whether each provider exposes its full tool set rather than a stripped 1-click default:
   - Exa: confirm advanced search and Exa Decisions are enabled (opt-in URL with web_search_advanced_exa, not the bare URL or a shadowing plugin).
   - Parallel: confirm standalone decisions and free public registries are exposed (direct mcp.parallel.ai/mcp, not a Search-only directory plugin).
   - Keenable, Octen, Perplexity, and X: confirm each is healthy and check whether duplicate plugin and user MCP entries are colliding or doubling tool counts.
3. Catch common auth clashes: static Authorization headers overriding saved OAuth tokens, API keys placed under env instead of headers on HTTP servers, hardcoded keys that can use environment variables (prefer bearer_token_env_var in Codex), or OAuth clashes on keyless Keenable (/mcp-public).
4. Run each app's built-in MCP doctor or list command (or a read-only tool-list check) and give me a clean summary table plus exact proposed fixes before changing any config file.
```

### Optional `AGENTS.md` / `CLAUDE.md` snippet

If you use a project-based agent with the optional `multi-provider-research` skill, you can add this short block to your project instructions file (`AGENTS.md` or `CLAUDE.md`) so the agent respects provider restrictions and skips the skill on unrelated tasks:

```text
## Provider-aware research

- Honor explicit provider, interface, and synthesis restrictions (including native-only requests).
- Use the multi-provider-research skill for external research, named-provider tasks, specialized datasets, or batch enrichment—not merely because a prompt mentions a provider or browser.
- Inspect live tool schemas before calling a provider, use the smallest sufficient provider set, avoid duplicate reads, and report tools used and material gaps concisely.
```

*(If you use Codex's explicit skill syntax, replace `multi-provider-research` with `$multi-provider-research`.)*

## Continue reading

- [Choosing an external research provider](choosing-providers.md)
- [Research prompt cookbook](research-prompts.md)
- [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## Official setup documentation

- [Exa MCP](https://exa.ai/docs/reference/exa-mcp)
- [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart)
- [Keenable MCP](https://docs.keenable.ai/mcp-server)
- [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server)
- [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server)
- [xurl (X CLI)](https://github.com/xdevplatform/xurl)
- [Codex MCP docs](https://developers.openai.com/codex/mcp)
- [Claude Code MCP docs](https://code.claude.com/docs/en/mcp)
- [Command Code MCP docs](https://commandcode.ai/docs/mcp) · [Command Code Desktop](https://commandcode.ai/docs/desktop)
- [OpenCode MCP docs](https://opencode.ai/docs/mcp-servers/) · [OpenCode Desktop](https://opencode.ai/desktop)
- [OpenCode Web Search docs](https://opencode.ai/docs/websearch/)
