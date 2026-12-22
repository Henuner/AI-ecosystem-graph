---
dataset_info:
  features:
  - name: prompt
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: chosen
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: rejected
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: chosen_model
    dtype: string
  - name: rejected_model
    dtype: string
  - name: source
    dtype: string
  - name: sonnet_approved
    dtype: bool
  - name: is_bad_by_regex
    dtype: bool
  splits:
  - name: train
    num_bytes: 266855786
    num_examples: 30590
  download_size: 123606198
  dataset_size: 266855786
---
