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
    num_examples: 1911
    num_bytes: 6728657184
  download_size: 6728657184
  dataset_size: 6728657184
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

# Dataset Card for image-text_aaeb-xiv-xvii

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Correction of 17 December 2026

Earlier versions of this dataset contained pages whose text was the uncorrected output of a text recognition model. The export had taken the latest version of each page, which on these pages was a recognition run.

- Before: 2084 pages. Now: 1786 pages.
- 298 pages removed, 2 pages replaced by the version that preceded the model run.
- Added on 18 December 2026: 125 corrected pages from 34 documents that had been marked as ground truth in Transkribus but were missing from earlier exports. Now 1911 pages. List: [`corrections/2026-12-18_added_pages.tsv`](corrections/2026-12-18_added_pages.tsv)
- List of the pages: [`corrections/2026-12-17_pages.tsv`](corrections/2026-12-17_pages.tsv)
- The previous state is kept under the tag `v1-unfiltered`. A DOI issued before this date refers to that state.

Most removed pages were copies inside Transkribus training sets; their corrected originals remain in the dataset.

## Dataset Summary

This dataset contains 1911 samples across 1 split(s).

Geographical scope: Switzerland<br>Period: 1400-1500<br>Languages: Early Modern German<br>Type of document: Protocols<br>Provenance: Archives de l'ancien Evêché de Bâle<br>

### Projects Included

