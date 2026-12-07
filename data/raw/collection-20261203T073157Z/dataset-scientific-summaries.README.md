---
license: cc-by-4.0
task_categories:
  - summarization
  - text-classification
  - feature-extraction
language:
  - en
  - multilingual
tags:
  - science
  - papers
  - arxiv
  - pubmed
  - summaries
  - openalex
  - project-alexandria
  - search
  - faiss
  - bm25
size_categories:
  - 10M<n<100M
configs:
  - config_name: arxiv
    data_files: "data/arxiv/*.parquet"
  - config_name: bethgelab
    data_files: "data/bethgelab/*.parquet"
  - config_name: pubmed
    data_files: "data/pubmed/*.parquet"
  - config_name: web-papers
    data_files: "data/web-papers/*.parquet"
  - config_name: additional_summaries
    data_files: "Additional Summaries/data/*.parquet"
  - config_name: additional_summaries_metadata
    data_files: "Additional Summaries/metadata/*.parquet"
annotations_creators:
  - machine-generated
source_datasets:
  - s2orc
  - arxiv
  - pubmed
  - bethgelab/paper_parsed_jsons
dataBiases:
  - The corpus reflects the linguistic and disciplinary biases of its sources, predominantly English-language Western-institution-affiliated research. Geographic and linguistic underrepresentation in the underlying scientific literature is inherited by the dataset.
  - LLM-generated summaries may inherit biases from both the summarization model (Gemini 2.0 Flash Lite) and the source literature, including framing biases, omission of minority perspectives, and overrepresentation of dominant research paradigms.
  - Disciplinary coverage is uneven with arXiv (CS, physics, math) and PubMed (biomedical) well-represented, while humanities, social sciences, and non-English scholarship are underrepresented.
dataLimitations:
  - Summary quality is bounded by the generator: Gemini 2.0 Flash Lite for the original collection and Gemma 4 12B IT with a rank-128 LoRA for the additional collection. Factual errors, hallucinations, and omissions may remain, including after repair.
  - Full paper text is available for only approximately 5.3 million of the 22 million papers (24 percent); the remaining papers have summaries and metadata only.
  - Summaries were generated in a single pass without iterative verification or large-scale human spot-checking, limiting the ability to quantify systematic failure modes across disciplines.
  - The corpus may contain near-duplicate content with evaluation benchmarks; downstream users training LLMs should conduct independent decontamination.
  - OpenAlex metadata matching quality varies; not all papers have complete enrichment.
personalSensitiveInformation:
  - The dataset contains publicly available scholarly metadata including author names, institutional affiliations, DOIs, and citation information sourced from OpenAlex, all of which is already part of the public scholarly record.
  - No private personal data is collected beyond what is available in published scientific papers and the OpenAlex scholarly database.
  - The ethical_considerations field in each summary may surface author-reported ethical concerns referencing sensitive topics such as human subjects research or clinical trials.
dataUseCases:
  - Retrieval-augmented generation (RAG) over scientific literature at scale with fine-grained field-level retrieval via 42 pre-built search indices.
  - LLM pretraining with high-density structured knowledge injection; ablations show summaries outperform raw papers and Wikipedia at matched token budgets on MMLU.
  - Scientific claim verification and evidence synthesis using the structured claims field.
  - Automated literature review and systematic review assistance leveraging the 18-field taxonomy.
  - Cross-disciplinary knowledge synthesis and hypothesis generation across 22M papers.
  - Bibliometric analysis using OpenAlex enrichment metadata.
dataSocialImpact: >-
  This dataset democratizes access to structured representations of 22 million scientific papers
  across all major disciplines, lowering barriers to scientific retrieval and enabling researchers
  to search across methodology, claims, and limitations rather than just titles and abstracts.
  It supports AI-assisted research and discovery workflows, potentially accelerating scientific
  progress. However, it may amplify existing inequities in scientific publishing by reflecting
  overrepresentation of English-language and Western-institution research. Structured summaries
  should not replace reading original papers, particularly in high-stakes domains such as
  clinical medicine or policy analysis.
