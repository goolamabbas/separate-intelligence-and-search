I'll research this systematically, starting with primary sources for the policy sections and then the practitioner quotes and startup data.
# Research memo — Residential clean energy & EV incentives, and the home-battery/VPP startup layer

**Prepared:** 29 November 2026  
**Markets:** Singapore (EV purchase), India (residential rooftop solar), global (home batteries / VPP / V2G / solar ops)  
**Evidence standard:** official `.gov` sources for policy; primary transcripts for quotes; third-party workforce data for headcounts. Verified facts are separated from estimates below.

---

## Bottom line

1. **Singapore’s 2026 EV support is in its final year and is already half-strength.** EEAI is a 45% ARF rebate capped at **S$7,500** (down from S$15,000), VES Band A is **S$22,500**, and the combined maximum is **S$30,000**. On **1 Jan 2027** EEAI disappears, Band A falls to **S$20,000**, and the combined maximum drops to **S$20,000**.
2. **India’s PM Surya Ghar CFA has not changed in 2026.** The central subsidy remains **₹30,000/kW for the first 2 kW, ₹18,000 for the third kW, capped at ₹78,000**; GHS/RWA gets **₹18,000/kW up to 500 kWp**. The scheme is funded through **31 March 2027** with a **₹75,021 crore** outlay and a **1 crore household** target.
3. **The binding VPP bottlenecks are commercial and integration-layer, not cell chemistry.** The most credible 2025–26 practitioner accounts point to fragmented consumer/utility software stacks, regulatory/contract risk, and utility SCADA integration — not battery cost.

---

# Part 1 — Official 2026 buyer & homeowner incentives

## 1.1 Singapore — EEAI and VES for fully electric passenger cars registered in 2026

