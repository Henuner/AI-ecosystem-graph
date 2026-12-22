---
license: cc0-1.0
task_categories:
  - feature-extraction
tags:
  - openalex
  - bibliometrics
  - qwen3
  - umap
pretty_name: OpenAlex atlas Qwen baseline
configs:
  - config_name: atlas-corpus
    data_files:
      - split: train
        path: corpora/1affc9347dd3637a18a3c659/part-*.parquet
---

# OpenAlex atlas Qwen baseline

A reproducible semantic atlas of the existing 100,000-work OA Atlas sample.
The source records are derived from OpenAlex metadata, released under CC0.
No article PDFs or full-text collection is included.

The new representation uses the official
[Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) model
(Apache-2.0) and a freshly fitted, unsupervised cosine UMAP. The source sample's
historical selection is retained; this is not a new representative sample of
all OpenAlex works. Field labels are metadata for interpretation, not UMAP targets.

## Files

- `corpora/<id>/`: compact Parquet metadata and abstracts, exact-text hashes,
  deterministic row IDs, source-file provenance and a finalized manifest.
- `runtime/<id>/`: small portable code/configuration bundle for Colab.
- `embeddings/<id>/`: normalized float32 vectors in 1,024 dimensions, partitioned
  by corpus shard, paired checksum receipts, and a finalized manifest.
- `maps/<id>/`: metadata and UMAP coordinates in Parquet, the fitted mapper,
  and a finalized manifest recording exact model, inputs, code and environment.

Embedding row order is the matching corpus shard's `row_id` order. Always read
the manifest and pin a Hub commit. A run without its final manifest is incomplete.
Different run IDs may represent different text/model/UMAP specifications and must
not be pooled. Mapper joblib files must only be loaded from a trusted revision
in the recorded environment; inspecting `atlas.parquet` does not require them.

Only prefixes that have actually been uploaded are available. Corpus publication
does not imply that the GPU embedding or UMAP jobs have already completed.

## Intended use and limits

Exploratory research on semantic structure and the spread of scientific model
templates across research areas. The new baseline does not itself establish
disciplinary origins, causal influence or the superiority of Qwen over the older
SPECTER representation. Coordinate distances and field labels require validation.
Default input text is title plus abstract, with no venue or retrieval-query prompt;
encoding truncates at 2,048 tokens. Exact settings are recorded per run.

Source: [OpenAlex](https://openalex.org/), Priem, Piwowar and Orr,
*OpenAlex: A fully-open index of scholarly works, authors, venues, institutions,
and concepts* (2022). Model: Qwen3 Embedding series; see its linked model card.
