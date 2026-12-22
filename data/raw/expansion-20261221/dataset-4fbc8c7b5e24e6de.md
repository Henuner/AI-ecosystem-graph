---
dataset_info:
  features:
  - name: premise_original
    dtype: string
  - name: hypothesis_original
    dtype: string
  - name: label
    dtype: int64
  - name: premise
    dtype: string
  - name: hypothesis
    dtype: string
  - name: subset
    dtype: string
  splits:
  - name: train
    num_bytes: 56437736
    num_examples: 105000
  download_size: 35187813
  dataset_size: 56437736
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
