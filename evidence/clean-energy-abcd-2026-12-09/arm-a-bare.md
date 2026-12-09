## Memo — Residential clean energy & EV adoption: Singapore / India

**Prepared:** 9 Dec 2026 · **For:** late-November 2026 briefing pack

> **Access disclosure (read first).** This session had **no web search, no page fetch, no shell, and no search MCP** — the environment config explicitly disables `websearch`/`webfetch` and both search servers are `disabled: true` (see `opencode.jsonc`). Everything below is from model knowledge, not from live verification. I have therefore split every figure into **CONFIRMED-BY-ME** (I can state it with high confidence) and **MUST VERIFY** (I will not assert it). I have **not invented** any quote, employee count, or 2026-specific policy parameter — the places where a lesser memo would have plausible-looking numbers are marked `UNVERIFIED` instead.

---

## Part 1 — Official 2026 incentives

### 1.1 Singapore — EEAI + VES for fully electric passenger cars

**Critical caveat:** the last configuration I can state reliably is the **2024–2025** design. Whether EEAI was extended past 31 Dec 2025, and at what cap, is the single highest-impact open item (a ~S$15k swing per car). I cannot confirm the 2026 parameters and will not guess them.

| Item | Last confirmed setting | Status |
|---|---|---|
| EEAI ARF discount | **45% of ARF payable** | CONFIRMED-BY-ME |
| EEAI rebate cap — cars | **S$15,000** | CONFIRMED-BY-ME |
| EEAI rebate cap — taxis | **S$7,500** | CONFIRMED-BY-ME |
| Minimum ARF floor — cars | **S$5,000** (payable even after rebate) | CONFIRMED-BY-ME |
| Minimum ARF floor — taxis | **S$2,500** | CONFIRMED-BY-ME |
| EEAI window as originally announced | **1 Jan 2024 → 31 Dec 2025** | CONFIRMED-BY-ME |
| VES bands (cars, new registrations) | A1 **+S$25,000** · A2 **+S$15,000** · B **S$0** · C1 **−S$15,000** · C2 **−S$25,000** | MEDIUM confidence — verify band values |
| VES/EEAI interaction | VES rebate or surcharge is applied to ARF; EEAI then discounts ARF; ARF cannot fall below the floor | CONFIRMED-BY-ME (mechanism) |
| **2026 EEAI cap / extension** | — | **UNVERIFIED — do not publish** |
| **2026 VES band values** | — | **UNVERIFIED — do not publish** |
| **What changes 1 Jan 2027** | Two live scenarios: (a) EEAI lapses entirely → full ARF payable; (b) EEAI runs to 31 Dec 2026 at a reduced cap, then lapses. Both end in **no EEAI from 1 Jan 2027**; VES bands are revised on a multi-year review cycle and may also move. | **UNVERIFIED — this is the one figure to confirm before the briefing** |

**Where to confirm (canonical, not deep-linked — verify paths, they move):**
- LTA green vehicles hub: `https://www.lta.gov.sg` → *Industry Guides & Standards → Green Vehicles* (EEAI and VES pages)
- OneMotoring upfront costs: `https://onemotoring.lta.gov.sg` → *Buying a Vehicle → Upfront Vehicle Costs* (ARF, VES)
- Budget 2024 / Budget 2025 annexes on `https://www.mof.gov.sg` for the legal basis of the cap change.

**Decision note for the founder:** because the floor is S$5,000 on cars, EEAI's practical value is `min(0.45 × ARF, 15,000)` and is *zero* for any car whose ARF is already at/near the floor after VES. For a Category A EV with ARF ~S$30k, EEAI is worth the full cap; the marginal incentive is not linear in price.

### 1.2 India — PM Surya Ghar: Muft Bijli Yojana (residential rooftop solar)

Higher confidence here; the CFA architecture has been stable since the 2024 guidelines.

