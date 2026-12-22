---
dataset_info:
  features:
  - name: image
    dtype: image
  - name: transcription
    dtype: string
  splits:
  - name: train
    num_bytes: 437338924.026
    num_examples: 41598
  - name: val
    num_bytes: 49006230.307
    num_examples: 4623
  - name: test
    num_bytes: 68900666.59799999
    num_examples: 7661
  download_size: 505917391
  dataset_size: 555245820.931
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: val
    path: data/val-*
  - split: test
    path: data/test-*
---
