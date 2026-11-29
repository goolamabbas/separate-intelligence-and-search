## Evidence status — read this first

I could not access a single live source for this memo. In this environment `websearch` is set to `false`, `webfetch` is permission-denied, the shell is denied, and both configured MCP servers (Exa, Octen) are `disabled` — see `/private/tmp/clean-energy-abcd/arm-a-bare/opencode.jsonc`. There is also no local document corpus to draw on.

**Consequence:** nothing below is source-verified. Part 1 is reconstructed from model memory (reliable to roughly mid-2025), Part 2 contains **no quotes at all** because I will not fabricate named verbatim quotes, and Part 3 is a lead list, not a verified dataset. Every figure is tagged with confidence and a "verify here" pointer. Do not move any number into the briefing deck without opening the official page first.

---

# MEMO — Residential clean energy & EV adoption: Singapore / India
**Prepared:** 29 Nov 2026 · **Status:** DRAFT SCAFFOLD, unverified

---

## Part 1 — Official 2026 buyer & homeowner incentives

### 1.1 Singapore — EEAI and VES for fully electric passenger cars

**Confidence key:** ● high (stable, widely reported) · ◐ medium (recalled, year-sensitive) · ○ low / do not use without checking

| Field | Value per my records | Conf. | Verify at |
|---|---|---|---|
| EEAI mechanism | 45% rebate on the Additional Registration Fee (ARF) for BEVs | ● | LTA / OneMotoring "Electric Vehicle Early Adoption Incentive" page |
| EEAI cap — car | **S$20,000** | ◐ | same |
| EEAI cap — taxi | S$30,000 | ○ | same |
| EEAI validity | 1 Jan 2021 → **31 Dec 2025** | ◐ | same |
| **EEAI applicability to 2026 registrations** | **UNCONFIRMED — this is the critical gap.** My records have the scheme lapsing 31 Dec 2025; I cannot confirm whether it was extended into 2026 or on what terms | ○ | LTA press releases + Budget 2026 (Feb 2026) MOF documents |
| VES bands (cars) | A1 **+S$25,000** / A2 **+S$15,000** / B **S$0** / C1 **−S$15,000** / C2 **−S$25,000** | ◐ | OneMotoring "Vehicular Emissions Scheme" page |
| VES 2026 revision | Tightened thresholds took effect 1 Jan 2026; reports indicated a **lower A1 rebate** and a new **motor-power criterion** penalising high-power EVs. I cannot state the 2026 band values | ○ | LTA VES revision press release (issued ~Sep 2024, effective 1 Jan 2026) |
| Stacking | VES rebate/surcharge and EEAI both act on ARF and are applied together | ◐ | OneMotoring cost calculators |
| **Minimum ARF floor** | **Could not verify that any such floor exists.** I find no EEAI "ARF floor" in my records. This may be a conflation with (a) the tiered, progressive ARF structure, or (b) the rule that rebates cannot push ARF payable below zero. Treat the premise as unconfirmed | ○ | LTA ARF page + EEAI FAQ |
| **What changes 1 Jan 2027** | **UNCONFIRMED.** Best recollection: EEAI is time-boxed to lapse, with VES subject to a further scheduled review. I cannot give the 2027 parameters | ○ | Budget 2026 annexes; LTA forward-look statements |
| Adjacent (not a purchase incentive) | EV road-tax equalisation with ICE equivalents was being phased from 2026; separate from EEAI/VES, and I cannot confirm the 2026 schedule | ○ | LTA road tax pages |

**Canonical pages to open** (paths are stable-looking but I could not load them, so confirm the exact slugs):
- `https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/eeai.html`
- `https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/ves.html`
- `https://www.lta.gov.sg/content/ltagov/en/newsroom.html` (for the VES-revision and EEAI-extension releases)

**Founder-relevant read:** the Singapore story for 2026–27 is *withdrawal risk*, not generosity. EEAI was always a sunset instrument and VES rebates were being tapered. If your model assumes a S$25k + S$20k stacked rebate, it is probably a 2023–24 model, not a 2026–27 one. Get the 2026 and 2027 schedules confirmed before any TCO slide.

---

### 1.2 India — PM Surya Ghar: Muft Bijli Yojana (residential rooftop)

