I'll start by researching the official policy sources, then find practitioner voices, then build the startup map.# Research memo — Residential clean energy & EV incentives: Singapore and India

**Prepared:** 9 December 2026 · **Data cut-off:** 8 December 2026 · **Audience:** founder/principal + policy team

**Evidence convention:** **[V]** = verified against an official/primary source (gov.sg, .gov.in, PIB, Sansad, company filing, or verbatim transcript). **[E]** = third-party estimate (startup databases, LinkedIn-derived counts). **[R]** = reported by trade press, primary document not read directly.

---

## Bottom line (three things that change decisions)

1. **Singapore's 2026 EV window is worth up to S$30,000 off ARF, and it closes on 31 Dec 2026.** On 1 Jan 2027 the EEAI disappears entirely and the headline maximum falls to S$20,000 — a S$10,000 step-up in ARF payable for a Band A car with ARF ≥ S$30,000. Any 2026 registration decision is a timing decision.
2. **India's PM Surya Ghar CFA is flat-topped at 3 kW.** ₹78,000 is the ceiling for a household (₹85,800 in special-category states); the marginal 4th kW earns nothing. The RWA route (₹18,000/kWp to 500 kWp) is where the remaining volume is, and it is capacity-tested against 3 kWp × participating households.
3. **The binding constraint in home batteries/VPPs is not cell chemistry — it is deployment labour, dispatch latency and data fidelity, and market fragmentation.** All three named operators below say the same thing from different seats.

---

# Part 1 — Official 2026 buyer & homeowner incentives

## 1. Singapore — EEAI and VES for fully electric passenger cars registered in 2026

### 1.1 The 2026 rules, and what changes on 1 January 2027

| Instrument | Cars registered 1 Jan – 31 Dec 2026 | Cars registered 1 Jan – 31 Dec 2027 |
|---|---|---|
| **EEAI** (EV Early Adoption Incentive) | **45% rebate off ARF, capped at S$7,500** [V] | **Ceases** from 1 Jan 2027 [V] |
| **VES Band A** (cleanest; BEVs) | **–S$22,500** | –S$20,000 |
| **VES Band B** | S$0 | S$0 |
| **VES C1 / C2 / C3** (surcharges) | **+S$7,500 / +S$22,500 / +S$35,000** | **+S$15,000 / +S$30,000 / +S$45,000** |
| **Combined maximum ARF offset** | **S$30,000** (7,500 + 22,500) | **S$20,000** |
| **Minimum ARF floor, fully electric cars** | **S$0** | **S$0, maintained to 31 Dec 2027** |
| **Statutory validity** | VES: 1 Jan 2026 – 31 Dec 2027 · EEAI: 1 Jan 2021 – 31 Dec 2026 | VES expires 31 Dec 2027 |

**Band A thresholds (unchanged pollutant limits, new naming):** CO₂ ≤ 90 g/km **and** HC = 0, CO = 0, NOx = 0, PM = 0. The worst-performing pollutant determines the band. From 2026 **only EVs receive VES rebates** — hybrids fall to Band B (S$0) and no longer receive a rebate. [V]

**Mechanics that founders/lenders keep getting wrong:**
- EEAI is a **rebate against ARF, not a cash payment**. It cannot produce a refund; unused rebate is lost. A car with ARF of S$25,000 gets S$25,000 of offset (S$0 ARF), not S$30,000.
- Worked example, Band A BEV with ARF S$40,000:
 - 2026: min(45% × 40,000 = 18,000, 7,500) = **7,500 EEAI** + 22,500 VES = **S$30,000 offset → S$10,000 ARF payable**.
 - 2027: 20,000 VES only → **S$20,000 ARF payable**. The buyer's step-up is exactly S$10,000. [V/arithmetic]
- The **liability date is the registration date**, not order, deposit or COE award date. A car booked in December but registered in January gets 2027 treatment.

