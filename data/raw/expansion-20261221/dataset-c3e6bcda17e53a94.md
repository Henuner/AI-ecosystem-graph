---
license: cc-by-nc-sa-4.0
language:
- ko
- zh
- en
multilinguality:
- multilingual
task_categories:
- image-to-text
tags:
- ocr
- comic
- manga
- synthetic
pretty_name: Hayai Synthetic Multilingual Dataset
size_categories:
- 1M<n<10M
configs:
- config_name: default
  data_files:
  - split: chinese
    path: data/chinese-*.parquet
  - split: english
    path: data/english-*.parquet
  - split: korean
    path: data/korean-*.parquet
  - split: japanese
    path: data/japanese-*.parquet
dataset_info:
  features:
  - name: image
    dtype: image
  - name: transcription
    dtype: string
  - name: language
    dtype: string
  - name: source
    dtype: string
  - name: image_id
    dtype: string
  - name: vertical
    dtype: bool
---

# Hayai Synthetic Multilingual Dataset

Synthetic manga and comic OCR crops generated for multilingual text recognition across Chinese, Korean, and English dialogue layouts.

## Dataset Structure

### Splits

- `chinese` (349,816 rows): Synthetic Chinese dialogue crops (`zh`).
- `english` (349,776 rows): Synthetic English dialogue crops (`en`).
- `korean` (349,649 rows): Synthetic Korean dialogue crops (`ko`).
- `japanese` (499,770 rows): Synthetic Japanese dialogue crops (`ja`).

### Schema

Each parquet shard shares the following schema:

| Column | Type | Description |
| --- | --- | --- |
| `image` | `Image` | Rendered crop stored as JPEG bytes (`<image_id>.jpg`). |
| `transcription` | `string` | Ground-truth text rendered in the crop. |
| `language` | `string` | ISO 639-1 language code (`zh`, `en`, `ko`). |
| `source` | `string` | Text source identifier (e.g., `wdndev_webnovel_chinese`, `mookiezi_discord_dialogues`, `korean_wiki_dialogue`). |
| `image_id` | `string` | Unique sample identifier (`<preset>_<source>_<run_id>_<idx>`). |
| `vertical` | `bool` | Whether the text block was rendered vertically (`true`) or horizontally (`false`). |

## Usage

```python
from datasets import load_dataset

# Load a specific language split
zh_ds = load_dataset("JustANormalTinkerer/hayai-synth-multilingual", split="chinese")
en_ds = load_dataset("JustANormalTinkerer/hayai-synth-multilingual", split="english")
ko_ds = load_dataset("JustANormalTinkerer/hayai-synth-multilingual", split="korean")
ja_ds = load_dataset("JustANormalTinkerer/hayai-synth-multilingual", split="japanese")

# Or stream without downloading all shards
stream_ds = load_dataset("JustANormalTinkerer/hayai-synth-multilingual", split="korean", streaming=True)
print(next(iter(stream_ds)))
```

## Generation & Appending

Shards are stored under `data/` using the naming convention `<split>-append-<run_id>-<shard_idx>.parquet` and can be validated, appended, and uploaded using `tools/append_hayai_synth.py`.

## License

This dataset is released under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).