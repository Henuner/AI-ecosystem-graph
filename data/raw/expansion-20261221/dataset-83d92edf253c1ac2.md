---
license: cc-by-4.0
language:
- en
- es
- fr
task_categories:
- summarization
- text-generation
- question-answering
- translation
- text-classification
tags:
- government
- civic
- local-government
- meetings
- public-records
- open-data
- transparency
- united-states
- canada
- api
pretty_name: MyTown — US & Canadian local-government meetings
size_categories:
- 1M<n<10M
configs:
  - config_name: municipalities
    data_files: data/municipalities.parquet
  - config_name: meetings
    data_files: data/meetings.parquet
  - config_name: briefs
    data_files: data/briefs.parquet
  - config_name: decisions
    data_files: data/decisions.parquet
  - config_name: briefs_i18n
    data_files: data/briefs_i18n.parquet
  - config_name: roundups
    data_files: data/roundups.parquet
  - config_name: transcripts
    data_files: data/transcripts.parquet
  - config_name: census_demographics
    data_files: data/census_demographics.parquet
  - config_name: meeting_texts
    data_files: data/meeting_texts.parquet
  - config_name: campaign_finance
    data_files: data/campaign_finance.parquet
  - config_name: canada_demographics
    data_files: data/canada_demographics.parquet
  - config_name: home_value_trend
    data_files: data/home_value_trend.parquet
  - config_name: federal_awards
    data_files: data/federal_awards.parquet
  - config_name: civic_records
    data_files: data/civic_records.parquet
  - config_name: decision_geo
    data_files: data/decision_geo.parquet
  - config_name: decision_echo
    data_files: data/decision_echo.parquet
  - config_name: decision_nonprofit
    data_files: data/decision_nonprofit.parquet
  - config_name: matters
    data_files: data/matters.parquet
  - config_name: officials
    data_files: data/officials.parquet
  - config_name: member_votes
    data_files: data/member_votes.parquet
  - config_name: people
    data_files: data/people.parquet
  - config_name: people_aliases
    data_files: data/people_aliases.parquet
  - config_name: person_vote_stats
    data_files: data/person_vote_stats.parquet
  - config_name: cf_transactions
    data_files: data/cf_transactions.parquet
  - config_name: gov_payments
    data_files: data/gov_payments.parquet
  - config_name: dot_projects
    data_files: data/dot_projects.parquet
  - config_name: infrastructure_projects
    data_files: data/infrastructure_projects.parquet
  - config_name: sba_loans
    data_files: data/sba_loans.parquet
  - config_name: business_patterns
    data_files: data/business_patterns.parquet
  - config_name: school_stats
    data_files: data/school_stats.parquet
  - config_name: literacy
    data_files: data/literacy.parquet
  - config_name: staar_results
    data_files: data/staar_results.parquet
  - config_name: school_finance
    data_files: data/school_finance.parquet
  - config_name: crime_stats
    data_files: data/crime_stats.parquet
  - config_name: crime_incidents
    data_files: data/crime_incidents.parquet
  - config_name: gov_finances
    data_files: data/gov_finances.parquet
  - config_name: building_permits
    data_files: data/building_permits.parquet
  - config_name: election_results
    data_files: data/election_results.parquet
  - config_name: official_elections
    data_files: data/official_elections.parquet
  - config_name: ballot_measures
    data_files: data/ballot_measures.parquet
  - config_name: ma_election_results
    data_files: data/ma_election_results.parquet
  - config_name: official_bridges
    data_files: data/official_bridges.parquet
  - config_name: officials_tenure
    data_files: data/officials_tenure.parquet
  - config_name: council_districts
    data_files: data/council_districts.parquet
  - config_name: food_inspections
    data_files: data/food_inspections.parquet
  - config_name: gov_contracts
    data_files: data/gov_contracts.parquet
  - config_name: public_salaries
    data_files: data/public_salaries.parquet
  - config_name: service_requests_rollup
    data_files: data/service_requests_rollup.parquet
  - config_name: service_requests_recent
    data_files: data/service_requests_recent.parquet
  - config_name: bps_permits
    data_files: data/bps_permits.parquet
  - config_name: fiscal_health
    data_files: data/fiscal_health.parquet
  - config_name: pension_state
    data_files: data/pension_state.parquet
  - config_name: business_formations
    data_files: data/business_formations.parquet
  - config_name: property_sales
    data_files: data/property_sales.parquet
  - config_name: lobbying_registrations
    data_files: data/lobbying_registrations.parquet
  - config_name: official_disclosures
    data_files: data/official_disclosures.parquet
  - config_name: lobbying_expenditures
    data_files: data/lobbying_expenditures.parquet
  - config_name: muni_financials
    data_files: data/muni_financials.parquet
  - config_name: local_sales_tax
    data_files: data/local_sales_tax.parquet
  - config_name: muni_debt
    data_files: data/muni_debt.parquet
  - config_name: fiscal_stress_official
    data_files: data/fiscal_stress_official.parquet
  - config_name: nonprofits
    data_files: data/nonprofits.parquet
  - config_name: state_bills
    data_files: data/state_bills.parquet
  - config_name: state_votes
    data_files: data/state_votes.parquet
  - config_name: state_legislators
    data_files: data/state_legislators.parquet
  - config_name: air_quality
    data_files: data/air_quality.parquet
  - config_name: water_violations
    data_files: data/water_violations.parquet
  - config_name: college_stats
    data_files: data/college_stats.parquet
  - config_name: warn_notices
    data_files: data/warn_notices.parquet
  - config_name: professional_licenses
    data_files: data/professional_licenses.parquet
  - config_name: police_stops_rollup
    data_files: data/police_stops_rollup.parquet
  - config_name: assisted_contracts
    data_files: data/assisted_contracts.parquet
  - config_name: lihtc_projects
    data_files: data/lihtc_projects.parquet
  - config_name: insured_mortgages
    data_files: data/insured_mortgages.parquet
  - config_name: subsidized_households
    data_files: data/subsidized_households.parquet
  - config_name: debt_issues
    data_files: data/debt_issues.parquet
  - config_name: fac_audits
    data_files: data/fac_audits.parquet
  - config_name: fac_findings
    data_files: data/fac_findings.parquet
  - config_name: fema_grants
    data_files: data/fema_grants.parquet
  - config_name: usda_rd_properties
    data_files: data/usda_rd_properties.parquet