**Sources (all accessed 9 Dec 2026):**
- LTA, *Transitioning to EVs* (last updated 17 Sep 2026): https://www.lta.gov.sg/content/ltagov/en/industry_innovations/technologies/electric_vehicles/transitioning_to_evs.html [V]
- LTA/NEA joint news release, **8 Sep 2025**: https://www.lta.gov.sg/content/ltagov/en/newsroom/2025/9/news-releases/extension_of_ves_and_eeai_to_support_vehicle_electrification.html [V]
- LTA circular to dealers **VRL/16/2025, 8 Sep 2025** (Table 1 and Table 2 give the full band/surcharge schedule): https://onemotoring.lta.gov.sg/content/dam/onemotoring/pdf/Circulars%20to%20ESAs/2025/VRL_16_2025.pdf [V]
- OneMotoring, *Vehicle Tax Structure* (EEAI cap history; S$0 minimum ARF for BEVs 2022–2027; VES band tables 2026–27): https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/tax-structure.html [V]
- MOT written reply, **22 Sep 2025** (EEAI ceases 1 Jan 2027; VES extended to end-2027): https://www.mot.gov.sg/news-resources/newsroom/written-reply-to-parliamentary-question-on-adjustments-to-vehicular-emissions-scheme-and-ev-early-adoption-incentive-beyond-2027/ [V]

### 1.2 The 2026 change nobody prices in: PARF was cut in February 2026

Not an "incentive", but it moves total cost of ownership more than the EEAI taper for many buyers: **Budget 2026 cut the PARF rebate by 45 percentage points and halved the cap from S$60,000 to S$30,000**, for cars registered with COEs from the second February 2026 bidding exercise (on/after 13 Feb 2026 for COE-exempt vehicles). The ≤5-year tier fell from **75% to 30% of ARF paid**. [V]

Implication: a 2026 BEV's *residual* is structurally weaker than a 2025 car's; leasing/balloon structures and fleet TCO models built on the old 75%/S$60,000 schedule are now wrong.

Source: LTA, *Revision of PARF Rebate Schedule and Cap*, **12 Feb 2026**: https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/2/news-releases/revision-parf-rebate-schedule-cap.html [V]

### 1.3 Related 2026 homeowner-adjacent item (Singapore)

The **EV Common Charger Grant (ECCG)** — co-funding chargers at non-landed private residences (condos) — runs **29 Jul 2021 to 31 Dec 2026**, capped at S$4,000 for the first 2,000 chargers and S$3,000 for the next 1,500 (3,500 total). This is the only Singapore scheme in the current set that touches the residential-built-environment charging stack, and it **also expires 31 Dec 2026**. [V] Source: same LTA *Transitioning to EVs* page.

> Singapore has **no direct consumer capital subsidy for home batteries or rooftop solar** in the official incentive set reviewed. For a home-battery/VPP founder, Singapore is an EV-and-charger policy market, not a storage-subsidy market. (Analysis, not an official statement.)

---

## 2. India — PM Surya Ghar: Muft Bijli Yojana (residential rooftop solar, 2026)

### 2.1 Central Financial Assistance (CFA) by tier

CFA is a percentage of an MNRE **benchmark cost**, not of the customer's quote. Benchmark: **₹50,000/kW for the first 2 kW**, **₹45,000/kW for the third kW** (special-category: ₹55,000 and ₹49,500). CFA = 60% of benchmark for the first 2 kW, 40% for the third. [V]

| System size | Central CFA — general states | Central CFA — special-category states/UTs* |
|---|---|---|
| **1 kW** | **₹30,000** | ₹33,000 |
| **2 kW** | **₹60,000** | ₹66,000 |
| **3 kW** | **₹78,000** | ₹85,800 |
| **Above 3 kW** | **₹78,000 (hard cap; no CFA on capacity beyond 3 kWp)** | ₹85,800 |
| **GHS / RWA (common facilities, incl. EV charging)** | **₹18,000/kWp, up to 500 kWp** | ₹19,800/kWp |

\* Uttarakhand, Himachal Pradesh, J&K, Ladakh, North-Eastern states incl. Sikkim, A&N Islands, Lakshadweep.

**Two RWA rules that decide project economics:**
- The 500 kWp ceiling is **@3 kWp per house** and is **inclusive of individual rooftop plants already installed by residents** in that society. Eligible capacity = **lower of (3 kWp × participating households)** and (installed common-area capacity). MNRE's own worked example: a 100 kW common system with 20 households gets CFA on only 60 kW → ₹10,80,000; with 50 households it gets the full 100 kW → ₹18,00,000. [V]
- The RWA connection must be **dedicated to common facilities** and must not resupply flats; a separate common-area DISCOM connection is mandatory. [V]

