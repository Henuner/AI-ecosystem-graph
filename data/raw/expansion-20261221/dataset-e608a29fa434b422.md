---
dataset_info:
  features:
  - name: id
    dtype: int64
  - name: image
    dtype: image
  - name: map
    dtype: image
  splits:
  - name: test
    num_bytes: 94224.0
    num_examples: 2
  download_size: 110489
  dataset_size: 94224.0
configs:
- config_name: default
  data_files:
  - split: test
    path: data/test-*
---