---

# MyTown — open dataset of US & Canadian local-government meetings

**The documents themselves, not just the metadata.** Most civic datasets publish meeting
titles, dates and links. This one publishes **2,391,873 full text extractions of
the primary documents** — the actual agendas and minutes, pulled out of the PDFs — alongside
**13,884,109 per-member roll-call votes** and **63,239,732 campaign-finance
transactions**, all joinable on the same keys.

That combination is the point: you can go from *what a council discussed*, to *how each member
voted on it*, to *who funded those members*, without leaving the dataset — at national scale,
under CC-BY, with every row carrying a link back to the government's own copy.

Daily-refreshed, scraped from **official municipal portals** (80 tables, ~187M rows).

**As of 2026-12-20:**
- **2,696,459 meetings** across **8,632 local-government bodies** — all **50 US states** and **11 Canadian provinces/territories**
- **68,241 full meeting transcripts** — ~85,342 hours of meeting audio machine-transcribed (Whisper)
- **2,260,367** plain-English agenda briefs · **1,167,145** decision records from minutes · **175,612** ES/FR translations · **22,319** weekly city roundups
- **2,391,873** raw agenda/minutes text extractions (real source text, not AI)
- **6,930** municipalities with Census/StatCan demographics · **4,352** with Zillow home-value trends · **40,669** federal awards · **3,410,893** campaign-finance transactions · **232,163** building permits &amp; business licenses
- **66 portal platforms**: agendaquick, arcgis-crime, boardbook, boarddocs, catalis, catalis-qscend, civicclerk, civicplus, civicplus-archive, civicplus-calendar, civicplus-documentcenter, civicplus-static, civicweb, clerkbase, custom, diligent, drupal-events, escribe, evogov, gdrive, govaccess, govoffice, granicus, gworks, haverhill, iqm2, la_boards, laserfiche, legistar, legistar-insite, lynn, miamidade-gov, minneapolis-lims, montreal, mostwanted, municipalimpact, municode, nola_boards, none, novusagenda, nv_notice, onbase, peabody, primegov, quarantined:boarddocs, quarantined:civicclerk, quarantined:civicplus, quarantined:escribe, quarantined:granicus, quarantined:legistar, quarantined:legistar-insite, quarantined:primegov, quarantined:revize, quebec-city, revize, ri_sos, rocketfusion, sharepoint, socrata-crime, socrata-food, towncloud, townweb, tribe, ut_pmn, wa_utc, wordpress