### 2.2 Scheme parameters

| Parameter | Value |
|---|---|
| Total outlay | **₹75,021 crore** [V] |
| Target | **1 crore (10 million) households**, 300 free units/month; **30 GW** residential rooftop by FY2026-27 [V] |
| Implementation period | **to 31 March 2027** (launched 13 Feb 2024; Cabinet approval 29 Feb 2024) [V] |
| Outlay split | CFA to consumers ₹65,700 cr; DISCOM incentives ₹4,950 cr; model solar villages ₹800 cr; local bodies ₹1,000 cr; payment security ₹100 cr; innovative projects ₹500 cr; capacity building/awareness/service charge ₹657 cr each [V] |
| Mode | **Capex only** in these guidelines — RESCO and utility-led aggregation (ULA) models are excluded and governed separately [V] |
| Consumer finance | Collateral-free loans, **repo + 50 bps ≈ 5.75% p.a., 10-year tenure** (as stated in Parliament, Jul 2026) [V] |
| Application route | National Portal **pmsuryaghar.gov.in**; 1 crore active-application cap [V] |

### 2.3 Where the scheme actually is (useful for a 2026 briefing)

- **Official:** 50.06 lakh households and 14.8 GW commissioned as of **4 Aug 2026**; ₹28,024 crore subsidy DBT'd; ~19 lakh households with zero bills; 1 lakh households added every ~6 days. [V] — PIB: https://www.pib.gov.in/PressReleasePage.aspx?PRID=2294208
- **Reported (not yet seen in a PIB release):** ~70.2 lakh households / 20.58 GW / ₹38,845 crore disbursed as of **November 2026**. [R] — The Hindu BusinessLine, 8 Dec 2026: https://www.thehindubusinessline.com/economy/residential-rooftop-solar-capacity-crosses-20-gw-led-by-ap-up-maharashtra/article71790814.ece

### 2.4 Official links

| Document | URL |
|---|---|
| PMO, Cabinet approval, **29 Feb 2024** (outlay, ₹30k/₹60k/₹78k) | https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-surya-ghar-muft-bijli-yojana-for-installing-rooftop-solar-in-one-crore-households/ |
| **MNRE CFA guidelines (PDF)** — clause 5, benchmark cost, RWA maths, examples | https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf |
| MNRE notice page for the CFA component guidelines | https://mnre.gov.in/notice/operational-guidelines-for-implementation-of-the-component-central-financial-assISTANCE-to-residential-consumers-of-pm-surya-ghar-muft-bijli-yojana |
| **Lok Sabha USQ 6114, answered 1 Apr 2026** — CFA table incl. special category and RWA | https://sansad.in/getFile/lsapps/loksabhaquestions/annex/187/AU6114_ilikFt.pdf |
| **Lok Sabha USQ 580, answered 22 Jul 2026** — outlay, 1 crore target, Delhi CFA | https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU580_5TGlZa.pdf |
| Delhi Govt solar portal (state .gov.in restatement of central CFA + RWA) | https://solar.delhi.gov.in/page/central-subsidy |
| National Portal (human access) | https://pmsuryaghar.gov.in |

**Policy risk to flag:** MNRE has amended the CFA guidelines at least twice since launch (OM 7 Jul 2025; OM 31 Aug 2026 on Phase-II claim cut-off). **CFA rates themselves have not changed** since 13 Feb 2024 as of the sources reviewed, and the scheme is officially scheduled to end **31 Mar 2027** — there is no verified extension. [V/R]

---

# Part 2 — Primary practitioner voices: the real bottleneck

All three are **verbatim transcript quotes** from named operators, 2025–2026. Full text (not AI summaries) is on the publisher's own page.

### 1. "We just haven't really solved the deployment."

> **"We just haven't really solved the deployment. We haven't solved the how do we get this into homes quickly problem."**
>
> **"…most of the cost, like over 50% of the cost of a whole home battery system is not the hardware."**

**Speaker:** Cole Ashman — Founder & CEO, Pila Energy (ex-Tesla Powerwall, ex-SPAN)
**Source:** *Do small residential batteries make sense?* — Volts (David Roberts), **23 September 2026**
**Link:** https://www.volts.wtf/p/do-small-residential-batteries-make-sense

