# Plan your research budget

[← Home & 5-minute setup](../README.md)

Pay for the best intelligence you can afford, and treat search as a separate choice. Dedicated providers let free or $0–$10/month workspaces reach wide web indexes, live registries, and structured company data—often **free on starter tiers or pennies pay-as-you-go**.

Count three costs separately: your AI subscription, research-provider usage, and local taxes/FX. **Free search still uses your assistant's model allowance when reading returned pages.** *(The homepage benchmarks all ran inside free starter tiers: Parallel `$0` keyless; Exa 18 searches about `$0.13` at list rate, within `$10/month` starter credits.)*

[Choosing research tools for your AI assistant](README.md)

## Provider allowances and access

**Published terms checked 11 December 2026.** Confirm current rates in your provider dashboard before paid or batch runs.

| Provider | Free & no-account access | Paid starting rates (after free tier) | Official pricing |
| --- | --- | --- | --- |
| **Exa** | No-account ("keyless") MCP Search/Fetch at free rate limits. Free Starter account: **$10/month recurring credits + $10 onboarding bonus, no card** (about 2,500 Lite or 1,400 Auto searches/mo). | Lite Search **$4/1k**, Auto **$7/1k**, Contents **$1/1k pages**. Exa Decisions adds **$0** to Search. Agent runs and Connect partner datasets bill separately. | [Exa Pricing](https://exa.ai/pricing) · [MCP Setup](connecting-providers.md#choose-an-access-route) |
| **Keenable** | No-account ("keyless") Search/Fetch: shared per-IP hourly limits (may change). Most organisations get **100,000 free requests a month**. Some email domains, including Proton and Tuta, start at 1,000 until you save a payment card. Allowance checked 21 December 2026. | Pay-as-you-go: **$4/1k requests** after the free allowance. Search and Fetch cost 1 credit each; no MCP surcharge. | [Keenable Pricing](https://docs.keenable.ai/pricing) · [MCP Setup](connecting-providers.md#keenable-connection-readiness) |
| **Parallel** | No-account ("keyless") MCP (`mcp.parallel.ai/mcp`): `web_search`, `web_fetch`, `web_decisions`, `fast` `image_search`, free live public registries, and `fast` Places at lower limits. Card on file unlocks **$5/month free credits**, `web_research`, `advanced` Places, Shopping, Flights, and Hotels. | Search **`fast`/`turbo` $1/1k**, `basic`/`advanced` **$5/1k**, Extract **$1/1k URLs**, Decisions **$1/1k** (free keyless), Places **$1/1k** (`fast`, free keyless) / **$5/1k** (`advanced`), Shopping/Flights/Hotels **$5/1k**. `web_research`, Deep Research, and FindAll bill higher per-run rates. | [Parallel Pricing](https://docs.parallel.ai/getting-started/pricing) · [MCP Setup](connecting-providers.md#parallel-connection-readiness) |
| **Octen** | No keyless tier; **$5 one-time free balance** on signup. | Pulse **$0.10/1k** (`lite`) / **$0.20/1k** (`standard`, 1st full-content result free); Web/Broad **$1/1k**, Image **$2/1k**, Video **$5/1k** (beta); News **$3/1k**, Premier **$3.75/1k**, Business/Place/Design **$5/1k**; Extract **$1–$2.50/1k URLs**; Search Agent **$0.05–$0.50/task**. First 10 full-content results free on pay-as-you-go (**$0.50/1k** after, and on all Search Plan results). | [Octen Pricing](https://docs.octen.ai/overview/pricing) · [MCP Setup](connecting-providers.md#choose-an-access-route) |
| **Perplexity** | No free API tier or keyless MCP. Requires a funded API organization (consumer Pro does not include API/MCP credits). | Fast Search **$1/1k**, Web Search **$5/1k**; Context **$1/1k URLs** (`ok`/`not_modified`; `criteria` adds Decisions input tokens). Ask/Reason/Research bill model tokens plus tool fees. | [Perplexity Pricing](https://docs.perplexity.ai/docs/getting-started/pricing) · [MCP Setup](https://docs.perplexity.ai/docs/getting-started/integrations/mcp-server) |

For optional authenticated X research, check your X developer account's billing tier and rate limits first. See [authenticated X-native evidence](choosing-providers.md#optional-authenticated-x-native-evidence).

**Rule of thumb on surprise bills:** Ordinary Search and Fetch cost pennies even past free tiers. Spend jumps on **delegated multi-step research** (Exa Agent Ultra, Parallel Deep Research / FindAll, Perplexity Research) and **paid partner datasets** (Exa Connect, paid Parallel connectors). Test on 2–3 rows before scaling.

## When paying is worth it

Do not add a card until you hit a real limit. Paid or funded accounts unlock four concrete upgrades:

- **Higher throughput:** Lifts shared keyless limits—**Exa** Developer raises Search from 10 to 25+ QPS; **Octen** doubles QPS from 10 to 20 with credits (flat-rate Search Plans at $20/mo Standard or $100/mo Plus cover unlimited Web Search + 1k–5k Image Searches, though full content bills at $0.50/1k and Premier/Extract stay pay-as-you-go); **Keenable** prepaid credits cover usage beyond the free allowance; **Parallel** lifts anonymous limits and adds $5/mo credits with a card on file.
- **Deeper modes & batch jobs:** Unlocks **Parallel** `web_research`, `advanced` search, Task Group, and FindAll; **Exa** Agent Ultra and Snapshot (Developer caps Snapshot at 100 requests before Enterprise); **Octen** Premier, Business/Place/Design, Search Agent, and Advanced Extract past the $5 balance; **Perplexity** Search, archived `Context` (`snapshot_as_of`), and Ask/Reason/Research; and **Keenable** `SELECT` queries.
- **Pay-per-use partner datasets:** Metered access to commercial data (Exa Connect partners like Similarweb, Fiber.ai, Financial Datasets, Baselayer; paid Parallel datasets) without annual contracts.
- **Privacy terms & SLAs:** Free/standard tiers vary on query retention (some retain queries/snippets; others opt out of model training). Zero Data Retention (ZDR) and dedicated capacity live on paid Growth, QPS, or Enterprise tiers.

## Doing more on $0–$10/month

You can start **free** on **Claude Free** (directory connectors + one custom MCP connector) or **ChatGPT Free** (directory plugins, subject to plan limits). Beyond free chat caps, global workspaces like **OpenCode** and **Command Code** ship as desktop apps and CLIs powered by open-weight models at $0–$10/month entry points with local payment rails (cards, UPI, Alipay, WeChat Pay, crypto). Adding a free MCP search provider (Exa, Keenable, or Parallel) gives them clean PDF reading and structured indexes at **no extra cost**.

- **OpenCode (free models, no account) & OpenCode Go (US$10/month; from $9/mo annual):** [Desktop app](https://opencode.ai/desktop) (macOS, Windows, Linux) plus TUI/CLI; free models with no account, or [OpenCode Go](https://opencode.ai/docs/console/go) at US$10/month (3/6/12-month plans save 5–10%; Go Plus $40/mo or $36/mo annual; Go Teams $20/member/mo starting at 1 member).
- **Command Code Go (US$1/month) & GOAT (US$10/month):** [Desktop app](https://commandcode.ai/docs/desktop) and CLI; [Go](https://commandcode.ai/docs/plans/go) ($1/mo + fee, up to $10/mo of per-model usage—$6–$10 per model across 70 models) and [GOAT](https://commandcode.ai/docs/plans/goat) ($10/mo + fee, up to $100/mo across 86 models) globally via cards, UPI, Alipay, WeChat Pay, and crypto ([payment methods](https://commandcode.ai/docs/resources/payment-methods)).

*(Cursor's earlier ₹649/month India Start plan is closed to new customers under xAI's The X Subscription; Grok Build (formerly Cursor) remains supported via MCP in the [connection guide](connecting-providers.md#quick-setup-by-assistant).)*

*Claude/ChatGPT Free connector rules checked 9 December 2026; OpenCode and Command Code workspace plans checked 11 December 2026—confirm current prices and terms before subscribing.*

## Continue reading

- [Choosing an external research provider](choosing-providers.md)
- [Connecting and testing providers](connecting-providers.md)
- [Research prompt cookbook](research-prompts.md)
