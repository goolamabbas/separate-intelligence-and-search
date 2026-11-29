I'll research this systematically, starting with the official government sources for Parts 1 and 2, then build the startup map.
Now Part 2 — practitioner transcripts. Let me search for primary podcast/talk transcripts.
# MEMO — Residential clean energy & EV adoption: Singapore / India
**Prepared:** 29 November 2026 · **For:** late-November 2026 client briefing · **Status:** open-source research, no files created

**Bottom line**
- **Singapore:** the 2026 EV window is real but closing fast. EEAI is worth **45% of ARF, capped at S$7,500**, and **ends 31 Dec 2026**. A Band A EV registered in 2026 gets up to **S$30,000** off ARF; the same car in 2027 gets up to **S$20,000**. Anything that must be registered should be registered in 2026.
- **India:** PM Surya Ghar CFA is **₹30,000/kW for the first 2 kW + ₹18,000 for the third kW**, hard-capped at **₹78,000** for any residential system ≥3 kW. The scheme is demand-driven, runs to **31 Mar 2027**, and is already ~47 lakh households deep — the constraint is installer/ops quality, not subsidy design.
- **Practitioner consensus:** the binding constraints on home batteries/VPPs/V2G are **fragmentation of the value chain**, **absence of a standalone consumer economics case for a battery**, and **certification/standards plumbing** — not cell chemistry or inverter capability.
- **Startup map:** 10 qualifying companies, but the <100-employee filter knocks out most 2022-vintage scale-ups (Reonic, Renew Home, Entrix, Voltfang, trawa, Terra One). The investable cohort is small teams selling **orchestration software**, not hardware.

---

## PART 1 — Official 2026 buyer & homeowner incentives

### 1.1 Singapore — EEAI + VES for fully electric passenger cars registered in 2026

**Verified facts (official LTA/NEA):**

| Item | 2026 rule | 2027 rule | Source |
|---|---|---|---|
| **EEAI** | 45% off ARF, **capped S$7,500** | **Ceases 1 Jan 2027** (no rebate) | LTA/NEA joint release, 8 Sep 2025 |
| **EEAI validity** | 1 Jan 2026 – 31 Dec 2026 (scheme ran 1 Jan 2021 – 31 Dec 2026) | — | OneMotoring, Vehicle Tax Structure |
| **VES Band A (EV)** | **−S$22,500** | **−S$20,000** | OneMotoring VES table 2026–27 |
| **VES Band B** | S$0 | S$0 | same |
| **VES C1 / C2 / C3 surcharge** | +S$7,500 / +S$22,500 / +S$35,000 | +S$15,000 / +S$30,000 / +S$45,000 | same |
| **Max combined ARF reduction (car)** | **S$30,000** | **S$20,000** | LTA release ¶5 |
| **Minimum ARF floor** | **S$0** | **S$0** (maintained to 31 Dec 2027) | LTA release ¶5; circular VRL/16/2025 |
| **VES validity** | 1 Jan 2026 – 31 Dec 2027 | — | LTA release ¶3 |
| **Taxi treatment** | VES amounts ×1.5 | ×1.5 | LTA Annex A note |

**What changes on 1 January 2027:** EEAI disappears entirely; only VES offsets ARF; the top EV rebate falls S$2,500; C-band surcharges rise S$7,500–S$10,000; the headline "up to" saving drops from **S$30,000 to S$20,000**. The zero-ARF floor survives one more year, so cheap EVs still pay S$0 ARF in 2027 — the loss is concentrated in mid/high-OMV cars.

**Mechanics the client should know:**
- EEAI is a **rebate against ARF at registration**, not a cash grant, and not a discount on COE, excise duty or the S$350 registration fee. It is keyed to **registration date**, not order date or COE bid date.
- Rebates reduce the ARF base on which the eventual **PARF** rebate is calculated. Since 13 Feb 2026 the PARF schedule pays 30%→5% of ARF (capped S$30,000) for new-registration cohorts, so a bigger 2026 rebate also means a smaller scrappage refund. OneMotoring's PARF table is the authoritative current schedule.
- Only EVs get VES rebates from 2026; hybrids were moved to the neutral band. A fully electric car can receive **both** VES and EEAI.
- LTA's own model-level cost file (Oct 2026) shows real EEAI amounts of S$7,500 and VES of −S$22,500 on Band A models — useful sanity check against dealer quotes.

