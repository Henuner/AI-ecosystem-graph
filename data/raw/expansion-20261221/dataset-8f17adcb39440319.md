---
dataset_info:
  features:
  - name: ground_truth
    dtype: string
  - name: expanded_completion
    sequence: string
  - name: simplifications
    sequence: string
  - name: simplified_values
    sequence: float64
  - name: prompt
    dtype: string
  - name: breadth
    dtype: int64
  - name: max_depth
    dtype: int64
  splits:
  - name: train
    num_bytes: 209266
    num_examples: 100
  download_size: 52731
  dataset_size: 209266
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
