---
language:
- en
dataset_info:
  features:
  - name: dialogue
    dtype: string
  - name: summary
    dtype: string
  - name: instruction
    dtype: string
  splits:
  - name: train
    num_bytes: 13008427
    num_examples: 12460
  download_size: 6313639
  dataset_size: 13008427
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