**Official links**
- LTA/NEA joint news release, **8 Sep 2025**: https://www.lta.gov.sg/content/ltagov/en/newsroom/2025/9/news-releases/extension_of_ves_and_eeai_to_support_vehicle_electrification.html
- OneMotoring Vehicle Tax Structure (EEAI caps, VES 2026–27 tables, S$0 floor, PARF): https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/tax-structure.html
- LTA circular **VRL/16/2025, 8 Sep 2025** (PDF): https://onemotoring.lta.gov.sg/content/dam/onemotoring/pdf/Circulars%20to%20ESAs/2025/VRL_16_2025.pdf
- LTA Oct 2026 car cost file (worked EEAI/VES lines): https://onemotoring.lta.gov.sg/content/dam/onemotoring/Buying/Car_Cost_Update/M032-Car_Cost_Update.pdf

> **Verification note:** I found **no LTA/NEA announcement after 8 Sep 2025** changing the 2026 or 2027 EEAI/VES parameters. November 2026 trade coverage still describes the same 2026→2027 step-down. Treat the 2027 figures as "as legislated on 8 Sep 2025," not as immutable — a 2027 Budget change is possible and was not observable at the time of writing.

---

### 1.2 India — PM Surya Ghar: Muft Bijli Yojana (residential rooftop solar)

**Verified facts (MNRE / National Portal / Parliament replies):**

| Segment | CFA (normal States/UTs) | CFA (special category) |
|---|---|---|
| First **2 kWp** (or part) | **₹30,000/kWp** → ₹30,000 for 1 kW, ₹60,000 for 2 kW | ₹33,000/kWp |
| Additional **1 kWp** (i.e., third kW) | **₹18,000/kWp** | ₹19,800/kWp |
| Beyond **3 kWp** | **No additional CFA** | No additional CFA |
| **Total cap, residential** | **₹78,000** for 3 kW or larger | ₹85,800 |
| **GHS/RWA**, common facilities incl. EV charging | **₹18,000/kWp**, up to **500 kWp**, @3 kWp per house | ₹19,800/kWp |