**Bottleneck named:** **soft cost and deployment friction** — permitting, electricians, truck rolls, customer acquisition. Ashman's framing is that the industry optimised the cell for a decade and left the installation model untouched, which caps whole-home battery penetration below ~1% of US homes. This is the cleanest statement of why plug-in/modular architectures and installer-software plays are being funded.

---

### 2. "Do they get it done in one minute or do they get it done in 15 minutes?"

> **"…when I push the button and I tell one of our DER partners to dispatch 200,000 devices, do they get it done in one minute or do they get it done in 15 minutes? If they're not getting it done in one minute, it's probably because they never really had a reason to in the past."**
>
> **"We can't provide 2- to 6-second telemetry to provide a true real-time view of what is going on with every level of the resource."**

**Speaker:** Seth Frader-Thompson — Founder & CEO, EnergyHub (2.5M devices, ~3.5 GW under management)
**Source:** *Let's dig a little deeper into virtual power plants (VPPs)* — Volts, **21 January 2026**
**Link:** https://www.volts.wtf/p/lets-dig-a-little-deeper-into-virtual (active transcript: https://transcripts.volts.wtf/let-s-dig-a-little-deeper-into-virtual-power-plants-vpps)

**Bottleneck named:** **dispatch latency and telemetry fidelity at the device-partner layer** — plus what he calls "software cruft" (e.g. a 2015 design decision that caps devices at 100 groups when a utility needs 5,000). His point is that Level 3+ VPPs fail not on optimisation algorithms but on unglamorous data-pipeline work across OEMs. Directly relevant to anyone building a VPP stack on third-party hardware APIs.

---

### 3. "It is a muddled ecosystem of lots of different players."

> **"…one of the reasons why VPPs and flexibility struggle to scale is it is a muddled ecosystem of lots of different players."**
>
> **"…each one of them is taking a little piece. That destroys a lot of the value of flexibility from a cost-effectiveness perspective for utility and a consumer perspective."**

**Speaker:** Nick Chaset — CEO, Octopus Energy US (ex-CEO of a California CCA)
**Source:** *Octopus extends its tentacles into America* — Volts, **7 November 2025**
**Link:** https://www.volts.wtf/p/octopus-extends-its-tentacles-into

**Bottleneck named:** **value-chain fragmentation** — thermostat app, EV app, battery app, tariff app, aggregator, DERMS, each taking a clip. His counter-datapoint is useful for benchmarking: Octopus built a **3.5 GW / 350,000-EV VPP in the UK in two years** because it already owned the retail customer relationship. The moat is customer ownership, not software.

---

# Part 3 — Structured startup market map (10 companies, founded 2022+, <100 staff)

Screening: founded ≥2022, **<100 employees**, and a product that is software or hardware for home batteries, VPPs, smart EV charging, or residential solar financing/operations. Prioritised Europe and Asia-Pacific; no US home-battery hardware unicorn qualifies on headcount (Base Power, founded 2023, is now ~500–700 staff and was screened out).

