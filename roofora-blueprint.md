# ROOFORA — Website Architecture & Market Domination Blueprint
### The complete build spec: structure, pages, keywords, authority & conversion
*Based on real Ahrefs data from dakdekkers-vanleeuwen.nl (874 kw, 5.8K visits/mo) and eigenhuis-dakdekker.nl (€10K+/mo ad spend), plus analysis of dakadviesgroep.nl, roofix-dakdekkers.nl and the mr-dakdekker network. — July 2026*

---

## 0. The Strategy in One Paragraph

Van Leeuwen proved the model: **city pages (60% of traffic) + hyper-specific long-tail service pages that rank #1 with zero backlinks (40%)**. Eigenhuis proved the anti-model: templated city pages + bought links = 27 visits/month and a €10K/month Google Ads dependency. Roofora wins by executing Van Leeuwen's structure with *better pages*, acquiring only the clean links both competitors already validated, owning the three categories nobody occupies (**dakisolatie, EPDM, kosten/pricing**), and layering on the one thing no Dutch roofer has: a genuine tech brand (3D visualizer, digital inspection reports, transparent pricing) that earns editorial links and AI-search citations no competitor can replicate.

---

## 1. Site Architecture — The Full Tree

Domain strategy: one strong domain (roofora.nl), **no satellite sites, no subdomains for content**. Everything compounds on one root. Dutch-first (`/`), optional English later under `/en/` — never launch bilingual, launch Dutch.

```
roofora.nl/
│
├── /                                  → HOME (hub: brand + dual CTA + trust)
│
├── /diensten/                         → SERVICES HUB (Tier 1)
│   │
│   ├── SPOED (emergency intent — red path)
│   │   ├── /daklekkage/               ← "daklekkage" 1.400/mo (VL pos 3 — attackable)
│   │   ├── /dakreparatie/             ← "dak reparatie" 1.800/mo (VL pos 48!)
│   │   ├── /stormschade/              ← Roofix has it, VL doesn't
│   │   └── /spoedservice/             ← 24/7 landing, phone-first
│   │
│   ├── VERVANGEN & RENOVATIE (big-ticket intent)
│   │   ├── /dakrenovatie/
│   │   ├── /dak-vervangen/            ← "dak vervangen" 600 + "nieuw dak" 910
│   │   ├── /pannendak/                ← "dakpannen vervangen" 2.510/mo (VL pos 10.5)
│   │   ├── /plat-dak/                 ← "plat dak" 1.120 + "dakbedekking plat dak" 1.610
│   │   ├── /schuurdak-vervangen/      ← VL's #1 content page (370 visits/mo, pos 1)
│   │   └── /dakkapel-renovatie/       ← 700/mo (VL pos 16 — weak)
│   │
│   ├── MATERIALEN (comparison/consideration intent)
│   │   ├── /epdm-dak/                 ← ★ ZERO competitor coverage. Own it.
│   │   ├── /bitumen-dakbedekking/     ← 4.410/mo!! (VL pos 19 — page 2, wide open)
│   │   ├── /dakshingles/              ← 2.100 + "dakshingles leggen" 820
│   │   ├── /leien-dak/                ← 1.410 (VL pos 6 — contestable)
│   │   ├── /zinken-dak/               ← 600 (VL pos 1 — long game)
│   │   └── /dakpannen-soorten/        ← supports pannendak cluster
│   │
│   ├── ISOLATIE & VERDUURZAMING       ← ★ THE OPEN LANE (both competitors ~zero)
│   │   ├── /dakisolatie/              ← Eigenhuis's #1 AD SPEND page = proven money
│   │   ├── /dakisolatie-subsidie/     ← ISDE subsidy searches, huge intent
│   │   └── /groendak/                 ← future-proof, PR-friendly
│   │
│   ├── DETAIL & LOODWERK (VL's fortress — enter later, months 6+)
│   │   ├── /lood-en-zinkwerk/         ← "loodslab vervangen" 450, "loodslabben" 450
│   │   ├── /nokvorst/                 ← "nokvorst" 720 + "nokvorsten" 730
│   │   ├── /boeidelen-vervangen/      ← 910/mo (VL pos 5)
│   │   ├── /dakgoot/                  ← "dakgoot vervangen" 1.500/mo (VL pos 28!)
│   │   └── /schoorsteen-renovatie/    ← 1.200/mo (VL pos 22 — open)
│   │
│   └── PREVENTIE (recurring revenue + trust intent)
│       ├── /dakinspectie/             ← 700/mo, "gratis dakinspectie" 200 (proven by EH)
│       ├── /dakonderhoud/             ← nobody owns onderhoud. Sell contracts.
│       └── /dak-coaten/               ← "dakpannen coaten" 600 + "dakcoating" 600
│
├── /kosten/                           → ★ PRICING HUB (nobody has this — your moat)
│   ├── /kosten/dak-vervangen/         ← "dak vervangen kosten" 600
│   ├── /kosten/dakpannen-vervangen/   ← 1.440 + 600/mo ("...kosten" variants)
│   ├── /kosten/plat-dak/
│   ├── /kosten/dakisolatie/
│   ├── /kosten/dakkapel/
│   └── /kosten/dakgoot/
│   → Each: real price-per-m² tables + interactive calculator embed
│
├── /werkgebied/                       → CITY PAGES (Tier structure below)
│   └── /dakdekker-{stad}/             ← 40 pages, 3 waves (see §3)
│
├── /projecten/                        → PROOF ENGINE
│   └── /projecten/{stad}-{straat}/    ← every job = a page (photos, materials, review)
│
├── /kennisbank/                       → TOPICAL AUTHORITY + AI-citation layer
│   └── ~2 articles/mo (see §5 for the list)
│
├── /roof-visualizer/                  → ★ THE LINK MAGNET (free 3D/AI tool)
├── /over-ons/                         → team, faces, certificaten, verhaal
├── /reviews/                          → aggregated Google/Trustoo, schema-marked
├── /werkwijze/                        → the 5-step Roofora process
└── /contact/                          → form + phone + WhatsApp + map
```

