---
dataset_info:
  features:
  - name: image
    dtype: image
  - name: transcription
    dtype: string
  - name: language
    dtype: string
  - name: confidence
    dtype: float32
  - name: image_id
    dtype: string
  - name: crop_id
    dtype: string
  - name: source
    dtype: string
  splits:
  - name: train
    num_bytes: 74246057
    num_examples: 1824
  download_size: 74075703
  dataset_size: 74246057
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
