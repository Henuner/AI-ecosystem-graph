---
pretty_name: OpenAlex English Articles and Conference Papers with Backfilled Abstracts (1980–2026)
language:
- en
license: other
license_name: mixed-source
license_link: LICENSE.md
size_categories:
- 100M<n<1B
task_categories:
- text-classification
- feature-extraction
configs:
- config_name: abstracts
  default: true
  data_files:
  - split: train
    path: data/abstracts/publication_year=*/part-*.parquet
extra_gated_prompt: >-
  This dataset is shared for use within the AI Scissors project group. Access requests are reviewed
  one by one by the maintainer.
extra_gated_fields:
  Full name: text
  Affiliation: text
  Intended use: text
  I will cite the original sources listed in the dataset card: checkbox
---

# OpenAlex English Articles and Conference Papers with Backfilled Abstracts (1980–2026)

One row per OpenAlex work: **106,301,900 English research articles and conference papers published 1980–2026, each with an abstract.** The index of works is OpenAlex (snapshot 2026-10-14). Where OpenAlex has no abstract, the abstract is taken from the OpenAlex 2024-10 snapshot, OpenAIRE Graph, Semantic Scholar or PubMed, and every row records which source its abstract came from.

Compiled by the AI Scissors project. Released by [Harrysunshine](https://huggingface.co/Harrysunshine).

## Scope

The index covers every work in the OpenAlex 2026-10-14 snapshot that meets all of the following, taken from OpenAlex's own fields:

| Field | Condition |
|---|---|
| `publication_year` | 1980–2026 |
| `language` | `en` |
| `type` | `article` or `conference-paper` (reviews and preprints are excluded) |
| `is_retracted`, `is_paratext`, `is_xpac` | all false |

These works number 132,428,044, of which 85,688,047 (64.7%) carry an abstract in OpenAlex itself (an empty inverted index counts as no abstract). OpenAlex no longer carries closed-access abstracts from Springer Nature (removed in November 2022) and Elsevier (removed in November 2024), for papers of every publication year, so coverage falls unevenly by publisher. After backfilling, 106,301,900 works (80.3%) have an abstract, and this dataset contains exactly those works.

## Coverage

The table splits works by publication date at two events: the release of ChatGPT (2022-11-30, the same month Springer Nature abstracts were withdrawn) and the withdrawal of Elsevier abstracts (2024-11).

| Period (`period`) | Works in scope | Abstract in OpenAlex | Abstract after backfill (rows here) |
|---|---|---|---|
| 0 · up to 2022-11 | 111,288,056 | 69,175,741 (62.2%) | 88,072,563 (79.1%) |
| 1 · 2022-12 to 2024-10 | 10,525,252 | 8,381,229 (79.6%) | 9,588,269 (91.1%) |
| 2 · from 2024-11 | 10,614,736 | 8,131,077 (76.6%) | 8,641,068 (81.4%) |
| Total | 132,428,044 | 85,688,047 (64.7%) | 106,301,900 (80.3%) |

The table below shows where the abstracts come from. A work takes its OpenAlex abstract when there is one, otherwise the first source in this order that has it.

| `abstract_source` | Rows | Source |
|---|---|---|
| `openalex_2026_10_14` | 85,688,047 | OpenAlex snapshot 2026-10-14 |
| `openalex_2024_10_snapshot` | 15,540,735 | OpenAlex snapshot 2024-10 (CSV) |
| `openaire_11_1_1` | 4,448,256 | OpenAIRE Graph 11.1.1 |
| `semantic_scholar_2026_10_20` | 623,051 | Semantic Scholar Academic Graph, abstracts 2026-10-20 |
| `pubmed_2026_baseline` | 1,811 | PubMed 2026 annual baseline |

## Sources and licenses

Every abstract keeps the terms of the source it came from (`abstract_source`), and the text of an abstract may remain under its publisher's copyright whatever the license of the database that distributes it. Please cite the sources below when you use the data.

| Source | Original location | License |
|---|---|---|
| OpenAlex snapshot 2026-10-14 (index and metadata of every row; abstracts `openalex_2026_10_14`) | https://docs.openalex.org/download-all-data/openalex-snapshot | CC0 1.0 |
| OpenAlex snapshot 2024-10, CSV | https://doi.org/10.5281/zenodo.13941458 | CC0 1.0 |
| OpenAIRE Graph 11.1.1 | https://doi.org/10.5281/zenodo.20428976 | CC BY 4.0 |
| Semantic Scholar Academic Graph, abstracts, release 2026-10-20 | https://api.semanticscholar.org/datasets/v1/release/2026-10-20/dataset/abstracts | ODC-BY 1.0 |
| PubMed 2026 annual baseline | https://ftp.ncbi.nlm.nih.gov/pubmed/baseline/ | NLM terms and conditions |

Priem, J., Piwowar, H., & Orr, R. (2022). OpenAlex: A fully-open index of scholarly works, authors, venues, institutions, and concepts. arXiv:2205.01833. Kinney, R. et al. (2023). The Semantic Scholar Open Data Platform. arXiv:2301.10140. Manghi, P. et al. OpenAIRE Graph Dataset, version 11.1.1, doi:10.5281/zenodo.20428976.

## Fields

| Field | Type | Meaning |
|---|---|---|
| `openalex_id` | string | OpenAlex work id, e.g. `https://openalex.org/W4414080893` |
| `doi` | string | lower-case DOI without the `https://doi.org/` prefix; may be null |
| `title` | string | OpenAlex title; may be null |
| `publication_year` | int32 | publication year, also the directory name (last column in the files) |
| `publication_date` | string | `YYYY-MM-DD` |
| `period` | int8 | 0 up to 2022-11, 1 from 2022-12 to 2024-10, 2 from 2024-11 |
| `type` | string | `article` or `conference-paper` |
| `language` | string | `en` |
| `publisher` | string | host organization of the primary location in OpenAlex; may be null |
| `source_name` | string | journal or conference name of the primary location in OpenAlex; may be null |
| `abstract` | string | abstract text, with runs of whitespace collapsed to one space |
| `abstract_source` | string | which source the abstract came from (table above) |
| `abstract_words` | int32 | number of space-separated words in `abstract` |

OpenAlex inverted indexes are rebuilt into text by word position. PubMed abstracts join the `AbstractText` elements without their section labels; OpenAIRE records with several descriptions join them with a space. No other cleaning is applied: some abstracts begin with the word "Abstract" and some are very short, so filter on `abstract_words` if needed.

## Layout and reading

```
data/abstracts/publication_year=YYYY/part-N.parquet   zstd parquet, ~256 MB per file (269 files, 59 GB)
data/abstracts/_manifest.parquet                      one row per file: path, rows, row_groups, bytes
prompts/                                              prompts used for the labels, one file per prompt
docs/PROMPTS.md                                       how each prompt is applied
docs/LABEL_SCHEMA.md                                  format of label results added to labels/
labels/                                               label results, added over time
```

Files are independent of each other. After your access request is approved, log in with a token (`hf auth login`) and download or stream the files. To process the data in parts, read the file list from `_manifest.parquet` and open one file or one row group at a time, selecting only the columns you need; nothing has to be unpacked as a whole.

```python
import pyarrow.parquet as pq
pf = pq.ParquetFile("data/abstracts/publication_year=2023/part-0.parquet")
for i in range(pf.num_row_groups):
    batch = pf.read_row_group(i, columns=["openalex_id", "title", "abstract"])
```

```python
from datasets import load_dataset
ds = load_dataset("Harrysunshine/openalex-abstracts-106m", split="train", streaming=True)
```

## Labels

Zero-shot labels are planned: the rhetorical moves of every abstract (Hyland 2000), whether each paper is relevant to AI, and the role of AI in the relevant papers (Ding, Lawson & Shapira 2025, *Tracking AI's Scientific Anatomy*, SocArXiv, doi:10.31235/osf.io/7ed2b_v1). The prompts are in `prompts/`, their use in `docs/PROMPTS.md`, and the result format in `docs/LABEL_SCHEMA.md`. Results are committed to `labels/` as they are produced, one output file per input file.