| # | Company / site | HQ | Founded | Employees (1-yr growth) | Focus | One-sentence product | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | **Axle Energy** — axle.energy | London, UK | 2023 | **44** (+92% YoY) [E] | VPP / flexibility software | A single API that connects EV chargers, batteries and heat pumps to wholesale, balancing and capacity markets so OEMs and suppliers can run VPPs without building market integrations. | S1 |
| 2 | **Haven Energy** — havenenergy.com | Los Angeles, CA (some databases list Austin, TX) | 2022 | **48** (+34% YoY) [E] | Home battery + VPP | End-to-end home battery sales/permitting/installation platform for existing-solar homes, aggregating installed systems into utility and CCA VPP programmes. | S2 |
| 3 | **Beebop.ai** — beebop.ai | Antwerp, Belgium | 2023 | **27–31** (+32% YoY) [E] | VPP orchestration software | Grid-orchestration middleware that turns residential batteries, PV, EVs and heat pumps into dispatchable, market-tradable VPP capacity for utilities and OEMs. | S3 |
| 4 | **Powernaut** — powernaut.io | Ghent, Belgium | Jan 2024 | **16–20** (statutory 5.7 FTE FY2025) [E] | VPP orchestration software | An "open VPP" workspace that forecasts, optimises and settles pooled residential/C&I assets across day-ahead, intraday, imbalance and ancillary markets. | S4 |
| 5 | **MarkeDroid** — markedroid.com | Tallinn, Estonia | 2023 | **29** (+72% YoY) [E] | Home energy orchestration / VPP | Hardware-agnostic orchestration layer plus installer tooling that trades a household's battery and flexible load against real-time prices and grid signals. | S5 |
| 6 | **Pila Energy** — pilaenergy.com | San Francisco, CA | 2024 | **16–21** (+33% YoY) [E] | Home battery hardware (plug-in) | 1.6 kWh plug-in battery-plus-compute nodes that mesh into a per-appliance backup and VPP-ready home energy system with no electrician or permit. | S6 |
| 7 | **Sunollo** — sunollo.com | Singapore | Jul 2023 (ACRA) | **11** (+33% YoY) [E] | Residential solar + storage + EV charging | Premium landed-home solar, battery and EV-charging systems sold as a S$0-upfront subscription from ~S$99/month with a written savings guarantee. | S7 |
| 8 | **Helios** — joinhelios.com | Singapore (ops in Manila) | Mar 2023 | **29** (+68% YoY) [E] | Residential solar operations | Consumer-facing residential solar sales and installation platform built to compress the quote-to-roof cycle for Southeast Asian households. | S8 |
| 9 | **Synergi** — synergi.fi | Helsinki, Finland | Sep 2022 | **14–20** (−22% YoY) [E] | VPP / flexibility software | Cloud-to-cloud aggregation of household EVs, heat pumps, solar and batteries into VPP capacity for utilities and DSOs; first residential aggregator qualified in Finland's mFRR market. | S9 |
| 10 | **Solfin** — solfin.co.in | Gurugram, India | 2022 | **97** (+288% YoY) [E] — **borderline, see note** | Residential solar financing | Digital lending platform for residential and C&I rooftop solar with 24-hour approvals/disbursal and EPC-partner integration. | S10 |

**Sources for table (all accessed 9 Dec 2026)**
- **S1** Axle: https://pitchbook.com/profiles/company/529163-38 (31 staff, 8 Jul 2026); https://www.caplight.com/company/axle-energy (44 staff, +33% QoQ, Oct 2026); founding 2023 confirmed by UK incorporation 2023-02-02 and https://www.axle.energy/blog/announcing-our-series-a (8 Jul 2026).
- **S2** Haven: https://www.linkedin.com/company/haven-energy (48 staff, +34.1% YoY); https://www.crunchbase.com/organization/haven-energy; founding 2022 per https://techcrunch.com/2024/01/30/haven-energy-home-battery-series-a/ (launched Apr 2023).
- **S3** Beebop: https://pitchbook.com/profiles/company/533532-25 (31 staff, 26 Nov 2026); https://www.linkedin.com/company/beebop-ai (27 staff, +31.8%); https://beebop.ai/company.
- **S4** Powernaut: https://tracxn.com/d/companies/powernaut (16 staff, Sep 2026); https://www.companyweb.be/en/1004987997/powernaut (incorporated 22 Jan 2024; 5.7 FTE FY2025); https://powernaut.io.
- **S5** MarkeDroid: https://markedroid.com/ (29 staff, +72.2%); founding 2023 per https://www.balticvc.com/2024/07/estonian-cleantech-markedroid-raises.html (5 Jul 2024).
- **S6** Pila: https://pitchbook.com/profiles/company/644455-99 (21 staff, Sep 2026); https://www.linkedin.com/company/pilaenergy (16 staff, +33.3%); https://pilaenergy.com.
- **S7** Sunollo: https://www.sunollo.com/about (founded 2023); ACRA UEN 202328452K, incorporated 19 Jul 2023, via https://recordowl.com/company/pv-blox-pte-ltd; https://www.linkedin.com/company/sunollo (11 staff, +33.3%).
- **S8** Helios: https://www.linkedin.com/company/joinhelios (29 staff, +68%; founder start Mar 2023); https://joinhelios.com.
- **S9** Synergi: https://www.synergi.fi/about (founded 2022); https://pitchbook.com/profiles/company/515145-25 (20 staff, Apr 2026); https://www.linkedin.com/company/join-synergi (14 staff, −22.2%).
- **S10** Solfin: https://pitchbook.com/profiles/company/607226-23 (97 staff, Jun 2026); https://www.linkedin.com/company/solfin-sustainable-financing (~110 staff, +287.5%); https://solfin.co.in.