- B_168_14-11_1
- B_168_14-11_2
- B_168_14-11_3
- B_168_14-12
- B_168_14-14_1
- B_168_14-15_1
- B_168_14-15_2
- B_168_14-16
- B_168_14-17_1
- B_168_14-17_2
- B_168_14-17_3
- B_168_14-17_4
- B_168_14-17_5
- B_168_14-17_6
- B_168_14-18
- B_168_14-19
- B_168_14-20_1
- B_168_14-20_2
- B_168_14-20_3
- B_168_14-21_1
- B_168_14-21_2
- B_168_14-21_3
- B_168_14-21_4
- B_168_14-21_5
- B_168_14-22_1
- B_168_14-22_2
- B_168_14-22_3
- B_168_14-22_4
- B_168_14-22_5
- B_168_14-22_6
- B_168_14-23_1
- B_168_14-23_2
- B_168_14-23_3
- B_168_14-23_4
- B_168_14-24_1
- B_168_14-24_2
- B_168_14-24_3
- B_168_14-24_4
- B_168_14-24_5
- B_168_14-24_6
- B_168_14-25_1
- B_168_14-25_2
- B_168_14-26_1
- B_168_14-26_2
- B_168_14-26_3
- B_168_14-26_4
- B_168_14-26_5
- B_168_14-26_6
- B_168_14-26_7
- B_168_14-26_8
- B_168_14-27_1
- B_168_14-27_2
- B_168_14-27_3
- B_168_14-27_4
- B_168_14-28_1
- B_168_14-28_2
- B_168_14-28_3
- B_168_14-29_1
- B_168_14-29_2
- B_168_14-29_3
- B_168_14-29_5
- B_168_14-29_6
- B_168_14-29_8
- B_168_14-30_1
- B_168_14-30_2
- B_168_14-30_3
- B_168_14-31_1
- B_168_14-31_2
- B_168_14-31_3
- B_168_14-31_4
- B_168_14-32_1
- B_168_14-32_2
- B_168_14-32_3
- B_168_14-32_4
- B_168_14-33_1
- B_168_14-33_2
- B_168_14-33_3
- B_168_14-34
- B_168_14-35_1
- B_168_14-35_2
- B_168_14-35_3
- B_168_14-35_4
- B_168_14-36_1
- B_168_14-36_2
- B_168_14-36_3
- B_168_14-36_4
- B_168_14-36_5
- B_168_14-37_1
- B_168_14-37_2
- B_168_14-39_1
- B_168_14-40_1
- B_168_14-40_2
- B_168_14-42
- B_168_14-5
- B_168_14-6
- B_168_14-7_1
- B_168_14-7_2
- B_168_14-8
- B_168_14-9
- B_168_15-10_1
- B_168_15-10_2
- B_168_15-10_3
- B_168_15-11_1
- B_168_15-11_2
- B_168_15-11_3
- B_168_15-11_4
- B_168_15-12_1
- B_168_15-12_2
- B_168_15-12_3
- B_168_15-12_5
- B_168_15-12_6
- B_168_15-12_8
- B_168_15-17_1
- B_168_15-20_2
- B_168_15-20_3
- B_168_15-20_4
- B_168_15-20_5
- B_168_15-20_6
- B_168_15-23_1
- B_168_15-23_2
- B_168_15-23_3
- B_168_15-23_4
- B_168_15-23_5
- B_168_15-24_2
- B_168_15-27_3
- B_168_15-27_4
- B_168_15-27_6
- B_168_15-27_7
- B_168_15-2_1
- B_168_15-2_2
- B_168_15-2_3
- B_168_15-2_4
- B_168_15-30_3
- B_168_15-30_4
- B_168_15-30_6
- B_168_15-30_7
- B_168_15-30_8
- B_168_15-33
- B_168_15-5_1
- B_168_15-5_2
- B_168_15-5_3
- B_168_15-5_4
- B_168_15-5_5
- B_168_15-5_6
- B_168_15-6_1
- B_168_15-6_3
- B_168_15-7
- B_168_15-8_16
- B_168_15-8_17
- B_168_15-8_2
- B_168_15-8_3
- B_168_15-9_2
- B_168_15-9_4
- B_168_16-15_10
- B_168_16-19_1
- B_168_16-1_1
- B_168_16-1_2
- B_168_16-33_2
- B_168_16-33_3
- B_168_16-35_3
- B_168_16-35_4
- B_168_16-35_5
- B_168_16-36_5
- B_168_16-36_6
- B_168_16-37_3
- B_168_16-38_2
- B_168_16-38_5
- B_168_16-3_1
- B_168_16-3_2
- B_168_16-3_3
- B_168_16-3_4
- B_168_16-3_6
- B_168_16-3_7
- B_168_16-40_2
- B_168_16-40_3
- B_168_16-40_5
- B_168_16-40_6
- B_168_16-40_7
- B_168_16-40_8
- B_168_16-4_1
- B_168_16-4_2
- B_168_16-5_1
- B_168_16-5_2
- B_168_16-5_3
- B_168_16-6_1
- B_168_16-6_2
- B_168_16-9_12
- B_168_16-9_3
- B_168_16-9_6
- B_168_16-9_7
- B_168_16-9_8
- B_168_17-14_4
- B_168_17-14_5
- B_168_17-15_5
- B_168_17-15_6
- B_168_17-16_3
- B_168_17-16_4
- B_168_17-17
- B_168_17-18_2
- B_168_17-1_2
- B_168_17-1_3
- B_168_17-1_4
- B_168_17-1_5
- B_168_17-1_6
- B_168_17-21_2
- B_168_17-21_4
- B_168_17-22_2
- B_168_17-22_3
- B_168_17-2_1
- B_168_17-2_2
- B_168_17-2_4
- B_168_17-30_1
- B_168_17-3_3
- B_168_17-45_2
- B_168_17-48_2
- B_168_17-48_3
- B_168_17-48_4
- B_168_17-4_2
- B_168_17-6_5
- B_168_17-6_6
- B_168_17-8_2
- B_168_17-8_3
- B_168_17-8_4
- B_168_17-8_5
- B_168_17-8_6
- B_168_17-8_7
- B_168_18-12_6
- B_168_18-13_2
- B_168_18-15_1
- B_168_18-15_4
- B_168_18-1_4
- B_168_18-22_2
- B_168_18-24_10
- B_168_18-5_1
- B_168_18-8_4
- B_168_18-9_1
- B_168_18-9_2
- B_168_18-9_3
- B_168_19-1
- B_168_19-20_2
- B_168_19-20_4
- B_168_19-20_5
- B_168_19-21_1
- B_168_19-24_5
- B_168_19-27_1
- B_168_19-28_1
- B_168_19-28_10
- B_168_19-28_15
- B_168_19-28_16
- B_168_19-28_2
- B_168_19-28_3
- B_168_19-28_33
- B_168_19-28_7
- B_168_19-29_1
- B_168_19-29_2
- B_168_19-29_3
- B_168_19-29_4
- B_168_19-29_5
- B_168_19-29_6
- B_168_19-2_1
- B_168_19-2_2
- B_168_19-30_1
- B_168_19-30_15
- B_168_19-30_16
- B_168_19-30_6
- B_168_19-35_1
- B_168_19-35_10
- B_168_19-35_11
- B_168_19-35_12
- B_168_19-35_13
- B_168_19-35_14
- B_168_19-35_15
- B_168_19-35_16
- B_168_19-35_17
- B_168_19-35_18
- B_168_19-35_2
- B_168_19-35_3
- B_168_19-35_4
- B_168_19-35_5
- B_168_19-35_6
- B_168_19-35_7
- B_168_19-35_8
- B_168_19-35_9
- B_168_19-3_1
- B_168_19-3_2
- PCrim_Dt_(ville)_14-1
- PCrim_Dt_(ville)_17-1
- PCrim_Dt_(ville)_17-3
- PCrim_Dt_(ville)_17-4
- PCrim_Dt_(ville)_18-1
- PCrim_Dt_(ville)_6-1
- PCrim_Dt_(ville)_6-10
- PCrim_Dt_(ville)_6-7
- PCrim_Dt_(ville)_6-9
- PCrim_E_10-1
- PCrim_E_10-2
- PCrim_E_12-1
- PCrim_E_12-2
- PCrim_E_128-5
- PCrim_E_14-1
- PCrim_E_14-2
- PCrim_E_142-3
- PCrim_E_155-1
- PCrim_E_156-1
- PCrim_E_156-3
- PCrim_E_156-7
- PCrim_E_163-3
- PCrim_E_164-1
- PCrim_E_164-9
- PCrim_E_17
- PCrim_E_19
- PCrim_E_21
- PCrim_E_30-1
- PCrim_E_30-2
- PCrim_E_300-17
- PCrim_E_300-18
- PCrim_E_31
- PCrim_E_332-10
- PCrim_E_332-11
- PCrim_E_332-12
- PCrim_E_332-13
- PCrim_E_332-14
- PCrim_E_332-16
- PCrim_E_332-18
- PCrim_E_332-19
- PCrim_E_332-2
- PCrim_E_332-20
- PCrim_E_332-22
- PCrim_E_332-24
- PCrim_E_332-28
- PCrim_E_332-29
- PCrim_E_332-3
- PCrim_E_332-4
- PCrim_E_332-5
- PCrim_E_332-6
- PCrim_E_332-7
- PCrim_E_332-9
- PCrim_E_34-1
- PCrim_E_34-2
- PCrim_E_399
- PCrim_E_428-36
- PCrim_E_44-4
- PCrim_E_447-12
- PCrim_E_447-15
- PCrim_E_447-16
- PCrim_E_447-18
- PCrim_E_447-23
- PCrim_E_447-32
- PCrim_E_55-1
- PCrim_E_55-2
- PCrim_E_6
- PCrim_E_69-2
- PCrim_E_7
- PCrim_E_70-1
- PCrim_E_70-2
- PCrim_E_76-1
- PCrim_E_76-2
- PCrim_E_78-1
- PCrim_E_78-11
- PCrim_E_78-2
- PCrim_E_85-1
- PCrim_E_85-2
- PCrim_LN_4
- PCrim_LN_5-3
- PCrim_LN_6-2
- PCrim_LZ_138-5
- PCrim_LZ_24-2
- PCrim_LZ_25-19
- PCrim_SU_21
- PCrim_SU_3
- PCrim_SU_30-3
- PCrim_SU_30-6
- TRAINING_VALIDATION_SET_AAEB_FFC_v0_3

## Dataset Structure

### Data Splits

- **train**: 1911 samples

### Dataset Size

- Approximate total size: 6416.95 MB
- Total samples: 1911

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
dataset = load_dataset("dh-unibe/image-text_aaeb-xiv-xvii") 

# Load specific split
train_dataset = load_dataset("dh-unibe/image-text_aaeb-xiv-xvii", split="train")
```
