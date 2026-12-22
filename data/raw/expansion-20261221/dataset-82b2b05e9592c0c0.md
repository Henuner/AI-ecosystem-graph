---
dataset_info:
  features:
  - name: model
    dtype: string
  - name: text
    dtype: string
  - name: labels
    dtype: int64
  splits:
  - name: train
    num_bytes: 670958021
    num_examples: 535105
  download_size: 79246765
  dataset_size: 670958021
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
# Dataset Card for "prompt_injection_cleaned_dataset-v2"

[More Information needed](https://github.com/huggingface/datasets/blob/main/CONTRIBUTING.md#how-to-contribute-to-the-dataset-cards)