**Architecture rules (non-negotiable):**
1. **Max 2 clicks from home to any money page.** Flat beats deep for a 200-page site.
2. **URL = keyword.** `/daklekkage/` not `/diensten/lekkage-aan-uw-dak/`. Match Dutch search language exactly.
3. **One page = one search intent.** Never merge "dakpannen vervangen" (transactional) with "soorten dakpannen" (informational) — they get separate pages that link to each other.
4. **Every service page links to: its kosten page, 2–3 sibling services, 3 nearest city pages, and 2 relevant projects.** This internal mesh is how VL's zero-backlink pages rank.

---

## 2. Page-by-Page Keyword Map (the money pages)

Priority = (volume × competitor weakness) ÷ difficulty. **P1 = build in month 1–2. P2 = month 3–4. P3 = month 5–6.**

| # | Page | Primary keyword | Vol/mo | Competitor position | Priority |
|---|------|----------------|--------|--------------------|----------|
| 1 | /bitumen-dakbedekking/ | bitumen dakbedekking | 4.410 | VL #19 (page 2!) | **P1** |
| 2 | /dakpannen-vervangen/ | dakpannen vervangen | 2.510 | VL #10.5 | **P1** |
| 3 | /kosten/dakpannen-vervangen/ | dakpannen vervangen kosten | 1.440+600 | VL #10 | **P1** |
| 4 | /dakreparatie/ | dak reparatie | 1.800 | VL #48 (!!) | **P1** |
| 5 | /daklekkage/ | daklekkage | 1.400+1.300+500 | VL #3 | **P1** |
| 6 | /dakisolatie/ | dakisolatie (+subsidie) | high | NOBODY ranks | **P1** |
| 7 | /epdm-dak/ | epdm dak(bedekking) | high | NOBODY ranks | **P1** |
| 8 | /dakgoot/ | dakgoot vervangen | 1.500+600 | VL #28 | **P1** |
| 9 | /dakshingles/ | dakshingles (+leggen) | 2.100+820+1.050 | VL #20/#6 | **P2** |
| 10 | /plat-dak/ | dakbedekking plat dak | 1.610+1.120 | VL #6.3/#2.8 | **P2** |
| 11 | /schoorsteen-renovatie/ | schoorsteen renovatie | 1.200+2.100 | VL #22 | **P2** |
| 12 | /dakkapel-renovatie/ | dakkapel renovatie | 700+450 | VL #16 | **P2** |
| 13 | /dakinspectie/ | (gratis) dakinspectie | 700+200+200 | VL #31, EH #4 | **P2** |
| 14 | /leien-dak/ | leien dak | 1.410+830 | VL #6 | **P2** |
| 15 | /dak-vervangen/ | dak vervangen (+kosten, nieuw dak) | 600+600+910 | VL #7/#20/#8 | **P2** |
| 16 | /schuurdak-vervangen/ | dak schuur vervangen (all variants) | ~640 combined | VL #1 (their best page) | **P2** |
| 17 | /dak-coaten/ | dakpannen coaten / dakcoating | 600+600+370 | VL #8/#26 | **P3** |
| 18 | /nokvorst/ | nokvorst(en) | 720+730 | VL #4/#7 | **P3** |
| 19 | /boeidelen-vervangen/ | boeidelen vervangen | 910+260 | VL #5 (fortress) | **P3** |
| 20 | /lood-en-zinkwerk/ | loodslab vervangen, zinken dak | 450+450+600 | VL #1 (fortress) | **P3** |
| 21 | /dakonderhoud/ | dakonderhoud(scontract) | mid | nobody | **P3** |
| 22 | /stormschade/ | stormschade dak | seasonal | Roofix only | **P3** |
| 23 | /rieten-dak/ (info only) | rieten dak | 1.540 | VL #8.5 | **P3** |

