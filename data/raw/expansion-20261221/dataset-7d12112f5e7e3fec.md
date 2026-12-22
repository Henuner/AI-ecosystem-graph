---
dataset_info:
  features:
  - name: link
    dtype: string
  - name: title
    dtype: string
  - name: category
    sequence: string
  - name: transcript
    dtype: string
  - name: summarize
    dtype: string
  splits:
  - name: train
    num_bytes: 2811388
    num_examples: 109
  download_size: 1483199
  dataset_size: 2811388
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
license: mit
task_categories:
- summarization
language:
- en
- fr
---