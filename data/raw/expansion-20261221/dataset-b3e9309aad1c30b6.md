---
pretty_name: Voltaris Energy Systems - Synthetic Enterprise Corpus
license: cc-by-4.0
language:
- en
size_categories:
- 100K<n<1M
task_categories:
- question-answering
- text-retrieval
- document-question-answering
- table-question-answering
tags:
- synthetic
- rag
- enterprise
- retrieval
- ocr
- multi-hop
- energy
- fictional-company
configs:
- config_name: file_index
  data_files: _MANIFEST/file_index.parquet
  default: true
---
# Voltaris Energy Systems — Synthetic Enterprise Corpus

> **Suitable for RAG projects.** This is a large, fully synthetic enterprise corpus (~140k files, ~19 GB) for building, stress-testing and evaluating Retrieval-Augmented Generation systems. It simulates the internal knowledge base of a fictional company, Voltaris Energy Systems, with cross-referenced documents, emails, tickets, source code, logs, scanned PDFs needing OCR, and multi-million-row tables. A grounding "canon" gives verifiable answers for retrieval evaluation. For a small starter set, see the companion dataset [`shiivamchauhan/heliovolt-rag-testbed`](https://huggingface.co/datasets/shiivamchauhan/heliovolt-rag-testbed).

## About the dataset

Voltaris Energy Systems, Inc. is an invented smart-metering and distributed-energy company. Every person, customer, product, incident and financial figure is fictional and generated from a seeded script, so the data contains no real personal or proprietary information. Documents deliberately cross-reference each other and include stale or contradictory material, so a RAG system has to handle multi-hop questions and superseded sources. The sections below give the details.

A complete, internally consistent set of **fictional** internal company data,
built as a retrieval corpus for a company-specific RAG chatbot.

Everything here is synthetic. The company, its people, customers, suppliers,
products, incidents and financials do not exist. No real personal data,
proprietary information, or copyrighted material is included.

## At a glance

| | |
|---|---:|
| Files | **139,808** |
| Total size | **19.3 GiB** |
| Estimated tokens (text-bearing formats) | **~7.54 billion** |
| — of which narrative prose, tickets, email, chat, transcripts | **~627 million** |
| — of which delimited structured data and logs | **~6.91 billion** |
| Binary files excluded from the token estimate (PDF/XLSX/DOCX/PPTX/Parquet/ZIP) | 12,890 |
| PDFs | 11,932 (incl. **909 image-only, OCR-required**) |
| Markdown documents | 36,662 |
| Emails (`.eml`) | 80,092 |
| Support tickets (threaded) | 239,994 |
| Distinct file extensions | 30+ |

Full breakdown: `_MANIFEST/STATS.md`. Per-file index: `_MANIFEST/file_index.csv`
(also `.jsonl` and `.parquet`).

---

## 1. The company

**Voltaris Energy Systems, Inc.** (NASDAQ: `VLTS`) designs revenue-grade
electricity metering hardware and operates the cloud platform that utilities use
to measure, validate, bill and dispatch distributed energy.

| | |
|---|---|
| Founded | 2011, Austin, Texas |
| Employees | 2,408 across 9 sites |
| FY2026 revenue | $1,121.4M |
| ARR | $648M |
| Endpoints under management | 31.4M |
| Fiscal year end | 31 January |
| CEO | Dr. Ingrid Solvang |
| CTO | Rafael Okonkwo |

Product lines: **GridSense** (meters, submeters, gateways, transformer sensors),
**Pulse** (meter data management), **Ledger** (billing and market settlement),
**Flux** (virtual power plant / demand response), **Atlas** (field service),
**AegisEdge** (device identity and OTA firmware), **Pulse Insight** (forecasting,
disaggregation, theft detection).

This domain was chosen deliberately: it generates every class of enterprise data
you would want to test a RAG system against — regulated compliance, hardware
engineering, cloud architecture, enormous time-series telemetry, field
operations, finance, legal contracts, and customer support.

### Start here

Read **`00_COMPANY_CANON/`** first. Those ten documents are the grounding truth:
company facts, org chart, products and prices, customers, service catalogue,
incident register, programmes, policies, and a glossary of every identifier
convention and acronym used anywhere in the corpus. `canon.json` is the same
content machine-readable; `employee_directory.csv` is the full 2,408-person roster.

---

## 2. Why the corpus is internally consistent

Every generator imports a single module (`_gen/canon.py`) that defines the
company's entities. The result is a corpus that cross-references itself, which
is what makes it useful for evaluating retrieval rather than just load-testing it:

- **Incident `INC-2026-0219`** (a tenant-isolation defect) appears in its
  postmortem, in the risk register as `RSK-002`, in board deck slides, in a Go
  source comment explaining why the code rejects a missing tenant claim, in the
  README of the affected repository, in support tickets, and in an email thread.
- **Firmware 4.8.2** is marked WITHDRAWN in the canon, is the subject of
  `INC-2026-0530`, is referenced by the field service bulletin, and appears in
  telemetry rows as a version still present on unrecovered devices.
- **Customers** carry a stable account number, ISO market, endpoint count, ARR,
  renewal date, support plan and named account team across contracts, invoices,
  QBR notes, tickets, CRM exports and the data warehouse.
- **Structured tables join — verified.** `service_points.csv` is the authoritative
  universe of 4,001,674 service points, laid out in contiguous per-tenant ID ranges
  so identifiers are globally unique even where tenants share an ISO market. Every
  other table draws from that same space, and `device_serial` is a deterministic
  function of the service point. Measured on the shipped data: **100% join rate**
  from `interval_reads`, `billing_determinants`, `work_orders` and
  `flux_dispatch_events` into `service_points`, with **0 device_serial mismatches**
  across 300k sampled rows. `gl_journal_entries.csv` is emitted as balanced DR/CR
  pairs, so the ledger foots exactly.

A deliberate set of **contradictions and stale documents** is also present —
superseded ADRs, deprecated policies, documents whose `status:` front matter says
`Superseded`, and a withdrawn firmware release. Real corpora contain these, and a
good RAG system should handle them.

---

## 3. Directory layout

| Folder | Contents |
|---|---|
| `00_COMPANY_CANON/` | **Grounding truth.** Company bible, org chart, glossary, `canon.json`, employee directory |
| `01_corporate/` | Board minutes, strategy, OKRs, all-hands notes, policies & SOPs, annual reports (PDF), board decks (PDF) |
| `02_hr_people/` | Handbook, job descriptions, training, performance, benefits, payslips (PDF) |
| `03_finance/` | Budgets, close packages, revenue memos, audit, invoices (PDF) |
| `04_legal_compliance/` | MSAs, SOWs, DPAs, NDAs, regulatory filings, certifications (PDF) |
| `05_engineering/` | ADRs, RFCs, runbooks, postmortems, design docs, **source repositories**, OpenAPI/GraphQL/protobuf, Terraform, Kubernetes |
| `06_hardware/` | Design specs, ECOs, test reports, datasheets, BOMs, mechanical drawings |
| `07_product_pm/` | PRDs, roadmaps, release notes, user research |
| `08_sales_crm/` | Account plans, QBRs, proposals, battlecards, pipeline |
| `09_marketing/` | Whitepapers (PDF), case studies, campaigns, web copy |
| `10_customer_support/` | Knowledge base articles, **threaded support tickets (JSONL)** |
| `11_field_operations/` | Installation manuals, field bulletins, work orders, site surveys |
| `12_it_security/` | Threat models, pentest reports, access reviews, control narratives, **application/access/syslog/audit logs** |
| `13_manufacturing_supply/` | Work instructions, yield analyses, CAPAs, POs, calibration certificates, shipping docs |
| `14_data_warehouse/` | **The large structured datasets** + data dictionaries + long PDF data appendices + Parquet |
| `15_communications/` | Email (`.eml` + `.mbox`), chat exports (JSONL), meeting transcripts (VTT/SRT/TXT), memos |
| `16_scanned_archive/` | **Image-only PDFs with no text layer — OCR required** |
| `17_misc_formats/` | XLSX, DOCX, PPTX, XML, SQL, YAML/TOML/INI, HTML, GeoJSON, ICS, notebooks, TSV, ZIP |
| `_MANIFEST/` | Index of every file (CSV / JSONL / Parquet) and corpus statistics |
| `_gen/` | The generators. Everything is reproducible from a fixed seed |

---

## 4. File formats present

**Text and markup** — `.md` (YAML front matter), `.txt`, `.html`, `.xml`,
`.yaml`, `.toml`, `.ini`, `.properties`, `.sql`, `.proto`, `.graphql`

**Data** — `.csv` (up to 20M rows in a single file), `.tsv`, `.json`, `.jsonl`,
`.parquet`, `.geojson`, `.zip`

**Documents** — `.pdf` (three difficulty tiers, below), `.docx`, `.xlsx`, `.pptx`

**Communications** — `.eml`, `.mbox`, `.vtt`, `.srt`, `.ics`

**Code** — `.py`, `.go`, `.ts`, `.c`, `.tf`, plus Dockerfiles, Makefiles,
`CODEOWNERS`, `.env.example`, `.ipynb`

**Logs** — `.log` (JSON lines, Apache-style access, and syslog formats)

---

## 5. The PDFs, by difficulty

This is where most document-ingestion pipelines fail, so the corpus covers three
tiers deliberately:

**Tier 1 — plain text PDFs.** Invoices, payslips, purchase orders, work orders,
packing lists, calibration certificates. Clean single-column text and simple
tables. Text extracts trivially.

**Tier 2 — complex layout PDFs.** Whitepapers, annual reports, datasheets,
architecture documents, test reports, contracts, installation manuals, bills of
materials, board decks.  These contain:
- multi-column layouts, pull quotes, callouts and sidebars
- running headers/footers and `Page N of M` numbering
- **vector charts** (stacked bars, log-scale accuracy sweeps against limit lines,
  EMC frequency scans, Pareto charts, SLO burn-down, load curves)
- **hand-built SVG diagrams**: layered platform architecture, UML-style sequence
  diagrams, AMI field-network topology, and **dimensioned mechanical drawings
  with engineering title blocks**
- tables that break across pages with repeating headers
- landscape pages (board decks), certificate layouts with decorative borders
- BOMs running 250+ line items over a dozen pages
- data appendices of **80 to 480 pages** of dense tabular data

**Tier 3 — scanned, image-only PDFs (`16_scanned_archive/`).** Real documents
re-rendered as images with page skew, paper tint, scanner edge shadow, speckle
and Gaussian noise, blur, and JPEG compression artifacts. **These have no text
layer at all** — `pdfplumber` and `pypdf` return an empty string. They require
OCR (`pytesseract` / `rapidocr`, both already available in this environment).

Verify for yourself:

```python
import fitz
doc = fitz.open("16_scanned_archive/scanned_invoices/<file>.pdf")
print(repr(doc[0].get_text()))   # ''  -> OCR required
```

---

## 6. The large structured datasets

In `14_data_warehouse/`:

| Dataset | Approx. rows | Notes |
|---|---:|---|
| `interval_reads/interval_reads_2026-07_full.csv` | 20,000,000 | Single 3.9 GB monster file for loader stress-testing |
| `interval_reads/interval_reads_2026-{04,05,06,08,09}.csv` | 8,000,000 each | Monthly partitions |
| `billing_determinants.csv` | 5,000,000 | Joins to service points and tariff versions |
| `service_points.csv` | 4,000,000 | Premise master with geography matched to country |
| `platform_audit_log.csv` | 3,000,000 | Who did what, per tenant |
| `device_telemetry_events.csv` | 6,000,000 | Heartbeats, faults, OTA, attestation |
| `gl_journal_entries.csv` | 2,000,000 | Balanced DR/CR pairs — the journal actually foots |
| `flux_dispatch_events.csv` | 2,000,000 | Demand-response dispatch and settlement |
| `work_orders.csv` | 1,500,000 | Field visits, outcomes, costs |
| `manufacturing_ict_results.csv` | 1,200,000 | Factory test measurements with limits |
| `support_tickets_export.csv` | 800,000 | Flat ticket export |
| `hr/payroll_register.csv` | ~79,000 | 33 months × full roster |
| `parquet/*.parquet` | 200k–1.2M each | Columnar mirrors, zstd |

Data is not uniform noise. Interval loads follow a double-humped daily profile
with seasonal amplitude and per-premise lognormal scale; read quality is ~98.3%
actual with the rest estimated, missing or edited; a small fraction of devices
carry tamper flags; the GL balances; factory measurements sit inside their
stated limits except for a realistic failure rate.

---

## 7. Suggested uses

- **Retrieval evaluation.** The canon gives you ground truth, so you can write
  questions with verifiable answers ("Which firmware release was withdrawn, and
  which incident caused it?" → 4.8.2, `INC-2026-0530`).
- **Multi-hop questions.** "Which customers were affected by the incident that
  caused the largest SLA credits, and who is their account executive?" requires
  joining the incident register, the customer table and the account team table.
- **Format robustness.** Feed it the scanned archive and the 480-page appendices.
- **Chunking strategy.** YAML front matter on every Markdown file gives you
  metadata to filter on: `classification`, `department`, `owner_eid`, `status`.
- **Handling stale information.** Some documents are marked `Superseded` or
  `Deprecated` and contradict current canon — on purpose.
- **Structured + unstructured hybrid.** Questions that need both a SQL-style
  aggregate and a narrative explanation.

---

## 8. Regenerating or extending

```bash
cd _gen

python canon.py                      # print entity counts, validate canon
python g_canon_docs.py               # rewrite 00_COMPANY_CANON/
python g_docs.py --list              # list document groups
VOLTARIS_SCALE=3 python g_docs.py --all
python g_structured.py --all         # the large CSVs
python g_comms.py --all              # tickets, email, chat, transcripts
python g_pdf.py --all                # all PDF tiers (run 'scans' last)
python g_misc.py --all               # xlsx, docx, pptx, code, logs, configs
python g_manifest.py                 # rebuild the file index and stats
```

`VOLTARIS_SCALE` multiplies document counts and row counts (default `1.0`).
All randomness is seeded from `canon.SEED`, so the corpus is reproducible.

To change the company itself, edit `_gen/canon.py` and rerun. Every generator
picks up the new entities.

---

## 9. Caveats

- All content is machine-generated from templates and phrase banks (493 distinct
  sentence frames across 10 genre banks, with slot-filling from canon). Individual
  sentences are domain-plausible and internally consistent, but this is not
  human-written prose; it will not fool a careful reader on style. Measured
  sentence uniqueness within a document averages ~82% — ADRs and postmortems run
  98–100%, while contracts and policies repeat boilerplate more, as real ones do.
- Numbers within a document are made coherent (a financial line item gets a
  magnitude that fits the line item; a metric gets units that fit the metric),
  but the corpus is not a working financial model.
- The token estimate in `_MANIFEST/STATS.md` uses measured bytes-per-token ratios
  per format and excludes binary containers (PDF, XLSX, DOCX, PPTX, Parquet, ZIP),
  so the true retrievable total is higher than the figure shown.
