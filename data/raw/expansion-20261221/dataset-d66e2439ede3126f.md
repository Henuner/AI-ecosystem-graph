---
dataset_info:
  features:
  - name: instruction
    dtype: string
  - name: input
    dtype: string
  - name: output
    dtype: string
  splits:
  - name: train
    num_bytes: 44358425
    num_examples: 51760
  download_size: 25083635
  dataset_size: 44358425
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

### Dataset Summary

This dataset is a translation of the yahma/alpaca-cleaned dataset into Uzbek, leveraging the Google Translate API. The original dataset is a cleaned version of the Stanford Alpaca dataset, which contains instruction-following data for fine-tuning large language models. 
The cleaned version improves upon the original Alpaca dataset by removing low-quality data and inconsistencies in formatting, which helps enhance the quality and robustness of models trained on it.