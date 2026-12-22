---
license: agpl-3.0
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: validation
    path: data/validation-*
  - split: test
    path: data/test-*
dataset_info:
  features:
  - name: dataset
    dtype: string
  - name: encounter_id
    dtype: string
  - name: dialogue
    dtype: string
  - name: note
    dtype: string
  - name: augmented note
    dtype: string
  splits:
  - name: train
    num_bytes: 2371210
    num_examples: 177
  - name: validation
    num_bytes: 134392
    num_examples: 10
  - name: test
    num_bytes: 256959
    num_examples: 20
  download_size: 1392541
  dataset_size: 2762561
---
