# Installing and testing external research providers

[← Home & 5-minute setup](../README.md)

The [current setup instructions](https://goolamabbas.github.io/separate-intelligence-and-search/#connect) include a request for your assistant and a manual option. I recommend signing in or using an API key. Your account may include free usage. The keyless examples below are best-effort alternatives where available. Check which provider handled your first search. The routing skill is optional.

**Checked:** 12 December 2026. **Privacy & billing note:** Providers receive only the search terms or URLs your assistant sends. Start with public topics and check whether your route uses a free tier or bills an API account ([Costs and access](https://goolamabbas.github.io/separate-intelligence-and-search/guide/costs/#provider-allowances-and-access)).

[Choosing research tools for your AI assistant](README.md)

## Choose an access route

<span id="keenable-connection-readiness"></span>
<span id="parallel-connection-readiness"></span>
<span id="octen-setup"></span>
Lead with **hosted MCP URLs** whenever your app supports custom remote MCP. Parallel's 1-click directory plugin omits live public registries, and signed-in 1-click Exa omits `web_search_advanced_exa` while enabling billable `agent_run` by default (in our 9 Dec Claude.ai Web test, 1-click Exa silently escalated a startup prompt to a `$0.50` / 60-search Agent run).

| Provider | Hosted MCP URL | Auth & free-access boundary | Official docs |
| --- | --- | --- | --- |
| **Exa** | `https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa` *(append `&login` for OAuth + credits; add `,agent_tools` only if you want Agent)* | Bare URL is keyless Search/Fetch only; 1-click/OAuth adds billable `agent_run` while omitting `web_search_advanced_exa`. Scoped URL works keyless (direct IPv4) or signed in (**$10/mo credits + $10 bonus, no card**). | [Exa MCP](https://exa.ai/docs/reference/exa-mcp) |
| **Parallel** | `https://mcp.parallel.ai/mcp` (`?login` for OAuth) | **No account / no key** for Search, PDF/JS Fetch, free public registries, `fast` Image Search, and `fast` Places. Sign in for `web_research`, Shopping, Flights, and Hotels ($5/mo credits with card). | [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) |
| **Keenable** | `https://api.keenable.ai/mcp` (`/mcp-oauth` browser sign-in; `/mcp-public` keyless Codex/Antigravity) | No-account ("keyless"): shared per-IP hourly limits. Most organisations get **100,000 free requests a month**. Some email domains, including Proton and Tuta, start at 1,000 until you save a payment card. | [Keenable MCP](https://docs.keenable.ai/mcp-server) |
| **Octen** | `https://mcp.octen.ai/mcp` (`?toolsets=search` for search/extract only; `?toolsets=agent` for Search Agent) | Account sign-in or API key. **$5 free signup balance**. | [Octen MCP](https://docs.octen.ai/integrations/octen-mcp-server) |
| **Perplexity** | `https://api.perplexity.ai/mcp` | OAuth or API key on a **funded API org** (consumer Pro excluded). | [Perplexity MCP](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) |
| **X (optional)** | `https://api.x.com/mcp?read_only=true` or `xurl` | Read-only MCP omits write tools; requires X OAuth scopes and paid developer billing. | [X MCP](https://docs.x.com/tools/mcp) · [xurl](https://github.com/xdevplatform/xurl) |

*Billable synthesis note:* Scoped Exa above excludes `agent_tools`; **Octen** (`?toolsets=search` excludes Search Agent) and signed-in **Parallel** (`web_research`) / **Perplexity** (`Ask`/`Reason`/`Research`) also expose billable synthesis tools—scope the URL or name retrieval tools explicitly.

**10-second tool-list check:** Ask *"Which tools are exposed on my connected Exa, Parallel or Perplexity MCP servers? For decision tools, show the inputs and when the tool allows you to use it. List only, without running any calls."* Look for `web_search_advanced_exa` (Exa filters & Decisions), `find_verticals` / `search_vertical` (Parallel free public registries), `web_decisions` (Parallel Decisions) or `perplexity_context`. For multi-app local setups, run the [local MCP self-audit prompt](#mcp-self-audit).

## Quick setup by assistant

### Claude (Web, Desktop, or Cowork)

1. Open **Customize → Connectors → Add custom connector**.
2. Paste **`https://mcp.parallel.ai/mcp`** (no account; Search, PDF/JS Fetch, free public registries) or **`https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa&login`** (Search, Fetch, filters, Exa Decisions, **$10/month free credits**, excluding billable `agent_tools`).
3. Toggle the connector on in a fresh chat.

*Claude Free 1-slot rule:* Claude Free includes **one** custom remote MCP slot—spend it on **Parallel** for blocked registries and clean PDFs, or on **Scoped Exa** for company/headcount maps, filters, and Exa Decisions without silent `$0.50` Agent runs.

<span id="claude-code-connect-directly-to-exa"></span>
### OpenCode, Command Code, Codex, Claude Code, Grok Build & Droid

Desktop apps (no terminal needed):
- **Command Code** ([desktop app](https://commandcode.ai/docs/desktop) + CLI): Account menu → **Settings → MCP**, paste a hosted URL, and test. *(Hides MCP tools in `plan` mode.)*
- **OpenCode** ([desktop app](https://opencode.ai/desktop) + TUI/CLI): Use free models (no account) or Go; run `/mcps` to manage MCP servers. *(OpenCode also supports native single-provider `/connect` search—see [OpenCode Web Search](https://opencode.ai/docs/websearch/)—but use MCP for PDFs, portals, or multi-provider work as in our [A/B/C/D case study](https://goolamabbas.github.io/separate-intelligence-and-search/guide/clean-energy-case-study/).)*
- **Grok Build (formerly Cursor), VS Code, Droid, Windsurf, Goose, Google Antigravity, Cline (and any Streamable HTTP MCP client):** Add the hosted URLs in your app’s MCP config (`~/.cursor/mcp.json`, `.vscode/mcp.json`, `~/.factory/mcp.json`, or Antigravity’s `~/.gemini/config/mcp_config.json`, using Keenable `/mcp-public` for keyless access).

Terminal one-liners:

```bash
# Claude Code (keyless; add &login to Exa for $10/mo credits, or ,agent_tools&login for Agent)
claude mcp add --transport http parallel https://mcp.parallel.ai/mcp
claude mcp add --transport http exa 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'
claude mcp add --transport http keenable https://api.keenable.ai/mcp

# Codex CLI & ChatGPT Desktop Work tab (~/.codex/config.toml; prefer bearer_token_env_var)
codex mcp add parallel --url https://mcp.parallel.ai/mcp --bearer-token-env-var PARALLEL_API_KEY
codex mcp add exa --url 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa' --bearer-token-env-var EXA_API_KEY
codex mcp add keenable --url https://api.keenable.ai/mcp-public

# Command Code (add --scope user for all projects; run /mcp for OAuth/status)
cmd mcp add --transport http --scope user parallel https://mcp.parallel.ai/mcp
cmd mcp add --transport http --scope user exa 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'

# OpenCode (add --global for all projects; check status with `opencode mcp list` or `/mcps`)
opencode mcp add parallel --global --url https://mcp.parallel.ai/mcp
opencode mcp add exa --global --url 'https://mcp.exa.ai/mcp?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa'
```

- **Droid (`~/.factory/mcp.json`) & Grok Build (`~/.cursor/mcp.json`):** Add the same remote HTTP URLs with `Authorization: Bearer ${env:EXA_API_KEY}` headers (remove duplicate plugin entries that shadow user MCP URLs).
- **No-account ("keyless") vs. OAuth:** Keyless endpoints connect without sign-in. To use an account's monthly allowance, add `?login` on bare URLs—or **`&login`** on URLs that already contain `?tools=...`—and sign in via `/mcp` or `/mcps`.

### Troubleshooting common hiccups

1. **Used built-in search:** Start a new chat, confirm the connector is on, and name the provider explicitly (*"Use Exa Search..."*).
2. **403 / 429 on keyless Exa:** Keyless Exa requires direct IPv4 and shared limits; switch to `&login` or a free API key ($10/mo credits, no card).
3. **Missing tools after config edits:** Restart your app and check whether `?tools=...` replaced default tools.
4. **ChatGPT custom MCP & Work vs. Chat tabs:** ChatGPT reserves directory names like `Exa`—name custom plugins distinctly (e.g., `Exa Advanced`) and pick them with `@` in a fresh chat. ChatGPT Desktop's **Work** tab reads `~/.codex/config.toml` (`bearer_token_env_var`); **Chat** uses cloud **Plugins**.
5. **Google Antigravity App — hidden MCP Servers / OAuth UI, separate CLI tokens & permissions:** In **Settings → General → Interface Layout**, **Knowledge Work** hides **MCP Servers** under **Customizations → Installed** (even though `~/.gemini/config/mcp_config.json` still runs in the background). Switch temporarily to **Software Engineering** ([layout docs](https://antigravity.google/docs/settings#interface-layout)), open **Customizations → Installed → MCP Servers**, click **Authenticate** on OAuth servers (such as Exa `&login` or Parallel; [MCP OAuth docs](https://antigravity.google/docs/mcp#authenticate-a-server)), then switch back—no restart needed. Note that the Antigravity App and `agy` CLI share `~/.gemini/config/mcp_config.json` (headers do not expand shell env vars) but store OAuth tokens separately (`~/.gemini/antigravity/mcp_oauth_tokens.json` vs. `~/.gemini/antigravity-cli/mcp_oauth_tokens.json`), so authenticate OAuth servers once on each surface. To auto-allow MCP tools (precedence: **Deny > Ask > Allow**; [permissions docs](https://antigravity.google/docs/permissions)), add `mcp(*)` or per-server rules like `mcp(exa/*)` in **Settings → General → Global Permissions → Allow list** (App) or `~/.gemini/antigravity-cli/settings.json` (`permissions.allow`, CLI).

## Verify it actually ran

Start a **fresh chat** and paste this canonical test (guards against built-in fallback and silent `agent_run`):

```text
Use my connected Exa Search tool only (web_search_exa or web_search_advanced_exa—do not call agent_run and do not use built-in web search). If Exa Search is not connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. Do not guess missing fields—mark them as "not found".
```

Confirm the tool activity indicator names Exa Search (`web_search_exa` or `web_search_advanced_exa`—not generic "Searched the web" or `agent_run`) and open two returned links to verify details. *(Testing **Parallel** or another provider instead? Run [Test 2 on the homepage](../README.md#wire-hosted-mcp-directly) for Parallel registries or any starter in the [prompt cookbook](research-prompts.md#four-starters).)*

<span id="start-simple-1-click-directory-connectors"></span>
## Fallback when custom MCP is unavailable (1-click directory plugins)

On **ChatGPT Free and Go** (where ChatGPT Web does not support custom remote MCP URLs), or if you only want a casual trial:

- **ChatGPT Plugins & Claude Connectors:** Install [Exa](https://chatgpt.com/plugins/exa?open_in_app), [Parallel](https://openai.com/business/plugins/parallel-search/), or **Keenable** from the directory.
- **Grok Build (formerly Cursor), VS Code, Claude Code plugins:** Marketplace installs (Grok Build `/marketplace`, legacy `Cursor Marketplace`, `claude plugin install exa@claude-plugins-official`) work quickly, **but** note that directory/plugin defaults omit Parallel registries and `web_search_advanced_exa`, and signed-in 1-click Exa may expose billable `agent_run` by default—prefer the scoped hosted MCP URLs above whenever supported.

## Multi-harness setup, CLIs & local MCP audit

### Provider CLIs & custom tool lists

- **Provider CLIs:** Pair MCP with [Parallel CLI](https://docs.parallel.ai/integrations/cli) (`FindAll`), `keenable configure-mcp --all`, or [Octen CLI](https://docs.octen.ai/integrations/octen-cli) (`octen configure-mcp --all`).
- **Custom tool lists:** Quote URLs with `?` or `&` in shells (`Exa ?tools=...`, `Parallel ?tools=...` / `x-parallel-mcp-config`, `Octen ?toolsets=search` or `?toolsets=agent`). Keep API keys in env vars—never in prompts or repos.
- <span id="verify-ultra-controls-before-starting"></span>**Budget controls:** Before high-effort delegated runs (Exa Agent Ultra, Parallel Deep Research), check whether your MCP exposes enforced budget/stop controls—prompt text is not an enforced API cap.

<span id="mcp-self-audit"></span>
### Let your local agent audit and fix your MCP setup

Using a local agent across several apps? Paste this read-only audit prompt (identical to the homepage test) to inspect configs without running billable calls or changing files until you approve:

```text
Audit my local MCP setup for [list your AI apps, e.g. Codex / ChatGPT Desktop Work tab, Claude Code, OpenCode, Command Code, Droid, Grok Build] across [Exa, Parallel, Keenable, Octen, Perplexity, X]. Do not make any billable search or fetch calls—inspect local configs and read-only tool lists only.

1. Inspect my local MCP configs, plugin overrides, and disabled-server lists—never print any API keys, tokens, or secrets.
2. Confirm Exa exposes web_search_advanced_exa (opt-in URL, not bare /mcp or a shadowing plugin) and Parallel exposes free public registries (direct mcp.parallel.ai/mcp).
3. Confirm Keenable (search_web_pages), Octen (search; note ?toolsets=search), Perplexity (perplexity_search, perplexity_context), and X (?read_only=true) have no duplicate plugin/user-MCP collisions.
4. Catch auth clashes (static Authorization headers overriding OAuth, hardcoded keys vs. bearer_token_env_var in Codex, keyless Keenable /mcp-public) and summarize exact proposed fixes before editing anything.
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
- [xurl (X CLI)](https://github.com/xdevplatform/xurl) · [Codex MCP](https://developers.openai.com/codex/mcp) · [Claude Code MCP](https://code.claude.com/docs/en/mcp) · [Command Code MCP](https://commandcode.ai/docs/mcp) · [OpenCode MCP](https://opencode.ai/docs/mcp-servers/) · [Antigravity MCP](https://antigravity.google/docs/mcp#authenticate-a-server)
