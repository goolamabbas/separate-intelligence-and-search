# Which companies could I look up?

[Six discoveries](../README.md) · [Return to the guide](https://goolamabbas.github.io/separate-intelligence-and-search/#partners) · [Inspect the JSON record](record.json)

[Virat’s post](https://x.com/virattt/status/2130775467342872614) made me wonder whether I could retrieve Japanese financial statements through my existing [Exa Connect route](https://exa.ai/docs/agent/connect/financialdatasets). Codex sent two separate requests to Exa Agent. Each allowed up to $1 and specified only Financial Datasets. Neither reported a web search.

### Apple

I checked all six numbers against the consolidated statements of operations in [Apple’s annual filing](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm). The JSON uses dollars. The table uses millions of dollars.

| Year ended | Net sales | Operating income |
|---|---:|---:|
| 26 September 2026 | 478,834 | 158,063 |
| 27 September 2025 | 416,161 | 133,050 |
| 28 September 2024 | 391,035 | 123,216 |

One partner call cost $0.01. Computation cost $0.0211.

### Fast Retailing

The agent reported a ticker error for 9983.T and returned no rows. The $0.0114 was computation alone. I couldn’t establish where the request was rejected. [Fast Retailing publishes figures directly](https://www.fastretailing.com/eng/ir/financial/past_5yrs.html). I didn’t test a separate Financial Datasets account.

The two runs reported **$0.0425** in total. This was the cost of trying two lookups. It doesn’t establish the relative cost of long-term use.
