---
dataset_info:
  config_name: default
  features:
    - name: image
      dtype:
        image:
          decode: false
    - name: xml_content
      dtype: string
    - name: filename
      dtype: string
    - name: project_name
      dtype: string
  splits:
  - name: train
    num_examples: 417
    num_bytes: 1706299555
  download_size: 1706299555
  dataset_size: 1706299555
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train/**/*.parquet
tags:
  - image-to-text
  - htr
  - trocr
  - transcription
  - pagexml
license: mit
---

# Dataset Card for transkribus-exports-280089-1-raw-xml

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Correction of 17 December 2026

Earlier versions of this dataset contained pages whose text was the uncorrected output of a text recognition model. The export had taken the latest version of each page, which on these pages was a recognition run.

- Before: 479 pages. Now: 417 pages.
- 62 pages removed.
- List of the pages: [`corrections/2026-12-17_pages.tsv`](corrections/2026-12-17_pages.tsv)
- The previous state is kept under the tag `v1-unfiltered`. A DOI issued before this date refers to that state.

**Only one page with a transcription remains. All other pages are images without text, so this dataset cannot be used as ground truth.**

## Dataset Summary

This dataset contains 417 samples across 1 split(s).

Geographical scope: Switzerland<br>Period: 1848-1900<br>Languages: German, French<br>Type of document: Protocols<br>Provenance: Swiss Federal Archives

### Projects Included

- 1849_01
- 1849_02
- 1849_03
- 1849_04
- 1849_05
- 1849_06
- 1849_07
- 1849_08
- 637157213248534270_verkleinert

## Dataset Structure

### Data Splits

- **train**: 417 samples

### Dataset Size

- Approximate total size: 1627.25 MB
- Total samples: 417

### Features

- **image**: `Image(mode=None, decode=False)`
- **xml_content**: `Value('string')`
- **filename**: `Value('string')`
- **project_name**: `Value('string')`

## Data Organization

Data is organized as parquet shards by split and project:
```
data/
├── <split>/
│   └── <project_name>/
│       └── <timestamp>-<shard>.parquet
```

The HuggingFace Hub automatically merges all parquet files when loading the dataset.

## Usage

```python
from datasets import load_dataset

# Load entire dataset
dataset = load_dataset("dh-unibe/transkribus-exports-280089-1-raw-xml") 

# Load specific split
train_dataset = load_dataset("dh-unibe/transkribus-exports-280089-1-raw-xml", split="train")
```
