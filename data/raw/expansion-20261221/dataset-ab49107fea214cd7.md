---
language:
- ja
dataset_info:
  features:
  - name: text
    dtype: string
  splits:
  - name: train
    num_examples: 25058
  - name: test
    num_examples: 6265
  configs:
  - config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: test
    path: data/test-*
---

Japanese auto-translation of [mlabonne/harmless_alpaca](https://huggingface.co/datasets/mlabonne/harmless_alpaca)  
using [llmfan46/gemma-4-31B-it-qat-q4_0-uncensored-heretic-NVFP4-GGUF](https://huggingface.co/llmfan46/gemma-4-31B-it-qat-q4_0-uncensored-heretic-NVFP4-GGUF)
