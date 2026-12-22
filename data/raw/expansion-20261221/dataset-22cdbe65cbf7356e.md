---
language:
- pt
license: cc-by-4.0
pretty_name: "MTEB-BR — Results (Brazilian-Portuguese Embedding Benchmark)"
tags:
- mteb
- benchmark
- portuguese
- brazilian-portuguese
- embeddings
- sentence-transformers
- leaderboard
task_categories:
- feature-extraction
- sentence-similarity
size_categories:
- 10K<n<100K
configs:
- config_name: score_matrix
  data_files: score_matrix.parquet
  default: true
---

> **Note:** This dataset has moved to **[MTEB-BR/mteb-pt-results](https://huggingface.co/datasets/MTEB-BR/mteb-pt-results)**. This legacy copy remains only to preserve its archival DOI (`10.57967/hf/9377`); the maintained version lives under the [MTEB-BR](https://huggingface.co/MTEB-BR) organization.

<div align="center">

# 🇧🇷 MTEB-BR — Benchmark Results

**Canonical results store for MTEB-BR, a native Brazilian-Portuguese text-embedding benchmark.**

[![Leaderboard](https://img.shields.io/badge/🤗-Leaderboard-yellow)](https://huggingface.co/spaces/MTEB-BR/leaderboard)
[![DOI](https://img.shields.io/badge/DOI-10.57967%2Fhf%2F9377-blue)](https://doi.org/10.57967/hf/9377)
[![Code](https://img.shields.io/badge/GitHub-mteb--pt-black?logo=github)](https://github.com/tardellirs/mteb-br)
[![Org](https://img.shields.io/badge/🤗-mteb--pt-green)](https://huggingface.co/MTEB-BR)
[![License](https://img.shields.io/badge/License-CC--BY--4.0-orange)](https://creativecommons.org/licenses/by/4.0/)

**93 models  ·  22 native PT-BR tasks  ·  7 categories  ·  no machine translation**

</div>

---

## What is this?

This repository is the **canonical, machine-readable results store** for **MTEB-BR** — a benchmark that evaluates text-embedding models on **native Brazilian Portuguese** (data created or found in Portuguese; machine-translated corpora such as mMARCO-PT are excluded by construction). Every model is evaluated with [`mteb`](https://github.com/embeddings-benchmark/mteb) on datasets pinned to a revision SHA.

The aggregated **`score_matrix.parquet`** (93 models × 22 tasks, browsable in the **Dataset Viewer** above) is the quickest way to see all scores; the raw per-evaluation JSON artifacts live under `results/`.

## 📊 Leaderboard (top 15 by 22-task mean)

| Rank | Model | Params | Type | mean₂₂ |
|---|---|---|---|---|
| 1 | `gemini-embedding-001` | --- | C | 0.6820 |
| 2 | `Qwen3-Embedding-8B` | 7.6B | O | 0.6704 |
| 3 | `KaLM-Embedding-Gemma3-12B-2511` | 11.8B | O | 0.6701 |
| 4 | `voyage-context-4` | --- | C | 0.6676 |
| 5 | `Octen-Embedding-8B` | 7.6B | O | 0.6674 |
| 6 | `Qwen3-Embedding-4B` | 4.0B | O | 0.6621 |
| 7 | `voyage-context-3` | --- | C | 0.6571 |
| 8 | `voyage-3-large` | --- | C | 0.6552 |
| 9 | `voyage-4-large` | --- | C | 0.6532 |
| 10 | `SFR-Embedding-Mistral` | 7.1B | O | 0.6523 |
| 11 | `BidirLM-1.7B-Embedding` | 1.7B | O | 0.6513 |
| 12 | `BOOM_4B_v1` | 4.0B | O | 0.6503 |
| 13 | `embeddinggemma-300m` | 308M | O | 0.6490 |
| 14 | `codestral-embed` | --- | C | 0.6486 |
| 15 | `Linq-Embed-Mistral` | 7.1B | O | 0.6473 |

> **Type**: `O` = open-weight, `C` = closed/commercial API. Full 93-model × 22-task table: **`score_matrix.parquet`** (viewer above). A `MTEB-BR/baseline-random-encoder` chance floor (mean₂₂ = 0.18) is included in the raw results for reference.

## 🗂️ The 22 tasks (7 categories)

| Category | # | Tasks |
|---|---|---|
| Classification | 4 | HateBR, FactckBr, ToxSynPT, PortuLexRRIP |
| Multilabel classification | 1 | BrighterEmotion |
| Pair classification | 2 | AssinRTE, InferBR |
| Semantic textual similarity | 2 | AssinSTS, Assin2STS |
| Clustering | 5 | MedPTClustering, WikipediaPTCategories, JurisTCUClustering, SciELOClustering, StackoverflowPt |
| Retrieval | 6 | MedPTRetrieval, FaQuADIR, Quati, FaqBacen, JurisTCU, BRTaxQAR |
| Reranking | 2 | QuatiReranking, JurisTCUReranking |

Domains span legal, medical, tax, scientific, encyclopedic, and social-media Portuguese. Per-task sources, licenses, and citations are documented in the [code repository](https://github.com/tardellirs/mteb-br).

## 📁 Repository layout & how to use

```
score_matrix.parquet                     # aggregated 93 x 22 matrix (viewer-friendly)
results/
  {org}__{model}/{revision-sha}/
    {Task}.json                          # per-(model, task) mteb result (the canonical score)
```
There are **2,800+** per-evaluation JSON files plus per-instance `.jsonl` dumps behind the confidence intervals.

**Load the aggregated matrix:**
```python
import pandas as pd
from huggingface_hub import hf_hub_download
df = pd.read_parquet(hf_hub_download("MTEB-BR/mteb-pt-results", "score_matrix.parquet", repo_type="dataset"))
df.sort_values("mean_22", ascending=False).head()
```

**Pull the full raw store (all JSONs):**
```python
from huggingface_hub import snapshot_download
snapshot_download("MTEB-BR/mteb-pt-results", repo_type="dataset", local_dir="mteb-pt-results")
```

## 🔗 Links

- **Interactive leaderboard** — <https://huggingface.co/spaces/MTEB-BR/leaderboard>
- **Code & task definitions** — <https://github.com/tardellirs/mteb-br>
- **Organization** — <https://huggingface.co/MTEB-BR>
- **This dataset’s DOI** — <https://doi.org/10.57967/hf/9377>
- **Code archive (Zenodo DOI)** — <https://doi.org/10.5281/zenodo.21087217> · *archives the code repository, not this results dataset*

## 📄 License

- **This results dataset:** CC-BY-4.0.
- **Individual task datasets:** each retains its **original source license** (see the paper / code repo task table).
- **Models evaluated:** see each model card.

## 📚 Citation

```bibtex
@misc{mteb-br-2026,
  title  = {MTEB-BR: A Text Embedding Benchmark for Brazilian Portuguese},
  author = {Stekel, Tardelli R. C.},
  year   = {2026},
  doi    = {10.5281/zenodo.21087217},  % Zenodo archive of the benchmark code
  url    = {https://doi.org/10.5281/zenodo.21087217}
}
```
If you use a specific task novel to this benchmark, please also cite the original task dataset.