**Official rule set.** The LTA/NEA joint release of **8 September 2025** extended VES for two years (1 Jan 2026–31 Dec 2027) and EEAI for one year (1 Jan–31 Dec 2026), with EEAI ceasing thereafter. The OneMotoring tax-structure page reproduces the operative tables. ([LTA/NEA release, 8 Sep 2025](https://www.lta.gov.sg/content/ltagov/en/newsroom/2025/9/news-releases/extension_of_ves_and_eeai_to_support_vehicle_electrification.html); [OneMotoring vehicle tax structure](https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/tax-structure.html); [LTA circular VRL/16/2025](https://onemotoring.lta.gov.sg/content/dam/onemotoring/pdf/Circulars%20to%20ESAs/2025/VRL_16_2025.pdf))

| Instrument | 2026 rule (cars registered 1 Jan–31 Dec 2026) | Effective / expiry | Change on 1 Jan 2027 |
|---|---|---|---|
| **EEAI** | **45% off ARF, capped at S$7,500** per car (also taxis). Applies to new and imported used fully electric cars. | 1 Jan 2026 → **31 Dec 2026**; **ceases 1 Jan 2027** | **EEAI ends.** No EEAI rebate; only VES can offset ARF. |
| **VES Band A** (BEV, CO₂ ≤ 90 g/km and zero HC/CO/NOx/PM) | **–S$22,500** rebate off ARF | 1 Jan 2026 → 31 Dec 2027 | **–S$20,000** |
| **VES Band B** (90 < CO₂ ≤ 120) | **S$0** (neutral) | 1 Jan 2026 → 31 Dec 2027 | S$0 |
| **VES Band C1** (120 < CO₂ ≤ 159) | **+S$7,500 surcharge** | 1 Jan 2026 → 31 Dec 2027 | **+S$15,000** |
| **VES Band C2** (159 < CO₂ ≤ 182) | **+S$22,500 surcharge** | 1 Jan 2026 → 31 Dec 2027 | **+S$30,000** |
| **VES Band C3** (CO₂ > 182) | **+S$35,000 surcharge** | 1 Jan 2026 → 31 Dec 2027 | **+S$45,000** |
| **ARF floor** | **S$0 minimum ARF** for fully electric cars and taxis (i.e., rebates can reduce ARF payable to zero) | 1 Jan 2022 → **31 Dec 2027** | Maintained through 2027; only VES applies after EEAI expires |
| **Combined headline maximum** | **S$30,000** off ARF (S$22,500 VES + S$7,500 EEAI) | 2026 registrations | **S$20,000** (VES only) |

**Mechanics that matter for a buyer model**

- ARF is charged on OMV in tiers: first S$20,000 at 100%, next S$20,000 at 140%, next S$20,000 at 190%, next S$20,000 at 250%, and above S$80,000 at 320% ([OneMotoring ARF/tax structure](https://onemotoring.lta.gov.sg/content/onemotoring/home/buying/upfront-vehicle-costs/tax-structure.html)).
- EEAI and VES are **rebates against ARF, not cash**. They cannot produce a negative ARF. A cheap BEV with, say, S$18,000 of ARF gets at most S$18,000 of total benefit even though the headline entitlement is S$30,000. LTA’s Annex B illustrates exactly this: a BYD Atto 3 with S$36,100 pre-rebate ARF ends at **S$6,100** payable in 2026, while a Tesla Model 3 RWD lands at **S$17,210**. ([LTA Annex B, 8 Sep 2025](https://www.lta.gov.sg/content/dam/ltagov/news/press/2025/250908_ev_early_adoption_ves_schemes_2026_AnnexB.pdf))
- Taxis receive a **1.5× VES multiplier** under the circular, so the VES figures above scale for taxi registrations. EEAI is a flat 45%/S$7,500 cap for cars and taxis.
- From 2026, **only EVs receive VES rebates**. Hybrids no longer receive rebates; Band B is neutral. This is the key structural change versus 2025. ([LTA/NEA release](https://www.lta.gov.sg/content/ltagov/en/newsroom/2025/9/news-releases/extension_of_ves_and_eeai_to_support_vehicle_electrification.html))

**Decision implication.** If the founder is modelling Singapore consumer payback, 2026 is the last year with a meaningful upfront BEV subsidy. The 2027 step-down is **S$10,000 at the top end** (S$30,000 → S$20,000), but the effective step-down is smaller for low-ARF models because the S$0 floor already caps their benefit. The more important 2027 change is the **disappearance of EEAI as a separate line item**, which simplifies but shrinks the incentive stack.

---

## 1.2 India — PM Surya Ghar: Muft Bijli Yojana CFA (2026)

**Official rule set.** The scheme was approved by Cabinet on **29 February 2024**, launched **13 February 2024**, and is implemented under MNRE guidelines (as amended **7 July 2025**). The CFA structure below is the one still in force in 2026; the Lok Sabha answers of **22 July 2026** and **12 August 2026** restate the same amounts, which is the strongest available confirmation that there was no 2026 rate change. ([MNRE CFA guidelines PDF](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf); [MNRE notice page](https://mnre.gov.in/notice/operational-guidelines-for-implementation-of-the-component-central-financial-assISTANCE-to-residential-consumers-of-pm-surya-ghar-muft-bijli-yojana); [PM India Cabinet release, 29 Feb 2024](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-surya-ghar-muft-bijli-yojana-for-installing-rooftop-solar-in-one-crore-households/); [PIB, 12 Feb 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102149); [Lok Sabha Q580, 22 Jul 2026](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU580_5TGlZa.pdf); [Lok Sabha Q4119, 12 Aug 2026](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU4119_SH0LqK.pdf))

| Residential segment | CFA (general category) | CFA (special-category states/UTs) | Cap / condition |
|---|---|---|---|
| **1 kW** | **₹30,000** | **₹33,000** | First 2 kWp paid at ₹30,000/kWp (₹33,000 special) |
| **2 kW** | **₹60,000** | **₹66,000** | Same per-kW rate |
| **3 kW** | **₹78,000** | **₹85,800** | Third kW paid at ₹18,000/kWp (₹19,800 special) |
| **Above 3 kW** | **₹78,000 only** | **₹85,800 only** | **No additional CFA** beyond 3 kWp |
| **GHS / RWA common facilities (incl. EV charging)** | **₹18,000/kWp** | **₹19,800/kWp** | Up to **500 kWp**, subject to **3 kWp per house**; upper limit is inclusive of individual rooftop plants in the society |

**Scheme parameters**

- **Outlay:** **₹75,021 crore** total; **₹65,700 crore** for CFA to residential consumers. ([MNRE guidelines, clause 1](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **Target:** **1 crore households**; ~**30 GW** of residential rooftop capacity. ([PM India, 29 Feb 2024](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-surya-ghar-muft-bijli-yojana-for-installing-rooftop-solar-in-one-crore-households/); [Lok Sabha Q4119, 12 Aug 2026](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU4119_SH0LqK.pdf))
- **Implementation period:** applications from **13 Feb 2024**; scheme funded through **31 March 2027** (FY 2026-27). ([MNRE guidelines, clause 2](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **Benchmark cost used to derive CFA:** **₹50,000/kW** for the first 2 kW and **₹45,000/kW** for the third kW (₹55,000 / ₹49,500 in special-category states). CFA is a percentage of benchmark cost, not a fixed transfer independent of cost. ([MNRE guidelines, clause 5(g)](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **GHS/RWA worked example (official):** a 100 kWp society system with 20 houses is paid on the lower of 100 kWp and 20 × 3 = 60 kWp, i.e. **₹18,000 × 60 = ₹10,80,000**. With 50 houses, it is paid on the full 100 kWp, i.e. **₹18,00,000**. ([MNRE guidelines, clause 5(h)](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **Mode:** capex only. RESCO and utility-led aggregation models are outside these CFA guidelines. **DCR modules** (domestically manufactured modules from domestically manufactured cells) are mandatory for CFA. ([MNRE guidelines, clauses 5(c), 5(m)](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **Disbursement:** after DISCOM inspection, via e-token and direct benefit transfer to the consumer’s bank account. ([MNRE guidelines, clauses 6(o)–6(t)](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf))
- **Optional debt support:** collateral-free loan up to **₹2 lakh** at **repo + 50 bps (5.75%)** for 10 years, via the National Portal/JanSamarth integration. ([Lok Sabha Q4119, 12 Aug 2026](https://sansad.in/getFile/lsapps/loksabhaquestions/annex/188/AU4119_SH0LqK.pdf))

**Official links**

- National Portal: [pmsuryaghar.gov.in](https://pmsuryaghar.gov.in/)
- MNRE CFA guidelines (amended July 2025): [PDF](https://mnre.gov.in/static/uploads/2025/08/f20f6d61628866e66b612810b49abd78.pdf)
- Official CFA structure one-pager: [PDF](https://pmsg-production-public.s3.ap-south-1.amazonaws.com/CFA_structure20240307.pdf)
- Cabinet approval: [PM India, 29 Feb 2024](https://www.pmindia.gov.in/en/news_updates/cabinet-approves-pm-surya-ghar-muft-bijli-yojana-for-installing-rooftop-solar-in-one-crore-households/)
- One-year progress release: [PIB, 12 Feb 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2102149)

**Watch-outs for an India go-to-market model**

1. **The ₹78,000 cap is a ceiling, not a voucher.** A 5 kW or 10 kW home system still gets ₹78,000. The economics above 3 kW are therefore driven by avoided bill savings, not CFA.
2. **GHS/RWA is where the EV-charging overlap sits.** The ₹18,000/kWp rate explicitly covers common facilities including EV charging, but the 3 kWp-per-house and 500 kWp ceilings bind quickly in dense societies.
3. **State top-ups are additive and fragmented.** The central guidelines permit state/UT supplements; these vary by state and are not captured in the central figures above. Do not quote a single “India subsidy” number without naming the state.
4. **No 2026 central rate change was verified.** Multiple secondary sources claim stability; the July/August 2026 Lok Sabha answers independently restate the same rates. I found no official notification reducing or increasing CFA in 2026.

---

# Part 2 — Primary practitioner voices: the real bottleneck

Three named operators, three different layers of the same problem: **consumer/utility software fragmentation**, **contract/regulatory risk**, and **grid-control integration**.

### Quote 1 — the consumer and utility software stack is too fragmented

> “Our view of the world — my view of the world — is that one of the reasons why VPPs and flexibility struggle to scale is it is a muddled ecosystem of lots of different players. … Suddenly you’re in a world where you have many different players and each one of them is taking a little piece. That destroys a lot of the value of flexibility from a cost-effectiveness perspective for utility and a consumer perspective. It makes it exceedingly difficult for individual consumers to participate.”

**Speaker:** Nick Chaset, CEO, Octopus Energy US  
**Source:** Volts, “Octopus extends its tentacles into America,” **7 November 2025**  
**Link:** [https://www.volts.wtf/p/octopus-extends-its-tentacles-into](https://www.volts.wtf/p/octopus-extends-its-tentacles-into)  
**Why it matters:** This is a **distribution and interface bottleneck**, not a hardware bottleneck. The homeowner needs thermostat, EV, battery, tariff and aggregator apps to interoperate; the utility needs DERMS, aggregator and billing systems to interoperate. Every additional layer taxes the value pool. For a founder, the implication is that **owning the customer interface or the utility integration layer** is where defensibility sits — not necessarily owning the battery.

### Quote 2 — the technology works; the contract and regulatory risk do not

> “No, no, no. We can definitely do it. Technically, the problem is you can’t do it contractually. … The risk that the provider is taking is that PJM is going to change the rules on them … Because they’re not going to take regulatory risk … And so that part of it is the last piece that we need to solve.”

**Speaker:** Jigar Shah, former Director of the U.S. Department of Energy Loan Programs Office; founder of Generate Capital  
**Source:** Volts, “A fireside chat with Jigar Shah,” published **1 August 2025** (recorded live in Seattle, May 2025)  
**Link:** [https://www.volts.wtf/p/a-fireside-chat-with-jigar-shah](https://www.volts.wtf/p/a-fireside-chat-with-jigar-shah)  
**Why it matters:** Shah is describing the **bankability gap** between a working VPP dispatch and a financeable 5–10 year capacity contract. The hyperscaler or utility counterparty will not absorb rule-change risk; the aggregator must. That is a **cost-of-capital problem**, and it is why VPP contracts often stall after successful pilots.

### Quote 3 — the utility control-room integration is still the weak link

> “The next part is how well are you integrated with the grid side — on the grid terms or the grid control systems, the SCADA systems of the grid. Now that, I would say, Lunar hasn’t done that part well. … we need more willingness from utilities to go all the way and connect with their Schneider systems or their SCADA systems so that in the control room a grid operator can just give a signal and then these devices show up.”

**Speaker:** Kunal Girotra, Founder & CEO, Lunar Energy; former head of Tesla’s residential energy business  
**Source:** Volts, “A Tesla vet tries to master the VPP market,” **18 March 2026**  
**Link:** [https://www.volts.wtf/p/a-tesla-vet-tries-to-master-the-vpp](https://www.volts.wtf/p/a-tesla-vet-tries-to-master-the-vpp)  
**Why it matters:** Even a well-capitalised, vertically integrated home-battery OEM admits it has **not** integrated deeply into utility SCADA/ADMS. The bottleneck is not the battery’s dispatchability; it is the **utility’s operational technology layer** and its willingness to expose a control signal to third-party fleets. This is the unglamorous integration work that determines whether a VPP is treated as a power plant or as a demand-response program.

**Synthesis for the founder:** The three quotes map onto three moats — **customer interface** (Chaset), **contract structuring/capital** (Shah), and **utility OT integration** (Girotra). A startup that only ships a battery or a dispatch algorithm is exposed on all three.

---

# Part 3 — Structured startup market map (10 companies, founded 2022+, <100 employees)

**Screening rule:** founded **2022 or later**; **fewer than 100 employees** on the best available 2026 estimate; product in home batteries, VPP/DER orchestration, smart EV charging, or residential solar financing/operations. I excluded Base Power (2023, but ~500–700 employees) and Lunar Energy (2021) to keep the screen honest.

| # | Company | Website | HQ | Founded | Employees (1-yr growth) | Focus | One-sentence product |
|---|---|---|---|---|---|---|---|
| 1 | **Axle Energy** | [axle.energy](https://www.axle.energy/) | London, UK | 2023 | **39–43** (Tracxn Sep-26; Exa/LinkedIn **+83% YoY**) | VPP / flexibility software | API and white-label platform that connects EV chargers, home batteries and heat pumps to wholesale and flexibility markets, handling forecasting, bidding, dispatch and settlement. |
| 2 | **Beebop** | [beebop.ai](https://beebop.ai/) | Antwerp, Belgium | 2023 | **26–28** (LinkedIn **+32% YoY**) | DER orchestration / VPP | Grid-orchestration middleware that turns fleets of residential batteries, EVs, heat pumps and solar into dispatchable VPP capacity for utilities, retailers and OEMs. |
| 3 | **Powernaut** | [powernaut.io](https://powernaut.io/) | Ghent, Belgium | 2024 | **16–20** (Tracxn/LinkedIn; 7 FTE filed for FY2025) | VPP software | Flexibility workspace for energy suppliers that forecasts and optimises pooled batteries, solar, EVs and smart assets across day-ahead, intraday, imbalance and ancillary markets. |
| 4 | **MarkeDroid** | [markedroid.com](https://markedroid.com/) | Tallinn, Estonia | 2023 | **29** (Exa **+72% YoY**) | Home energy / VPP | Hardware-agnostic home-energy orchestration layer, with a small controller, that optimises residential solar, batteries, EV charging and heat pumps against prices and grid signals. |
| 5 | **Zerofy** | [zerofy.net](https://zerofy.net/) | San Mateo, US (Estonian roots) | 2022 | **9** (Exa **−17% YoY**) | HEMS / VPP enablement | White-label home-energy management platform for installers and energy providers that coordinates solar, batteries, EV chargers and heat pumps and exposes them to energy markets. |
| 6 | **Pila Energy** | [pilaenergy.com](https://pilaenergy.com/) | San Francisco, US | 2024 | **16** (LinkedIn **+67% YoY**) | Home battery hardware | Plug-in home battery with networked software for backup power and smart energy management, aimed at households that cannot or will not do a wired installation. |
| 7 | **MyGrid** | [mygrid.energy](https://mygrid.energy/) | Brussels, Belgium | 2022 | **5** (LinkedIn **−25% YoY**) | Home battery hardware / VPP | Modular plug-in home battery and energy-management system that coordinates household battery fleets into VPPs for self-consumption and dynamic-tariff optimisation. |
| 8 | **OpusFlow** | [opusflow.io](https://opusflow.io/) | Deventer, Netherlands | 2022 | **28–40** (Exa 28, **−25% YoY**; company says “nearly 40” in Oct-2025) | Solar/installer operations | All-in-one ERP for renewable-energy installers covering quoting, planning, inventory, procurement and invoicing for solar, heat-pump, battery and EV-charger jobs. |
| 9 | **autarc** | [autarc.energy](https://www.autarc.energy/) | Berlin, Germany | 2023 | **40+** (company claim; no precise third-party count) | Solar/heat-pump installer OS | AI/agentic operating system for heat-pump and PV installers, spanning lead capture, LiDAR-based system design, permitting/grid registration and field documentation. |
| 10 | **Kight PowerHub** | [kightpowerhubs.com](https://kightpowerhubs.com/) | Edinburgh, UK | 2024 | **8** (LinkedIn; no YoY disclosed) | Home battery (social housing) | Domestic battery plus EnergiFlow optimisation software designed for social housing and managed residential portfolios, including a swap programme for legacy systems. |

**How to read the headcount column**

- These are **third-party estimates**, not audited headcounts. LinkedIn, Exa, Tracxn and PitchBook disagree materially for several companies. Where the range is wide, I show both ends.
- “YoY” is the latest available 12-month change from the cited aggregator, generally measured to mid/late 2026. It is directionally useful, not precise.
- **OpusFlow is the clearest conflict:** Exa reports 28 employees and −25% YoY; the company’s own October 2025 release says “nearly 40.” Treat the headcount as **28–40** and the growth direction as unresolved.
- **autarc** and **Kight PowerHub** do not have reliable third-party headcount series; the figures are company/LinkedIn claims.

**What the map shows**

- **VPP software is crowded at the seed/Series A layer** (Axle, Beebop, Powernaut, MarkeDroid, Zerofy), and the differentiator is increasingly **which markets and which asset classes** a platform can settle, not the optimisation algorithm itself.
- **Home-battery hardware is re-opening at the plug-in/rental end** (Pila, MyGrid), after the first wave of wired whole-home batteries. This is a direct response to the installation-cost and renter-access problems.
- **Installer software is the quiet adjacency** (OpusFlow, autarc). These companies own the workflow that generates the quote, the subsidy application and the grid-connection paperwork — a strong distribution wedge into both solar and battery attach rates.
- **No company in this set is a pure V2G play.** That is a real gap in the 2022+ cohort: V2G remains dominated by OEMs, charger makers and older aggregators, and the practitioner quotes above explain why (utility control integration and contract risk).

---

## Verification ledger

| Claim | Status | Basis |
|---|---|---|
| EEAI: 45% off ARF, S$7,500 cap, 1 Jan–31 Dec 2026, ceases 1 Jan 2027 | **Verified** | LTA/NEA release 8 Sep 2025; LTA circular VRL/16/2025; OneMotoring |
| VES 2026: A –S$22,500; B S$0; C1 +S$7,500; C2 +S$22,500; C3 +S$35,000 | **Verified** | OneMotoring VES 2026–27 table |
| VES 2027: A –S$20,000; C1 +S$15,000; C2 +S$30,000; C3 +S$45,000 | **Verified** | Same table; LTA/NEA release |
| S$0 ARF floor through 31 Dec 2027 | **Verified** | LTA/NEA release; OneMotoring footnote |
| Combined maximum S$30,000 (2026) / S$20,000 (2027) | **Verified** | LTA/NEA release para 5 |
| PM Surya Ghar CFA ₹30,000 / ₹60,000 / ₹78,000 by tier; no CFA above 3 kW | **Verified** | MNRE guidelines; PIB 12 Feb 2025; Lok Sabha Q580 (22 Jul 2026) |
| GHS/RWA ₹18,000/kWp up to 500 kWp, 3 kWp/house | **Verified** | MNRE guidelines clause 5(e)–(h); Lok Sabha Q580 |
| ₹75,021 crore outlay; 1 crore households; to 31 Mar 2027 | **Verified** | MNRE guidelines; PM India 29 Feb 2024; Lok Sabha Q4119 |
| No 2026 CFA rate change | **Strongly corroborated, not a single “no-change” notification** | Jul/Aug 2026 Lok Sabha answers restate same rates; no contrary official circular found |
| Three practitioner quotes | **Verified against published transcripts** | Volts transcript pages, dates above |
| Startup founding years | **Mostly verified; some source conflicts** | Company sites, YC/Tracxn/Dealroom/LinkedIn; conflicts flagged in table |
| Startup headcounts | **Estimates only** | LinkedIn/Exa/Tracxn/PitchBook; ranges shown |
| Startup customer/revenue/funding claims | **Not independently verified** | Out of scope for this memo; do not reuse without diligence |

**Required fields I could not verify**

- **Singapore:** no official 2027 replacement for EEAI was announced as of 29 Nov 2026. I did not verify model-by-model ARF outcomes beyond LTA’s published Annex B examples.
- **India:** I could not directly load `pmsuryaghar.gov.in` (JavaScript-rendered; returned no content), so the portal’s live subsidy calculator and state-top-up pages were not independently read. The CFA figures are from the MNRE PDF, PIB and Lok Sabha answers. I also did not verify any state-specific top-up beyond the central scheme.
- **Startups:** exact employee counts, revenue, funding and customer numbers are not audited. For **autarc** and **Kight PowerHub**, even a reliable third-party headcount range is missing.

---

## Tools & gaps

**Tools actually used**

- `websearch` — for LTA/NEA releases, MNRE/PIB/Lok Sabha documents, Volts transcripts, and startup profiles.
- `webfetch` — to read the LTA news release, OneMotoring tax-structure page, three Volts transcript pages, and the Kight PowerHub site directly.
- No MCP resources, databases or local files were used. No files were created or edited.

**What remained unverified / weak**

1. **PDF access was indirect.** `webfetch` could not parse the MNRE and LTA PDFs (`application/pdf` unsupported), so the PDF text came through search-result extracts of the official documents. The HTML LTA pages and Volts transcripts were fetched directly and are stronger evidence.
2. **The Indian national portal is a JS app.** `pmsuryaghar.gov.in` returned no readable content. I substituted the MNRE guidelines PDF, PIB releases and two 2026 Lok Sabha answers.
3. **No 2026 PM Surya Ghar amendment was found**, but absence of evidence is not proof. The July/August 2026 parliamentary answers are the best confirmation that the rates were unchanged.
4. **Startup headcounts are not comparable across sources.** LinkedIn “employees” is self-reported; Exa/Tracxn/PitchBook model or scrape it differently. The table gives ranges for that reason.
5. **The startup list is a screening sample, not a census.** It intentionally prioritises companies where founding year and product scope could be checked. There are likely 2022+ V2G and smart-charging companies omitted because their headcount or founding date could not be verified to the same standard.