- **Outlay:** **₹75,021 crore**; approved 29 Feb 2024; launched 13 Feb 2024; implementation to **31 Mar 2027** (FY 2026-27).
- **Target:** **1 crore (10 million) households**; free/low-cost electricity up to **300 units/month**; 1,000 billion units of renewable generation.
- **Delivery:** application on the National Portal → registered vendor → net-metering → DBT to the beneficiary's bank account. **Domestic Content Requirement applies**: modules must use domestically made cells, or the installation is ineligible.
- **Run-rate (official, as of 20 Jul 2026):** **39,38,805** rooftop systems installed, **47,47,341** households benefited, **₹27,323.55 crore** CFA released.
- **State top-ups** are permitted on top of CFA (Delhi's portal, for example, restates the same central slab).

**Official links**
- National Portal: https://pmsuryaghar.gov.in/
- MNRE "Guidelines for PM-Surya Ghar: Muft Bijli Yojana" (current upload, Oct 2026; CFA table §2(e)/(h), 500 kWp RWA rule, DCR clause): https://cdnbbsr.s3waas.gov.in/s303412aef4dcdee4f934f7bf599f89783/uploads/2026/10/202610011688339072.pdf
- PMO release, **29 Feb 2024** (outlay, ₹30k/₹60k/₹78k): https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-surya-ghar-muft-bijli-yojana-for-installing-rooftop-solar-in-one-crore-households
- Lok Sabha reply, **21 Jul 2026** (cumulative installs + CFA released): https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU580_5TGlZa.pdf
- Lok Sabha reply, **10 Mar 2026** (CFA slab restatement, 5-year vendor O&M obligation): https://sansad.in/getFile/loksabhaquestions/annex/187/AU3065_5dLGRu.pdf?source=pqals

**Decision-relevant nuance:** the subsidy is capped at 3 kW, but household demand above 300 units/month points to >3 kW systems. The marginal 4th+ kW is **unsubsidised** — so the commercial pitch in India is increasingly **financing + O&M + battery**, not subsidy arbitrage. That is exactly where the startups in Part 3 are clustering.

> **Gap:** I could not retrieve an MNRE-hosted `.gov.in` HTML page carrying the CFA table directly (the guideline PDF sits on MNRE's S3 CDN, and pmsuryaghar.gov.in is JS-rendered). The figures above are corroborated by two independent official channels (MNRE PDF and Parliament replies), so confidence is high; the *URL host* is the only weakness.

---

## PART 2 — Primary practitioner voices: the real bottleneck

### Quote 1 — VPP value is destroyed by ecosystem fragmentation
**Nick Chaset**, CEO, Octopus Energy US
**Source:** *Volts* podcast, "Octopus extends its tentacles into America," **7 Nov 2025**
**Link:** https://www.volts.wtf/p/octopus-extends-its-tentacles-into

> "One of the reasons why VPPs and flexibility struggle to scale is it is a muddled ecosystem of lots of different players. If you're a homeowner and you want to save money on your bill with the time-of-use rate you have, for instance, you very likely are going to have to do something in your app for your thermostat. There's a separate app that you have to download for your EV. There might be a third app that you have to engage with for your battery. … Suddenly you're in a world where you have many different players and each one of them is taking a little piece. **That destroys a lot of the value of flexibility from a cost-effectiveness perspective for utility and a consumer perspective.**"

**Why it matters:** this is the strongest argument that the winner in VPPs is whoever owns the **customer interface + settlement layer**, not the device. Chaset's counter-example is Octopus's own UK stack: 350,000 EVs / **3.5 GW** pooled on one retail relationship.

---

### Quote 2 — Home batteries still lack a standalone consumer economics case
**Arch Rao**, Founder & CEO, SPAN
**Source:** *Volts* podcast, "The coolest new home electrification widget," **2 May 2025**
**Link:** https://www.volts.wtf/p/the-coolest-new-home-electrification

> "If you happen to have a battery, which again, **for most customers there isn't an obvious economic argument to have a battery yet** — if you happen to have a battery, then fantastic. We can use that to never have to throttle your loads either."

**Why it matters:** from the operator of tens of thousands of smart panels, this is a blunt admission that residential storage is still sold on **backup/resilience**, not arbitrage. It implies the addressable market for pure VPP software is gated by hardware payback, and that load-control (EV charger, heat pump, water heater) is the cheaper flexibility resource today.

---

### Quote 3 — V2G's first bottleneck is certification plumbing, not technology
**Claire Miller**, former lead of Octopus Energy's Powerloop V2G trial; advisor to mobility/energy companies
**Source:** live on-stage conversation at **The Drop 2026, Malmö (Sept 2026)**, published by PT1 as "A car's side hustle: What vehicle-to-grid needs to go mainstream," **30 Sep 2026**
**Link:** https://www.pt1.vc/stories/a-cars-side-hustle-what-vehicle-to-grid-needs-to-go-mainstream

> "**The first bottleneck is standards.** Plugging a car battery into the grid touches a thicket of rules on testing, certification and grid connection, and each market handles it differently. **There is still no routine path for a carmaker to book a test, get a certificate and ship a V2G-ready model across Europe.**"
> Also: "there are **no consumer propositions at real scale yet**, meaning hundreds and hundreds of cars proving that customers trust the system and that someone makes money."

**Why it matters:** the gating item is **homologation and DSO approval**, not bidirectional hardware. Miller notes genuine plug-and-play is "probably five years or more away," and that early offers (Renault France, Ford Germany) will be **closed ecosystems** — a warning against underwriting hardware-agnostic V2G software too early.

*Attribution note: Quote 3 is a tightly grounded rendering of her on-stage remarks by the event host, not a verbatim transcript; the linked page also offers the full transcript PDF. Quotes 1–2 are verbatim from Volts' published transcripts (auto-transcribed, punctuation normalised).*

---

## PART 3 — Structured startup market map (10 companies, founded 2022+, <100 employees)

All are software-led or asset-light. Employee counts are **LinkedIn/Dealroom/PitchBook snapshots (Nov 2026)** unless a company figure is cited; they are not audited. "n/d" = no reliable 1-year growth series found.

| # | Company | HQ · Founded | Headcount (1-yr growth) | Focus | 1-sentence product |
|---|---|---|---|---|---|
| 1 | **Axle Energy** — axle.energy | London, UK · **2023** (Feb) | **33** (Dealroom) / **47** (LinkedIn, Oct 2026); 35 cited in Google Cloud case | VPP / home battery & EV flexibility | B2B API that connects home batteries, EV chargers and heat pumps to GB/EU balancing and wholesale markets, paying homeowners ~£1/kWh for grid-event export. |
| 2 | **Cloover** — cloover.com | Berlin, DE · **2022** (company release says 2023 — see note) | **82** (PitchBook, May 2026) / **92** (LinkedIn, Oct 2026) | Residential solar/battery financing + installer OS | Embedded-finance and workflow platform that lets small installers sell and install solar, batteries and heat pumps with 2-minute consumer credit decisions, now pooling installed systems into a VPP. |
| 3 | **ENAPI** — enapi.com | Berlin, DE · **2024** | **15** (LinkedIn / PitchBook) | Smart EV charging connectivity | OCPI transaction broker and clearing house that lets CPOs and eMSPs interconnect and settle roaming revenue without bespoke bilateral integrations (1.05M+ EVSEs connected). |
| 4 | **Haven Energy** — havenenergy.com | Los Angeles, CA · **2022** | **53** (Tracxn, Jul 2026) / **59** (LinkedIn); was 15 in Jan 2024 | Home battery VPP / battery-as-a-service | Full-service home battery subscription (from $29/month in Massachusetts) that designs, installs, monitors and aggregates batteries into utility/CCA virtual power plants. |
| 5 | **Lun** — lun.energy | Copenhagen, DK · **2022** (incorporated 30 Mar 2022) | **54** (Dealroom) / **57** (LinkedIn) | Residential retrofit operations | 3D-LiDAR scanning + AI platform that produces DIN EN 12831 heat-load reports and a complete heat-pump installation plan in minutes for installers. |
| 6 | **SpotmyEnergy** — spotmyenergy.com | Cologne, DE · **2023** (Aug) | **61** (PitchBook) / **79** (Dealroom) / **85** (LinkedIn) | Smart meter + HEMS + VPP | Metering-point operator bundling a smart meter, home energy management system and dynamic tariff to shift PV, battery, EV and heat-pump load into cheap hours. |
| 7 | **OpusFlow** — opusflow.io | Deventer, NL · **2022** (late) | **~40** (company release, Oct 2025) | Residential solar installer ERP | Cloud ERP that unifies quoting, planning, inventory, purchasing and invoicing for installers of solar, heat pumps and EV chargers, cutting project admin time by up to 80%. |
| 8 | **Lumo** — lumoenergy.co.uk | Cambridge, UK · **2023** (inc. 24 Jun 2023) | **2–10** (Dealroom) | Residential HEMS / battery optimisation | AI home-energy layer that forecasts demand and solar output against smart tariffs to optimise solar, battery, EV charging and heat pumps, sold through accredited installers. |
| 9 | **Arkahub** — arkahub.in | Bengaluru, IN · **2025** | **25** (Tracxn, Feb 2026) / **53** (LinkedIn, Aug 2026) | Residential solar EPC/product (APAC) | Product-led residential rooftop solar — standardised mounting structures, subsidy handling and 25-year service — operating in Bengaluru, Hyderabad, Pune and Nagpur. |
| 10 | **SolYield** — solyield.com | Thiruvananthapuram, IN · **2023** (inc. 5 May 2023) | **5** (PitchBook / LinkedIn) | Rooftop solar & battery O&M software (APAC) | Hardware-free digital twin that ingests inverter/battery data and auto-generates prioritised maintenance tickets to recover underperformance across rooftop solar and storage fleets. |

**Sources per row (all accessed 29 Nov 2026):**
1. https://www.linkedin.com/company/96037197 · https://dealroom.co/companies/axle-energy · https://cloud.google.com/customers/axleenergy · https://www.axle.energy
2. https://www.linkedin.com/company/cloover · https://pitchbook.com/profiles/company/518899-51 · https://www.cloover.com/en/post/we-are-profitable-opening-three-more-offices-and-becoming-an-ai-native-neo-utility (1 Sep 2026) · https://thenextweb.com/news/berlin-startup-cloover-bags-114m-consumers-switch-solar
3. https://www.linkedin.com/company/enapi · https://pitchbook.com/profiles/company/590833-27 · https://enapi.com/product
4. https://tracxn.com/d/companies/haven-energy · https://www.linkedin.com/company/89731274 · https://havenenergy.com/assets/documents/press-releases/Haven_Energy_MA_Launc_Press_Release_July2026.pdf
5. https://www.linkedin.com/company/lunenergy · https://dealroom.co/companies/lun-energy · https://cvrapi.dk/virksomhed/dk/lun-energy-aps/43169459
6. https://www.linkedin.com/company/98688684 · https://pitchbook.com/profiles/company/535382-92 · https://spotmyenergy.de/ueber-uns
7. https://opusflow.io/blog/general/opusflow-secures-e3-8-million (2 Oct 2025) · https://peak.capital/opusflow-secures-e3-8-million-to-accelerate-growth-of-european-automation-platform-for-renewable-energy-installers
8. https://dealroom.co/companies/lumo_4
9. https://www.linkedin.com/company/107855050 · https://tracxn.com/d/companies/arkahub · https://inc42.com/buzz/arkahub-secures-2-mn-to-scale-residential-solar-power-solutions/ (21 Jan 2026)
10. https://www.linkedin.com/company/solyield · https://pitchbook.com/profiles/company/654626-98 · https://www.solyield.com

**Portfolio read-across**
- **Europe dominates software** (7 of 10). The recurring wedge is *installer operating system* (Cloover, OpusFlow, Lun) — a response to a fragmented, 85%-SME installer base.
- **The US is the only market where battery-as-a-service + VPP is a consumer product** (Haven at $29/month). Europe's equivalent is meter/tariff-led (SpotmyEnergy).
- **APAC is thin on software, thick on EPC** (Arkahub, SolYield). India's post-subsidy opportunity is **O&M and underperformance recovery** — SolYield claims 15%+ rooftop underperformance is common.
- **Nobody in this cohort is a hardware manufacturer.** That is the tell: capital-efficient entry is orchestration/settlement, not cells.

---

## Verified vs. estimated

**Verified (official/primary):** all Part 1 figures; all three Part 2 quotes and their dates; company founding years where a registry/company release exists; product descriptions from company sites; Haven's $29/month and 10 MW installed / 50 MW pipeline; ENAPI's 1.05M EVSEs; Axle's 300k devices / 2 GW.

**Estimates / database-derived:** every employee count (LinkedIn self-reported, Dealroom/PitchBook modelled, Tracxn scraped — they disagree by 20–50% routinely); "1-year growth" is largely unavailable; funding and revenue figures quoted only where a company or tier-1 outlet stated them.

**Conflicts flagged rather than resolved:**
- **Cloover founded 2022 vs 2023.** Dealroom, PitchBook, CB Insights, TNW and the founder's own 2024 interview say **2022**; Cloover's Sept 2026 press release and LinkedIn say **2023**. Either way it satisfies the 2022+ filter.
- **Haven HQ** is Los Angeles per LinkedIn/Seedtable, Austin per its registered address (Tracxn). Operating business is California.
- **Reonic** was excluded: its About page says "founded 2023," but LinkedIn/PitchBook/Dealroom say **2021** and headcount is **160–181** — fails the <100 test on both counts.

## Required fields / details I could not verify
1. **A 2026-dated LTA/NEA instrument** confirming EEAI/VES parameters for 2027. The only primary instrument found is the **8 Sep 2025** release and circular VRL/16/2025. A later Budget/COE-policy change cannot be ruled out.
2. **An MNRE `.gov.in` HTML page** hosting the CFA table. The PDF is on MNRE's S3 CDN (`cdnbbsr.s3waas.gov.in`); pmsuryaghar.gov.in is JS-rendered and returned no content to the fetcher.
3. **1-year headcount growth** for 8 of 10 startups. Only Haven has a clean two-point series (15 → ~53).
4. **Reliable headcount for Lumo and SolYield** beyond database bands (2–10 and 5 respectively); both are sub-10 and may be pre-scale.
5. **Verbatim transcript for Claire Miller.** The PT1 PDF transcript was not machine-readable by my fetch tool; the quote is the host's published rendering, explicitly labelled as such.
6. **Any Asia-Pacific VPP software startup founded 2022+ with <100 staff at meaningful scale.** I found none that cleared both the date and headcount bars; APAC entries here are EPC/O&M, not VPP.

## Tools & gaps
- **Tools actually used:** `websearch` (Brave-style index) and `webfetch` only. No Crunchbase/PitchBook/Dealroom API access, no LinkedIn API, no PDF parser (the fetch tool rejects `application/pdf`), no SEC/ACRA/MCA registry pulls.
- **Consequence:** employee counts and funding are **secondary-source snapshots**, and two key PDFs (PT1 transcript, MNRE guideline) were read only via HTML mirrors or search extracts.
- **Deliberately excluded for failing a hard filter:** Reonic (181 staff), Renew Home (148–171), Entrix (159–161), Voltfang (120+), Terra One (55–110, contested), trawa (99–138, contested), Numbat (2021, out of business), Base Power (2023 but headcount not verifiable under 100), Solar Ladder (2021), Sunvoy (2021), Pionix (2021), eDRV (2020), Tibo (C&I only), Capalo (grid-scale only).
- **Biggest residual risk for the briefing:** the startup table is a *point-in-time* snapshot of fast-moving private companies; re-verify headcount and funding before any external publication.