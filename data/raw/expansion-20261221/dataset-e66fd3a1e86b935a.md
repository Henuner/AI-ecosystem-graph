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
    num_examples: 182
    num_bytes: 1818189828
  download_size: 1818189828
  dataset_size: 1818189828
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

# Dataset Card for transkribus-exports-151551-raw-xml

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Dataset Summary

This dataset contains 182 samples across 1 split(s).
The dataset contains text in German and French. Based on the minutes of the Swiss national assemblies (National- und Ständerat, vereinigte Bundesversammlung). Produced in 1848.

Geographical scope: Switzerland<br>Period: 1848-1860<br>Languages: German, French, Italian<br>Type of document: Protocols<br>Provenance: Swiss Federal Archives<br>

### Projects Included

- Nationalrat_01__Sitzung_–_06_11_1848
- Nationalrat_02__Sitzung_–_07_11_1848
- Nationalrat_03__Sitzung_–_08_11_1848
- Nationalrat_04__Sitzung_–_09_11_1848
- Nationalrat_05__Sitzung_–_10_11_1848
- Nationalrat_06__Sitzung_–_13_11_1848
- Nationalrat_07__Sitzung_–_14_11_1848
- Nationalrat_08__Sitzung_–_15_11_1848
- Nationalrat_09__Sitzung_–_18_11_1848
- Nationalrat_10__Sitzung_–_21_11_1848
- Nationalrat_11__Sitzung_–_22_11_1848
- Nationalrat_12__Sitzung_–_23_11_1848
- Nationalrat_13__Sitzung_–_24_11_1848
- Nationalrat_14__Sitzung_–_25_11_1848
- Nationalrat_15__Sitzung_–_27_11_1848
- Nationalrat_16__Sitzung_–_28_11_1848
- Nationalrat_17__Sitzung_–_29_11_1848
- Ständerat_01__Sitzung_–_06_11_1848
- Ständerat_02__Sitzung_–_08_11_1848
- Ständerat_03__Sitzung_–_09_11_1848
- Ständerat_04__Sitzung_–_11_11_1848
- Ständerat_05__Sitzung_–_14_11_1848
- Ständerat_06__Sitzung_–_15_11_1848
- Ständerat_07__Sitzung_–_21_11_1848
- Ständerat_08__Sitzung_–_23_11_1848
- Ständerat_09__Sitzung_–_24_11_1848
- Ständerat_10__Sitzung_–_25_11_1848
- Ständerat_11__Sitzung_–_27_11_1848
- Ständerat_12__Sitzung_–_28_11_1848
- Ständerat_13__Sitzung_–_28_11_1848
- VBV_01__Sitzung_–_16_11_1848
- VBV_02__Sitzung_–_17_11_1848
- VBV_03__Sitzung_–_20_11_1848
- VBV_04__Sitzung_–_24_11_1848
- VBV_05__Sitzung_–_29_11_1848

## Dataset Structure

### Data Splits

- **train**: 182 samples

### Dataset Size

- Approximate total size: 1733.96 MB
- Total samples: 182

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
dataset = load_dataset("dh-unibe/transkribus-exports-151551-raw-xml") 

# Load specific split
train_dataset = load_dataset("dh-unibe/transkribus-exports-151551-raw-xml", split="train")
```