### ⚠️ Coverage limits — read before you treat any count here as a total

**This is not every local-government meeting in the US and Canada, and it is not a random or
representative sample of them.** There is no national register of local meetings to be complete
against; there are thousands of separate publishers, and this corpus is the union of the ones we
could read. Concretely:

- **Coverage is uneven by design of the sources, not by choice.** It is deepest where a
  government runs a structured records platform with an API, thinner where a small town posts a
  PDF to a webpage, and absent where nothing is posted online or where no adapter exists yet.
- **Several layers are first-run rather than exhaustive** — permits and licences, roll-call
  votes, campaign finance, transcripts, election results. Each covers only the publishers named
  in its own columns. `member_votes` in particular is not a national roll-call corpus: most
  bodies never publish a roll call at all.
- **`municipalities` still contains duplicate registrations** of the same place (the same slug
  registered more than once). Count `DISTINCT slug`, not rows, for a jurisdiction figure.
- **`meetings` is a count of RECORDS, not of distinct meetings.** About 1.6% of US rows duplicate
  another row on `(slug, meeting_date, source_id)`. De-duplicate on that triple before
  aggregating.
- **`meeting_date` is TEXT** and carries real source garbage (sentinel dates such as `9999-…`,
  filename typos). Bound it before using it, e.g. `meeting_date BETWEEN '1990-01-01' AND '2030-01-01'`.
- **A place with no recent rows is not a place that stopped meeting.** It may be quiet or
  seasonal, its portal may have changed, or our collection of it may have stopped. The data
  cannot tell those apart and this card does not guess.

**Every count in this card is a floor on what exists, never a total.** Per-place coverage and
freshness: <https://mytown.theboringparts.com/coverage/>.

### What you can do with it

**A supervised summarization set for a domain nobody has covered.** `meeting_texts` joined to
`briefs` gives **2,260,367 (long source document → written summary) pairs** over real
government prose. Joined to `decisions` it gives **1,167,145 (minutes → structured
outcome)** pairs — vote tallies, dollar amounts, ordinance numbers. Both are LLM-written (see
the caveats below), so treat them as a strong baseline to beat, not gold labels.

```python
# How every council member in one city actually voted — straight off the Hub, no download.
import duckdb
base = "https://huggingface.co/datasets/jazzypajamas/mytown-local-gov-meetings/resolve/main/data"
duckdb.sql(f'''
  SELECT v.member_name, v.vote, count(*) AS n
  FROM   read_parquet('{base}/member_votes.parquet')   v
  JOIN   read_parquet('{base}/municipalities.parquet') mu ON mu.id = v.muni_id
  WHERE  mu.name = 'Nashville'
  GROUP BY 1, 2 ORDER BY 3 DESC LIMIT 10
''').show()
# Tom Cash  yea  208 · Burkley Allen  yea  207 · Kyonzte Toombs  yea  200 ...
```

Also good for: **RAG / civic assistants** grounded in linked primary sources; **long-context
evaluation** (agenda packets run to hundreds of pages); **retrieval** over
2,391,873 documents with real, messy government formatting; and
**cross-referencing** any municipality against demographics, home values, federal spending,
audits, permits and salaries by `muni_id`.

## Usage
```python
from datasets import load_dataset

# one table (a "config") at a time — meetings, briefs, decisions, transcripts, ...
meetings = load_dataset("jazzypajamas/mytown-local-gov-meetings", "meetings", split="train")
briefs   = load_dataset("jazzypajamas/mytown-local-gov-meetings", "briefs", split="train")
```
```python
# or read the Parquet directly with pandas / DuckDB
import pandas as pd
base = "https://huggingface.co/datasets/jazzypajamas/mytown-local-gov-meetings/resolve/main/data"
df = pd.read_parquet(f"{base}/decisions.parquet")
```
```sql
-- or grab the whole thing as one SQLite file (joins already set up):
--   https://huggingface.co/datasets/jazzypajamas/mytown-local-gov-meetings/resolve/main/mytown.db.gz
SELECT m.name, mt.meeting_date, b.headline
FROM meetings mt JOIN municipalities m ON m.id = mt.muni_id
JOIN briefs b ON b.meeting_id = mt.id;
```

