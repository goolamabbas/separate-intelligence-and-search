# Installing and testing external research providers

[← Start with the introduction](../README.md)

Connect one search provider to your assistant, run one real question, and confirm it handled the search. The optional routing skill is not required.

**Privacy & billing note:** Providers receive only the search terms or URLs your assistant sends. Start with public topics and check whether your route uses a free tier or bills an API account ([Costs and access](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/#provider-allowances-and-access)).

[Choosing research tools for your AI assistant](README.md)

## Quick setup by assistant

Lead with **hosted MCP URLs ([Level 2](#choose-an-access-route))** whenever your app supports custom remote MCP—directory plugins for Parallel omit live registries and `web_decisions`, and signed-in 1-click Exa omits `web_search_advanced_exa` while exposing billable `agent_run` by default (in our 9 Dec Claude.ai Web test, 1-click Exa silently escalated a startup prompt to a `$0.50` `high`-effort Agent run).

### Claude (Web, Desktop, or Cowork)

1. Open **Customize → Connectors → Add custom connector**.
2. Paste **`https://mcp.parallel.ai/mcp`** (no account; Search, PDF/JS Fetch, free public registries, standalone `web_decisions`) or **`https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa&login`** (Search, Fetch, filters, Exa Decisions, **$10/month free credits**, excluding billable `agent_tools`).
3. Toggle the connector on in a fresh chat.

*Claude Free 1-slot rule:* Claude Free includes **one** custom remote MCP slot—spend it on **Parallel** for blocked registries/PDFs/`web_decisions`, or on **Scoped Exa** for company/headcount maps and filtered Decisions.

<span id="start-simple-1-click-directory-connectors"></span>
### ChatGPT (Web, Desktop, or Codex) & 1-click directory fallback

- **Paid ChatGPT Web / ChatGPT Desktop Work tab:** Add hosted MCP URLs directly (name custom Exa distinctly, e.g. `Exa Advanced`, and invoke with `@`; Desktop's **Work** tab reads local `~/.codex/config.toml`).
- **Start simple (1-click directory plugins — ChatGPT Free/Go & casual Claude setups):** Install [Exa](https://chatgpt.com/plugins/exa?open_in_app), [Parallel](https://openai.com/business/plugins/parallel-search/), or **Keenable** from ChatGPT's Plugins directory (or Claude's Connectors directory). Note that 1-click plugins omit Parallel registries, calibrated decisions, and Exa's advanced filters, and signed-in 1-click Exa exposes billable Agent tools by default.

### Cursor & VS Code

- **1-click:** Install **Exa** ([Cursor Marketplace](https://cursor.com/marketplace/exa) or [Exa MCP](https://exa.ai/docs/reference/exa-mcp)), **Parallel** ([parallel.ai/mcp](https://parallel.ai/mcp)), or **Keenable** ([docs.keenable.ai/mcp-server](https://docs.keenable.ai/mcp-server)).
- **Config file:** Add any remote URL under `mcpServers` in `~/.cursor/mcp.json` (Cursor) or `servers` in `.vscode/mcp.json` (VS Code).

### Grok Bot / Grok Build

- **Parallel in Grok Bot:** Install via the 1-click link at [parallel.ai/mcp](https://parallel.ai/mcp) (`x.ai/bot/plugin/698`).
- **Exa in Grok Build:** Run `/marketplace`, select **exa**, press `i`, then `/mcp` to sign in (free monthly credits).

<span id="claude-code-connect-directly-to-exa"></span>
### Any MCP-capable app, desktop workspace, or CLI (OpenCode, Command Code, Claude Code, Codex, and more)

Paste the hosted URLs from [Choose an access route](#choose-an-access-route) directly—no local server required. Non-programmers can use desktop GUIs without a terminal:

- **Command Code** ([desktop app](https://commandcode.ai/docs/desktop) + CLI): Account menu → **Settings → MCP**, paste a hosted URL, and test. *(Hides MCP tools in `plan` mode.)*
- **OpenCode** ([desktop app](https://opencode.ai/desktop) + TUI/CLI): Use free models (no account) or a plan; run `/mcps` to manage MCP servers. *(OpenCode also supports native single-provider `/connect` search for Exa/Parallel—see [OpenCode Web Search](https://opencode.ai/docs/websearch/)—but use MCP for PDFs, portals, or multi-provider work as in our [A/B/C/D worked example](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/#what-this-4-arm-test-separated).)*
- **Other MCP apps** (Droid, Windsurf, Goose, Cherry Studio): Add the same Streamable HTTP URLs in MCP settings.

Prefer a terminal? Connect hosted remote MCP servers in one command:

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

- **Codex CLI & ChatGPT Desktop Work tab (`~/.codex/config.toml`):** Use `codex mcp add <name> --url <url> --bearer-token-env-var <ENV_VAR>` (prefer `bearer_token_env_var` over `env_http_headers` so Work tab avoids empty OAuth keychain entries). For no-account ("keyless") Keenable in Codex, use `https://api.keenable.ai/mcp-public`.
- **Claude Code plugin:** Exa is also an official plugin (`claude plugin install exa@claude-plugins-official`).
- **No-account ("keyless") vs. OAuth:** Keyless endpoints connect without sign-in. If a client flags `needs authentication` or you want an account's monthly allowance, add `?login` and sign in via `/mcp` or `/mcps`.

## Verify it actually ran

Start a **fresh chat** and paste this test (works with any connected provider):

```text
Use my connected external search provider (not built-in web search) to build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, KYC/AML, or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. If no external search provider is connected, stop and tell me instead of falling back to built-in search.
```

Confirm the tool activity pill names your provider (`Exa`, `Parallel`, `Keenable`, or tool names like `web_search_exa` / `web_search` / `search_web_pages`—not generic "Searched the web") and open two returned links to verify details.

## Choose an access route

<span id="keenable-connection-readiness"></span>
<span id="parallel-connection-readiness"></span>
<span id="octen-setup"></span>
Prefer **Level 2 (hosted MCP URL)** directly; use **Level 1 (1-click directory)** only when your plan blocks custom MCP URLs (such as ChatGPT Free/Go):

| Route | How you connect | What you get (and watch out for) |
| --- | --- | --- |
| **Level 2: Hosted MCP URL (recommended)** *(Claude Free—1 custom slot—& MCP apps; paid ChatGPT web)* | Scoped remote URL (`mcp.parallel.ai/mcp` or Exa `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`) | Full **Calibrated Decisions** (Exa + Parallel `web_decisions`), **free public registries** (ClinicalTrials.gov, PubMed), **Exa filters**, and **explicit control over billable `agent_tools`**. |
| **Level 1: 1-click directory fallback** *(ChatGPT Free/Go & casual trials)* | Directory plugin or connector | Basic web search/fetch without pasting a URL—omits Parallel registries, calibrated decisions, and Exa filters; signed-in 1-click Exa enables billable `agent_run` by default. |

**Keenable** and **Octen** expose full core tools on both directory connectors and hosted MCP; **Perplexity** and read-only **X** use hosted MCP directly.

**10-second Level 2 check:** Ask *"Which tools are exposed on my connected Exa, Parallel, or Perplexity MCP servers right now? Do not run any billable calls."* Look for `web_search_advanced_exa` (omitted on bare `mcp.exa.ai/mcp` and 1-click connectors), `web_decisions` (omitted on 1-click Parallel connectors), or `perplexity_context`. For multi-app local setups, run the [local MCP self-audit prompt](#mcp-self-audit).

| Provider | Hosted MCP URL | Auth & free-access boundary | Official docs |
| --- | --- | --- | --- |
| **Exa** | `https://mcp.exa.ai/mcp` (Level 2 filters & Decisions: `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa`; add `,agent_tools&login` for OAuth + Agent) | Bare URL is keyless Search/Fetch only; 1-click/OAuth adds billable Agent while omitting `web_search_advanced_exa`. Opt-in URL works keyless (direct IPv4) or signed in (**$10/mo credits + $10 bonus, no card**). | [Exa MCP](https://exa.ai/docs/reference/exa-mcp) |
| **Parallel** | `https://mcp.parallel.ai/mcp` (`?login` for OAuth) | **No account / no key** for Search, Fetch, Decisions, `fast` Image Search, free public registries, and `fast` Places. Sign in for `web_research`, Shopping, Flights, Hotels ($5/mo credits with card). | [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) |
| **Keenable** | `https://api.keenable.ai/mcp` (`/mcp-oauth` browser sign-in; `/mcp-public` keyless Codex/Antigravity) | No-account ("keyless"): shared per-IP hourly limits. Free account (no card): **100,000 req/mo**, no hourly cap. | [Keenable MCP](https://docs.keenable.ai/mcp-server) |
| **Octen** | `https://mcp.octen.ai/mcp` (`?toolsets=search` for search/extract only) | Account sign-in (also Claude `OctenAI` / ChatGPT Plugins) or API key. **$5 free signup balance**. | [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) |
| **Perplexity** | `https://api.perplexity.ai/mcp` | OAuth or API key on a **funded API org** (consumer Pro excluded). | [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) |
| **X (optional)** | `https://api.x.com/mcp?read_only=true` or `xurl` | Read-only MCP omits write tools; requires X OAuth scopes and paid developer billing. | [X MCP](https://docs.x.com/tools/mcp) · [xurl](https://github.com/xdevplatform/xurl) |

### Troubleshooting common hiccups

1. **Used built-in search:** Start a new chat, confirm the connector is on, and name the provider explicitly (*"Use Exa Search..."*).
2. **403 / 429 on keyless Exa:** Keyless Exa requires direct IPv4 and shared limits; switch to `&login` or a free API key ($10/mo credits, no card).
3. **Missing tools after config edits:** Restart your app and check whether `?tools=...` replaced default tools.
4. **ChatGPT custom MCP & Work vs. Chat tabs:** ChatGPT reserves directory names like `Exa`—name custom plugins distinctly (e.g., `Exa Advanced`) and pick them with `@` in a fresh chat. ChatGPT Desktop's **Work** tab reads `~/.codex/config.toml` (`bearer_token_env_var`); **Chat** uses cloud **Plugins**.

## Advanced setup (agents with local file access, custom MCP, and project rules)

Skip if 1-click connectors already cover your needs.

### Provider CLIs & custom MCP options

- **Provider CLIs:** Pair MCP with [Parallel CLI](https://docs.parallel.ai/integrations/cli) (`FindAll`), `keenable configure-mcp --all`, or [Octen CLI](https://docs.octen.ai/integrations/octen-cli) (`octen configure-mcp --all`).
- **Custom tool lists:** Quote URLs with `?` or `&` in shells (`Exa ?tools=...`, `Parallel ?tools=...` / `x-parallel-mcp-config`, `Octen ?toolsets=search`). Keep API keys in env vars—never in prompts or repos.
- <span id="verify-ultra-controls-before-starting"></span>**Budget controls:** Before high-effort delegated runs (Exa Agent Ultra, Parallel Deep Research), check whether your MCP exposes enforced budget/stop controls—prompt text is not an enforced API cap.

<span id="mcp-self-audit"></span>
### Let your local agent audit and fix your MCP setup

Using a local agent across several apps? Paste this prompt to inspect configs without running billable calls or changing files until you approve:

```text
Audit my local MCP setup for [list the AI apps you use, e.g. Codex / ChatGPT Desktop Work tab, Grok Build Desktop & TUI, Droid, Claude Code, OpenCode, or Command Code] across the search providers I want to use: [Exa, Parallel, Keenable, Octen, Perplexity, and authenticated X]. Do not make any billable search or fetch calls during this audit—inspect configs and tool lists only.

1. Inspect my local MCP config files, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Check whether each provider exposes its expected tool set rather than a stripped 1-click default:
   - Exa: confirm web_search_advanced_exa (filters and Exa Decisions) is exposed (opt-in URL with web_search_advanced_exa, not the bare URL or a shadowing plugin).
   - Parallel: confirm web_decisions and free public registries are exposed (direct mcp.parallel.ai/mcp, not a Search-only directory plugin).
   - Keenable, Octen, Perplexity, and X: confirm expected tools are present (search_web_pages for Keenable, search for Octen, perplexity_search and perplexity_context for Perplexity, ?read_only=true for X) and check whether duplicate plugin and user MCP entries are colliding or doubling tool counts.
3. Catch common auth clashes: static Authorization headers overriding saved OAuth tokens, API keys placed under env instead of headers on HTTP servers, hardcoded keys that can use environment variables (prefer bearer_token_env_var in Codex), or OAuth clashes on keyless Keenable (/mcp-public).
4. Run each app's built-in MCP doctor or list command (read-only tool-list check only, no billable calls) and give me a clean summary table plus exact proposed fixes before changing any config file.
```

### Optional `AGENTS.md` / `CLAUDE.md` snippet

For project-based agents using the optional `multi-provider-research` skill:

```text
## Provider-aware research

- Honor explicit provider, interface, and synthesis restrictions (including native-only requests).
- Use the multi-provider-research skill for external research, named-provider tasks, specialized datasets, or batch enrichment—not merely because a prompt mentions a provider or browser.
- Inspect live tool schemas before calling a provider, use the smallest sufficient provider set, avoid duplicate reads, and report tools used and material gaps concisely.
```

*(In Codex, replace `multi-provider-research` with `$multi-provider-research`.)*

## Continue reading

- [Choosing an external research provider](choosing-providers.md)
- [Research prompt cookbook](research-prompts.md)
- [Plan your research budget](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/)

## Official setup documentation

- [Exa MCP](https://exa.ai/docs/reference/exa-mcp) · [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) · [Keenable MCP](https://docs.keenable.ai/mcp-server) · [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) · [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server)
- [xurl (X CLI)](https://github.com/xdevplatform/xurl) · [Codex MCP](https://developers.openai.com/codex/mcp) · [Claude Code MCP](https://code.claude.com/docs/en/mcp) · [Command Code MCP](https://commandcode.ai/docs/mcp) · [OpenCode MCP](https://opencode.ai/docs/mcp-servers/)
