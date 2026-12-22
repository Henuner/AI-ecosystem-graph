---
dataset_info:
  features:
  - name: image
    dtype: image
  - name: transcription
    dtype: string
  - name: language
    dtype: string
  - name: image_id
    dtype: string
  - name: crop_id
    dtype: string
  - name: source
    dtype: string
  splits:
  - name: train
    num_bytes: 60230295
    num_examples: 2395
  download_size: 60078910
  dataset_size: 60230295
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
