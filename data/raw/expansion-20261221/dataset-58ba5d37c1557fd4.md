---
license: other
language:
- en
task_categories:
- feature-extraction
- sentence-similarity
size_categories:
- 1M<n<10M
source_datasets:
- librarian-bots/dataset_cards_with_metadata
- librarian-bots/model_cards_with_metadata
pretty_name: Hub Card Search Embeddings (v3)
tags:
- hugging-face-hub
- semantic-search
- embeddings
- librarian-bots
configs:
- config_name: datasets
  data_files:
  - split: train
    path: datasets/part-*.parquet
- config_name: models
  data_files:
  - split: train
    path: models/part-*.parquet
---

# Hub Card Search Embeddings (v3)

One-sentence summaries and 1024-d embeddings for **1,173,030 dataset and model cards** on the
Hugging Face Hub — 536,870 datasets and 636,160 models. It is the search index behind the revived
[librarian-bots/huggingface-semantic-search](https://huggingface.co/spaces/librarian-bots/huggingface-semantic-search)
backend: you search over a short model-written summary of each card rather than the raw card, and
retrieve against the embedding of that summary.

The cards come from [`librarian-bots/dataset_cards_with_metadata`](https://huggingface.co/datasets/librarian-bots/dataset_cards_with_metadata)
and [`librarian-bots/model_cards_with_metadata`](https://huggingface.co/datasets/librarian-bots/model_cards_with_metadata),
the daily-refreshed dumps of every public card. Cards with no content or near-none are dropped
(`card` non-null, 200 < bytes < 100,000), which is why the counts here are below the raw dump totals.

## How it was built

Each surviving card is turned into a summary, then the summary is embedded:

1. **Summarise** — one sentence per card from [`davanstrien/hub-tldr-v3-lfm25-350m`](https://huggingface.co/davanstrien/hub-tldr-v3-lfm25-350m),
   a 350M LFM2.5 fine-tune, served with vLLM (`temperature=0.3`, `max_tokens=120`). The card is fed
   as `<DATASET_CARD>` / `<MODEL_CARD>` + its tag line + the frontmatter-stripped body, truncated to
   3,000 characters.
2. **Embed** — the summary is embedded with [`Qwen/Qwen3-Embedding-0.6B`](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B)
   (vLLM pooling runner), stored as **fp16, full 1024-d**. Embedding a one-sentence summary rather
   than a full card is what makes a Hub-wide refresh cheap — the prefill is tiny.

Run as 4× L4 shards per config in vLLM server mode; append-only parquet parts with an anti-join on
`id`, so a failed shard re-runs without duplicating rows. Method and measured throughput are in the
[vertical-slice pilot](https://huggingface.co/datasets/davanstrien/hub-search-pilot-2026-07-18) this
scaled up from.

## Summary quality — silver, not gold

The summaries are machine-written and meant for retrieval, not for quoting. Most are accurate and
specific; a minority are not, and those are marked rather than removed.

| `summary_source` | datasets | models | what it is |
|---|---:|---:|---|
| `model` | 84.8% | 82.6% | the 350M model wrote it |
| `template` | 15.1% | 17.4% | card too thin to summarise — deterministic `A {task} {repo_type} from {author}.` stub |
| `none` | 0.1% | 0.0% | model returned `NOT ENOUGH INFORMATION` — **summary null, embedding null** |

**The failure mode to know about**: on thin or auto-generated cards the model tends to pad rather
than abstain — inventing a plausible-sounding specific (it read the "Annoy" library name as a task
in one pilot case; confabulated a ministry name for a sparse statistics card). The stub gate catches
the emptiest cards before the model sees them, but borderline cards still slip through. Every
model-written summary is also checked after generation: numbers not present in the source card, and
shape problems (multiple sentences, over 50 words, markdown, repeated trigrams, no terminal
punctuation, token-cap hit) each trigger one regeneration, then a flag. The `flags` column records
the reason (`stub:…`, `ungrounded_number:…`, shape flags, `refusal`).

**`low_confidence` is true for 16.0% of datasets and 22.4% of models** — every template and refusal
row, plus any model summary that still failed a screen after regeneration. For a high-precision
index, filter it out; for coverage, keep it and treat those summaries with caution.

## Schema

Two configs, `datasets` and `models`, same columns except `param_count` (models only):

| column | type | notes |
|---|---|---|
| `id` | string | repo id |
| `summary` | string | one-sentence TL;DR; **null** for refusals |
| `embedding` | list\<float16\>[1024] | Qwen3-Embedding-0.6B; **null** for refusals; truncate to 256-d + renormalise for the MRL view |
| `likes` | int64 | source metadata |
| `downloads` | int64 | source metadata |
| `last_modified` | string | source metadata |
| `task` | string | `pipeline_tag` (models) / `task_categories:` tags (datasets); nullable |
| `license` | string | from the `license:` tag; nullable |
| `language` | string | `language:` tags, comma-joined; nullable |
| `summary_source` | string | `model` \| `template` \| `none` |
| `low_confidence` | bool | see above |
| `flags` | list\<string\> | screen/gate reasons |
| `param_count` | int64 | **models only**; from `safetensors.total`; null where absent |

617 rows (581 datasets + 36 models) have a **null embedding** — the refusals. Filter
`embedding IS NOT NULL` before building a vector index or the null rows poison it.

## Loading

```python
import numpy as np, polars as pl

# one config; ~870 MB datasets / ~975 MB models — stream or read parts as needed
df = pl.read_parquet("hf://datasets/davanstrien/search-v3-embeddings/datasets/part-*.parquet")
df = df.filter(pl.col("embedding").is_not_null())          # drop refusals

# 256-d Matryoshka view: first 256 dims, renormalised (do the same to the query vector)
full = np.asarray(df["embedding"].to_list(), dtype=np.float32)   # (N, 1024)
mrl256 = full[:, :256]
mrl256 /= np.linalg.norm(mrl256, axis=1, keepdims=True)
```

Qwen3-Embedding is trained for Matryoshka truncation, so the 256-d view keeps most of the ranking
at a quarter of the storage and query cost — on the pilot, the 256-d and full-1024-d top-5 agreed
on the top two results for essentially every query. The backend indexes the 256-d view.

## Credit

Built by [Daniel van Strien](https://huggingface.co/davanstrien) (Machine Learning Librarian,
Hugging Face). Source cards are collected by the librarian-bots dumps and were written by the
respective repository authors; summaries are generated by `hub-tldr-v3-lfm25-350m` and embeddings by
`Qwen/Qwen3-Embedding-0.6B`. The summaries and embeddings are derived artefacts — each summarised
card carries its own licence, set by its author, which this dataset does not alter or supersede.

Maintenance: refreshed in bulk; incremental daily updates are planned but not yet running.