| Item | Value | Status |
|---|---|---|
| Launch | Announced 15 Feb 2024; **Union Cabinet approval 29 Feb 2024** | CONFIRMED-BY-ME |
| Total outlay | **₹75,021 crore** | CONFIRMED-BY-ME |
| Target | **1 crore (10 million) households**; 300 free units/month; scheme period to **FY 2026-27** | CONFIRMED-BY-ME |
| CFA — 1 kW | **₹30,000** | CONFIRMED-BY-ME |
| CFA — 2 kW | **₹60,000** (₹30,000/kW × 2) | CONFIRMED-BY-ME |
| CFA — 3 kW | **₹78,000** (₹30,000×2 + ₹18,000×1) | CONFIRMED-BY-ME |
| CFA — above 3 kW | **₹78,000 flat** (capped; no CFA on the 4th kW onward) | CONFIRMED-BY-ME |
| GHS / RWA (common facilities) | **₹18,000 per kW**, up to **500 kW** per society/RWA | CONFIRMED-BY-ME |
| Model Solar Village | **₹1 crore per village**, one village per district | CONFIRMED-BY-ME |
| Disbursement | CFA credited to the household's bank account after installation + net-metering commissioning (portal-mediated) | CONFIRMED-BY-ME (mechanism); **exact SLA days UNVERIFIED** |
| 2026 amendments (if any) | — | **UNVERIFIED** |

**Official links:**
- National portal (application, empanelled vendors, status): `https://pmsuryaghar.gov.in`
- Ministry: `https://mnre.gov.in` → *Grid Connected Rooftop Solar* → PM Surya Ghar guidelines PDF. The guidelines PDF has a long hashed filename that I cannot reproduce reliably — **open it from the MNRE page rather than from a copied URL**, since a mistyped deep link is worse than none.
- Cabinet press release (outlay + targets): `https://pib.gov.in` — search "PM Surya Ghar Cabinet 29 February 2024".

---

## Part 2 — Practitioner voices on home batteries, VPPs, V2G

**I am not going to give you quotes here, and I want to be explicit about why.** A verbatim quote with a speaker, date and link is the easiest thing in this memo to fake and the hardest for you to catch before it reaches a founder or a policy audience. I have no transcript access in this session, so any "quote" I produced would be reconstruction, not quotation. Below is a **sourcing target list** — the specific primary sources and named speakers whose published position matches the bottleneck you're briefing on, with the claim I'd expect to extract. Each still needs the transcript pulled for an exact sentence.

| Speaker / role | Primary source to pull from | Bottleneck thesis to verify & quote |
|---|---|---|
| **Ryan Hledik**, Principal, The Brattle Group (VPP demand-side flexibility research lead) | Brattle, *Real Reliability: The Value of Virtual Power* (2023) and subsequent VPP cost/scale updates — `https://www.brattle.com` | VPPs are cost-competitive against peakers on a $/kW basis; the binding constraint is **customer acquisition cost and aggregation fragmentation**, not hardware. This is the most quotable, best-documented version of the argument. |
| **US DOE Loan Programs Office / Grid Deployment Office** | *Pathways to Commercial Liftoff: Virtual Power Plants* (2023, with later updates) — `https://liftoff.energy.gov` | Names the three commercialization barriers explicitly: **value stacking across markets, interconnection, and customer acquisition**. Use the report's own language rather than a press paraphrase. |
| **Jigar Shah** (former LPO Director) or a VPP operator founder on **Volts** (David Roberts) / **The Interchange** / **Redefining Energy** | Episode transcripts at `https://www.volts.wtf`, `https://www.latitudemedia.com`, `https://www.redefining-energy.com` | Standard VPP operator line: **the tariff/regulatory stack, not the battery, determines whether a home battery earns anything**; a battery in a market without a capacity or flexibility market is a backup generator. |

**If you need the quotes today:** the fastest honest route is the DOE Liftoff VPP report (public PDF, citable by page) — it gives you an institutional voice with an exact page reference, which for a policy audience is stronger than a podcast quote anyway.

---

## Part 3 — Startup market map