**Trust-intent bonus keywords** (proven by Eigenhuis — weave into home + over-ons + reviews): *betrouwbare dakdekker* (170), *erkende dakdekker* (150), *goede dakdekker* (150), *beste dakdekkersbedrijf*. These convert disproportionately — homepage title tag should carry "betrouwbaar/erkend."

**Head keyword** *dakdekker* (5.890/mo, VL #6, EH #7.4): you don't target this with one page — you win it as a byproduct of total domain authority. It resolves itself around month 10–14 if everything else is executed.

---

## 3. City Pages — Done Right This Time

The evidence: VL's 107 city pages → 3.542 visits/mo. Eigenhuis's 57 city pages → 27 visits/mo. **Same tactic, opposite outcomes.** The difference: page substance + domain authority + links pointed at city pages. So: fewer, heavier pages, in waves.

**Wave 1 (month 1–2) — your home turf + biggest volumes near you:**
Amsterdam (region HQ advantage), Rotterdam (1.230), Den Haag (1.100), Utrecht (1.300), Haarlem (700), Amstelveen (420), Zaanstad, Purmerend (520), Hilversum (500), Almere (1.000 + "dak almere" 3.900).

**Wave 2 (month 3–5) — high volume, VL weak (position 11+):**
Apeldoorn (1.000, VL#12), Zoetermeer (800, VL#18), Amersfoort (800, VL#13), Nijmegen (700, VL#16), Eindhoven (1.000, VL#10), Breda (800), Leiden (450), Alkmaar (480), Gouda (400), Delft.

**Wave 3 (month 6–9) — fill the map:**
Tilburg (910), Zwolle (600), Oss (600), Enschede (610), Roosendaal (620), Ede (530), Zeist (540), Lelystad (560), Helmond (530), Deventer (450). Stop at ~40 total.

**The city page template that actually ranks (every element mandatory):**
1. H1: "Dakdekker {Stad} — binnen 24 uur op locatie" + local phone number
2. 150 words of genuinely local copy (roof types typical for that city's housing stock — Amsterdam grachtenpanden ≠ Almere nieuwbouw; this is what templated pages never do)
3. **2–3 real local projects** embedded from /projecten/ with photos + street name
4. Local reviews (filtered by city from your review pool)
5. Services grid → links to the 6 main service pages
6. FAQ block: "Wat kost een dakdekker in {Stad}?" / "Hoe snel kan een dakdekker in {Stad} komen?" (→ AI Overview bait)
7. Embedded Google Map + service radius, `LocalBusiness` + `Service` + `FAQPage` schema
8. Quote form with city pre-filled

**Rule: no city page goes live until you have at least 1 real project or review from that city.** A thin city page is worse than no city page (see: Eigenhuis).

---

## 4. The /kosten/ Hub — Your Category Killer

Neither competitor has pricing content, yet "kosten" keywords carry huge volume and the highest commercial intent in the funnel. Dutch homeowners research prices obsessively before calling. The play:

- 6 kosten pages (see tree) each with: **real indicative €/m² tables per material**, factors that move price, subsidy info (ISDE for isolatie), 3 real anonymized project prices, embedded **interactive calculator** (roof type → m² → material → postcode → indication + lead capture).
- The calculator is the conversion weapon: visitors trade contact details to *get* a price, not to *ask* for one. Expect 2–4× the conversion of a "gratis offerte" form.
- These pages become the pages AI assistants cite for "wat kost een dak vervangen" — structured tables + clear ranges are exactly what AI Overviews extract.

---

## 5. Kennisbank — Topical Authority & AI-Search Layer

Two articles/month, each targeting question-intent keywords and feeding internal links to money pages. First 12 (from real search data):

1. Daklekkage: wat te doen? (stappenplan) → links /daklekkage/
2. Bitumen vs EPDM vs PVC: welke dakbedekking voor plat dak? → /epdm-dak/, /bitumen-/
3. Dakpannen vervangen: kosten, duur & werkwijze 2026 → /kosten/dakpannen-vervangen/
4. Dakisolatie subsidie 2026 (ISDE): complete gids → /dakisolatie-subsidie/
5. Hoe herken je een betrouwbare dakdekker? (checklist) ← EH ranks #61 kw's on this exact title; do it better
6. Wat is bitumen? ("wat is bitumen" 300/mo, VL #2)
7. Hoe lang gaat een dak mee? (per materiaal, tabel)
8. Dakinspectie: wat wordt gecontroleerd? (+ voorbeeld rapport PDF = lead magnet)
9. Stormschade aan je dak: verzekering & stappen (seasonal, publish Sept)
10. Plat dak onderhoud: 7 punten checklist
11. Nokvorst: wat is het en wanneer vervangen? 
12. Groendak: kosten, voordelen, subsidie

**AI-citation formatting rules for every page:** question-form H2s, direct 40–60 word answers immediately under each H2, data tables, `FAQPage` schema, updated-date visible. VL earns 86 AI Overview citations with worse content — target 150+ by month 9.

---

## 6. Authority & Link Plan (clean only — no PBN, ever)

VL's 47%-from-one-domain link network is a manual-penalty time bomb. You build the anti-fragile version:

**Month 1–2 — parity layer (~40 domains, all validated by competitor data):**
provenexpert.com (DR91), homeproved.com, Trustoo, startkabel.nl subdomains (DR78 — dakdekker., city subdomains), uwpagina.nl subdomains (DR76), come2me.nl (DR53), wonen.nl (DR53), nieuwbouw-nederland.nl (DR69), goedvinden.com (DR48), plus: KvK-linked profiles, Google Business Profile (one per vestiging), Bing Places, Werkspot, Homedeal, Zoofy, klusvergelijk-style platforms, branchevereniging listings (VEBIDAK if member), Tectum/VCA certificering pages.

**Month 3–6 — earned layer:**
- Launch the **Roof Visualizer as free public tool** → pitch to Bright, Emerce, Frankwatching, MT/Sprout, local city blogs ("Amsterdamse startup laat je dak zien vóór de verbouwing"). One tool, 20–50 editorial links, zero competitors can copy the story.
- **Data PR**: publish "Dakonderhoud Index 2026" — average roof repair prices per city (you have the data from your own quotes). Journalists love price indexes; it's infinitely linkable and re-citable yearly.
- Supplier links: Boral, dakpannen/EPDM manufacturers list certified installers — get on every list.
- Local: sponsor 2–3 local sports clubs / buurtinitiatieven in Wave-1 cities (link + brand + genuine goodwill).

**Ongoing:** every completed project → ask review (Google first, Trustoo second) via automated post-job WhatsApp. Target: 25+ new Google reviews/quarter. Reviews are both a ranking factor for the map pack and your conversion fuel.

**Anchor discipline:** 70% brand ("Roofora"), 20% URL/natural, max 10% partial keyword. VL's 1.900 exact-match anchors are the fingerprint that gets networks caught.

---

## 7. Technical & Conversion Spec (2026-grade)

**Stack:** Next.js (you're already on it) with SSG/ISR — every page pre-rendered. The 3D house: lazy-load below LCP, static poster image first paint, `<model-viewer>` or R3F loaded on interaction, mobile gets optimized GLB or falls back to image. **LCP < 2.0s, INP < 200ms, CLS < 0.1 on 4G mobile — measured, not assumed.**

**Schema everywhere:** `RoofingContractor` (org-level, sitewide) + `Service` + `FAQPage` + `AggregateRating`/`Review` + `BreadcrumbList`. Project pages: `ImageObject` galleries. Kosten pages: structured tables (no images of tables — AI can't read those).

**Conversion layer (every page):**
- Sticky header: phone (click-to-call) + WhatsApp + "Gratis dakinspectie" button. Mobile: sticky bottom bar with Bel / WhatsApp / Offerte.
- Hero dual path: 🔴 "Spoed? Bel direct — binnen 24u op locatie" / 🔵 "Plannen? Bereken je prijs in 2 minuten"
- Multi-step form (5 steps, photo upload at step 4, contact last). Never Roofix's 8-field wall.
- Trust strip above the fold: ★4.9 Google (linked, live count) · Erkend & VCA · Geen aanbetaling · Gratis inspectie
- Callback promise: "Wij bellen binnen 15 minuten" (then actually do — speed-to-lead wins the deal, not the website)
- Exit-intent on service pages: gratis dakinspectie offer.

---

## 8. Roadmap & KPIs

| Phase | Months | Build | Target |
|-------|--------|-------|--------|
| Foundation | 1–2 | NL site live, 8 P1 pages, 10 Wave-1 city pages, calculator v1, 40 directory links, GBP setup | Indexed + first leads from brand & long-tail |
| Expansion | 3–5 | P2 pages, kosten hub complete, Wave-2 cities, visualizer public launch + PR, kennisbank running | 300+ kw ranking, 1.5–2K visits/mo, 40+ AI citations |
| Assault | 6–9 | P3 pages, Wave-3 cities, data-PR index, 100+ reviews, contest bitumen/dakgoot/schoorsteen top-3 | 4–6K visits/mo (= VL parity), top-10 for "dakdekker" |
| Dominance | 10–14 | Double down on winners, EN version if B2B demand, dakonderhoud contract product | #1–3 on 15+ money keywords, organic > all competitors combined |

**Weekly dashboard:** leads by source · calls (tracked numbers per channel) · form/calculator completion rate · rankings on the 23 money keywords · GBP actions · new reviews · Core Web Vitals.

---

## 9. The 10 Commandments (print this)

1. Dutch first. Every URL, every H1, every word.
2. Phone number visible on every screen, every device, always.
3. No page without a job to do (a keyword + an intent + a CTA).
4. No city page without a real local project on it.
5. Prices published. Fear of transparency is the competitors' weakness, not yours.
6. Every job ends with a review request. No exceptions.
7. Links are earned or listed — never bought, never networked.
8. Answer questions in 50 words with a table nearby (AI citations follow).
9. Speed-to-lead: 15 minutes or the lead is someone else's.
10. The 3D visualizer is the brand. Everything else is the business. Build both.