### How the tables join
- `meetings.muni_id` → `municipalities.id` (which city/board).
- `briefs`, `decisions`, `briefs_i18n`, `transcripts`, `meeting_texts`, `decision_geo`,
  `decision_echo`, `decision_nonprofit`, `matters`, `member_votes` all key on
  **`meeting_id`** → `meetings.id` (`matters`/`member_votes` also carry `muni_id`).
- `census_demographics`, `canada_demographics`, `home_value_trend`, `federal_awards`,
  `campaign_finance`, `civic_records`, `officials`, `school_stats` all key on
  **`muni_id`** → `municipalities.id`.
- Roll-call identity: join `member_votes` → `people_aliases` on **(`muni_id`, `raw_name` =
  `member_name`)** to get `person_id`, then → `people` / `person_vote_stats` on `person_id`.
  `member_name` alone is NOT a stable identifier — the same official appears under several
  spellings, and non-people ("(None)", "Vacant 35") reach the column. Resolve identity before
  counting members, computing agreement, or scaling votes.

## Provenance
`municipalities` and `meetings` are **real records** scraped from official government
portals; each meeting row carries the URL to its primary-source agenda/minutes/video.
`meeting_texts` is real source text — raw extracted text (PDF/HTML/doc/docx) of the
document itself, not an AI summary (expect occasional OCR/formatting artifacts, no
LLM-introduced content). The context tables (`census_demographics`, `home_value_trend`,
`federal_awards`, `campaign_finance`, `civic_records`, `decision_echo`,
`decision_nonprofit`, `decision_geo`, `school_stats`) are joined from public sources — US
Census/StatCan, Zillow ZHVI, USAspending, NetFile, municipal open-data portals, EPA ECHO,
IRS EO BMF, and NCES Common Core of Data — each carrying a link back to the authoritative
record. `officials` is compiled from the real attendance recorded in the meeting documents. `people`/`people_aliases`/`person_vote_stats` are derived from `member_votes` by deterministic name matching (no LLM); `confidence` and `match_method` on `people` record how each identity was resolved, and low-confidence rows should be reviewed before use.

## ⚠️ Machine-generated columns
- `briefs`, `decisions`, `roundups`, `briefs_i18n` — **LLM-generated** text summarizing the real primary documents (derived data, not ground truth). Prompts/rules at <https://mytown.theboringparts.com/methodology/>.
- `matters`, `member_votes` — **LLM-extracted** structured fields (development items, named roll-call votes) pulled from the real agenda/minutes text. Verify against the linked source document.
- `transcripts` — **automatic speech recognition** (Whisper) of the official meeting **video**. Real audio source, but ASR output: expect errors; treat the video as authoritative.

Treat the linked source document/video as authoritative for anything that matters.

## Tables
**Core (real scraped records):**
| config | rows | notes |
|---|---|---|
| `municipalities` | 8,632 | id, slug, name, state, country, platform, kind (city/county/school/district/etc.) |
| `meetings` | 2,696,459 | body, date, location, agenda/minutes/video/detail URLs (`muni_id`) |
| `meeting_texts` | 2,391,873 | raw extracted agenda/minutes text — real source text, not AI (`meeting_id`) |

**AI-derived (grounded in the documents above):**
| config | rows | notes |
|---|---|---|
| `briefs` | 2,260,367 | plain-English agenda summary (headline, summary, notable_items, tags) |
| `decisions` | 1,167,145 | decisions from minutes (vote tallies, dollar amounts) |
| `briefs_i18n` | 175,612 | ES/FR translations of briefs |
| `roundups` | 22,319 | weekly recap per city (markdown) |
| `transcripts` | 68,241 | Whisper transcript of the meeting video (duration_s, text) |
| `matters` | 38,777 | per-agenda-item planning/zoning/development records (address, units, acreage, est_value, outcome) |
| `member_votes` | 13,884,109 | named roll-call votes (motion, member_name, vote) |