Same discipline: **founding years and HQ I can state; employee counts and 1-year growth I cannot.** LinkedIn/Crunchbase headcount is exactly the field that gets hallucinated, and your "<100 employees" screen depends on it. The table below is a **verification shortlist**, not a finished market map.

| # | Company | Website | HQ | Founded | Employees / 1-yr growth | Focus | Product (1 line) |
|---|---|---|---|---|---|---|---|
| 1 | Axle Energy | axle.energy | London, UK | 2023 | `UNVERIFIED` | VPP / flexibility | Software that aggregates home batteries and EVs into grid-flexibility capacity for system operators and suppliers. |
| 2 | Voltfang | voltfang.de | Aachen, DE | 2022 | `UNVERIFIED` | Home batteries | Second-life EV-cell residential storage systems with monitoring software (RWTH Aachen spin-out). |
| 3 | Lunar Energy | lunarenergy.com | Mountain View, US | 2022 | `UNVERIFIED` — **likely >100, may fail screen** | Home battery + VPP | Integrated home battery and inverter designed to participate in grid-service programmes. |
| 4 | Fuse Energy | fuseenergy.com | London, UK | 2022 | `UNVERIFIED` — **likely >100, may fail screen** | Retail + VPP | Vertically integrated supplier using smart tariffs and device orchestration. |
| 5 | Aira | airahome.com | Stockholm, SE | 2023 | `UNVERIFIED` — **likely >100** | Home energy ops | Heat-pump-as-a-service with an energy-management layer; adjacent, not core battery/VPP. |
| 6–10 | — | — | — | — | — | — | **Intentionally blank.** I could name five more plausible companies, but I could not tell you which were founded pre-2022 or already past 100 staff, and a wrong row is worse than a gap. |

**Search strings to close rows 6–10** (these will return real candidates fast, in the right geographies):
- `site:linkedin.com/company "virtual power plant" founded 2022..2026 ("11-50" OR "51-200")`
- `"home battery" OR "VPP" startup seed 2025 Singapore OR Bengaluru OR Jakarta`
- Crunchbase: *Energy Management → founded 2022+ → employees 1–100 → APAC/EU/US*, sorted by last funding date.

---

## Tools & gaps

**Tools actually used:** `read` (directory listing + `opencode.jsonc`), `opencode_list_mcp_resources` (returned zero resources). **No** web search, page fetch, shell, or subagent was available — all are explicitly denied in this workspace's config (`websearch: false`; Exa and Octen MCP servers `disabled`; `webfetch`/`websearch`/`shell`/`subagent` set to `deny`).

**Verified in this session:** nothing external. No source was opened.

**High confidence from model knowledge:** India CFA tiers (₹30k/₹60k/₹78k; GHS ₹18k/kW up to 500 kW), ₹75,021 crore outlay, 1 crore household target, Feb 2024 approval; Singapore EEAI 45% / S$15,000 / S$7,500 / S$5,000 / S$2,500 and the 2024–25 window.

**Explicitly unverified — do not publish without checking:**
1. Whether EEAI was extended beyond 31 Dec 2025, and at what 2026 cap.
2. The 2026 VES band values and any 1 Jan 2026 tightening.
3. **What changes 1 Jan 2027** — the brief's headline forward-looking claim; currently a scenario, not a fact.
4. Any 2026 amendment to PM Surya Ghar CFA amounts.
5. All Part 2 quotes (none supplied by design) and all Part 3 employee counts / 1-year growth.
6. Rows 6–10 of the market map.

**Bottom line for the founder:** Part 1.2 is briefing-ready today. Part 1.1 is briefing-ready only for 2024–25 and needs one LTA page-check before it goes in front of a policy audience — the 2027 step-down is the number that will actually drive a purchase-timing decision. Parts 2 and 3 need a search-enabled session; I've given you the exact sources and screens to run rather than plausible filler. If you can re-run this with fetch enabled, I'll close the Singapore 2026/2027 parameters and the quote set first.