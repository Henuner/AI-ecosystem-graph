---
license: cc0-1.0
language:
  - en
pretty_name: "OpenIndica — Historical Indian Gazetteers, Censuses, Commissions & Gazettes (1880–1965)"
size_categories:
  - 100K<n<1M
task_categories:
  - text-retrieval
  - question-answering
  - tabular-classification
  - summarization
tags:
  - openindica
  - akshara
  - history
  - india
  - archive
  - public-domain
  - gazetteers
  - imperial-gazetteer
  - district-gazetteers
  - gazette-of-india
  - census-of-india
  - commissions
  - law-commission
  - economic-history
  - digital-humanities
configs:
  - config_name: default
    data_files:
      - split: train
        path: parquet/*.parquet
---

# OpenIndica — Historical Indian Gazetteers, Censuses, Commissions & Gazettes (1880–1965)

**OpenIndica** (a sister initiative of [**akshara.ink**](https://akshara.ink)) is an open, public-domain archival digitization corpus transforming high-resolution scans of **911+ foundational historical volumes (`269,478` pages across 21 collections, 1880–1965)** into clean, scholarly, multi-format digital editions with **page-level visual verification provenance** and **`99.37%` automated QA validation**.

Together with its legislative sister dataset — [**OpenIndica: Sansad (`bebhuvan/sansad-debates`)**](https://huggingface.co/datasets/bebhuvan/sansad-debates), which covers **85.46 lakh pages of Indian parliamentary proceedings, debates, bills, and committee reports (1854–2026)** — OpenIndica provides an open, verifiable primary-source digital library (**88.15 lakh pages combined**) for the administrative, demographic, economic, legal, ecological, and constitutional history of modern India.

- **Read & Search Online:** [**indica.akshara.ink**](https://indica.akshara.ink)
- **Sister Dataset (Parliamentary Debates, Bills & Reports, 1854–2026):** [`bebhuvan/sansad-debates`](https://huggingface.co/datasets/bebhuvan/sansad-debates) *(396,226 documents · 85.46 lakh pages in English & Hindi)*
- **Sister Literary & Archival Initiative:** [akshara.ink](https://akshara.ink)

---

## Corpus Inventory (21 Historical Collections · 911 QA-Verified Volumes · 269,478 Pages)

All **21 consolidated Zstd-compressed Apache Parquet tables (`512.9 MB` total)** are available directly under `parquet/<corpus>.parquet`, alongside **942 per-volume archival bundles** under `corpora/<corpus>/<doc_id>/`.

| Thematic Series | Corpus Slug | Volumes | Digitized Pages | Automated QA Pass | Parquet File |
|---|---|---:|---:|---:|---|
| **Imperial & Provincial District Gazetteers** *(475 vols · 161,414 pp)* | `imperial-gazetteer-1907` | 24 | 11,300 | 99.3% | `parquet/imperial-gazetteer-1907.parquet` |
| | `district-gazetteers-up` *(United Provinces)* | 101 | 43,593 | 99.5% | `parquet/district-gazetteers-up.parquet` |
| | `district-gazetteers-punjab` | 111 | 27,181 | 99.2% | `parquet/district-gazetteers-punjab.parquet` |
| | `district-gazetteers-bombay` | 29 | 16,040 | 99.5% | `parquet/district-gazetteers-bombay.parquet` |
| | `district-gazetteers-bihar-orissa` | 58 | 14,762 | 99.6% | `parquet/district-gazetteers-bihar-orissa.parquet` |
| | `district-gazetteers-madras` | 48 | 14,039 | 99.5% | `parquet/district-gazetteers-madras.parquet` |
| | `district-gazetteers-central-provinces` | 37 | 11,859 | 99.8% | `parquet/district-gazetteers-central-provinces.parquet` |
| | `district-gazetteers-bengal` | 51 | 11,516 | 99.9% | `parquet/district-gazetteers-bengal.parquet` |
| | `district-gazetteers-mysore` | 16 | 11,124 | 99.2% | `parquet/district-gazetteers-mysore.parquet` |
| **Decennial Censuses of India** *(62 vols · 26,757 pp)* | `census-of-india-1901-1931` | 37 | 17,077 | 98.9% | `parquet/census-of-india-1901-1931.parquet` |
| | `census-of-india-1911` *(25-Volume Gold Set)* | 25 | 9,680 | 97.2% | `parquet/census-of-india-1911.parquet` |
| **The Gazette of India (Founding Republic)** *(190 vols · 6,566 pp)* | `gazette-of-india-1947-1950` | 100 | 1,790 | 99.7% | `parquet/gazette-of-india-1947-1950.parquet` |
| | `gazette-of-india-1951-1965` | 90 | 4,776 | 100.0% | `parquet/gazette-of-india-1951-1965.parquet` |
| **Royal, Statutory & Law Commissions** *(107 vols · 45,313 pp)* | `royal-commission-agriculture-1928` *(Linlithgow)* | 18 | 11,452 | 99.8% | `parquet/royal-commission-agriculture-1928.parquet` |
| | `simon-commission-1930` *(Indian Statutory Comm.)* | 21 | 11,365 | 99.7% | `parquet/simon-commission-1930.parquet` |
| | `indian-commissions-1880-1965` *(Famine, Currency, Education, etc.)* | 25 | 10,641 | 99.4% | `parquet/indian-commissions-1880-1965.parquet` |
| | `royal-commission-labour-1931` *(Whitley)* | 18 | 8,200 | 99.5% | `parquet/royal-commission-labour-1931.parquet` |
| | `law-commission-india-1956-1965` *(Early Reports)* | 25 | 3,655 | 100.0% | `parquet/law-commission-india-1956-1965.parquet` |
| **Princely States & Natural History Surveys** *(77 vols · 29,428 pp)* | `princely-state-admin-reports` | 49 | 12,885 | 98.3% | `parquet/princely-state-admin-reports.parquet` |
| | `fauna-of-british-india` | 21 | 10,847 | 100.0% | `parquet/fauna-of-british-india.parquet` |
| | `flora-of-british-india` *(Hooker)* | 7 | 5,696 | 100.0% | `parquet/flora-of-british-india.parquet` |
| **Substantive Total** | **21 Collections** | **911** *(942 dirs)* | **269,478** | **99.37%** *(267,790 pp)* | **512.9 MB** |

*(A tiny 4-volume `canary-suite` benchmark fixture is also stored in the repository for regression testing.)*

---

## 9 Scholar- & Developer-Ready Formats Per Volume

Unlike raw OCR text dumps, OpenIndica follows a **single-source-of-truth archival pipeline**: every scanned page is transcribed visually with **Meta Muse Ember 1.1 (`muse-ember-1.1`)** (`reasoning_effort="minimal"`, `temperature=0.0`, typed-block JSON schema) with automatic **Tier-2 high-resolution zoom healing** on wide statistical tables (>12 columns) and arithmetic column verification, then exported deterministically into **9 formats** under `corpora/<corpus>/<doc_id>/`:

| Artifact | Best For | Description |
|---|---|---|
| `parquet/<corpus>.parquet` | **Data scientists, DuckDB, Polars, HF Datasets** | Consolidated Zstd-compressed page-level Apache Parquet across every volume in the collection (`512.9 MB` across all 21 collections) |
| `pages.parquet` & `pages.jsonl` | **Archivists, RAG & NLP pipelines** | Verbatim page-level records with typed blocks, SHA-256 image hashes, QA logs, and 3 direct scan verification URLs |
| `book.html` | **Web reading & visual verification** | Self-contained HTML5 scholarly edition with clickable `[p. 67 · scan n80 ↗]` pills linking every page to its original Internet Archive scan |
| `book.epub` | **Historians & long-form readers** | Reflowable EPUB 3 e-book with running headers stripped and cross-page hyphenations/paragraphs cleanly stitched |
| `book.md` & `book.txt` | **Static sites, grep, concordance tools** | Clean assembled Markdown (with page anchors & footnotes preserved) and plain UTF-8 text |
| `tables/*.csv` | **Economists & demographers** | Extracted and multi-page stitched statistical CSV tables carrying `_printed_page`, `_scan_page`, and `_source_url` provenance columns |
| `search.sqlite` | **Offline full-text search / Datasette** | Pre-indexed SQLite FTS5 full-text search database for every volume |
| `volume_metadata.json` & `croissant.json` | **Libraries & catalog discovery** | Dublin Core + MLCommons Croissant 1.0 JSON-LD metadata and custodial rights provenance |
| `QA_REPORT.json`, `proof_ledger.json`, `discarded_furniture.json`, `MANIFEST.sha256` | **Reproducible archival audits** | Zero-silent-edit post-processing ledger, conserved running headers/signatures, per-page QA flags, and SHA-256 checksums for every file |

---

## Parquet Schema & Quickstart Usage

Every row in `parquet/<corpus>.parquet` (and per-volume `pages.parquet`) corresponds to one scanned page with direct visual verification links:

| Column | Type | Description |
|---|---|---|
| `corpus` | `string` | Collection slug (e.g., `imperial-gazetteer-1907`, `census-of-india-1911`) |
| `doc_id` | `string` | Upstream Internet Archive identifier (e.g., `imperialgazettee12greauoft`) |
| `title` | `string` | Bibliographic volume title |
| `publication_year` | `int64` | Original year of publication |
| `scan_page` | `int64` | 0-indexed page number in the upstream scan bundle |
| `printed_page` | `string` | Original printed page number (Roman or Arabic, e.g., `"xvi"`, `"67"`) |
| `source_page_url` | `string` | One-click Internet Archive BookReader URL for exact visual inspection |
| `source_image_url` | `string` | Direct full-page JPEG scan URL |
| `source_iiif_url` | `string` | IIIF Image API URL for region/crop verification |
| `image_sha256` | `string` | SHA-256 digest of the exact page image transcribed by the model |
| `qa_passed` | `bool` | Whether the page passed automated structural/table/completeness QA |
| `verification_tier` | `string` | QA tier (`tier1_validated`, `tier2_validated`, etc.) |
| `illegible_count` | `int64` | Count of explicit `[illegible]` spans (damaged ink is never guessed or hallucinated) |
| `model` / `prompt_id` | `string` | Extraction model (`muse-ember-1.1`) and prompt version |
| `text` | `string` | Clean page Markdown/text |
| `blocks_json` | `string` | Structured JSON array of typed page blocks (headings, paragraphs, tables, footnotes) |

### Query Remotely in Seconds with DuckDB (Zero Full Download Needed)

```sql
INSTALL httpfs; LOAD httpfs;

-- Search all 25 volumes of the 1911 Census of India directly from Hugging Face
SELECT doc_id, printed_page, substr(text, 1, 180) AS snippet, source_page_url
FROM 'hf://datasets/bebhuvan/openindica/parquet/census-of-india-1911.parquet'
WHERE text ILIKE '%irrigation%'
LIMIT 10;
```

### Load in Python (`datasets` or `polars`)

```python
from datasets import load_dataset

# Stream or load all 269,478 pages across all 21 collections (~513 MB Parquet)
ds = load_dataset("bebhuvan/openindica", split="train")
print(ds)
print(ds[100]["title"], "->", ds[100]["source_page_url"])
```

```python
# Download an individual volume's EPUB or stitched CSV tables
from huggingface_hub import snapshot_download

snapshot_download(
    repo_id="bebhuvan/openindica",
    repo_type="dataset",
    allow_patterns=["corpora/imperial-gazetteer-1907/*/book.epub", "corpora/census-of-india-1911/*/tables/*.csv"],
    local_dir="./openindica_exports",
)
```

---

## Rights, Legal Basis & Permissive Licensing (`CC0 1.0`)

- **Underlying Historical Scans (Public Domain):** All 21 collections consist of pre-1966 Indian government and historical publications (1880–1965). Under **Section 28 of the Indian Copyright Act, 1957**, the 60-year copyright term on government works has expired in full (and official gazettes and tabled commission reports additionally fall under **Section 52(1)(q)**; pre-1931 publications are also in the US public domain). Original digitization credit belongs to the respective holding libraries and the Internet Archive, linked on every page via `source_page_url`.
- **OpenIndica Transcriptions, Tables, EPUBs & Metadata (`CC0 1.0`):** In keeping with archival best practice of never adding new copyright restrictions onto public-domain heritage, all OpenIndica transcriptions, stitched CSV tables, EPUB/HTML editions, and metadata schemas are dedicated to the public domain under [**CC0 1.0 Universal**](https://creativecommons.org/publicdomain/zero/1.0/).

---

## Voluntary Attribution & Academic Citation

While **CC0 1.0** requires nothing legally, assembling, validating, and structuring 2.70 lakh pages of historical Indian primary sources took deep care and effort. **If OpenIndica supports your scholarship, journalism, teaching, or engineering work, an attribution link or academic citation is warmly appreciated!**

```bibtex
@misc{openindica_historical_2026,
  title        = {OpenIndica --- Historical Indian Gazetteers, Censuses, Commissions \& Gazettes Archive (1880--1965)},
  author       = {Bhuvanesh R},
  year         = {2026},
  howpublished = {\url{https://huggingface.co/datasets/bebhuvan/openindica}},
  note         = {Sister project of akshara.ink and OpenIndica: Sansad (bebhuvan/sansad-debates). 911+ volumes (269,478 pages) transcribed with Meta Muse Ember 1.1.}
}
```
