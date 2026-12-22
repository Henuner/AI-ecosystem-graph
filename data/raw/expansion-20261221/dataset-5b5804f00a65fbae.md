---
dataset_info:
  features:
  - name: image
    dtype: image
  - name: ground_truth
    struct:
    - name: gt_parses
      sequence: string
  splits:
  - name: train
    num_bytes: 170887114.0
    num_examples: 300
  - name: validation
    num_bytes: 55500511.0
    num_examples: 100
  - name: test
    num_bytes: 79123638.0
    num_examples: 126
  download_size: 0
  dataset_size: 305511263.0
---
# Dataset Card for "ICDAR2019"

[More Information needed](https://github.com/huggingface/datasets/blob/main/CONTRIBUTING.md#how-to-contribute-to-the-dataset-cards)