hasSyntheticData: true
rai:
  dataBiases:
    - The corpus reflects the linguistic and disciplinary biases of its sources, predominantly English-language Western-institution-affiliated research. Geographic and linguistic underrepresentation in the underlying scientific literature is inherited by the dataset.
    - LLM-generated summaries may inherit biases from both the summarization model (Gemini 2.0 Flash Lite) and the source literature, including framing biases, omission of minority perspectives, and overrepresentation of dominant research paradigms.
    - Disciplinary coverage is uneven with arXiv (CS, physics, math) and PubMed (biomedical) well-represented, while humanities, social sciences, and non-English scholarship are underrepresented.
  dataLimitations:
    - Summary quality is bounded by the capabilities of Gemini 2.0 Flash Lite; factual errors, hallucinations, and omissions may propagate into structured fields without explicit indication.
    - Full paper text is available for only approximately 5.3 million of the 22 million papers (24 percent); the remaining papers have summaries and metadata only.
    - Summaries were generated in a single pass without iterative verification or large-scale human spot-checking, limiting the ability to quantify systematic failure modes across disciplines.
    - The corpus may contain near-duplicate content with evaluation benchmarks; downstream users training LLMs should conduct independent decontamination.
    - OpenAlex metadata matching quality varies; not all papers have complete enrichment.
  personalSensitiveInformation:
    - The dataset contains publicly available scholarly metadata including author names, institutional affiliations, DOIs, and citation information sourced from OpenAlex, all of which is already part of the public scholarly record.
    - No private personal data is collected beyond what is available in published scientific papers and the OpenAlex scholarly database.
    - The ethical_considerations field in each summary may surface author-reported ethical concerns referencing sensitive topics such as human subjects research or clinical trials.
  dataUseCases:
    - Retrieval-augmented generation (RAG) over scientific literature at scale with fine-grained field-level retrieval via 42 pre-built search indices.
    - LLM pretraining with high-density structured knowledge injection; ablations show summaries outperform raw papers and Wikipedia at matched token budgets on MMLU.
    - Scientific claim verification and evidence synthesis using the structured claims field.
    - Automated literature review and systematic review assistance leveraging the 18-field taxonomy.
    - Cross-disciplinary knowledge synthesis and hypothesis generation across 22M papers.
    - Bibliometric analysis using OpenAlex enrichment metadata.
  dataSocialImpact: >-
    This dataset democratizes access to structured representations of 22 million scientific papers
    across all major disciplines, lowering barriers to scientific retrieval and enabling researchers
    to search across methodology, claims, and limitations rather than just titles and abstracts.
    It supports AI-assisted research and discovery workflows, potentially accelerating scientific
    progress. However, it may amplify existing inequities in scientific publishing by reflecting
    overrepresentation of English-language and Western-institution research. Structured summaries
    should not replace reading original papers, particularly in high-stakes domains such as
    clinical medicine or policy analysis.
  hasSyntheticData: true
  syntheticDataDescription: >-
    The original 22,087,912 structured summaries are LLM-generated using Gemini 2.0 Flash Lite,
    representing approximately 60 billion tokens of synthetic structured data. The underlying
    paper texts (5.3M open-access) and OpenAlex metadata are not synthetic.
    A separate addition contains 4,109,981 synthetic summaries generated with Gemma 4 12B IT
    and a rank-128 LoRA, followed by Gemma 4 E2B IT and procedural paraphrasing repair.
---

# Scientific Summaries

**22 million original LLM-generated structured summaries** of scientific papers, enriched with OpenAlex scholarly metadata, plus **4,109,981 additional Gemma LoRA summaries** available separately and not yet included in the search indices. Each paper has an 18-field structured summary covering methodology, key results, claims, limitations, and more. This public dataset includes **full paper text for ~5.3 million papers** where open-access status has been confirmed -- either through OpenAlex metadata or because the paper originates from a permissively licensed source such as the arXiv preprint server, bioRxiv, medRxiv, or ChemRxiv.