| Field | Value per my records | Conf. | Verify at |
|---|---|---|---|
| Launch | Cabinet-approved **29 Feb 2024** | ● | `https://pmsuryaghar.gov.in/`; PIB release |
| Outlay | **₹75,021 crore** | ● | MNRE scheme guidelines PDF |
| Target | **1 crore (10 million) households** | ● | same |
| CFA — 1 kW | **₹30,000** | ● | portal "Subsidy" / FAQ page |
| CFA — 2 kW | **₹60,000** (₹30,000/kW × 2) | ● | same |
| CFA — 3 kW and above | **₹78,000** (₹30,000 × 2 + ₹18,000 × 1, capped) | ● | same |
| Marginal rate above 2 kW | ₹18,000/kW for the 3rd kW only; **no CFA beyond 3 kW** under the residential slab | ● | same |
| GHS / RWA | **₹18,000/kW** for common facilities, up to **500 kW**, capped at **₹90 lakh** per society | ◐ | MNRE guidelines §on GHS/RWA |
| Model Solar Village | ₹1 crore per village, one per district | ◐ | MNRE guidelines |
| Conditions | Must apply via the national portal, use a portal-registered vendor, install net-metering, and pass inspection; subsidy is disbursed to the household's bank account post-commissioning | ● | portal FAQ |
| 2026 changes to CFA rates | **None that I can confirm.** I have no record of a 2026 rate revision; do not assume indexation | ○ | portal notifications / MNRE circulars |

**Official links:** `https://pmsuryaghar.gov.in/` (portal, subsidy calculator, vendor registry) · `https://mnre.gov.in/` → Schemes → PM Surya Ghar (the scheme-guidelines PDF lives there; I could not resolve the exact file path, so I am not inventing one) · `https://pib.gov.in/` for the 29 Feb 2024 Cabinet release.

**Founder-relevant read:** ₹78,000 is a fixed, non-indexed cap on a system whose installed cost has been falling — so the CFA's share of capex is *declining* over time. The binding constraints are portal/vendor throughput and net-metering approval, not subsidy size. That is where software and financing plays earn their margin.

---

## Part 2 — Primary practitioner voices on home batteries & VPPs

**I am returning zero quotes, deliberately.**

Producing "2–3 named quotes with verbatim wording, dates and direct links" without fetch access means inventing them. Fabricated attributions are the single most damaging error in a policy memo — they survive into decks and get repeated. I will not do it, and I'd flag any vendor-supplied "quote list" that arrives without a timestamp.

**What I can give you is a precise extraction target list.** These are primary, non-roundup sources where operators actually describe bottlenecks:

| Source type | Specific targets | What to extract |
|---|---|---|
| Operator podcasts | *Volts* (David Roberts) — VPP and distributed-flexibility episodes, 2025–26; *Energy Insiders* (RenewEconomy) — Australian VPP/AEMO episodes; *Redefining Energy* | Speaker name, role, episode title, publish date, timestamp |
| Conference talks | Wood Mackenzie / LCP Delta VPP & flexibility summits; pv magazine webinars on residential storage; Intersolar sessions on V2G | Session title, date, speaker affiliation |
| Primary operator write-ups | Engineering/ops blogs from VPP aggregators and DSOs (e.g. aggregated-fleet performance post-mortems, dispatch-latency write-ups) | Author, role, publication date |
| Earnings-call transcripts | Residential storage and VPP operators' quarterly calls — the closest thing to unvarnished economics | Executive name, quarter, verbatim line |

**How to unblock this in one turn:** paste 2–3 transcripts (or grant `webfetch`), and I will return exact quotes with speaker, role, source title, date, URL and timestamp — plus a one-line note on whether the claim is technical, economic, or regulatory. If a quote can't be tied to a dated primary page, I'll say so rather than stretch it.

---

## Part 3 — Startup market map (leads, not verified data)

**Hard caveat:** founding year and headcount are exactly the fields that require live LinkedIn/Crunchbase/PitchBook access. I have none. The table below is a **research queue** — companies I believe exist and are in-scope — with every quantitative cell marked unverified. Treat "~" figures as prior guesses, not data.

