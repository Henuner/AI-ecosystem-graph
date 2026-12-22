---
pretty_name: State Laws Snapshot Sparse GraphRAG
license: other
language:
- en
task_categories:
- text-retrieval
- feature-extraction
- sentence-similarity
size_categories:
- 100K<n<1M
tags:
- legal
- state-statutes
- bm25
- embeddings
- graphrag
- parquet
configs:
- config_name: us_mt_deep_20261103
  data_files:
  - split: train
    path: us_mt_deep_20261103/laws.parquet
- config_name: us_state_deepen_20261101
  data_files:
  - split: train
    path: us_state_deepen_20261101/laws_filtered.parquet
- config_name: corpus
  data_files:
  - split: train
    path: data/corpus/*.parquet
- config_name: bm25_documents
  data_files:
  - split: train
    path: data/bm25/documents/*.parquet
- config_name: bm25_postings
  data_files:
  - split: train
    path: data/bm25/postings/*.parquet
- config_name: graph_nodes
  data_files:
  - split: train
    path: data/graph/nodes/*.parquet
- config_name: graph_edges
  data_files:
  - split: train
    path: data/graph/edges/*.parquet
- config_name: graph_outgoing_adjacency
  data_files:
  - split: train
    path: data/graph/adjacency/out/*.parquet
- config_name: graph_incoming_adjacency
  data_files:
  - split: train
    path: data/graph/adjacency/in/*.parquet
- config_name: vectors
  data_files:
  - split: train
    path: data/vectors/*.parquet
- config_name: centroids
  data_files:
  - split: train
    path: data/vectors/centroids/*.parquet
- config_name: vector_locator
  data_files:
  - split: train
    path: data/vectors/locator/*.parquet
- config_name: corpus_chunk_index
  data_files:
  - split: train
    path: indexes/corpus_chunks*.parquet
- config_name: bm25_keyword_index
  data_files:
  - split: train
    path: indexes/bm25_postings_chunks*.parquet
- config_name: vector_meta_index
  data_files:
  - split: train
    path: indexes/vectors_chunks*.parquet
- config_name: graph_outgoing_adjacency_index
  data_files:
  - split: train
    path: indexes/graph_adjacency_out_chunks*.parquet
- config_name: graph_incoming_adjacency_index
  data_files:
  - split: train
    path: indexes/graph_adjacency_in_chunks*.parquet
- config_name: us_state_statutes_batch1_20261105_laws
  data_files:
  - split: train
    path: us_state_statutes_batch1_20261105/laws.parquet
- config_name: us_state_statutes_batch1_20261105_articles
  data_files:
  - split: train
    path: us_state_statutes_batch1_20261105/articles.parquet
- config_name: us_state_laws_merge_20261127_us-ak_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ak/laws.parquet
- config_name: us_state_laws_merge_20261127_us-ak_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ak/articles.parquet
- config_name: us_state_laws_merge_20261127_us-as_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-as/laws.parquet
- config_name: us_state_laws_merge_20261127_us-as_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-as/articles.parquet
- config_name: us_state_laws_merge_20261127_us-ca_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ca/laws.parquet
- config_name: us_state_laws_merge_20261127_us-ca_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ca/articles.parquet
- config_name: us_state_laws_merge_20261127_us-ct_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ct/laws.parquet
- config_name: us_state_laws_merge_20261127_us-ct_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ct/articles.parquet
- config_name: us_state_laws_merge_20261127_us-dc_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-dc/laws.parquet
- config_name: us_state_laws_merge_20261127_us-dc_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-dc/articles.parquet
- config_name: us_state_laws_merge_20261127_us-de_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-de/laws.parquet
- config_name: us_state_laws_merge_20261127_us-de_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-de/articles.parquet
- config_name: us_state_laws_merge_20261127_us-ia_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ia/laws.parquet
- config_name: us_state_laws_merge_20261127_us-ia_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ia/articles.parquet
- config_name: us_state_laws_merge_20261127_us-id_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-id/laws.parquet
- config_name: us_state_laws_merge_20261127_us-id_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-id/articles.parquet
- config_name: us_state_laws_merge_20261127_us-me_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-me/laws.parquet
- config_name: us_state_laws_merge_20261127_us-me_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-me/articles.parquet
- config_name: us_state_laws_merge_20261127_us-mn_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mn/laws.parquet
- config_name: us_state_laws_merge_20261127_us-mn_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mn/articles.parquet
- config_name: us_state_laws_merge_20261127_us-mo_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mo/laws.parquet
- config_name: us_state_laws_merge_20261127_us-mo_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mo/articles.parquet
- config_name: us_state_laws_merge_20261127_us-mp_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mp/laws.parquet
- config_name: us_state_laws_merge_20261127_us-mp_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mp/articles.parquet
- config_name: us_state_laws_merge_20261127_us-mt_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mt/laws.parquet
- config_name: us_state_laws_merge_20261127_us-mt_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-mt/articles.parquet
- config_name: us_state_laws_merge_20261127_us-nc_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nc/laws.parquet
- config_name: us_state_laws_merge_20261127_us-nc_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nc/articles.parquet
- config_name: us_state_laws_merge_20261127_us-nd_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nd/laws.parquet
- config_name: us_state_laws_merge_20261127_us-nd_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nd/articles.parquet
- config_name: us_state_laws_merge_20261127_us-ne_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ne/laws.parquet
- config_name: us_state_laws_merge_20261127_us-ne_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-ne/articles.parquet
- config_name: us_state_laws_merge_20261127_us-nv_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nv/laws.parquet
- config_name: us_state_laws_merge_20261127_us-nv_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-nv/articles.parquet
- config_name: us_state_laws_merge_20261127_us-or_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-or/laws.parquet
- config_name: us_state_laws_merge_20261127_us-or_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-or/articles.parquet
- config_name: us_state_laws_merge_20261127_us-pa_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-pa/laws.parquet
- config_name: us_state_laws_merge_20261127_us-pa_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-pa/articles.parquet
- config_name: us_state_laws_merge_20261127_us-pr_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-pr/laws.parquet
- config_name: us_state_laws_merge_20261127_us-pr_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-pr/articles.parquet
- config_name: us_state_laws_merge_20261127_us-sc_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-sc/laws.parquet
- config_name: us_state_laws_merge_20261127_us-sc_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-sc/articles.parquet
- config_name: us_state_laws_merge_20261127_us-sd_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-sd/laws.parquet
- config_name: us_state_laws_merge_20261127_us-sd_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-sd/articles.parquet
- config_name: us_state_laws_merge_20261127_us-va_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-va/laws.parquet
- config_name: us_state_laws_merge_20261127_us-va_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-va/articles.parquet
- config_name: us_state_laws_merge_20261127_us-vt_laws
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-vt/laws.parquet
- config_name: us_state_laws_merge_20261127_us-vt_articles
  data_files:
  - split: train
    path: us_state_laws_merge_20261127/us-vt/articles.parquet
---

# State laws snapshot sparse GraphRAG

CID-keyed retrieval release in the same thin-client layout as
[`Publicus/skillcenter-ir`](https://huggingface.co/datasets/Publicus/skillcenter-ir):

- Zstandard Parquet shards of at most 4,096 rows
- `entry_cid` as the canonical content identity; `document_index` is a compact pointer
- compact BM25 term-range, vector-centroid, corpus, and adjacency routing indexes
- `thenlper/gte-small` 384-d L2 vectors, cosine-sorted inside centroid shards
- queries fetch the manifest, routing indexes, and only the routed shards

This is a **snapshot/research** retrieval aid. It is not a current-bundle, does
not close LCR-084, and does not replace `justicedao/ipfs_state_laws`. Official
state publications remain the authority. Remaining jurisdictions NY, WI, TN,
AR, NH, MS, and GA include Vaquill Open US Law snapshot rows because this host
cannot complete official live fetches through Cloudflare/WAF without
residential proxies.

## Remote retrieval without a full download

```bash
python scripts/query_open_us_law_hf.py \
  --local-root . --fixture-mode --json --trace \
  bm25 "public records" --top-k 10
```

Vector retrieval probes compact centroids and exact-scores only selected shards.

NY, WI, TN, AR, NH, MS, and GA come from local `/tmp/tmp_laws` dumps. Other
jurisdictions use the best local LCR JSON-LD available. Partial JSON-LD coverage
is recorded; it does not become an official source receipt.


# Open US Law Sparse GraphRAG

Dataset repository: `justicedao/open-us-law-sparse-graphrag`
Source bucket: `justicedao/open-us-law-bucket`

## Release profile

- Profile: `open-us-law-sparse-graphrag/v1`
- Pinned source revision: `7c1e4a90b2d65f83e0a91c4d6b7e8f0123456789abcdef0123456789abcdef01`
- Embedding model: `thenlper/gte-small` @ `17e1f347d17fe144873b1201da91788898c639cd`
- Vector space: `gte-small@17e1f347d17fe144873b1201da91788898c639cd:d384:pool=mean:norm=l2`
- Primary key (default config): `entry_cid`
- Default configuration: `state_statutes_exact_51` (Viewer-safe exact-51)
- Required jurisdictions: 51 (50 states plus DC)

## Dataset configurations

The **default** configuration is Viewer-safe exact-51 state and DC statutes only. Recovery JSON, quarantine JSON, federal US Code, Puerto Rico, constitutions, and historical rows are advertised as separate named configs and never contaminate the default Dataset Viewer schema or the exact-51 gate.

- `state_statutes_exact_51` (default exact-51) — primary key `entry_cid`
  - Viewer-safe default exact-51 configuration.
  - Current official statutes for exactly the 50 states plus DC.
  - Excludes recovery, quarantine, federal US Code, Puerto Rico, constitutions, and historical rows.
- `federal_uscode` (named non-default) — primary key `entry_cid`
  - Federal United States Code rows. Useful corpus; never default exact-51.
  - Must not be the default Dataset Viewer config.
- `puerto_rico` (named non-default) — primary key `entry_cid`
  - Puerto Rico statutory rows. Explicit non-default configuration.
  - Must not be the default Dataset Viewer config.
- `constitutions` (named non-default) — primary key `entry_cid`
  - Federal, state, DC, and territorial constitution rows.
  - Must not be the default Dataset Viewer config.
- `historical` (named non-default) — primary key `entry_cid`
  - Superseded, repealed, or otherwise non-current statute versions.
  - Must not be the default Dataset Viewer config.
- `recovery` (recovery) — primary key `recovery_id`
  - Recovery records that cannot enter canonical default counts.
  - Never included in the default config or exact-51 gate.
- `quarantine` (quarantine) — primary key `recovery_id`
  - Quarantined or rejected rows excluded from the Viewer default split.
  - Never included in the default config or exact-51 gate.

## Artifact layout

```text
README.md
manifest.json
release_metadata.json
dataset_configs.json
dataset_infos.json
data/corpus/part-*.parquet
data/bm25/documents/part-*.parquet
data/bm25/postings/part-*.parquet
data/vectors/centroid-*-part-*.parquet
data/vectors/centroids/part-*.parquet
data/vectors/locator/part-*.parquet
data/graph/nodes/part-*.parquet
data/graph/edges/part-*.parquet
data/graph/adjacency/out/part-*.parquet
data/graph/adjacency/in/part-*.parquet
indexes/*
receipts/source/*
reports/admission.json
reports/quality.json
reports/reproducibility.json
reports/lineage.json   # verbose lineage (not control plane)
recovery/...          # recovery config only
quarantine/...        # quarantine config only
configs/federal_uscode/...
configs/puerto_rico/...
configs/constitutions/...
configs/historical/...
```

## Control plane vs verbose lineage

The control plane consists of `manifest.json`, `release_metadata.json`, routing indexes, source-receipt descriptors, and compact admission/quality/reproducibility reports. Verbose per-row source lineage lives only in `reports/lineage.json` and is **not** mixed into Dataset Viewer configs or the release control plane.

## Route bounds

- At most 4096 rows per physical shard.
- At most 4096 BM25 posting pointers per cell.
- At most 4096 adjacency pointers per page.
- At most 8192 vectors and 2 shards per centroid.
- Model token ceiling is 512; it is not a shard bound.

## Currentness disclaimer

This release is a research retrieval aid. Observation times, edition pins, and acquisition receipts are not legal-currentness claims. Official state and District of Columbia publications remain the authority.

## Limitations

- Retrieval output is a research aid and is not a substitute for official state or District of Columbia publications.
- Acquisition and publication timestamps are not legal-currentness claims.
- Recovery and quarantine rows are excluded from the default exact-51 config and from corpus/BM25/vector/graph counts until admitted.
- Federal US Code, Puerto Rico, constitutions, and historical rows are explicit non-default configurations and cannot satisfy the exact-51 gate.

## Integrity

Every artifact is descriptor-bound in `manifest.json` with relative path, media type, row count, byte count, SHA-256, schema identifier, and optional key range. The manifest also binds corpus, BM25, vectors, centroids, the vector locator, the legal graph, two-way adjacency, recovery, source receipts, the pinned model revision, and route bounds.

Producer: `open_us_law_hf_release.py` (`OUL-032` / `OUL-G040`).


## Scrapers & normalizer
The scrapers and normalizer that produced this dataset are published in [justicedao/world_law_scrapers](https://huggingface.co/datasets/justicedao/world_law_scrapers) (canonical schema: `law_id, id, title, text, source_url, document_number, article_number, record_type, metadata_json`, matching endomorphosis/ipfs_malta_laws).


## us_state_deepen_20261101 (added 2026-11-01)
1,208 new statute/code pages from official sites for DC (10), MO (880), NE (143), SC (67), WA (103), WV (5). Deduped against this repo's state_laws_parquet_cid files and internally. Columns include url, source_url, text, text_source, sha256, norm_sha256, retrieved_at, robots_disallowed, publisher, licence_id. Licence terms were not recorded. See us_state_deepen_20261101/manifest.json.
The config now loads laws_filtered.parquet (1,197 rows): css/js/image/font assets, feeds and non-law MIME types removed (filter_report.json). The unfiltered laws.parquet (1,208 rows) is kept.

## us_state_laws_merge_20261127 (added 2026-11-29)
Merged from [`endomorphosis/ipfs_united_states_state_laws`](https://huggingface.co/datasets/endomorphosis/ipfs_united_states_state_laws) at revision `d11ecb48da2053f5f2ac041e6c5b261c9f63aafe`: 24 packs, 27,966 laws and 894,652 articles, one subfolder per jurisdiction under `us_state_laws_merge_20261127/`. Additive only; no existing file, `STATE-XX*` file or index in this repository was replaced. These rows are **not** in the corpus/BM25/vector/graph indexes above.
`us-pa` is the PA v2 label-fix pack (1,000 laws / 14,918 articles). `us-mt` is kept side by side with `us_mt_deep_20261103` (not deduplicated). `us-pr`, `us-as` and `us-mp` are territories and are not part of any exact-51 configuration.

**Rights are not cleared.** No licence has been granted for this content and none is implied; several packs are "all rights reserved" (VA, MO, VT), carry `ai-train=no` signals (DC, AK) or are partial (AS, 89.1% coverage). Read [`us_state_laws_merge_20261127/TERMS.md`](us_state_laws_merge_20261127/TERMS.md) and the per-pack caveats in [`us_state_laws_merge_20261127/README.md`](us_state_laws_merge_20261127/README.md) before any reuse.

| folder | jurisdiction | laws | articles | configs |
|---|---|---|---|---|
| `us-ak` | Alaska | 735 | 20,850 | `us_state_laws_merge_20261127_us-ak_laws`, `us_state_laws_merge_20261127_us-ak_articles` |
| `us-as` | American Samoa (territory) | 36 | 3,252 | `us_state_laws_merge_20261127_us-as_laws`, `us_state_laws_merge_20261127_us-as_articles` |
| `us-ca` | California | 1,968 | 162,526 | `us_state_laws_merge_20261127_us-ca_laws`, `us_state_laws_merge_20261127_us-ca_articles` |
| `us-ct` | Connecticut | 1,122 | 30,833 | `us_state_laws_merge_20261127_us-ct_laws`, `us_state_laws_merge_20261127_us-ct_articles` |
| `us-dc` | District of Columbia | 1,252 | 24,786 | `us_state_laws_merge_20261127_us-dc_laws`, `us_state_laws_merge_20261127_us-dc_articles` |
| `us-de` | Delaware | 1,310 | 23,513 | `us_state_laws_merge_20261127_us-de_laws`, `us_state_laws_merge_20261127_us-de_articles` |
| `us-ia` | Iowa | 1,380 | 47,239 | `us_state_laws_merge_20261127_us-ia_laws`, `us_state_laws_merge_20261127_us-ia_articles` |
| `us-id` | Idaho | 1,450 | 22,751 | `us_state_laws_merge_20261127_us-id_laws`, `us_state_laws_merge_20261127_us-id_articles` |
| `us-me` | Maine | 2,908 | 46,576 | `us_state_laws_merge_20261127_us-me_laws`, `us_state_laws_merge_20261127_us-me_articles` |
| `us-mn` | Minnesota | 808 | 28,756 | `us_state_laws_merge_20261127_us-mn_laws`, `us_state_laws_merge_20261127_us-mn_articles` |
| `us-mo` | Missouri | 458 | 30,435 | `us_state_laws_merge_20261127_us-mo_laws`, `us_state_laws_merge_20261127_us-mo_articles` |
| `us-mp` | Northern Mariana Islands (territory) | 10 | 7,132 | `us_state_laws_merge_20261127_us-mp_laws`, `us_state_laws_merge_20261127_us-mp_articles` |
| `us-mt` | Montana | 4,058 | 44,428 | `us_state_laws_merge_20261127_us-mt_laws`, `us_state_laws_merge_20261127_us-mt_articles` |
| `us-nc` | North Carolina | 334 | 41,733 | `us_state_laws_merge_20261127_us-nc_laws`, `us_state_laws_merge_20261127_us-nc_articles` |
| `us-nd` | North Dakota | 1,740 | 29,116 | `us_state_laws_merge_20261127_us-nd_laws`, `us_state_laws_merge_20261127_us-nd_articles` |
| `us-ne` | Nebraska | 89 | 55,676 | `us_state_laws_merge_20261127_us-ne_laws`, `us_state_laws_merge_20261127_us-ne_articles` |
| `us-nv` | Nevada | 835 | 49,746 | `us_state_laws_merge_20261127_us-nv_laws`, `us_state_laws_merge_20261127_us-nv_articles` |
| `us-or` | Oregon | 633 | 67,970 | `us_state_laws_merge_20261127_us-or_laws`, `us_state_laws_merge_20261127_us-or_articles` |
| `us-pa` | Pennsylvania | 1,000 | 14,918 | `us_state_laws_merge_20261127_us-pa_laws`, `us_state_laws_merge_20261127_us-pa_articles` |
| `us-pr` | Puerto Rico (territory) | 9 | 4,463 | `us_state_laws_merge_20261127_us-pr_laws`, `us_state_laws_merge_20261127_us-pr_articles` |
| `us-sc` | South Carolina | 1,305 | 31,491 | `us_state_laws_merge_20261127_us-sc_laws`, `us_state_laws_merge_20261127_us-sc_articles` |
| `us-sd` | South Dakota | 1,664 | 46,925 | `us_state_laws_merge_20261127_us-sd_laws`, `us_state_laws_merge_20261127_us-sd_articles` |
| `us-va` | Virginia | 1,390 | 33,514 | `us_state_laws_merge_20261127_us-va_laws`, `us_state_laws_merge_20261127_us-va_articles` |
| `us-vt` | Vermont | 1,472 | 26,023 | `us_state_laws_merge_20261127_us-vt_laws`, `us_state_laws_merge_20261127_us-vt_articles` |

## us_state_statutes_batch1_20261105
Configs `us_state_statutes_batch1_20261105_laws` (1,312 rows) and `us_state_statutes_batch1_20261105_articles` (1,312 rows) were added for the existing batch1 files (MO, NE, WA, SC, MT, DC, WV).
