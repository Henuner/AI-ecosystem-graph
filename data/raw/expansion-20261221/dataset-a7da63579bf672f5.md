---
license: cc0-1.0
language:
  - en
  - hi
pretty_name: "OpenIndica: Sansad — Indian Parliamentary Proceedings, Debates, Bills & Reports (1854–2026)"
size_categories:
  - 100K<n<1M
task_categories:
  - text-retrieval
  - question-answering
  - summarization
  - text-classification
tags:
  - openindica
  - akshara
  - indian-parliament
  - sansad
  - lok-sabha
  - rajya-sabha
  - constituent-assembly
  - legislative-debates
  - bills
  - committee-reports
  - question-hour
  - legal
  - political-history
  - digital-humanities
  - india
  - hindi
  - devanagari
---

# OpenIndica: Sansad — Indian Parliamentary Proceedings & Legislative Archive (1854–2026)

**Sansad** is the legislative wing of **OpenIndica** (a sister initiative of [**akshara.ink**](https://akshara.ink)) — a large-scale, high-fidelity multimodal archival digitization of **172 years of Indian parliamentary and legislative records (1854–2026)**, spanning **396,226 documents and 8,545,643 (85.46 lakh) pages** in **English and Hindi (Unicode Devanagari)**.

It brings together the complete historical arc of representative and legislative institutions in India into clean, machine-readable, page-anchored Markdown and JSON linked back to every official source PDF:

- **Pre-Independence Legislative Councils (1854–1947):** Indian Legislative Council (1854–1920), Central Legislative Assembly (1921–1947), and Council of States (1921–1946)
- **Founding & Constitutional Era (1946–1952):** Constituent Assembly Draft-Making Debates (1946–1950), Constituent Assembly (Legislative) Debates (1947–1949), and Provisional Parliament (1950–1952)
- **Lok Sabha (1952–2026):** Full-day floor proceedings (`Text`, `English`, and `Hindi` editions) and 3.3+ lakh granular Question Hour records (2014–2026)
- **Rajya Sabha (1952–2026, Sessions 1–270):** Bilingual `Floor` proceedings (as spoken in the House), `English` & `Hindi` editions, and `Part-1 Questions & Answers`
- **Legislation, Oversight & Landmark Addresses:** **11,623 Bills**, **20,619 Parliamentary & Official Committee Reports**, Joint Select Committee Reports, Presidential Addresses, Prime Ministerial Speeches, Budget Speeches, and Parliamentary Reference Books

- **Read & Search Online:** [**indica.akshara.ink**](https://indica.akshara.ink)
- **Sister Dataset (Gazetteers, Censuses, Commissions & Gazettes, 1880–1965):** [`bebhuvan/openindica`](https://huggingface.co/datasets/bebhuvan/openindica) *(911+ volumes · 269,478 pages across 21 historical collections)*
- **Sister Literary & Archival Initiative:** [akshara.ink](https://akshara.ink)
- **Open-Source Extraction Pipeline:** [github.com/bebhuvan/sansad](https://github.com/bebhuvan/sansad)

---

## Why Multimodal Vision Re-Digitization Was Necessary

Extracting text directly from official parliamentary PDFs with standard PDF text parsers (`pdftotext` / `pypdf`) fails severely across both historical and modern files:

1. **Corrupted Legacy OCR in Historical Scans (1854–1997):** Embedded text layers in 19th- and 20th-century PDFs are heavily garbled (e.g., `"Kleventh Series"`, `"{14(h March..."`), destroy multi-column tabular alignments, and drop speaker attributions.
2. **Broken Legacy Devanagari Font Mappings — Even in 2024 PDFs:** Modern Hindi and bilingual Floor PDFs frequently use non-Unicode legacy KrutiDev/Chanakya glyph encodings that decode into unreadable mojibake (`"शुकर्वार"`, `"अिधकारीय ितवेदन"`, `"(िहन्दी-सं करण)"`).

To solve both problems uniformly without hallucination or silent rewriting, every document in this archive was rendered to 150–180 DPI page images (`pdftoppm`) in 3–5 page chunks and transcribed visually using **Meta Muse Ember 1.1 (`muse-ember-1.1`)** at `reasoning_effort="minimal"`, preserving verbatim English and clean Unicode Devanagari text, speaker turns, tables, column numbers, and `<!-- page: N -->` anchors.

---

## Corpus Inventory

*Final corpus completion (16 December 2026): **396,226 / 396,433 documents (99.95% · 8,545,643 pages)** digitized and published; the tiny residual ~200 unextracted catalog entries consist almost entirely of broken upstream HTTP 302 redirect loops on legacy servers.*

| Era / Category | Collection Slug | Documents (Done / Cataloged) | Digitized Pages | Language(s) | Status |
|---|---|---:|---:|---|---|
| **Pre-Independence (1854–1947)** | `indian_legislative_council_1854_1920` | 1,641 / 1,641 | 32,377 | EN | Complete |
| | `legislative_assembly_1921_1947` | 1,758 / 1,758 | 136,152 | EN | Complete |
| | `council_of_states_1921_1946` | 852 / 852 | 32,811 | EN | Complete |
| **Constitutional & Transition (1946–1952)** | `constituent_assembly_draft_1946_1950` | 336 / 336 | 17,387 | EN | Complete |
| | `constituent_assembly_legislative_1947_1949` | 168 / 169 | 15,169 | EN | Complete |
| | `provisional_parliament_1950_1952` | 276 / 276 | 21,073 | EN | Complete |
| **Lok Sabha Debates (1952–2026)** | `lok_sabha_debates_text` | 6,902 / 6,903 | 1,403,766 | EN / HI | Complete |
| | `lok_sabha_debates_english` | 2,924 / 2,926 | 776,512 | EN | Complete |
| | `lok_sabha_debates_hindi` | 6,537 / 6,538 | 1,357,213 | HI | Complete |
| **Rajya Sabha Debates (1952–2026)** | `rajya_sabha_floor` *(Sessions 1–270)* | 5,799 / 5,802 | 996,965 | EN + HI | Complete |
| | `rajya_sabha_hindi` | 1,225 / 1,399¹ | 353,623 | HI | Complete |
| | `rajya_sabha_english` | 317 / 318 | 46,276 | EN | Complete |
| | `rajya_sabha_part-1_questions_and_answers` | 283 / 283 | 263,316 | EN / HI | Complete |
| **Legislation & Committees** | `bills` | 11,623 / 11,624 | 132,065 | EN / HI | Complete |
| | `parliamentary_committee_reports` | 13,731 / 13,738 | 844,163 | EN / HI | Complete |
| | `reports` | 6,568 / 6,576 | 873,500 | EN / HI | Complete |
| | `joint_select_committee_reports` | 320 / 320 | 45,178 | EN | Complete |
| | `books_eparlib` & `books` | 631 / 631 | 191,303 | EN / HI | Complete |
| | `jpi_english` & `jpi_hindi` *(J. Parl. Info.)* | 418 / 418 | 65,328 | EN / HI | Complete |
| | `resume_of_work` | 252 / 252 | 14,080 | EN | Complete |
| **Landmark Speeches & Addresses** | `pm_speeches` | 1,057 / 1,057 | 6,634 | EN / HI | Complete |
| | `budget_speeches` | 209 / 209 | 5,479 | EN | Complete |
| | `presidential_addresses` | 183 / 183 | 2,270 | EN / HI | Complete |
| **Lok Sabha Question Hour (2014–2026)** | `ls_questions_*` *(16th, 17th & 18th LS, EN & HI)* | 332,216 / 332,224 | 913,003 | EN / HI | Complete |
| **Grand Total** | **32 Collections** | **396,226 / 396,433** | **8,545,643** | **EN, HI** | **99.95% Complete** |

*¹ 174 legacy `cms.rajyasabha.nic.in` PDF URLs return upstream HTTP 302 redirect loops on the official server and are logged transparently as `broken_url` rather than guessed or omitted.*

---

## Repository Layout & Record Schema

Canonical per-document JSON files are organized deterministically by collection and year:

```text
data/<collection>/<year>/<doc_id>.json
```

*(Upon completion of the final Question Hour upload pass, consolidated Zstd-compressed **Apache Parquet shards** and a single lightweight **`catalog.parquet`** index across all ~396k records will also be published at the repository root for fast SQL/DuckDB analytics.)*

### JSON Document Schema

```json
{
  "doc_id": "ls_constituent_assembly_draft_1946_1950_...",
  "source": "eparlib",
  "category": "debates",
  "collection": "constituent_assembly_draft_1946_1950",
  "title": "Constituent Assembly Debates, Vol. VII (4 November 1948)",
  "date": "1948-11-04",
  "year": "1948",
  "language": "en",
  "source_url": "https://elibrary.sansad.in/server/api/core/bitstreams/.../content",
  "filename": "cad_1948_11_04.pdf",
  "size_bytes": 14829104,
  "page_count": 62,
  "model": "muse-ember-1.1",
  "reasoning_effort": "minimal",
  "extracted_at": "2026-12-10T14:22:11Z",
  "metadata": { "...": "upstream DSpace 7 / Rajya Sabha API fields" },
  "chunks": [
    {
      "start_page": 1,
      "end_page": 5,
      "markdown": "<!-- page: 1 -->\n# CONSTITUENT ASSEMBLY OF INDIA\n...",
      "input_tokens": 5840,
      "output_tokens": 3120,
      "latency_s": 4.12
    }
  ],
  "full_markdown": "<!-- page: 1 -->\n# CONSTITUENT ASSEMBLY OF INDIA\n..."
}
```

---

## Quickstart Usage

### Fetch Specific Collections or Files in Python (`huggingface_hub`)

```python
import json
from huggingface_hub import hf_hub_download, list_repo_files

repo_id = "bebhuvan/sansad-debates"

# List all digitized Constituent Assembly Draft-Making debates (1946-1950)
cad_files = [
    f for f in list_repo_files(repo_id, repo_type="dataset")
    if f.startswith("data/constituent_assembly_draft_1946_1950/") and f.endswith(".json")
]
print(f"Found {len(cad_files)} Constituent Assembly sittings")

# Download and inspect one sitting
local_path = hf_hub_download(repo_id=repo_id, filename=cad_files[0], repo_type="dataset")
doc = json.load(open(local_path, encoding="utf-8"))
print(doc["title"], "| Pages:", doc["page_count"], "| Source PDF:", doc["source_url"])
print(doc["full_markdown"][:1500])
```

### Bulk Clone Selected Subsets Only (Sparse Git / HF CLI)

Because the full archive spans >8 million pages, download only the collections you need rather than cloning the entire repository at once:

```bash
# Download only Bills and Budget Speeches
hf download bebhuvan/sansad-debates \
  --repo-type dataset \
  --include "data/bills/**" "data/budget_speeches/**" \
  --local-dir ./sansad_subset
```

---

## Provenance, Legal Status & Permissive Licensing

### 1. Source Provenance & Indian Statutory Basis
- **Official Public Sources:** Every document in this corpus was retrieved from the official public digital repositories of the Parliament of India — the Parliament Digital Library (`elibrary.sansad.in`, Lok Sabha Secretariat) and Rajya Sabha Official Debates (`sansad.in` / `cms.rajyasabha.nic.in`, Rajya Sabha Secretariat) — and retains its direct `source_url` pointing to the official government PDF for verification.
- **Pre-1966 Works (1854–1965):** Under **Section 28 of the Indian Copyright Act, 1957**, the 60-year copyright term applicable to government publications has expired; all pre-1966 legislative proceedings, Constituent Assembly debates, reports, and bills are in the **public domain**.
- **Post-1966 Records (1966–2026):** Modern parliamentary proceedings, Question Hour records, bills as introduced, and tabled committee reports are official public legislative records reproduced without alteration for research, scholarship, journalism, and civic access pursuant to **Section 52(1)(a)** (fair dealing for research, private study, criticism, and reporting), **Section 52(1)(q)** (official gazette materials and reports of committees/commissions laid on the Table of the Legislature under `s. 52(1)(q)(iii)`), and **Article 361A** of the Constitution of India. This archive is an independent civic digitization effort and is not endorsed by or affiliated with the Lok Sabha or Rajya Sabha Secretariats.

### 2. License on Digitization, Formatting & Metadata (`CC0 1.0`)
To ensure zero legal friction for historians, political scientists, journalists, students, and open-source builders, we waive all copyright and database compilation claims over our OCR transcriptions, Markdown formatting, page anchoring, and normalized metadata catalog under the [**CC0 1.0 Universal Public Domain Dedication**](https://creativecommons.org/publicdomain/zero/1.0/) (without asserting or granting copyright over underlying post-1966 official government records).

---

## Voluntary Attribution & Academic Citation

While **CC0 1.0** imposes no legal restriction, digitizing and organizing over 80 lakh pages of Indian legislative history took substantial archival and engineering effort. **If this corpus helps your research, journalism, product, or model training, an attribution link or academic citation is deeply appreciated!**

```bibtex
@misc{openindica_sansad_2026,
  title        = {OpenIndica: Sansad --- Indian Parliamentary Proceedings, Debates, Bills \& Reports Archive (1854--2026)},
  author       = {Bhuvanesh R},
  year         = {2026},
  howpublished = {\url{https://huggingface.co/datasets/bebhuvan/sansad-debates}},
  note         = {Sister project of akshara.ink and OpenIndica (bebhuvan/openindica). Multimodal archival transcription powered by Meta Muse Ember 1.1.}
}
```
