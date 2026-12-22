---
annotations_creators: []
language_creators:
- crowdsourced
- expert-generated
language:
- code
license: other
license_name: mixed-source-code-licenses
license_link: https://huggingface.co/datasets/bigcode/the-stack-v2/blob/e565caa3a78c2423bd374333a472b049eb090e47/README.md#licensing-information
multilinguality:
- multilingual
pretty_name: The Stack v2 selected languages with materialized source code
size_categories:
- 1B<n<10B
source_datasets:
- bigcode/the-stack-v2
task_categories:
- text-generation
tags:
- code
- source-code
- software-heritage
- llm-pretraining
- text
- parquet
- datasets
configs:
- config_name: default
  default: true
  data_files:
  - split: train
    path: "data/*-shards-*/*.parquet"
- config_name: TypeScript
  data_files:
  - split: train
    path: "data/TypeScript-shards-*/*.parquet"
- config_name: Swift
  data_files:
  - split: train
    path: "data/Swift-shards-*/*.parquet"
- config_name: Ruby
  data_files:
  - split: train
    path: "data/Ruby-shards-*/*.parquet"
- config_name: Rust
  data_files:
  - split: train
    path: "data/Rust-shards-*/*.parquet"
- config_name: Go
  data_files:
  - split: train
    path: "data/Go-shards-*/*.parquet"
- config_name: Shell
  data_files:
  - split: train
    path: "data/Shell-shards-*/*.parquet"
- config_name: Jupyter_Notebook
  data_files:
  - split: train
    path: "data/Jupyter_Notebook-shards-*/*.parquet"
- config_name: HTML
  data_files:
  - split: train
    path: "data/HTML-shards-*/*.parquet"
- config_name: Python
  data_files:
  - split: train
    path: "data/Python-shards-*/*.parquet"
- config_name: Java
  data_files:
  - split: train
    path: "data/Java-shards-*/*.parquet"
- config_name: JavaScript
  data_files:
  - split: train
    path: "data/JavaScript-shards-*/*.parquet"
- config_name: C
  data_files:
  - split: train
    path: "data/C-shards-*/*.parquet"
- config_name: C++
  data_files:
  - split: train
    path: "data/C++-shards-*/*.parquet"
- config_name: C-Sharp
  data_files:
  - split: train
    path: "data/C-Sharp-shards-*/*.parquet"
- config_name: PHP
  data_files:
  - split: train
    path: "data/PHP-shards-*/*.parquet"
- config_name: SQL
  data_files:
  - split: train
    path: "data/SQL-shards-*/*.parquet"
- config_name: Markdown
  data_files:
  - split: train
    path: "data/Markdown-shards-*/*.parquet"
---


# The Stack v2 — materialized source code

Upstream dataset:

`bigcode/the-stack-v2`

Exact upstream commit:

`e565caa3a78c2423bd374333a472b049eb090e47`

Primary source-content endpoint:

`https://softwareheritage.s3.amazonaws.com/content/{blob_id}`

## Configurations

- `TypeScript`
- `Swift`
- `Ruby`
- `Rust`
- `Go`
- `Shell`
- `Jupyter_Notebook`
- `HTML`
- `Python`
- `Java`
- `JavaScript`
- `C`
- `C++`
- `C-Sharp`
- `PHP`
- `SQL`
- `Markdown`

## Added columns

- `content`: decoded source content
- `download_error`: null on successful materialization

An isolated missing or unavailable Software Heritage object does not stop
the full materialization. Its original Stack v2 metadata row is retained
with `content = null`.

Failure records are stored under `_failures/<language>-shards-<first>-<last>/failures-<index>.jsonl`, aligned with the finalized Parquet shard index.

Objects recovered through the Software Heritage archive API after an S3
failure are recorded under:

`_recoveries/<language>/`

New bucketed recovery records are stored under `_recoveries_sharded/`.

## Reproducibility

All upstream metadata comes from the exact commit above.

Successful source blobs are SHA-1 verified against their `blob_id`.

Machine-readable source provenance is stored in:

`provenance.json`

Final layout metadata and cached source layouts are stored under:

`_layout/`

Individual materializer run configurations are stored under:

`_runs/`

Per-language or per-partition checkpoints are stored under:

`_state/`

The finalized Parquet layout is `data/<language>-shards-<first>-<last>/train-<index>.parquet`, with at most 8000 files per leaf directory. Legacy `data/<language>/` and `data_sharded/<language>/<partition>/...` paths were atomically folded into this single layout after a checksum and checkpoint audit.

Materialization was distributed across multiple workers. Historical per-partition checkpoints and audit records retain their `part-<index>-of-<count>` tags for reproducibility; finalized Parquet paths no longer include worker partitions.

Known default languages are assigned using both raw bytes and file counts from
the `language_stats.csv` snapshot identified in each run manifest. This balances
content-transfer volume and the number of individual Software Heritage HTTP
requests while preserving the configured language order within each worker.

Partition layouts are locked under `_partitioning/`. Do not change a
language's partition count after its first run; choose a new destination repo
if a different layout is required.

Parquet shards are uploaded in batches of up to 16. Each
batch, its advanced checkpoint, and its associated failure/recovery audit
files are committed atomically. Hub uploads use 2 concurrent
file transfer(s) per worker and finite HTTP timeouts so a stalled transfer can
be retried by the worker launcher.
