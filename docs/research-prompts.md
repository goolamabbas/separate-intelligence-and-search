# Research prompt cookbook

Copyable prompts for any AI app that supports remote MCP (such as Claude, Codex/ChatGPT, OpenCode, Command Code, Grok Build (formerly Cursor), Google Antigravity, or Droid). Prompts that name a provider tool expect its [hosted MCP URL](connecting-providers.md#choose-an-access-route). Replace `[square brackets]` with your details, or paste the ready-to-run starters as-is.

You do not need the optional `multi-provider-research` skill outside **Using the optional routing skill**—just one connected provider ([setup guide](connecting-providers.md)).

## How to ask better search questions

Three habits that improve almost every prompt below—whether you write prompts by hand or pair them with the optional skill:

- **Share your goal alongside the search terms.** Tell your assistant what you need to decide and what evidence would help. It can use that goal to plan several searches, even when a tool has no separate field for the search objective.
- **Describe the source you want, not the junk to avoid:** In semantic search, putting *"avoid content farms"* or *"no listicles"* into the search terms pulls in those exact words and attracts the pages you meant to skip. Name the target source positively instead—for example, *"official pricing pages, SEC filings, or firsthand engineering write-ups."* Ask for a specific primary or official answer page on regulations, filings, or agency stats—but skip asking for an *"official"* page on local venues, product reviews, or how-tos, where it often surfaces a generic brand homepage instead of the specific review, menu, or guide you actually need.
- **Be explicit about which clock matters:** Saying *"recent"* or *"current"* leaves your assistant guessing among three separate search controls:

| Question you are actually asking | How to say it in your prompt | What it controls |
| --- | --- | --- |
| **How fresh is the page?** *(live prices, fee tables, status pages edited in place)* | *"Check today's live page rather than a cached copy."* | Re-crawl age (`maxAgeHours`)—keeps undated official pages intact. |
| **When was it published?** *(announcements, filings, or news in a fixed range)* | *"Published between [date] and [date]"* or *"in the last 7 days."* | Hard publish-date filter (`startPublishedDate` / `published_after`)—drops undated pages, so skip for vague *"latest."* |
| **What did it say on a past date?** *(auditing quiet edits or checking what changed)* | *"Compare what this page said on [past date] versus today."* | Historical index or archived URL snapshot (Keenable `query_time` / Perplexity `snapshot_as_of`). |

*With the optional [`multi-provider-research`](#using-the-optional-routing-skill) skill loaded, your assistant translates these habits into each provider's native parameters automatically—you only need to state your goal, desired source type, and time intent in plain English.*

## Four starters

| Start with… | What it gives you | Good providers |
| --- | --- | --- |
| [Screen companies by criteria](#screen-companies-by-criteria) | Ready-to-run startup map with founding year, headcount, and growth (no unexpected paid agent runs) | [Exa](choosing-providers.md#exa) scoped MCP ($10/mo free credits) |
| [Check an upgrade or policy before acting](#check-an-upgrade-or-policy-before-acting) | Official release notes, deprecations, and action items with primary links | Any connected provider |
| [Compare two tools from official docs](#compare-two-tools-from-official-docs) | Side-by-side limits and pricing from primary docs, not blog listicles | Any connected provider |
| [Read one long page or PDF cleanly](#read-one-long-page-or-pdf-cleanly) | Exact quoted passage and plain-English explanation from a URL or PDF | [Parallel](choosing-providers.md#parallel), [Keenable](choosing-providers.md#keenable), [Octen](choosing-providers.md#octen), [Exa](choosing-providers.md#exa), or [Perplexity](choosing-providers.md#perplexity) |

### Screen companies by criteria

<span id="build-a-startup-market-map"></span>

Ready-to-run startup example (guards against built-in fallback and unexpected paid agent runs); swap country, criteria, or sector as needed.

```text
Use my connected Exa Search tool only (web_search_exa or web_search_advanced_exa—do not call agent_run and do not use built-in web search). If Exa Search is not connected, stop and tell me.

Build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, anti-fraud (KYC/AML), or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. Do not guess missing fields—mark them as "not found".
```

### Check an upgrade or policy before acting

<span id="one-question-without-the-skill"></span>
Use before upgrading software, migrating tools, or relying on a product policy.

```text
Before I upgrade or switch to [product and version], is there anything I need to watch out for? Use [my connected search provider] to read the official release notes or help docs. Tell me who needs to take action, flag any deprecated features or deadlines, and link to the exact official pages. If the docs give no action items, say so.
```

### Compare two tools from official docs

Keeps the assistant on primary documentation instead of outdated comparison blogs.

```text
Use [my connected search provider] to compare [Product A] and [Product B] on [2–3 specific criteria, e.g. free-plan limits, export formats, and data retention]. Rely on official help docs and pricing pages rather than third-party blogs. Link every source, quote key limits or caveats, and flag anything that is unclear or missing.
```

### Read one long page or PDF cleanly

Useful when built-in readers choke on long government PDFs, JS-heavy docs, or dense terms.

```text
Read [URL] using [Parallel Fetch / Keenable Fetch / Octen Extract / Exa Fetch / Perplexity Context]. Answer this question from the page: [my question]. Quote the exact passage that supports your answer, explain any conditions or exceptions, and tell me if the page could not be read completely.
```

## Task prompts

Task-first prompts for buyer research, competitive positioning, finance, and technical verification.

### Research what buyers want and how competitors position a product

Pulls real customer discussions, reviews, and competitor product pages instead of marketing listicles.

```text
Use [my connected search provider] to research [product category, e.g. kids' STEM toys for ages 6-10]: (1) what buyers or parents complain about most in real discussions and recent reviews, (2) 3–5 concrete trends right now, and (3) how 5 leading brands position their products (core promise, target buyer, price tier, and direct product-page links). Prefer firsthand discussions and official brand pages over generic blog roundups, and flag anything you could not verify.
```

### Compare API pricing, credit rates, and limits from live docs

Reads both marketing pricing pages and deeper billing/rate-limit docs to catch hidden endpoint multipliers.

```text
Use [my connected search provider] to compare live API pricing for [API A] and [API B] on [specific workload, e.g. 10,000 standard search + page-extraction calls per month]. Read BOTH each vendor's pricing page AND its billing/credit-rate/rate-limit documentation directly (not third-party blogs). Show: (1) free tier and credit expiry, (2) exact credit or per-call unit rates and any hidden endpoint multipliers, (3) normalized estimated cost for my workload, (4) rate limits (QPS/RPM) and enterprise-gated features, and (5) direct official URLs plus the date retrieved. Flag any rate or limit not stated clearly in live docs.
```

### Find firsthand podcast or interview quotes

Pairs with semantic search such as [Exa](choosing-providers.md#podcast-transcripts-through-search) (which indexes podcast transcripts) for verbatim practitioner quotes.

```text
Use [Exa Search / my connected search provider] to find 3–5 firsthand podcast transcripts or practitioner interviews discussing [specific craft problem, e.g. how documentary film editors cut hundreds of hours of archival footage into a story]. Skip generic blog listicles. For each, give the speaker, episode or publication date, direct link, a verbatim quote (with timestamp if available), and the specific method they used. Flag anything you could not verify directly.
```

### Find domain experts or speakers

Uses structured people indexes ([Exa](choosing-providers.md#exa) `category:people` or [Parallel](choosing-providers.md#parallel) People) instead of hitting LinkedIn walls.

```text
Use [Exa people search / my connected search provider] to find 8 domain experts in [country or city] working on [topic, e.g. UPI and RBI payments compliance] who could serve as podcast guests, speakers, or advisors. For each person, give their current title, company, relevant past roles, and public profile link. Do not guess private email addresses or phone numbers.
```

### Research a public company against a thesis

Combines SEC filings, earnings releases, and management commentary without mixing facts and opinions.

```text
Use [my connected search provider] to research [company and ticker] against this thesis: [my thesis]. Compare its latest reported period with the same period a year earlier on revenue, margins, cash flow, and management outlook. Prefer SEC filings and official earnings releases. Label reporting periods, link every source, list evidence both for and against the thesis, and flag missing or incomparable data.
```

### Explain two conflicting numbers in the news

Traces conflicting earnings, market-size, or survey numbers back to primary releases (retrieval or [Perplexity Reason](choosing-providers.md#perplexity)).

```text
Use [my connected search provider] to explain why two recent reports cite different figures for [metric or company and quarter]. Trace both figures back to the original release, filing, or methodology. Give both numbers, their exact definitions, what adjustments explain the gap, and direct links to the primary sources.
```

### Discover prospective B2B accounts

Built for structured company records, job postings, and fit checks against your criteria ([Exa](choosing-providers.md#exa) `category:company`, Library jobs, and Decisions), separating verifiable public signals from non-public details you still need to confirm on an intro call.

```text
Use [Exa Search & Decisions / my connected search provider] to find 10 businesses in [region or market] that fit [my ideal customer criteria, e.g. B2B fintechs with 50–300 staff expanding into Europe] for [our product]. Check public company profiles, product pages, recent announcements, and current job postings (which often reveal tech stack, compliance priorities, or team gaps). For each account:
1. Link primary public evidence of fit, approximate size, growth, or funding if available, and one recent dated signal.
2. Score how strongly public evidence supports each must-have requirement, and mark private or unverified criteria clearly instead of guessing.
3. Keep verified public facts separate from likely buying roles and 2–3 non-public questions to confirm on an intro call. Do not guess private contact details.
```

### Check local places and current hours

Pairs with [Octen Place Search](choosing-providers.md#octen) ($5 free signup) or [Parallel Places](choosing-providers.md#parallel) (no-account `fast`-mode on `mcp.parallel.ai/mcp`) to check day-of-week hours and open/closed status.

```text
Use [Octen Place Search / Parallel Places / my connected search provider] to find 5 [type of venue, e.g. historic English pubs near Paddington or Chiswick, or quiet specialty coffee shops in Indiranagar] open during [exact day and time window, e.g. Monday 11:00–13:30 or Sunday morning]. Verify day-of-week bar/kitchen hours on each venue's official site, include rating, review count, address, and open/closed status, and list any nearby venues you excluded for being closed or opening too late.
```

### Trace where a photo came from (reverse image search)

Pairs with [Octen Image Search](choosing-providers.md#octen) (`image_url` or `image_data`) to verify original source, date, and context.

```text
Use Octen Image Search with this image URL [IMAGE URL] to find where this photo originally appeared. Return the earliest credible source pages, publication dates, image dimensions, and surrounding context, and flag if the image is being reused from an unrelated event.
```

### Find official visual references or logos

Pairs with [Parallel Image Search](choosing-providers.md#parallel) or [Octen Image Search](choosing-providers.md#octen).

```text
Use [Parallel Image Search / Octen Image Search] to find official, high-resolution images of [subject, e.g. Python logo for a slide deck]. Return the direct image link, the source page where it appears, pixel dimensions if available, and note any attribution or usage terms stated on the source page.
```

## Specialist data and deeper research

Check [Costs and access](costs.md#provider-allowances-and-access) before running paid datasets, batch jobs, or deep research modes.

### Enrich a list of companies consistently

For [Parallel FindAll / Task Group](choosing-providers.md#parallel) or [Exa Agent](choosing-providers.md#exa) to fill identical structured columns across rows.

```text
Use [Parallel Task Group / Exa Agent] to research these companies: [list 3–5 companies to test first]. For each company, return the same fields: [e.g. headquarters, pricing model, SOC 2 status, latest major launch with date, and source URL for each field]. Leave a field blank if no primary source confirms it rather than guessing.
```

### Pull partner data (traffic, financials, or prediction markets)

For third-party datasets via [Exa Agent + Connect](choosing-providers.md#exa) (Similarweb, Fiber, Financial Datasets, Baselayer, Particle, Polymarket). Partner calls add charges on top of Agent usage.

```text
Use Exa Agent with [Similarweb / Fiber / Financial Datasets / Baselayer / Particle / Polymarket] to answer: [my question]. Confirm that the named data source is available before starting, return reporting periods and observation dates for every figure, and keep partner-backed fields separate from general web findings. If the dataset is unavailable, tell me instead of filling fields with web guesses.
```

### Look up a structured registry record

Uses [Parallel's public registry tools](choosing-providers.md#parallel) (`find_verticals` -> `search_vertical`) to query ClinicalTrials.gov, PubMed, bioRxiv, ChEMBL, and CMS Medicare for **free** (requires [Parallel's hosted MCP URL](connecting-providers.md#choose-an-access-route)).

```text
Use Parallel's public registry dataset tools (not web search) to list all active Phase 3 Type 2 diabetes clinical trials currently recruiting in India on ClinicalTrials.gov. Check the matching tool and its price first, give the total count returned by the registry, and list each trial's NCT ID, title, sponsor, start date, and direct clinicaltrials.gov link. If those registry tools are unavailable on this connection, stop and tell me.
```

### Check what the web or a page said before a past date

Uses **[Keenable's `query_time`](choosing-providers.md#keenable)** (free, no-account MCP) or **[Perplexity Context's `snapshot_as_of`](choosing-providers.md#perplexity)** (funded API org) to compare a past index copy against today's live page.

```text
Use Keenable Search with query_time (or Perplexity Context with snapshot_as_of if funded) to compare [URL or page, e.g. Netflix's "Plans and Pricing" help page on help.netflix.com] as indexed on [YYYY-MM-DD, e.g. 2026-06-01] versus today. Quote every sentence, price, or plan feature that differs with each copy's acquired date, and tell me if no pre-cutoff copy is available instead of filling gaps from news articles.
```

### Check original posts or threads on X

Uses an authenticated read-only X connection ([xurl or X MCP](choosing-providers.md#optional-authenticated-x-native-evidence); paid X API).

```text
Use my authenticated X connection (read-only) to find the original posts and clarifying replies about [topic or announcement] between [start date] and [end date]. Include the author handle, timestamp, direct link, and key quote for each post. Keep X-native evidence separate from general web articles.
```

### Search and organize your saved X bookmarks

Queries your own saved X bookmarks via read-only X MCP or `xurl` (paid X API).

```text
Use my authenticated X connection (read-only) to retrieve my recent bookmarks related to [topic, e.g. AI search benchmarks or Tokyo restaurants] from the last [timeframe, e.g. 30 days]. Group them by theme with author handle, date, direct post link, and a 1-sentence takeaway for each.
```

### Run a deep multi-source investigation (with a budget check)

For [Exa Agent Ultra](choosing-providers.md#when-agent-ultra-is-worth-it), [Parallel Deep Research](choosing-providers.md#parallel), or [Perplexity Research](choosing-providers.md#perplexity).

```text
I want a deep multi-source investigation using [Exa Agent Ultra / Parallel Deep Research / Perplexity Research] on: [my research question]. Before starting the run, check whether this connection exposes a spending or effort cap and confirm the expected cost boundary with me (target max: [$X]). Once complete, separate verified primary evidence from provider-generated synthesis and flag remaining gaps.
```

## Calibrated decisions (judgment over evidence)

**Did the venue change its mind?** We asked Exa twice whether Conway Hall’s Russell Room page offered Saturday hire. Each probability for “yes” reflects Exa’s judgment over the evidence retrieved in that search. We counted an explicit weekend hire option as a yes. In [two searches on 15 December 2026](https://goolamabbas.github.io/curated-skills/skills/exa-decision/#did-the-venue-change-its-mind), we kept the room and the question the same.

- **99%** when we searched for hire hours, Saturday and access. The page listed “Weekends / Bank Holidays” under hire options.
- **49.5%** when we narrowed the search to access. The excerpt still described the ramp but left out the weekend option.

We know the weekend option disappeared by comparing the excerpts. A score near 50% alone cannot tell us what was missing. **Keep the weekend passage and its link.** You still need to confirm availability on your date.

Here’s how to separate the three parts of that task.

- **Search objective** — Find rooms worth contacting for a Saturday workshop with step-free access.
- **Search query** — “Conway Hall London Russell Room hire hours Saturday capacity catering entrance access steps lift restrictions”
- **Decision question** — “Does the page offer this room for hire on Saturdays?”

Ask a separate question about the step-free route. You can ask both questions in one search if the same listing is likely to cover both. Read the passages first. If an excerpt cuts off, open the listing. If the route is still unclear, look for the operator’s access guide. That guide can help you choose a room even if the listing itself says nothing about access.

**Who sets the threshold?** You decide how much evidence you need to act. A 50% estimate means the tool gives equal odds to yes and no. A refusal means the tool declined to answer. Neither tells you whether the passage is there. If the text clearly answers the question but the score disagrees, quote the passage and flag the discrepancy. Leave missing evidence open. Require evidence of a mismatch before ruling anyone out.

Choose a [hosted MCP connection](connecting-providers.md#choose-an-access-route) for the kind of check you need. For more detail, see the [Exa Decisions guide](https://goolamabbas.github.io/curated-skills/skills/exa-decision/index.html).

| Provider & tool | Where it works | Best fit |
| --- | --- | --- |
| **Exa Decisions** | Scoped Exa hosted MCP (`$0` added to Search) | Ask up to 100 questions while searching with filters and receiving ranked links. |
| **Parallel Decisions** | Parallel hosted MCP | Request a probability, a choice among options you supply or a rating on your scale. |
| **Perplexity Context** | `api.perplexity.ai/mcp` (funded API org) | Ask 1–5 yes/no questions about each of 1–50 known URLs. |

**Live Exa Decisions checks (8 December 2026 — [verification summary](https://github.com/goolamabbas/separate-intelligence-and-search/blob/main/evidence/decisions-2026-12-08/summary.json)):**
- **Travel check (UK ETA & EU ETIAS — `774 ms`, `$0.007`, `7.9 KB`):** Exa estimated `0.88` for a UK ETA fee of at least £20. A direct check of `gov.uk/eta` confirmed **£20**. Other estimates covered UK ETA required (`1.00`), airside transit exempt (`0.94`) and EU ETIAS enforced (`0.18`). Source completeness scored `1.96/3`. In the same check, a Keenable `pro` search led with an undated `europa.eu` page saying *"starting from the last quarter of this year."*
- **4-tool shortlist (`$0.028` across 32 pages):** The screening rule passed Playwright (`1.00 / 1.00 / 2.82`) and Crawl4AI (`1.00 / 1.00 / 2.00`, borderline maturity). It excluded Lightpanda for its AGPL-3.0 license (`0.00` for permissive licensing) and PhantomJS for being archived (`0.00` for maintenance).

**With the optional [multi-provider-research skill](#using-the-optional-routing-skill) (`v0.16.3`)** you can omit the tool name and describe the check in plain English.

### Screen a shortlist with probability thresholds

Suppose you set a 90% threshold for likely active maintenance. A project scoring 80% goes to manual review. Calibration is something you can check across many comparable cases. Among projects scored near 80%, roughly eight in ten should turn out to be actively maintained if those estimates are well calibrated.

```text
Use Exa Decisions to compare [projects and their repository links] as of [date]. Apply the same checks to each project.

1. Estimate the probability that the project is actively maintained. Check releases, merged changes and responses to issues over the past six months.
2. Read the license file for the version I’m considering. Is the license on my allowed list [list]?
3. Rate adoption from 0 to 3 using [my scale]. Explain the rating separately.

Put projects first if they meet my maintenance threshold [percentage], the evidence supports that finding and the license qualifies. Exclude only documented failures. Put the rest in a review group. Show the maintenance probability and a dated source for each finding. Keep earlier findings if you need to look up a missing detail.
```

### Check a fast-changing policy or rule for hidden catches

Start with the official text. If you need help deciding which exceptions to investigate, ask for a probability on that specific question.

```text
Check [policy] for [my circumstances, jurisdictions and date]. For each jurisdiction, find the official rule, when it takes effect and the exact fee. Link the passage for each finding. Distinguish announced changes from rules in force on my date.

Does [exception] apply to me? Use Exa Decisions to estimate the probability and explain what the official wording supports. Check the passages you already have. If a key detail is missing or dates conflict, make one focused follow-up on official sources. Keep the verified facts and flag anything still unresolved.
```

## Using the optional routing skill

If you installed **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)**, keep prompts short—the skill handles routing and verification.

### Default skill prompt

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]
```

### Combine two providers for distinct jobs

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]

Give each connected provider a distinct role:
- Use [Provider A, e.g. Exa] for [e.g. primary company records and official announcements].
- Use [Provider B, e.g. authenticated X] for [e.g. direct reactions from developers and founders].
Keep both lanes separate and summarize what each contributed.
```

## Optional strict and audit controls

Append these clauses when you need strict tool isolation, retrieval-only reasoning, or repeatable provenance audits.

### Before copying a prompt

- **Privacy:** Providers receive the search terms and URLs your assistant sends—use public descriptions rather than private client names.
- **Billing:** Ordinary Search/Fetch costs pennies; check [Costs and access](costs.md#provider-allowances-and-access) before delegated agents, batch jobs, or partner datasets.

### Native-only search (skip connected providers)

Test your assistant's built-in web search alone without disabling connectors.

```text
Use only this assistant's built-in web search. Do not call any connected apps, plugins, MCP servers, or external search providers (such as Exa, Parallel, Keenable, Octen, or Perplexity). At the end of your reply, state which search tool you used.
```

### Keep all reasoning in your own assistant

<span id="model-boundary"></span>
Keep connected providers strictly on source retrieval so your chosen model writes all analysis.

```text
Use external providers only to search and retrieve source content. Do not call provider-generated answer, reasoning, research, agent, or decision/scoring endpoints, and disable default generated cards, storylines, or fetch summaries where supported. Have the model selected in this app write all analysis from the retrieved sources.
```

### Strict provider, fallback, and audit clauses

Append whichever line your evaluation or audit requires:

```text
Use only [Provider] for this task. If it is unavailable or lacks a required control, report the gap and stop rather than substituting another provider or built-in search.

At the end of the answer, include a brief provenance note listing the exact tools called, date or domain filters applied, any failed reads, and what remains unverified.
```
