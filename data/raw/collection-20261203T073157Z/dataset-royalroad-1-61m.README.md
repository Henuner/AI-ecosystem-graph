---
dataset_info:
  features:
  - name: fiction_id
    dtype: int64
  - name: title
    dtype: string
  - name: author
    dtype: string
  - name: author_url
    dtype: string
  - name: cover_url
    dtype: string
  - name: status
    dtype: string
  - name: is_original
    dtype: int64
  - name: tags
    dtype: string
  - name: warnings
    dtype: string
  - name: description
    dtype: string
  - name: overall_score
    dtype: float64
  - name: style_score
    dtype: float64
  - name: story_score
    dtype: float64
  - name: grammar_score
    dtype: float64
  - name: character_score
    dtype: float64
  - name: total_views
    dtype: int64
  - name: average_views
    dtype: int64
  - name: followers
    dtype: int64
  - name: favorites
    dtype: float64
  - name: ratings
    dtype: float64
  - name: pages
    dtype: float64
  - name: chapter_id
    dtype: float64
  - name: chapter_title
    dtype: string
  - name: chapter_url
    dtype: string
  - name: release_datetime
    dtype: string
  - name: text
    dtype: string
  splits:
  - name: train
    num_bytes: 23291555445
    num_examples: 1613875
  download_size: 12456682830
  dataset_size: 23291555445
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
license: mit
task_categories:
- text-classification
- text-generation
language:
- en
size_categories:
- 1M<n<10M
---

This dataset contains 1,613,875 novel entries published on [Royal Road](https://www.royalroad.com).