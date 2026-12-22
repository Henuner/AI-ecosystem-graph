---
dataset_info:
  features:
  - name: text
    dtype: string
  - name: toxic
    dtype: float64
  - name: detox
    dtype: string
  splits:
  - name: train
    num_bytes: 8268013
    num_examples: 31407
  - name: test
    num_bytes: 2646830
    num_examples: 10000
  download_size: 6182785
  dataset_size: 10914843
license: mit
task_categories:
- text2text-generation
language:
- ru
multilinguality:
- monolingual
tags:
- toxicity
- style-transfer
pretty_name: RuDetoxifier data - Detoxed
size_categories:
- 10K<n<100K
source_datasets:
- d0rj/rudetoxifier_data
---
# rudetoxifier_data_detox

This is subset of toxic comments from [d0rj/rudetoxifier_data](https://huggingface.co/datasets/d0rj/rudetoxifier_data) which has detoxified column created by [s-nlp/ruT5-base-detox](https://huggingface.co/s-nlp/ruT5-base-detox).