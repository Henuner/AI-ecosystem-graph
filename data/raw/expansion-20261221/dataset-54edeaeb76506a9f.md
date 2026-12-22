---
dataset_info:
  features:
  - name: conversation_id
    dtype: string
  - name: instruction
    dtype: string
  - name: history
    dtype: string
  - name: history_summary
    dtype: string
  - name: client_question
    dtype: string
  - name: ground_truth
    dtype: string
  - name: generated_answer
    dtype: string
  splits:
  - name: train
    num_bytes: 109583822
    num_examples: 36669
  download_size: 42312446
  dataset_size: 109583822
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---
