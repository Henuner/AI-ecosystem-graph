---
dataset_info:
  features:
  - name: story_id
    dtype: string
  - name: index
    dtype: int32
  - name: prompt
    list:
    - name: role
      dtype: string
    - name: content
      list:
      - name: type
        dtype: string
      - name: text
        dtype: string
  - name: images
    sequence: image
  - name: chosen
    dtype: string
  - name: rejected
    dtype: string
  - name: chosen_score
    dtype: float64
  - name: rejected_score
    dtype: float64
  - name: is_real_story
    dtype: bool
  splits:
  - name: train
    num_bytes: 1983269548.432
    num_examples: 10656
  download_size: 1671902098
  dataset_size: 1983269548.432
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