**Vote identity (who cast the vote — derived from `member_votes`, rule-based not LLM):**
| config | rows | notes |
|---|---|---|
| `people` | 80,502 | one row per official: `person_id`, canonical_name, tenure, alias list |
| `people_aliases` | 93,005 | every raw `member_name` spelling → `person_id` (join key for roll calls) |
| `person_vote_stats` | 79,172 | per-person totals: yea/nay/abstain/absent, dissent_rate, attendance_rate |

**Place context (joined from public sources, keyed by `muni_id` or `meeting_id`):**
| config | rows | notes |
|---|---|---|
| `census_demographics` | 6,476 | US Census ACS 5-yr: population, income, home value, housing units |
| `canada_demographics` | 454 | StatCan 2021 Census: population, income, home value |
| `home_value_trend` | 4,352 | Zillow ZHVI: latest value, YoY & 5-yr change, yearly series |
| `federal_awards` | 40,669 | USAspending grants/contracts to recipients in the city |
| `campaign_finance` | 3,410,893 | NetFile local campaign-finance transactions (filer, amount, contributor) |
| `civic_records` | 232,163 | building permits & business licenses from municipal open-data feeds |
| `gov_payments` | 1,474,857 | vendor payments & contracts: payee, amount, date, department. **Check `payer_level` before attributing spending to a municipality:** `municipal` rows are the local government's own money (New Orleans + Miami-Dade registers, Louisiana Act 370 expenditures, Metro Nashville vendor payments); `federal` rows are US federal awards (USAspending) linked to a municipality only by *place of performance*, not the payer. A `federal` row does NOT mean the city or county paid it. |
| `decision_geo` | 42,023 | geocoded address + building/flood context for land-use agenda items |
| `decision_echo` | 1,370 | EPA ECHO-flagged facilities tied to a meeting's subject site |
| `decision_nonprofit` | 1,556 | IRS-registered nonprofits named in a meeting's subject |
| `officials` | 254,839 | who sits on each governing body — name, office, elected/appointed, first/last meeting seen, and a link to the document the attendance line came from |
| `school_stats` | 1,070 | NCES school-district stats: enrollment, per-pupil spending, revenue |
| `ma_election_results` | 131,528 | Massachusetts SoS (PD43+) town-by-town official election returns (contest × city/town × candidate, votes) |
| `election_results` | 76,186 | official LOCAL election returns (mayor/council/school board/county): candidate, votes, winner — from state SoS + county election offices (WA SoS is explicitly public domain; CEDA CA; NC/GA/MN SoS; Clarity county tenants; big-city boards) |
| `official_elections` | 3,870 | the accountability join: roll-call voting members matched to their own election outcomes (won/lost, votes, `match_method`; ambiguous names skipped, never guessed) |

## Also available
- **Live JSON API** (keyless, CORS-open, rebuilt hourly): `…/city/<slug>/meetings.json` (meeting list) and `…/city/<slug>/city.json` (superset with all context layers). See <https://mytown.theboringparts.com/docs/>.
- **Full SQLite** copy in this repo: `mytown.db.gz` (all tables, joins ready).

## Citing this dataset

If you use MyTown in research or reporting, please cite it — attribution is also what the
CC BY 4.0 license asks for:

```bibtex
@misc{greene_mytown_2026,
  author       = {Greene, Jacob},
  title        = {MyTown: an open corpus of US and Canadian local-government
                  meetings, decisions, and roll-call votes},
  year         = {2026},
  version      = {2026.12},
  doi          = {10.57967/hf/9676},
  publisher    = {Hugging Face},
  url          = {https://huggingface.co/datasets/jazzypajamas/mytown-local-gov-meetings},
  note         = {Live site and API: https://mytown.theboringparts.com}
}
```

Or inline: *Greene, J. (2026). MyTown: an open corpus of US and Canadian local-government
meetings, decisions, and roll-call votes. https://mytown.theboringparts.com*

Browsable frontend: <https://mytown.theboringparts.com> · License: **CC BY 4.0**
(attribution: mytown.theboringparts.com).