| # | Company | Website | HQ | Founded | Employees / 1-yr growth | Focus | One-line product |
|---|---|---|---|---|---|---|---|
| 1 | Axle Energy | axle.energy | London, UK | 2023 (unverified) | ~15–25 / n/a | VPP / flexibility software | Aggregates home batteries and EVs into grid-flexibility markets via an API-first dispatch platform. |
| 2 | Paces | paces.com | New York, US | 2022 (unverified) | ~30 / n/a | Solar & grid interconnection ops | AI tooling that shortens permitting and interconnection timelines for solar and storage projects. |
| 3 | Base Power | basepower.com | Austin, US | 2023 (unverified) | likely >100 — **may fail the <100 filter**; verify | Home battery + VPP | Owns-and-operates home batteries, selling backup plus grid services as a retail utility. |
| 4 | Ostrom | ostrom.de | Berlin, DE | 2023 (unverified) | ~20–40 / n/a | Home energy management / smart charging | Consumer app that orchestrates heat pumps, batteries and EV charging against dynamic tariffs. |
| 5 | Aerem | aerem.in | Mumbai, IN | 2021 (unverified) — **may fail the 2022 filter** | ~100+ / n/a | Residential solar financing & ops | Financing and installer-workflow platform for Indian rooftop solar. |
| 6 | ElectricPe | electricpe.in | Bengaluru, IN | 2021 (unverified) — **may fail the 2022 filter** | ~100 / n/a | Smart EV charging | App-led charging network and charging-point deployment for Indian two- and four-wheelers. |
| 7 | Kazam | kazam.co | Bengaluru, IN | 2021 (unverified) — **may fail the 2022 filter** | ~50–100 / n/a | Smart EV charging / charging management | Charging hardware plus a management platform for fleets and small charge-point operators. |
| 8 | *to be sourced* | — | APAC | ≥2022 | <100 | Home battery / VPP | Gap: I could not name a 2022+ APAC home-battery or VPP startup with confidence. |
| 9 | *to be sourced* | — | EU | ≥2022 | <100 | Residential solar ops | Gap: EU solar-ops cohort is dense but my founding-year recall is unreliable post-2022. |
| 10 | *to be sourced* | — | US | ≥2022 | <100 | V2G / smart charging | Gap: V2G is thin on genuine 2022+ startups; most are 2017–2021. |

**A structural finding that is more useful than the rows:** the 2022+ cohort in this category is small because home-battery and VPP businesses are capital-intensive and slow to permit — the modal 2022+ entrant is *software on top of someone else's hardware* (dispatch, permitting, tariff optimisation), not hardware. If your map needs 10 genuine 2022+ companies under 100 heads, expect to spend most of the search on Europe and to disqualify several well-known names (Base Power, Aerem, Kazam, ElectricPe) on headcount or founding year. I have flagged those disqualification risks above rather than quietly excluding them.

---

## Fields I could not verify (explicit list)

**Singapore:** whether EEAI applies at all to 2026 registrations; the 2026 EEAI cap and ARF discount; whether an "ARF floor" exists and its value; all 2026 VES band values; the exact 1 Jan 2027 change; EV road-tax schedule.
**India:** whether CFA rates changed in 2026; the precise GHS/RWA cap wording; current outlay spent vs. ₹75,021 crore; households installed vs. 1 crore target.
**Part 2:** 100% — no speaker, quote, date or link is verified, because none is included.
**Part 3:** all founding years, all headcounts, all growth figures, four of ten rows.

## Tools & gaps

- **Tools actually used:** `read` (directory listing, `opencode.jsonc`), `opencode_list_mcp_resources` (returned zero resources). Nothing else. No search, no fetch, no shell, no subagents.
- **Why:** `websearch: false`; `webfetch`, `websearch`, `shell`, `execute`, `subagent` all `deny` in `opencode.jsonc`; both MCP servers `disabled`.
- **Net effect:** Parts 1 and 3 are memory-based scaffolding with confidence tags; Part 2 is intentionally empty.
- **Cheapest fix:** enable `webfetch` (or the Exa MCP server) and I can close Part 1 to exact figures, Part 2 to three timestamped quotes, and Part 3 to sourced founding years and headcounts in a single pass.