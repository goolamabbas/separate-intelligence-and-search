# Plan your research budget

[← Start with the introduction](../README.md)

Pay for the best intelligence you can afford, and treat search and datasets as a separate choice. Dedicated search providers let even a free or $1–$10/month workspace reach wide web indexes, live public registries, and structured company or people data—often **free on starter tiers or pennies pay-as-you-go**, with paid tiers available only when you need higher throughput, batch jobs, or commercial partner datasets.

When estimating total spend, count three things separately: your AI assistant subscription, your research-provider usage, and local taxes or currency conversion. Free search still consumes your assistant's model allowance when the model reads returned pages and writes an answer.

[Choosing research tools for your AI assistant](README.md)

## Provider allowances and access

**Published terms checked 8 December 2026.** Confirm current rates in your provider dashboard before running paid research or batch enrichments.

| Provider | Free & no-account access | Paid starting rates (after free tier) | Official pricing |
| --- | --- | --- | --- |
| **Exa** | No-account ("keyless") MCP Search/Fetch at free rate limits. Free Starter account: **$10/month recurring credits + $10 onboarding bonus, no credit card required** (about 2,500 Lite or 1,400 Auto searches/mo). | Lite Search **$4/1k**, Auto Search **$7/1k**, Contents **$1/1k pages**. Exa Decisions adds **$0** to Search. Agent runs and Connect partner datasets bill separately. | [Exa Pricing](https://exa.ai/pricing) · [MCP Setup](connecting-providers.md#choose-an-access-route) |
| **Keenable** | No-account ("keyless") Search/Fetch: per-IP shared hourly limits (may change). Free account (no credit card required): **100,000 free requests every month** (no hourly cap; resets on signup anniversary). | Pay-as-you-go: **$4/1k requests** after the 100k monthly allowance. Search and Fetch count as 1 credit each; no MCP surcharge. | [Keenable Pricing](https://keenable.ai/pricing) · [MCP Setup](connecting-providers.md#keenable-connection-readiness) |
| **Parallel** | No-account ("keyless") MCP (`mcp.parallel.ai/mcp`): `web_search`, `web_fetch`, `web_decisions`, `fast`-mode `image_search`, free public registries, and `fast`-mode Places at lower limits. Orgs with a card on file get **$5/month free credits** and unlock `web_research`, Shopping, Flights, and Hotels. | Search **`fast`/`turbo` $1/1k**, `basic`/`advanced` **$5/1k**, Extract **$1/1k URLs**, Decisions **$1/1k requests** (free keyless). `web_research`, Task Deep Research, and FindAll bill higher per-run rates. | [Parallel Pricing](https://docs.parallel.ai/getting-started/pricing) · [MCP Setup](connecting-providers.md#parallel-connection-readiness) |
| **Octen** | No keyless tier; new accounts receive **$5 one-time free balance** on registration. | Pulse **$0.10/1k** (`lite`) / **$0.20/1k** (`standard`, 1st full-content result free); Web/Broad **$1/1k**, Image **$2/1k**, Video **$5/1k** (beta); News **$3/1k**, Web Premier **$3.75/1k**, Business/Place/Design **$5/1k**; Extract **$1–$2.50/1k URLs**; Search Agent **$0.05–$0.50/task**. First 10 full-content results free on pay-as-you-go (**$0.50/1k** after, and on all Search Plan results). | [Octen Pricing](https://docs.octen.ai/overview/pricing) · [MCP Setup](connecting-providers.md#choose-an-access-route) |
| **Perplexity** | No free API tier or keyless MCP. Requires an API organization with billing enabled (consumer Perplexity Pro does not include API/MCP credits). | Search API: Fast Search **$1/1k**, standard Web Search **$5/1k**; Context **$1/1k URLs** (`ok` or `not_modified`; `criteria` scoring adds Decisions input tokens). Ask/Reason/Research bill model tokens plus tool fees. | [Perplexity Pricing](https://docs.perplexity.ai/docs/getting-started/pricing) · [MCP Setup](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) |

For optional authenticated X research, check your X developer account's billing tier and rate limits before running queries. See [authenticated X-native evidence](choosing-providers.md#optional-authenticated-x-native-evidence).

**Rule of thumb on surprise bills:** Ordinary Search and Fetch calls rarely cost more than pennies even after free tiers run out. Where spend adds up quickly is **delegated multi-step research** (Exa Agent Ultra, Parallel Deep Research / FindAll, Perplexity Research) and **paid partner datasets** (Exa Connect, paid Parallel connectors). Always check budget controls and test on 2–3 rows before scaling a batch.

## When paying is worth it

Free and keyless tiers are generous enough to test the workflow and cover light daily lookups, so do not add a card until you hit a real limit. When you do pay, you are usually not just buying "more searches." Across providers, paid or funded accounts unlock four distinct upgrades:

- **Steadier throughput and higher limits:** Keyless endpoints run on tight shared or per-IP limits. Adding an account or paid balance lifts hourly bottlenecks and raises concurrency: **Exa** Developer lifts Search from 10 to 25+ QPS, **Octen** doubles default QPS from 10 to 20 once you add credits (or offers flat-rate Search Plans at $20/month Standard and $100/month Plus for unlimited Web Search plus 1,000–5,000 Image Searches, though full content bills at $0.50/1k with no free results and Premier/Extract remain pay-as-you-go), **Keenable** prepaid credits with auto top-up avoid hard stops past 100k requests/month, and **Parallel** lifts anonymous MCP limits while granting $5/month of free credits once a card is on file.
- **Deeper modes and structured batch jobs:** Paid balances unlock tools that free or keyless tiers omit or quickly exhaust, including **Parallel** `web_research`, `advanced` search, Task Group, and FindAll; **Exa** Agent (available on free credits; runs bill per request), Agent Ultra, and Snapshot (Developer caps Snapshot at 100 requests before Enterprise); **Octen** Premier (Web Search Premier, News, Business, Place, Design), Search Agent, and Advanced Extract beyond the $5 signup balance; **Perplexity** Search, archived URL `Context` (`snapshot_as_of`), and Ask/Reason/Research (which require funded API billing from the start); and **Keenable** `SELECT` queries or sustained volume past 100k/month.
- **Pay-per-use partner datasets:** Instead of signing an annual vendor contract for one project, metered billing lets you call specialized commercial data on demand, such as **Exa Connect** partners (Similarweb, Fiber.ai, Financial Datasets, Baselayer) or paid **Parallel** connectors and specialized datasets.
- **Privacy terms and guaranteed capacity:** Free and standard pay-as-you-go tiers vary on query retention (some providers retain queries and returned snippets to improve retrieval, while others opt out of model training by default). Zero Data Retention (ZDR), dedicated throughput, and formal SLAs generally live on paid Growth, QPS, or Enterprise tiers (such as **Exa Growth/Enterprise**, **Keenable Dedicated Capacity**, or **Octen QPS/Enterprise plans**).

## Doing more on $0–$10/month

Separating intelligence from search lets you get strong, primary-source research without paying $20–$200/month, and works globally (including with local payment rails such as UPI, Alipay, and WeChat Pay alongside cards and crypto). You can start for **free** on **Claude Free** (directory connectors plus one custom MCP connector) or **ChatGPT Free** (directory plugins, subject to plan limits). When free chat caps run out, do not let the "coding agent" label put off non-programmers: **Command Code** and **OpenCode** both ship as regular desktop chat apps (as well as CLIs) suitable for everyday research, writing, business analysis, and creative work.

Workspaces like OpenCode and Command Code offer a wide range of global tiers, including $0–$10/month entry points that work well in emerging markets where purchasing power makes $20–$200/month frontier subscriptions steep. Those plans focus on giving you the best intelligence possible at that price—powered largely by fast-improving open-weight models—rather than matching the built-in search stacks of frontier labs (OpenAI, Anthropic, Google, xAI). Even when a workspace lets you enable basic web search via environment variables (as OpenCode does), connecting a dedicated search provider over MCP (Exa's $10/month recurring credits, Keenable's 100k free monthly requests, or keyless Parallel) gives you cleaner PDF/page retrieval and structured indexes at **no extra cost** on ordinary search and fetch.

- **Zero-cost start & open-weight plan — OpenCode (free models, no account) & OpenCode Go (US$10/month):** [OpenCode](https://opencode.ai/) (available as a [desktop app](https://opencode.ai/desktop) for macOS, Windows, Linux, plus TUI/CLI) includes free models with no account needed, so pairing it with keyless Parallel, Exa, or Keenable gives you a free end-to-end research workspace. When you want higher limits across 30+ open-weight models, [OpenCode Go](https://opencode.ai/docs/console/go) is US$10/month globally (verify current models and limits in OpenCode Console).
- **Global low-cost option — Command Code Go (US$1/month) & GOAT (US$10/month):** Command Code's [Go plan](https://commandcode.ai/docs/plans/go) ($1/month + processing fee, $6–$10/month of per-model credit usage across 60+ models) and [GOAT plan](https://commandcode.ai/docs/plans/goat) ($10/month + processing fee, up to $100/month of per-model credits) are available globally and accept cards, UPI, Alipay, WeChat Pay, and crypto ([payment methods](https://commandcode.ai/docs/resources/payment-methods)), shipping as both a [desktop app](https://commandcode.ai/docs/desktop) and CLI. Pair with free-tier Exa, Keenable, or Parallel MCP retrieval at no extra cost.

*(Note: Cursor's earlier ₹649/month India Start plan is now closed to new customers under xAI's The X Subscription; Cursor remains supported via MCP in the [connection guide](connecting-providers.md#quick-setup-by-assistant), but is no longer highlighted here as a standalone low-cost workspace.)*

*Workspace plan details and Claude/ChatGPT Free connector rules above were last checked on 28 November 2026. Confirm current prices, included model allowances, and local checkout terms before subscribing.*

## See a real delegated-run cost

Want to see what one high-effort delegated research run actually costs in practice? [Inside one Exa Ultra research run](https://goolamabbas.github.io/separate-intelligence-and-search/guide/exa-ultra-case-study/) documents a single $11.66 run (92 searches, 54 qualifying records) on a technical AI-benchmarks topic, kept here as a concrete receipt for how delegated costs and prompt-vs-API budget limits behave.

## Continue reading

- [Choosing an external research provider](choosing-providers.md)
- [Connecting and testing providers](connecting-providers.md)
- [Research prompt cookbook](research-prompts.md)