> **Note:** The 22M count refers to **paper summaries** -- every paper has a complete structured summary regardless of whether the full text is included. Full text is shared only for papers with confirmed open-access status. A [private version](https://huggingface.co/datasets/REDACTED/Scientific-Summaries-Private) with full text for all 22M papers is available for research collaborators.

## Additional Summaries — 4,109,981 corrected summaries

The [Additional Summaries](Additional%20Summaries) collection now contains
**4,109,981 summaries**: **2,109,982 from the previous release** and
**1,999,999 newly added summaries**. They were generated with Gemma 4 12B IT and
our [rank-128 LoRA](https://huggingface.co/laion/Alexandria-Gemma-4-12B-it-Qwen27-Summaries-LoRA-r128),
then processed by a small Gemma editor and procedural repair.

**These additional rows are not included in the existing BM25, FAISS, zvec,
claims, or other search indices.** Load them separately through
`additional_summaries`; join `additional_summaries_metadata` by `paper_id`.

| New-release stage | Summaries measured | Mean copied narrative-word fraction |
|---|---:|---:|
| Generated summaries | 1,999,999 | **20.70%** |
| After Gemma 4 E2B IT | 1,999,999 | **11.36%** |
| After E2B and procedural repair | 1,999,999 | **6.75%** |

The metric counts narrative words lying inside exact normalized source matches
of at least six words. It is a word fraction, not the percentage of papers with
any match, and it is not a factual QA accuracy score. The new batch improves
substantially but does not reach a 5% mean. A fresh 1,000-paper stratified sample
independently reproduced all 3,000 saved raw/editor/final measurements.

All 4,110,000 candidate additions were rechecked against all **22,089,530**
original records in **7,907** checksum-verified files, plus available supplementary
original-text references; detected matches removed:
**19**. Matching
uses available titles, DOI, stable opaque IDs and raw/normalized source hashes.
Missing identifying information and altered document versions limit recall;
the earlier distributed-anchor exclusions were retained during source selection.

The additions include **551,540 original full texts**: **534,804 from peS2o**
and **16,736 from CORE (`corex`)**. These papers are marked
`oa_is_open_access=true` based on **source-corpus provenance**, recorded as
`oa_status="source_corpus_open_access"`. This is a corpus-level assessment,
not an explicit per-article OA or license verification. `oa_evidence` records
the source subset and public source reference; unavailable article licenses
remain null. Each included text is SHA256-verified against the generation
source and stored in `text_raw` and `text_sanitized`. The other **3,558,441**
additions remain null/`unknown`, with no original full text. Bibliographic
fields retain available source metadata; generated author/title fields are
separate. This replaces the earlier explicit-per-paper-flag-only rule for the
additions; the legacy collection is unchanged.

The main Parquet schema remains 44 columns. Companion metadata version 2 adds
OA status, evidence, source license, inclusion flag and full-text checksum while
preserving generation/correction provenance and the nineteenth citation field.
All generated summary fields round-trip unchanged. No new full-production
factual QA result is claimed.

[Release description](Additional%20Summaries/README.md) ·
[Manifest and checksums](Additional%20Summaries/manifest.json) ·
[Quality measurements](Additional%20Summaries/quality_audit.json) ·
[Open-access census](Additional%20Summaries/open_access_audit.json)

## Overview — original indexed collection

| Subset | Summaries | Full Texts Included | Size | Sources |
|--------|-----------|-------------------|------|---------|
| **arxiv** | 3,322,974 | ~3,322,974 (100%) | ~140 GB | arXiv preprints (all categories) |
| **bethgelab** | 334,706 | 334,706 (100%) | 14 GB | bioRxiv, medRxiv, ChemRxiv, PsyArXiv, EdRxiv, NeurIPS, MetaArXiv |
| **pubmed** | 1,732,185 | ~270,000 (15.6%) | 18 GB | PubMed Central biomedical papers |
| **web-papers** | 16,698,047 | ~1,390,000 (8.3%) | 160 GB | S2ORC general scientific papers |
| **Total** | **22,087,912** | **~5,318,000** | **~332 GB** | |

### Full Text Policy — original collection

Full text (`text_sanitized`, `text_raw`) is included in this public dataset when **either** of the following is true:

1. **The paper originates from a permissively licensed source**: arXiv preprint server, bioRxiv, medRxiv, ChemRxiv, PsyArXiv, EdRxiv, MetaArXiv, or NeurIPS proceedings. These are all open-access by design.
2. **The paper is flagged as open access by OpenAlex**: For papers from PubMed and the general web-papers collection, we include full text only when OpenAlex's `oa_is_oa` field confirms open-access status.

Papers without full text still have **complete 18-field structured summaries** and all available OpenAlex metadata (DOI, citation count, author affiliations, referenced works, etc.).

---

## Bias, Risks, and Limitations

### Data Biases

- The corpus reflects the **linguistic and disciplinary biases of its sources**: predominantly English-language, Western-institution-affiliated research. Geographic and linguistic underrepresentation in the underlying scientific literature is inherited by the dataset.
- **LLM-generated summaries may inherit biases** from both the summarization model (Gemini 2.0 Flash Lite) and the source literature, including framing biases, omission of minority perspectives, and overrepresentation of dominant research paradigms.
- **Disciplinary coverage is uneven**: arXiv (computer science, physics, mathematics) and PubMed (biomedical sciences) are well-represented, while humanities, social sciences, and non-English-language scholarship are underrepresented.
- The **web-papers subset** drawn from S2ORC may overrepresent digitally accessible and English-language publications, further amplifying existing inequities in scientific publishing.

### Data Limitations

- **Summary quality is bounded by the LLM** used for generation (Gemini 2.0 Flash Lite): factual errors, hallucinations, and omissions may propagate into structured fields without explicit indication. Summaries should be treated as derived representations, not ground-truth substitutes for original papers.
- **Full paper text is available for only ~5.3 million of the 22 million papers (~24%)**; the remaining papers have summaries and metadata only.
- Summaries were **generated in a single pass** without iterative verification or large-scale human spot-checking, limiting the ability to quantify systematic failure modes across disciplines.
- The corpus may contain **near-duplicate content with evaluation benchmarks** used in the wider literature; downstream users training LLMs should conduct independent decontamination.
- **OpenAlex metadata matching quality varies**; not all papers have complete enrichment, and match accuracy depends on DOI availability and title-matching heuristics.
- Pre-training experiments reported in the paper are limited to a **1.7B parameter model at 15B tokens**, representing an early-stage probe rather than a definitive assessment at frontier model scales.

### Recommendations

Users should treat structured summaries as **derived, approximate representations** rather than authoritative records of the original papers, particularly in high-stakes domains such as clinical medicine or policy analysis. The `is_retracted` flag from OpenAlex should be used to filter discredited findings. The `ethical_considerations` field in each summary surfaces author-reported and model-identified concerns at the paper level.

---

## Uses

### Direct Use

- **Retrieval-augmented generation (RAG)** over scientific literature at scale, with fine-grained field-level retrieval across methodology, results, claims, and limitations via 42 pre-built search indices.
- **LLM pretraining** with high-density structured knowledge injection; controlled ablations show structured summaries outperform raw science papers and Wikipedia at matched token budgets on knowledge-intensive benchmarks (e.g., MMLU).
- **Scientific claim verification** and evidence synthesis using the structured `claims` field (JSON array of claims with supporting and contradicting evidence).
- **Automated literature review** and systematic review assistance, leveraging the 18-field taxonomy to identify methodology, key results, and limitations across papers.
- **Cross-disciplinary knowledge synthesis** and hypothesis generation across 22M papers spanning all major scientific disciplines.
- **Bibliometric analysis** using OpenAlex enrichment metadata (citation counts, author affiliations, referenced works, language, retraction status).

### Out-of-Scope Use

- **Direct clinical or policy decision-making** based solely on LLM-generated summaries without consulting original papers -- summaries may contain hallucinations or omissions.
- **Reproducing or substituting original papers** -- structured summaries capture distilled factual content, not the full nuance of the original work.
- **Training models for high-stakes applications** without independent verification of summary accuracy and decontamination against evaluation benchmarks.

---

## Personal and Sensitive Information

- The dataset contains **publicly available scholarly metadata**: author names, institutional affiliations, DOIs, and citation information sourced from OpenAlex. This information is already part of the public scholarly record.
- **No private personal data is collected** beyond what is available in the public scholarly record. Author names and affiliations are retained to ensure proper credit attribution, consistent with standard academic citation practice.
- The `ethical_considerations` field in each summary may surface **author-reported ethical concerns** from the original papers, which could reference sensitive topics (e.g., human subjects research, clinical trials). These reflect the content of the source papers, not independently collected personal data.

---

## Social Impact

This dataset **democratizes access to structured representations of 22 million scientific papers** across all major disciplines, lowering barriers to scientific retrieval and enabling researchers to search across methodology, claims, and limitations rather than just titles and abstracts.

**Positive impacts:**
- Supports AI-assisted research and discovery workflows, potentially accelerating scientific progress.
- Enables efficient navigation of the scientific literature for researchers in under-resourced institutions.
- Provides structured signals (claims, limitations, ethical considerations) that improve the granularity and faithfulness of retrieval-augmented generation systems.

**Risks and concerns:**
- May **amplify existing inequities in scientific publishing** by reflecting the overrepresentation of English-language and Western-institution research in the underlying corpora.
- Structured summaries should **not replace reading original papers**, particularly in high-stakes domains such as clinical medicine, pharmacology, or public policy.
- The `ethical_considerations` field and `is_retracted` flag provide guardrails for responsible downstream use, but users must exercise independent judgment about data quality and applicability.

---

## Synthetic Data Statement

**The original 22,087,912 structured summaries are LLM-generated (synthetic)**, produced using Gemini 2.0 Flash Lite in a single-pass extraction from paper full texts. The dataset represents approximately **60 billion tokens of synthetic structured data** when tokenized.

- The **18-field structured summaries are entirely synthetic**: they are machine-generated representations of paper content, not human-authored descriptions.
- The **underlying paper texts** (available for 5.3M open-access papers) are **not synthetic** -- they are the original human-authored scientific papers.
- **OpenAlex metadata** (author names, citations, DOIs, etc.) is **not synthetic** -- it is sourced from the OpenAlex scholarly database.
- Summarization metadata (`summary_model`, `summary_tokens_in`, `summary_tokens_out`) is retained for the original collection. In the additional collection, unmeasured token counts are null; generator and repair provenance are documented separately.

---

## Search Infrastructure

The original collection includes a comprehensive search infrastructure with **42 pre-built indices** for semantic (FAISS) and keyword (BM25) search over its papers, text chunks, and claims. **The 4,109,981 rows in `Additional Summaries` are not included in these indices.**

**See [SEARCH_USAGE.md](SEARCH_USAGE.md) for complete documentation, code examples, and deployment guides.**

### Search Capabilities at a Glance

| Type | What you can search | Documents | Indices |
|------|-------------------|-----------|---------|
| **Semantic** (FAISS) | 19 summary fields per paper | 21.8M vectors each | 19 |
| **Semantic** (FAISS) | 500-word text chunks | 60.3M vectors | 1 |
| **Semantic** (FAISS) | Individual scientific claims | 92.1M vectors | 1 |
| **Keyword** (BM25) | 19 summary fields per paper | 21.4M docs each | 19 |
| **Keyword** (BM25) | 500-word text chunks | 60.3M docs | 1 (13 shards) |
| **Keyword** (BM25) | Individual scientific claims | 92.1M docs | 1 (19 shards) |

### Quick Start: Semantic Search

```python
pip install faiss-cpu numpy pandas pyarrow huggingface_hub sentence-transformers
```

```python
import faiss, numpy as np, pandas as pd
from sentence_transformers import SentenceTransformer
from huggingface_hub import snapshot_download

# Download
snapshot_download("laion/Scientific-Summaries", repo_type="dataset",
    local_dir="scientific-summaries",
    allow_patterns=[
        "search/faiss/summaries/concatenated_summary.faiss",
        "search/faiss/summaries/concatenated_summary.faiss.ivfdata",
        "search/mappings/paper_id_order.parquet",
    ])

# Search
model = SentenceTransformer("Alibaba-NLP/gte-modernbert-base")
query_vec = model.encode(["CRISPR gene editing efficiency"],
                         normalize_embeddings=True).astype(np.float32)
index = faiss.read_index("scientific-summaries/search/faiss/summaries/concatenated_summary.faiss")
index.nprobe = 32
scores, indices = index.search(query_vec, 10)

# Results
paper_order = pd.read_parquet("scientific-summaries/search/mappings/paper_id_order.parquet")
for idx, score in zip(indices[0], scores[0]):
    if idx >= 0:
        row = paper_order.iloc[idx]
        print(f"[{score:.4f}] {row['subset']}: {row['paper_id'][:80]}")
```

### Quick Start: Keyword Search

```python
pip install bm25s PyStemmer pandas pyarrow huggingface_hub
```

```python
import bm25s, Stemmer, pandas as pd
from huggingface_hub import snapshot_download

# Download
snapshot_download("laion/Scientific-Summaries", repo_type="dataset",
    local_dir="scientific-summaries",
    allow_patterns=[
        "search/bm25/summaries/executive_summary/*",
        "search/mappings/paper_id_order.parquet",
    ])

# Search
stemmer = Stemmer.Stemmer("english")
query_tokens = bm25s.tokenize(["CRISPR gene editing efficiency"], stemmer=stemmer)
retriever = bm25s.BM25.load("scientific-summaries/search/bm25/summaries/executive_summary")
results, scores = retriever.retrieve(query_tokens, k=10)

# Results
paper_order = pd.read_parquet("scientific-summaries/search/mappings/paper_id_order.parquet")
for doc_idx, score in zip(results[0], scores[0]):
    row = paper_order.iloc[doc_idx]
    print(f"[{score:.2f}] {row['subset']}: {row['paper_id'][:80]}")
```


### Compact zvec BM25 Indices

Self-contained BM25 search indices built with [zvec](https://github.com/aaalgo/zvec) — no external BM25 library needed. **Separate text sidecars** enable fast search with optional text retrieval. Total: ~144 GB (vs 313 GB for bm25s indices).

| Index | Documents | Size | Contents |
|-------|-----------|------|----------|
| `search/zvec/summaries_bm25` | 22.1M papers | 35 GB | BM25 sparse vectors + paper metadata |
| `search/zvec/summaries_text` | 22.1M papers | 72 GB | Concatenated summaries (18 fields, zstd parquet) |
| `search/zvec/claims_bm25` | 92.1M claims | 33 GB | BM25 sparse vectors + paper_id + claim_position |
| `search/zvec/claims_text` | 92.1M claims | 4 GB | Claim text sidecar (1,842 parquet files) |
| Vectorizer files | — | 36 MB | IDF tables for query construction |

**Architecture:** Search returns IDs → retrieve text from sidecars. Claims can reference both `claims_text` (for claim text) and `summaries_text` (for full paper context).

**See [`search/zvec/USAGE.html`](search/zvec/USAGE.html) for complete usage instructions.**

Quick-start (summaries search):

```bash
pip install zvec PyStemmer pyarrow huggingface_hub
```

```python
import hashlib, json, re, struct
from collections import Counter
import Stemmer, zvec
import pyarrow.parquet as pq
from huggingface_hub import snapshot_download
from pathlib import Path

# Download index + vectorizer + text sidecar (~107 GB total, or 35 GB without text)
snapshot_download("laion/Scientific-Summaries", repo_type="dataset",
    local_dir="scientific-summaries",
    allow_patterns=["search/zvec/summaries_bm25/**",
                    "search/zvec/summaries_text/**",
                    "search/zvec/summaries_bm25_vectorizer.json"])

# Tokenizer (must match index build)
_stemmer = Stemmer.Stemmer("english")
_tok_re = re.compile(r"[a-zA-Z0-9]+")
HASH_SPACE = 2**20

def tokenize(text):
    return _stemmer.stemWords(_tok_re.findall(text.lower()))
def token_to_id(t):
    return struct.unpack("<Q", hashlib.md5(t.encode()).digest()[:8])[0] % HASH_SPACE

# Load vectorizer and collection
with open("scientific-summaries/search/zvec/summaries_bm25_vectorizer.json") as f:
    d = json.load(f)
idf = {int(k): v for k, v in d["idf"].items()}
col = zvec.open("scientific-summaries/search/zvec/summaries_bm25")

# Build text sidecar index (one-time, fast)
sidecar_path = Path("scientific-summaries/search/zvec/summaries_text")
text_index = {}
for pf in sidecar_path.glob("*.parquet"):
    table = pq.read_table(pf, columns=["paper_id"])
    for i, pid in enumerate(table.column("paper_id")):
        text_index[str(pid.as_py())] = (str(pf), i)

# Search
query = "CRISPR gene editing efficiency"
tf = Counter(token_to_id(t) for t in tokenize(query))
qvec = {tid: idf[tid] * c for tid, c in tf.items() if tid in idf and idf[tid] > 0}

results = col.query(
    vectors=zvec.VectorQuery(field_name="bm25", vector=qvec), topk=5,
    output_fields=["paper_id"])

# Retrieve text from sidecar
for doc in results:
    paper_id = doc.field("paper_id")
    if paper_id in text_index:
        pf_path, row_idx = text_index[paper_id]
        table = pq.read_table(pf_path)
        summary = str(table.column("concatenated_summary")[row_idx].as_py())
        print(f"[{doc.score:.4f}] {summary[:200]}...")
```

**For claims search:** Download `search/zvec/claims_bm25/`, `search/zvec/claims_text/`, and `search/zvec/claims_bm25_vectorizer.json`. Claims can reference both `claims_text` (for claim text) and `summaries_text` (for full paper summary).

#### Performance Benchmarks

Retrieval latency for top-k=10 queries (5 test queries, single-threaded, cold start):

| Index | Search | Text Retrieval | Total | Notes |
|-------|--------|----------------|-------|-------|
| **Summaries** | 2.7s | 3.7s (summaries_text) | **6.4s** | 22.1M papers |
| **Claims** | 1.8s | 0.1s (claims_text) + 3.8s (summaries_text) | **5.7s** | 92.1M claims |

**Key insights:**
- Claims search is faster (1.8s vs 2.7s) due to smaller per-vector overhead
- Claim text retrieval is very fast (92ms) from the compact 4 GB sidecar
- Summary text retrieval (3.7-3.8s) is the bottleneck — 72 GB parquet files
- Full claims pipeline (search + claim text + paper summary) completes in ~5.7s
- Text sidecar architecture enables search-only queries (<2s) without loading text

Benchmark script: [`benchmark_bm25_retrieval.py`](benchmark_bm25_retrieval.py)

### Search Index Statistics

| Index Type | Count | Total Size | RAM (mmap) |
|------------|-------|------------|------------|
| FAISS summary indices | 19 | ~23 GB | ~1.6 GB |
| FAISS chunk + claim indices | 2 | ~9 GB | ~0.2 GB |
| BM25 summary indices | 19 | ~220 GB | ~220 GB (in-memory) |
| BM25 chunk + claim indices | 2 | ~93 GB | ~93 GB (in-memory) |
| **Total** | **42** | **~345 GB** | |

Source text for displaying results: summary parquets (~346 GB), chunk parquets (~64 GB), claim parquets (~5 GB).

### Example Scripts

| Script | Description |
|--------|-------------|
| [`examples/search_faiss_summaries.py`](examples/search_faiss_summaries.py) | Semantic search over 19 summary fields |
| [`examples/search_faiss_chunks_claims.py`](examples/search_faiss_chunks_claims.py) | Semantic search over 60M chunks / 92M claims |
| [`examples/search_bm25_summaries.py`](examples/search_bm25_summaries.py) | Keyword search over summary fields |
| [`examples/search_bm25_chunks_claims.py`](examples/search_bm25_chunks_claims.py) | Keyword search over chunks and claims |
| [`examples/search_hybrid.py`](examples/search_hybrid.py) | Hybrid FAISS + BM25 with Reciprocal Rank Fusion |

### Technical Details

- **Embedding model:** [Alibaba-NLP/gte-modernbert-base](https://huggingface.co/Alibaba-NLP/gte-modernbert-base) (768 dimensions)
- **FAISS index type:** IVF with PQ48 compression (768 dims to 48 bytes, 16x compression)
- **BM25 library:** [bm25s](https://github.com/xhluca/bm25s) (Lucene variant, English stemmer)
- **Sharding:** Large BM25 indices split into 5M-document shards for memory efficiency

---

## Subsets in Detail

### arXiv (3.3M summaries, ~100% with full text)

Near-complete coverage of arXiv as of April 2026 (99.8% of all 3,011,619 papers). Includes papers from all arXiv categories: cs, math, physics, q-bio, q-fin, stat, eess, econ. All arXiv papers are permissively licensed, so full text is included for all.

Papers come from three sources that were merged and deduplicated:
- Original S2ORC/GROBID-parsed arXiv papers (~1M)
- Newly downloaded and PyMuPDF-parsed arXiv PDFs from Google Cloud Storage (~1.6M)
- arXiv papers identified within the general S2ORC papers-1 collection via title matching (~735K)

### Bethgelab (335K summaries, 100% with full text)

Parsed papers from the [bethgelab/paper_parsed_jsons](https://huggingface.co/datasets/bethgelab/paper_parsed_jsons) dataset. All papers come from permissively licensed preprint servers, so full text is included for all.

| Source | Papers |
|--------|--------|
| bioRxiv | 245,004 |
| medRxiv | 57,542 |
| ChemRxiv | 26,240 |
| PsyArXiv | 4,995 |
| EdRxiv | 442 |
| NeurIPS | 379 |
| MetaArXiv | 104 |

### PubMed (1.7M summaries, ~16% with full text)

Biomedical papers from PubMed Central, parsed from the S2ORC collection. Full text is included only for papers confirmed as open access by OpenAlex (~270K papers). All 1.7M papers have complete summaries and metadata regardless.

### Web Papers (16.7M summaries, ~8% with full text)

General scientific papers from the S2ORC (Semantic Scholar Open Research Corpus) papers-1 collection, covering all scientific disciplines. This is the largest subset. Full text is included only for open-access papers confirmed by OpenAlex (~1.4M papers). All 16.7M papers have complete summaries and metadata.

The web-papers subset was created in collaboration with [Wynd Labs](https://www.wyndlabs.ai/), who supported the large-scale web scraping and paper collection effort that made this dataset possible.

## Schema (44 columns)

### Summary Fields (18 LLM-generated fields)
The original four subsets use `priv-gemini-2.0-flash-lite`; the additional subset uses the Gemma 4 LoRA and repair pipeline documented above. Both expose these same 18 mapped summary fields:

| Field | Description |
|-------|-------------|
| `summary_title` | Paper title as identified by the LLM |
| `summary_authors` | Author list |
| `field_subfield` | Scientific field and subfield classification |
| `type_of_paper` | Paper type (empirical study, review, theoretical, etc.) |
| `executive_summary` | Comprehensive summary (400-500 words) |
| `research_context` | Background and motivation (150-200 words) |
| `research_question_hypothesis` | Core research question (180-230 words) |
| `methodological_details` | Methods description (450-550 words) |
| `procedures_architectures` | Technical procedures and architectures |
| `key_results` | Main findings (450-550 words) |
| `interpretation_implications` | Interpretation and theoretical implications |
| `contradictions_limitations` | Limitations and contradictions |
| `claims` | JSON array of claims with supporting/contradicting evidence |
| `data_code_availability` | Data and code availability information |
| `robustness_ablation_notes` | Robustness checks and ablation studies |
| `ethical_considerations` | Ethical considerations |
| `key_figures_tables` | Key figures and tables described |
| `three_takeaways` | Three key takeaways (contribution, evidence, limitation) |

### Source Metadata
`paper_id`, `subset`, `source_title`, `source_authors`, `source_year`, `source_venue`, `source_doi`

### OpenAlex Enrichment
`openalex_id`, `oa_doi`, `oa_title`, `oa_type`, `oa_year`, `oa_cited_by_count`, `oa_language`, `oa_is_retracted`, `oa_is_open_access`, `oa_authorships` (JSON), `oa_referenced_works` (JSON), `match_method`, `has_openalex_match`

### Text Fields
| Field | Description |
|-------|-------------|
| `text_sanitized` | Clean plain text (included for confirmed OA papers only in this public version) |
| `text_raw` | Raw extracted text |
| `text_length` | Character count of full text |

### Summarization Metadata
`summary_model`, `summary_tokens_in`, `summary_tokens_out`

## Usage

```python
from datasets import load_dataset

# Load arXiv summaries (3.3M papers, all with full text)
ds = load_dataset("laion/Scientific-Summaries", "arxiv")

# Load web papers (16.7M summaries, ~8% with full text)
ds = load_dataset("laion/Scientific-Summaries", "web-papers")

# Access a summary
paper = ds['train'][0]
print(paper['executive_summary'])

# Access structured claims
import json
claims = json.loads(paper['claims'])
for claim in claims:
    print(f"Claim: {claim['description']}")

# Filter for papers with full text
with_text = ds['train'].filter(lambda x: x['text_sanitized'] is not None)

# Filter by field
cs_papers = ds['train'].filter(
    lambda x: x['field_subfield'] and 'Computer Science' in x['field_subfield']
)
```

## Project Alexandria

This dataset is part of **Project Alexandria**, an initiative to create comprehensive, machine-readable representations of the world's scientific literature. The project aims to summarize every scientific paper ever published and enrich it with structured metadata.

Current progress: **22M+ papers summarized**, covering ~99.8% of arXiv, major portions of PubMed, and millions of general scientific papers across all disciplines.

## Acknowledgments

A huge thank you to our collaborators and data sources:

- **[Wynd Labs](https://www.wyndlabs.ai/)** for their invaluable collaboration on large-scale web paper collection and scraping infrastructure that made the web-papers subset possible
- **[OpenAlex](https://openalex.org/)** for scholarly metadata enrichment (DOIs, citation counts, author affiliations, open-access status)
- **[Semantic Scholar / S2ORC](https://github.com/allenai/s2orc)** for GROBID-parsed paper collections
- **[bethgelab](https://huggingface.co/datasets/bethgelab/paper_parsed_jsons)** for curated preprint server paper collections
- **[arXiv](https://arxiv.org/)** for open access to preprints via Google Cloud Storage

## Citation

```bibtex
@misc{alexandria2025,
    title={Project Alexandria: Structured Summaries of Scientific Papers at Scale},
    author={REDACTED},
    year={2025},
    eprint={2502.19413},
    archivePrefix={arXiv}
}
```

## License

CC-BY-4.0
