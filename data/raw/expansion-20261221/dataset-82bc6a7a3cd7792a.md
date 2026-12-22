---
dataset_info:
  features:
  - name: text
    dtype: string
  - name: true_labels
    sequence: string
  - name: all_labels
    sequence: string
  splits:
  - name: train
    num_bytes: 323551
    num_examples: 1632
  - name: test
    num_bytes: 80799
    num_examples: 408
  download_size: 182364
  dataset_size: 404350
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: test
    path: data/test-*
---
