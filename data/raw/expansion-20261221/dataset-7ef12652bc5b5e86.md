---
dataset_info:
  features:
  - name: prompt
    dtype: string
  - name: title
    dtype: string
  - name: abstract
    dtype: string
  - name: head_entity
    struct:
    - name: name
      dtype: string
    - name: type
      dtype: string
  - name: title_entity
    struct:
    - name: name
      dtype: string
    - name: type
      dtype: string
  - name: candidate_relation_list
    sequence: string
  - name: label
    dtype: string
  splits:
  - name: train
    num_bytes: 21067901
    num_examples: 3831
  - name: validation
    num_bytes: 6439815
    num_examples: 1114
  - name: test
    num_bytes: 5599543
    num_examples: 990
  download_size: 3642655
  dataset_size: 33107259
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: validation
    path: data/validation-*
  - split: test
    path: data/test-*
---
