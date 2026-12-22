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
    num_examples: 121
    num_bytes: 1500461226
  download_size: 1500461226
  dataset_size: 1500461226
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
language:
- la
- fr
- de
---

# Dataset Card for transkribus-exports-127147-raw-xml

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Dataset Summary

This dataset contains 121 samples across 1 split(s).
This dataset contains images and transcription from the Archives de l’ancien Evêché de Bâle.

Most texts are in Latin, French, and Early Modern German.

Geographical scope: Switzerland<br>Period: 1400-1500<br>Languages: Early Modern German<br>Type of document: Protocols<br>Provenance: Archives de l'ancien Evêché de Bâle<br>


### Projects Included

- B_168_14-5
- B_168_15-10_2
- B_168_15-10_3
- B_168_15-10_3_testEP
- B_168_15-20_2
- B_168_15-23
- B_168_15-2_1
- B_168_15-2_2
- B_168_15-2_3
- B_168_15-2_4
- B_168_15-3
- B_168_15-5_4
- B_168_15-8_17
- B_168_15-9_2
- B_168_15-9_3
- B_168_15-9_4
- B_168_17-1_2
- B_168_17-1_3
- B_168_17-1_4
- B_168_17-1_5
- B_168_17-1_6

## Dataset Structure

### Data Splits

- **train**: 121 samples

### Dataset Size

- Approximate total size: 1430.95 MB
- Total samples: 121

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
dataset = load_dataset("dh-unibe/transkribus-exports-127147-raw-xml") 

# Load specific split
train_dataset = load_dataset("dh-unibe/transkribus-exports-127147-raw-xml", split="train")
```