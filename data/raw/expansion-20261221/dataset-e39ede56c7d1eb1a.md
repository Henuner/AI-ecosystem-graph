---
license: apache-2.0
task_categories:
- text-generation
tags:
- k2-horizon
- training-data
- parquet
- pretraining
- reasoning
- planning
configs:
- config_name: reasoning
  data_files:
  - split: train
    path: reasoning/*.parquet
- config_name: general
  data_files:
  - split: train
    path: general/*.parquet
- config_name: planning
  data_files:
  - split: train
    path: planning/*.parquet
- config_name: data-science
  data_files:
  - split: train
    path: data-science/*.parquet
- config_name: games
  data_files:
  - split: train
    path: games/*.parquet
- config_name: other
  data_files:
  - split: train
    path: other/*.parquet
- config_name: format-rewrites
  data_files:
  - split: train
    path: format-rewrites/*.parquet
---

# Pretrain-Behaviors

## Dataset Description

Behavior-focused text covering reasoning, planning, data science, games, general content, and format rewriting. This repository is part of the [K2 Horizon collection](https://huggingface.co/collections/IFM/k2-horizon).

The repository is organized into multiple subsets. Every subset has a `train` split backed by Parquet shards, which supports Dataset Viewer inspection and streaming access.

## K2 Horizon Dataset Series

| Dataset repository                                                               | Focus                                    | Subsets |
| -------------------------------------------------------------------------------- | ---------------------------------------- | ------: |
| [IFM/TxT360-v2](https://huggingface.co/datasets/IFM/TxT360-v2)                   | Web and question-answering text          |       3 |
| [IFM/Code-Reasoning](https://huggingface.co/datasets/IFM/Code-Reasoning)         | Code reasoning and task synthesis        |       7 |
| [IFM/Math-Reasoning](https://huggingface.co/datasets/IFM/Math-Reasoning)         | Mathematical reasoning and dialogue      |       5 |
| [IFM/SFT-Reasoning](https://huggingface.co/datasets/IFM/SFT-Reasoning)           | Instruction following and SFT-style data |       2 |
| [IFM/Pretrain-Behaviors](https://huggingface.co/datasets/IFM/Pretrain-Behaviors) | Behavior-focused pretraining data        |       7 |

## Dataset Subsets

| Subset            | Data files                  |
| ----------------- | --------------------------- |
| `reasoning`       | `reasoning/*.parquet`       |
| `general`         | `general/*.parquet`         |
| `planning`        | `planning/*.parquet`        |
| `data-science`    | `data-science/*.parquet`    |
| `games`           | `games/*.parquet`           |
| `other`           | `other/*.parquet`           |
| `format-rewrites` | `format-rewrites/*.parquet` |

## Repository Structure

```text
README.md
reasoning/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
general/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
planning/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
data-science/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
games/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
other/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
format-rewrites/
  <source-file>-<stable-id>-00000.parquet
  <source-file>-<stable-id>-00001.parquet
```

The shard prefix is derived from the source JSONL filename and a stable identifier. Updating one source JSONL file replaces only that file's Parquet shards.

## Data Fields

Records originate as JSON objects and are converted to Parquet for release. Field names and nested structures can differ by subset. Inspect `features` before building a processing pipeline:

```python
from datasets import load_dataset

dataset = load_dataset(
    "IFM/Pretrain-Behaviors",
    "reasoning",
    split="train",
    streaming=True,
)
print(dataset.features)
print(next(iter(dataset)))
```

## Data Provenance and Processing

Individual subsets may have undergone source-specific filtering, cleaning, deduplication, quality scoring, or synthetic-data generation. Users should evaluate each subset for their target use case and inspect the available provenance metadata.

## Intended Use

This dataset is intended for language-model training and research. The subsets can be streamed independently, combined with user-defined sampling weights, or inspected through the Hugging Face Dataset Viewer.

## Limitations and Responsible Use

Large-scale training data can contain factual errors, duplicated material, sensitive topics, stereotypes, unsafe content, and other artifacts. Dataset users are responsible for performing evaluations, risk assessment, and filtering appropriate to their application.

## License and Terms of Use

This dataset is licensed under the Apache License 2.0 available at https://www.apache.org/licenses/LICENSE-2.0.