**Screen notes / caveats**
- **Solfin is borderline on the <100 test**: PitchBook says 97 (Jun 2026), LinkedIn-derived data says ~110. Treat as "at or just over the threshold". If a hard <100 cut is required, substitute **360energy** (Jakarta, 2023, 6 staff, zero-down residential/C&I solar rental, https://360energy.io) or **Welfund** (Chennai, 2022, 5 staff, rooftop-solar/EV financing, https://welfund.org) — both pass cleanly but are pre-Series A.
- **Haven's HQ is inconsistent across databases** (Los Angeles vs Austin). LA is the founding location; treat current HQ as unconfirmed. [E]
- **Powernaut's headcount is materially inconsistent** (16–20 in startup databases vs 5.7 statutory FTE in Belgian accounts for FY2025). The statutory figure is the more conservative and more reliable; the database figure probably includes contractors.
- **Companies checked and excluded** on founding year or headcount: Base Power (2023, ~500–700 staff), Reonic (2021, ~170), Voltfang (2020, ~100), Treehouse (2021, ~58), NRN Australia (2019, ~30), Sunsave (2021/22, ~77–94), Amber Electric (2017), Evergen (2015), Gridcog (2019), Camus Energy (2020), Tyba (2021).
- No company in the table has **independently confirmed** its own headcount to me; all counts are database/LinkedIn-derived estimates, not company-reported.

---

# Tools & gaps

**Tools actually used:** `websearch` (multiple queries) and `webfetch` (direct page retrieval). No browser automation, no Crunchbase/PitchBook API, no PDF parser.

**What I could fetch directly and read in full:** LTA *Transitioning to EVs*; LTA/NEA 8 Sep 2025 release; OneMotoring *Vehicle Tax Structure*; LTA PARF release (12 Feb 2026); three Volts episode pages with full inline transcripts.

**What I could not fetch and had to triangulate:**
- **pmsuryaghar.gov.in returned HTTP 403** to automated fetch. I therefore used the MNRE guidelines PDF, two Lok Sabha answers (1 Apr 2026 and 22 Jul 2026), the PMO Cabinet release, PIB releases, and the Delhi Government solar portal as official substitutes.
- **PDFs could not be parsed by `webfetch`** ("unsupported content type"). The MNRE guidelines text and the Lok Sabha annexes were read via indexed full-text extracts, not the raw PDF. Clause-level quotes should be re-checked against the PDF before external publication.
- **Startup headcounts are third-party estimates.** LinkedIn-derived counts, PitchBook, Tracxn, Dealroom and Caplight disagree by 20–40% on several companies (notably Powernaut and Solfin). No company filing or spokesperson confirmed staff numbers.

**Specifically unverified / not guessed:**
1. Whether MNRE issued any **post-November 2026 office memorandum** changing CFA rates or the 31 Mar 2027 end date. Rates appear unchanged since Feb 2024; the scheme end date is officially unextended.
2. The **text of MNRE OMs dated 7 Jul 2025 and 31 Aug 2026** — only trade-press summaries were available.
3. **Haven Energy's current headquarters** and whether it has relocated to Austin.
4. **Any 2026 Singapore change to VES/EEAI beyond the Sep 2025 announcement** — the LTA page (updated 17 Sep 2026) shows none, but I did not read the full Budget 2026 tax annexes.
5. **Current installed cost per kW in India** (to convert CFA into a % of real project cost) — not attempted; would need MNRE benchmark revision or state DISCOM data.
6. **V2G-specific policy** in either market — out of scope as briefed, and no official Singapore V2G incentive was found.

**Diversity caveat on Part 2:** all three quotes are from the same podcast (Volts). They are genuine primary transcripts with named operators and cover three distinct bottlenecks (deployment cost, dispatch/data, value-chain fragmentation), but they are not independent editorial outlets. If the briefing needs outlet diversity, the Saul Griffith episode (*What's the real story with Australian rooftop solar?*, 26 Dec 2025) contains a strong, quotable "bottleneck ladder" from the 10-amp circuit to the distribution pole transformer and is the best substitute for one of the three.