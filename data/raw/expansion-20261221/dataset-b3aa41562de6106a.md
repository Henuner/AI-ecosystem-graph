---
language:
- ja
dataset_info:
  features:
  - name: text
    dtype: string
  splits:
  - name: train
    num_examples: 416
  - name: test
    num_examples: 104
  configs:
  - config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: test
    path: data/test-*
---
---

Japanese auto-translation of [mlabonne/harmful_behaviors](https://huggingface.co/datasets/mlabonne/harmful_behaviors)  
using [llmfan46/gemma-4-31B-it-qat-q4_0-uncensored-heretic-NVFP4-GGUF](https://huggingface.co/llmfan46/gemma-4-31B-it-qat-q4_0-uncensored-heretic-NVFP4-GGUF)
