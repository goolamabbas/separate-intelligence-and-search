# Research prompt cookbook

Every prompt below is short enough to actually use in ChatGPT, Claude, OpenCode, Command Code, Cursor, Grok Bot, or any MCP-capable AI app or agent. Replace anything in `[square brackets]` with your details, or paste the ready-to-run starters as-is.

You do not need the optional `multi-provider-research` skill for any prompt outside the **Using the optional routing skill** section. Your assistant just needs one connected provider ([setup guide](connecting-providers.md)).

## Four starters

Start here right after connecting a provider. All four work without the optional skill.

| Start with… | What it gives you | Good providers to try |
| --- | --- | --- |
| [Check what the web or a page said before a past date](#check-what-the-web-or-a-page-said-before-a-past-date) | Verbatim diff between a past index copy and today’s live page | [Keenable](choosing-providers.md#keenable) (free, no card) or [Perplexity Context](choosing-providers.md#perplexity) (paid API) |
| [Look up a structured registry record](#look-up-a-structured-registry-record) | Exact live records from ClinicalTrials.gov, PubMed, or bioRxiv for free | [Parallel](choosing-providers.md#parallel) via custom MCP (`mcp.parallel.ai/mcp`) |
| [Read one long page or PDF cleanly](#read-one-long-page-or-pdf-cleanly) | Exact quoted passage and plain-English explanation from a URL or PDF | [Parallel](choosing-providers.md#parallel), [Keenable](choosing-providers.md#keenable), [Octen](choosing-providers.md#octen), [Exa](choosing-providers.md#exa), or [Perplexity](choosing-providers.md#perplexity) |
| [Build a startup market map](#build-a-startup-market-map) | 10 qualifying startups with founding year, headcount, and growth | [Exa](choosing-providers.md#exa) ($10/mo free credits, no card) or [Parallel](choosing-providers.md#parallel) |

### Build a startup market map

Ready to paste as-is with no brackets to fill in. Swap `Exa Search` for whichever provider you connected, or change the country and industry to match your own work.

```text
Use Exa Search to build a market map of 15 UK startups founded in 2023 or later with fewer than 50 employees building AI tools for compliance, KYC/AML, or accounting teams. For each company, give the website, founding year, employee count, 1-year headcount growth if available, and a 1-sentence summary of what the product does. If Exa is unavailable, tell me instead of falling back to built-in search.
```

### Check an upgrade or policy before acting

<span id="one-question-without-the-skill"></span>
Use this before upgrading software, migrating tools, or relying on a product policy (for example, checking Notion workspace export rules or a framework release).

```text
Before I upgrade or switch to [product and version], is there anything I need to watch out for? Use [my connected search provider] to read the official release notes or help docs. Tell me who needs to take action, flag any deprecated features or deadlines, and link to the exact official pages. If the docs give no action items, say so.
```

### Compare two tools from official docs

Forces the assistant onto primary documentation instead of outdated comparison blog posts.

```text
Use [my connected search provider] to compare [Product A] and [Product B] on [2–3 specific criteria, e.g. free-plan limits, export formats, and data retention]. Rely on official help docs and pricing pages rather than third-party blogs. Link every source, quote key limits or caveats, and flag anything that is unclear or missing.
```

### Read one long page or PDF cleanly

Useful when built-in page readers choke on a long government circular (such as an RBI or tax PDF), JavaScript-heavy documentation page, or dense terms page.

```text
Read [URL] using [Parallel Fetch / Keenable Fetch / Octen Extract / Exa Fetch / Perplexity Context]. Answer this question from the page: [my question]. Quote the exact passage that supports your answer, explain any conditions or exceptions, and tell me if the page could not be read completely.
```

## Everyday research tasks

Task-first prompts for marketing, e-commerce, work, investing, learning, and creative projects. Each works with any suitable connected provider.

### Research what buyers want and how competitors position a product

Useful for marketers, founders, and e-commerce teams starting a campaign or product brief. Instead of generic marketing listicles, a connected search provider pulls real customer discussions, reviews, and competitor product pages.

```text
Use [my connected search provider] to research [product category, e.g. kids' STEM toys for ages 6-10]: (1) what buyers or parents complain about most in real discussions and recent reviews, (2) 3–5 concrete trends right now, and (3) how 5 leading brands position their products (core promise, target buyer, price tier, and direct product-page links). Prefer firsthand discussions and official brand pages over generic blog roundups, and flag anything you could not verify.
```

### Compare API pricing, credit rates, and limits from live docs

Useful for engineers, product managers, and founders doing competitive API analysis. Marketing pricing pages often hide credit multipliers, per-endpoint unit rates, or rate limits inside deeper billing docs—and those numbers change frequently.

```text
Use [my connected search provider] to compare live API pricing for [API A] and [API B] on [specific workload, e.g. 10,000 standard search + page-extraction calls per month]. Read BOTH each vendor's pricing page AND its billing/credit-rate/rate-limit documentation directly (not third-party blogs). Show: (1) free tier and credit expiry, (2) exact credit or per-call unit rates and any hidden endpoint multipliers, (3) normalized estimated cost for my workload, (4) rate limits (QPS/RPM) and enterprise-gated features, and (5) direct official URLs plus the date retrieved. Flag any rate or limit not stated clearly in live docs.
```

### Find firsthand podcast or interview quotes

Built-in search often returns generic blog listicles for craft questions. Dedicated semantic search—such as [Exa](choosing-providers.md#podcast-transcripts-through-search), which indexes podcast transcripts in Exa Library—pulls verbatim passages directly from practitioner episodes and interviews.

```text
Use [Exa Search / my connected search provider] to find 3–5 firsthand podcast transcripts or practitioner interviews discussing [specific craft problem, e.g. how documentary film editors cut hundreds of hours of archival footage into a story]. Skip generic blog listicles. For each, give the speaker, episode or publication date, direct link, a verbatim quote (with timestamp if available), and the specific method they used. Flag anything you could not verify directly.
```

### Find domain experts or speakers

General web search often hits LinkedIn walls when looking for real practitioners. Structured people search—such as [Exa](choosing-providers.md#exa) (`category:people`) or [Parallel](choosing-providers.md#parallel) People—returns verified public career profiles in one call.

```text
Use [Exa people search / my connected search provider] to find 8 domain experts in [country or city] working on [topic, e.g. UPI and RBI payments compliance] who could serve as podcast guests, speakers, or advisors. For each person, give their current title, company, relevant past roles, and public profile link. Do not guess private email addresses or phone numbers.
```

### Research a public company against a thesis

Brings together filings, earnings releases, and management commentary without blending reported facts and opinions.

```text
Use [my connected search provider] to research [company and ticker] against this thesis: [my thesis]. Compare its latest reported period with the same period a year earlier on revenue, margins, cash flow, and management outlook. Prefer SEC filings and official earnings releases. Label reporting periods, link every source, list evidence both for and against the thesis, and flag missing or incomparable data.
```

### Explain two conflicting numbers in the news

Especially useful when two articles cite different earnings, market-size, or survey figures. Works with source retrieval (Exa, Parallel, Keenable) or a cited reasoning mode ([Perplexity Reason](choosing-providers.md#perplexity)).

```text
Use [my connected search provider] to explain why two recent reports cite different figures for [metric or company and quarter]. Trace both figures back to the original release, filing, or methodology. Give both numbers, their exact definitions, what adjustments explain the gap, and direct links to the primary sources.
```

### Discover prospective B2B accounts

Built for structured company search (such as [Exa](choosing-providers.md#exa)) or broad discovery. Keeps verified facts separate from inferred fit.

```text
Use [my connected search provider] to find 10 businesses in [region or market] that match [customer criteria] for [our product]. For each, link primary evidence of fit, approximate size or funding if available, and one recent dated development. Suggest likely buying roles separately from verified facts, and do not guess private contact details.
```

### Check local places and current hours

Generic web search repeats stale “Top 10” blog roundups that ignore day-of-week closures and kitchen hours. Dedicated local search—such as [Octen Place Search](choosing-providers.md#octen) ($5 free signup balance; structured hours, open/closed status, ratings, review counts, and optional web pages) or [Parallel Places](choosing-providers.md#parallel) (no-account `fast`-mode `places.search` on `mcp.parallel.ai/mcp`; returns hours, ratings, and distance)—gives structured place cards to verify against the venue's official page.

```text
Use [Octen Place Search / Parallel Places / my connected search provider] to find 5 [type of venue, e.g. historic English pubs near Paddington or Chiswick, or quiet specialty coffee shops in Indiranagar] open during [exact day and time window, e.g. Monday 11:00–13:30 or Sunday morning]. Verify day-of-week bar/kitchen hours on each venue's official site, include rating, address, and recent visitor review caveats where available, and list any nearby venues you excluded for being closed or opening too late.
```

### Trace where a photo came from (reverse image search)

Pairs with [Octen Image Search](choosing-providers.md#octen) (`image_url` or `image_data`) when you want to verify an image's original source, date, or context instead of guessing from cropped reposts.

```text
Use Octen Image Search with this image URL [IMAGE URL] to find where this photo originally appeared. Return the earliest credible source pages, publication dates, image dimensions, and surrounding context, and flag if the image is being reused from an unrelated event.
```

### Find official visual references or logos

Pairs well with [Parallel Image Search](choosing-providers.md#parallel) or [Octen Image Search](choosing-providers.md#octen).

```text
Use [Parallel Image Search / Octen Image Search] to find official, high-resolution images of [subject, e.g. Python logo for a slide deck]. Return the direct image link, the source page where it appears, pixel dimensions if available, and note any attribution or usage terms stated on the source page.
```

## Specialist data and deeper research

Use these when ordinary public web search is not enough. Check [Costs and access](costs.md#provider-allowances-and-access) before running paid datasets, batch jobs, or deep research modes.

### Enrich a list of companies consistently

Designed for [Parallel FindAll / Task Group](choosing-providers.md#parallel) or [Exa Agent](choosing-providers.md#exa) when you want the exact same structured columns filled across many rows.

```text
Use [Parallel Task Group / Exa Agent] to research these companies: [list 3–5 companies to test first]. For each company, return the same fields: [e.g. headquarters, pricing model, SOC 2 status, latest major launch with date, and source URL for each field]. Leave a field blank if no primary source confirms it rather than guessing.
```

### Pull partner data (traffic, financials, or prediction markets)

For specialized third-party datasets through [Exa Agent + Connect](choosing-providers.md#exa) (such as Similarweb traffic, Fiber firmographics, Financial Datasets SEC metrics, Baselayer KYB, Particle podcasts, or Polymarket odds). Partner calls add charges on top of Agent usage.

```text
Use Exa Agent with [Similarweb / Fiber / Financial Datasets / Baselayer / Particle / Polymarket] to answer: [my question]. Confirm that the named data source is available before starting, return reporting periods and observation dates for every figure, and keep partner-backed fields separate from general web findings. If the dataset is unavailable, tell me instead of filling fields with web guesses.
```

### Look up a structured registry record

Uses [Parallel's public registry tools](choosing-providers.md#parallel) (`find_verticals` -> `search_vertical`) to query live public registries directly—including **ClinicalTrials.gov**, **PubMed**, **bioRxiv**, **ChEMBL**, and **CMS Medicare** for **free**—instead of relying on second-hand blog posts. *(Requires Parallel’s direct MCP URL `https://mcp.parallel.ai/mcp`, not the 1-click Search/Fetch directory connector.)*

```text
Use Parallel's public registry dataset tools (not web search) to list all active Phase 3 Type 2 diabetes clinical trials currently recruiting in India on ClinicalTrials.gov. Check the matching tool and its price first, give the total count returned by the registry, and list each trial's NCT ID, title, sponsor, start date, and direct clinicaltrials.gov link. If those registry tools are unavailable on this connection, stop and tell me.
```

### Check what the web or a page said before a past date

Built-in search toggles have no historical index. Use **[Keenable's `query_time`](choosing-providers.md#keenable)** (free and keyless over MCP—searches the web index as it stood on a past date) or **[Perplexity Context's `snapshot_as_of`](choosing-providers.md#perplexity)** (paid API org—fetches an archived copy of a specific URL) to verify what a pricing, terms, or help page showed before a quiet edit.

```text
Use Keenable Search with query_time (or Perplexity Context with snapshot_as_of if funded) to compare [URL or page, e.g. Netflix's "Plans and Pricing" help page on help.netflix.com] as indexed on [YYYY-MM-DD, e.g. 2026-06-01] versus today. Quote every sentence, price, or plan feature that differs with each copy's acquired date, and tell me if no pre-cutoff copy is available instead of filling gaps from news articles.
```

### Check original posts or threads on X

Uses an authenticated read-only X connection ([xurl or X MCP](choosing-providers.md#optional-authenticated-x-native-evidence); paid X API).

```text
Use my authenticated X connection (read-only) to find the original posts and clarifying replies about [topic or announcement] between [start date] and [end date]. Include the author handle, timestamp, direct link, and key quote for each post. Keep X-native evidence separate from general web articles.
```

### Search and organize your saved X bookmarks

Uses an authenticated read-only X connection ([xurl or X MCP](choosing-providers.md#optional-authenticated-x-native-evidence); paid X API) to query your own bookmarks—something no web search engine can see.

```text
Use my authenticated X connection (read-only) to retrieve my recent bookmarks related to [topic, e.g. AI search benchmarks or Tokyo restaurants] from the last [timeframe, e.g. 30 days]. Group them by theme with author handle, date, direct post link, and a 1-sentence takeaway for each.
```

### Run a deep multi-source investigation (with a budget check)

For high-effort research runs ([Exa Agent Ultra](choosing-providers.md#when-agent-ultra-is-worth-it), [Parallel Deep Research](choosing-providers.md#parallel), or [Perplexity Research](choosing-providers.md#perplexity)). Always confirm budget controls before starting.

```text
I want a deep multi-source investigation using [Exa Agent Ultra / Parallel Deep Research / Perplexity Research] on: [my research question]. Before starting the run, check whether this connection exposes a spending or effort cap and confirm the expected cost boundary with me (target max: [$X]). Once complete, separate verified primary evidence from provider-generated synthesis and flag remaining gaps.
```

## Calibrated decisions (judgment over evidence)

Normal AI answers sound equally certain whether the live web has solid proof or conflicting crumbs. Calibrated decision tools return calibrated probabilities—or refuse when sources disagree—so shortlists do not drift and policy checks catch hidden exceptions. Ordinary search prompts rarely trigger them because providers wait for explicit probability, choice, or rating questions. Three providers here support them at different stages:

| Provider & tool | Access route | Best fit |
| --- | --- | --- |
| **Parallel (`web_decisions`)** | Standalone on custom MCP `https://mcp.parallel.ai/mcp` (early release: free keyless, `$1/1k` signed in; Parallel recommends naming it explicitly) | Quick no-account judgments (up to 100 yes/no, choice, or rating questions + citations) without setting search filters. |
| **Exa (`web_search_advanced_exa` `decisions`)** | Integrated directly into Search via custom MCP `?tools=web_search_exa,web_fetch_exa,web_search_advanced_exa` (keyless or `&login`; `$0` added to Search) | Filtered Search (domain, date, category, freshness) returning ranked links and up to 100 calibrated answers in one call. |
| **Perplexity (`perplexity_context` `criteria`)** | Integrated into known-URL Fetch on `https://api.perplexity.ai/mcp` (funded API org; Decisions input tokens on top of per-URL fee) | 1–5 yes/no probability checks over 1–50 specific URLs you already hold, without running web search. |

**Access note:** Keyless and 1-click directory connectors omit calibrated decisions and Exa's advanced filters (signed-in Exa connections also list billable Agent tools by default)—connect the custom MCP URL above ([Level 1 vs. Level 2 setup & 10-second check](connecting-providers.md#choose-an-access-route); works on Claude Free—one custom connector—and MCP apps; paid plans on ChatGPT web).

**What this looks like in practice (8 December 2026 live checks):**
- **Hidden-catch travel check (UK ETA & EU ETIAS — `Parallel web_decisions`, 788 ms, free keyless / `$1/1k` signed in):** Returned 10 official `gov.uk` and travel citations, caught the live **£20** UK ETA fee (`1.00`, verified on `gov.uk/eta`), confirmed UK ETA required (`0.90`) and airside transit exempt (`0.90`), and scored EU ETIAS as not live (`0.18`)—whereas a retrieval-only search returned 23.2 KB of snippets led by an undated `europa.eu` page saying ETIAS was *"starting from the last quarter of this year."* *(An Exa Decisions run on the same question scored the same direction: UK ETA `1.00`, £20+ `0.88`, ETIAS `0.18`, source completeness `1.96 / 3`.)*
- **4-tool open-source shortlist (`Exa web_search_advanced_exa` `decisions`, `$0.028` across 32 pages):** Screening Playwright, Crawl4AI, Lightpanda, and PhantomJS on identical maintenance, license, and maturity checks passed Playwright (`1.00 / 1.00 / 2.82`) and Crawl4AI (`1.00 / 1.00 / 2.00`) while auto-rejecting Lightpanda (`0.00` AGPL-3.0) and PhantomJS (`0.00` archived).

You do not need JSON, code syntax, or numeric formulas—your assistant translates plain English behind the scenes. Three simple ingredients are enough:

1. **Name the subject clearly (ideally with its website)** so lookalikes do not blur the answer.
2. **Ask closed questions** (yes/no probabilities, a pick among clear options, or a 0-to-3 rating, plus a quick check on whether the sources covered every point)—not open-ended summaries.
3. **Say how cautious to be in normal words** (*"only recommend strong, high-confidence matches, rule out clear fails, and flag anything uncertain so we can double-check it"*—only add a number like 85%+ if you want a strict cutoff).

**Without the skill:** Keep the bracketed tool name below so your assistant does not fall back to ordinary search. **With `multi-provider-research` (`v0.12.13`):** Omit the tool name and describe the shortlist or policy check in plain English—the skill picks the right connected decision tool automatically.

### Screen a shortlist with probability thresholds

Pairs with **[Exa Decisions](choosing-providers.md#exa)** (when you want domain/date filters plus ranked links alongside the scores) or **[Parallel `web_decisions`](choosing-providers.md#parallel)** (no-account standalone screening on `mcp.parallel.ai/mcp`). Prevents chat models from drifting between item #1 and item #8.

```text
Use [Exa Decisions / Parallel Decisions] to compare these options: [list 4–6 tools, startups, or vendors with their websites]. For each one, tell me:
1. How likely it is that [yes/no requirement, e.g. the project is actively maintained in 2026].
2. How likely it is that [second yes/no requirement, e.g. it uses a commercial-friendly license like MIT, Apache, or BSD rather than AGPL/GPL].
3. A 0-to-3 rating on [quality check, e.g. production maturity, from 0 = abandoned to 3 = widely adopted standard].
4. How completely the sources actually answered all three points (0 to 3).

Only recommend strong, high-confidence matches, rule out clear fails, and flag anything uncertain or incomplete for a targeted follow-up search. Return a compact comparison table with probabilities and top source links.
```

### Check a fast-changing policy or rule for hidden catches

Pairs with **[Exa Decisions](choosing-providers.md#exa)** or **[Parallel `web_decisions`](choosing-providers.md#parallel)** for travel/visa rules, fee hikes, warranties, or software license changes where old blog posts contradict official notices. *(Already holding the exact official URLs with **[Perplexity Context](choosing-providers.md#perplexity)**? Phrase all checks as 1–5 yes/no questions—Perplexity `criteria` scores yes/no checks only.)*

```text
Use [Exa Decisions / Parallel Decisions] to check the current [month/year] rules for [policy or rule, e.g. UK ETA and EU ETIAS entry requirements for a US tourist visiting London and Paris]. Give me probabilities on these questions strictly as of today:
1. Is [Requirement A] currently enforced today? (yes/no)
2. Which official fee tier applies right now: [Option A, Option B, Option C, or Free]?
3. Does [Exception X] still apply? (yes/no)
4. How clearly do current official sources answer all three points without conflicting dates? (0 to 3)

Treat anything uncertain or conflicting as unsettled, run one targeted follow-up on official government or vendor pages for the unsettled points only, and link every primary source.
```
## Using the optional routing skill

If you installed the optional **[multi-provider-research](https://github.com/goolamabbas/multi-provider-research)** skill in any app or agent that supports skills, keep your prompts short—the skill already supplies the routing and verification rules.

### Everyday skill prompt

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]
```

### Combine two providers for distinct jobs

Name each provider's role cleanly instead of repeating routing rules.

```text
Use the multi-provider-research skill.

Research question: [YOUR QUESTION]

Give each connected provider a distinct role:
- Use [Provider A, e.g. Exa] for [e.g. primary company records and official announcements].
- Use [Provider B, e.g. authenticated X] for [e.g. direct reactions from developers and founders].
Keep both lanes separate and summarize what each contributed.
```

## Optional strict and audit controls

Most everyday users can skip this section. Use these short add-on clauses when you need strict tool isolation, repeatable evaluations, or assistant-only reasoning.

### Before copying a prompt

Two quick reminders before sending a prompt to any external provider:

- **Privacy:** The search provider receives the search terms and any URLs your assistant sends. Use public descriptions rather than private client names or secret URLs.
- **Billing:** Ordinary Search and Fetch calls are free or cost fractions of a cent. Delegated agent runs, batch enrichments, and Connect partner datasets cost more—check [Costs and access](costs.md#provider-allowances-and-access) first.

### Native-only search (skip connected providers)

Handy when you want to test your assistant's built-in web search alone without disabling connectors in settings.

```text
Use only this assistant's built-in web search. Do not call any connected apps, plugins, MCP servers, or external search providers (such as Exa, Parallel, Keenable, Octen, or Perplexity). At the end of your reply, state which search tool you used.
```

### Keep all reasoning in your own assistant

<span id="model-boundary"></span>
Add this clause when you want connected providers to retrieve raw source content only and have your chosen model perform all analysis.

```text
Use external providers only to search and retrieve source content. Do not call provider-generated answer, reasoning, research, or agent endpoints, and disable default generated cards, storylines, or fetch summaries where supported. Have the model selected in this app write all analysis from the retrieved sources.
```

### Strict provider, fallback, and audit clauses

Append whichever line your evaluation or audit requires:

```text
Use only [Provider] for this task. If it is unavailable or lacks a required control, report the gap and stop rather than substituting another provider or built-in search.

At the end of the answer, include a brief provenance note listing the exact tools called, date or domain filters applied, any failed reads, and what remains unverified.
```
