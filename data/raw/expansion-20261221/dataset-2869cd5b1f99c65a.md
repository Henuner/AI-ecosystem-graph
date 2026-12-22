---
dataset_info:
  features:
  - name: messages
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: source
    dtype: string
  - name: opus_score
    dtype: int64
  - name: language
    dtype: string
  - name: turns
    dtype: int64
  - name: sonnet_topic
    dtype: string
  - name: sonnet_topic_explanation
    dtype: string
  - name: sonnet_complexity
    dtype: string
  - name: sonnet_complexity_explanation
    dtype: string
  - name: is_bad_by_regex
    dtype: bool
  - name: score_explanation
    dtype: string
  splits:
  - name: train
    num_bytes: 257483344
    num_examples: 41609
  download_size: 114832798
  dataset_size: 257483344
---

SFT dataset for the Saiga family of models collected from various sources.