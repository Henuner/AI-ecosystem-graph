---
dataset_info:
  features:
  - name: id
    dtype: string
  - name: audio
    dtype: audio
  - name: text
    dtype: string
  - name: age
    dtype: string
  - name: gender
    dtype: string
  - name: accent
    dtype: string
  - name: locale
    dtype: string
  - name: original_split
    dtype: string
  - name: up_votes
    dtype: int64
  - name: down_votes
    dtype: int64
  splits:
  - name: train
    num_bytes: 175527373296.34
    num_examples: 379482
  download_size: 154047344470
  dataset_size: 175527373296.34
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
