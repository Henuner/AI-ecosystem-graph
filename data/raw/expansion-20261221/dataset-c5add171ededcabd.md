---
dataset_info:
  features:
  - name: query
    dtype: string
  - name: positive
    dtype: string
  - name: negative
    dtype: string
  - name: language
    dtype: string
  - name: task
    dtype: string
  - name: instruction
    dtype: string
  - name: prompt
    list:
    - name: content
      dtype: string
    - name: role
      dtype: string
  - name: response
    dtype: string
  splits:
  - name: train
    num_bytes: 2502664395
    num_examples: 968249
  download_size: 927657515
  dataset_size: 2502664395
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
language:
- da
- 'no'
- sv
pretty_name: NordicE5
---

# Thanks to Arrow Denmark and Nvidia for sponsoring the compute used to generate this dataset

The purpose of this dataset is to pre- or post-train embedding models for Danish on text similarity tasks.

The dataset is structured for training using InfoNCE loss (also known as SimCSE loss, Cross-Entropy Loss with in-batch negatives, or simply in-batch negatives loss), with hard-negative samples for the tasks of retrieval and unit-triplet.  Beware that if fine-tuning the unit-triplets for regular STS, this dataset is more suitable in format: https://huggingface.co/datasets/kardosdrur/synthetic-nordic-sts

The dataset consists of 968k samples generated with gemma-2-27b-it.

**Data**
- 'query' contains the input sample
- 'positive' contains the true sample
- 'negative', available for the tasks retrieval and unit-triplet, contains a hard negative sample
- 'language', language of the sample (danish, norwegian or swedish)
- 'task', the type of retrieval task
- 'instruction', the instruction for the given task, often pre-pended as part of embedding training to the specific sample
- "prompt", the original prompt to the LLM from which 'instruction is extracted
- 'response' the original response from the LLM from which the remainder of columns is extracted

The data generation process described in this paper was followed: https://arxiv.org/pdf/2401.00368

The data was creates by Kasper Groes Albin Ludvigsen ans Jesper Alkestrup with compute sponsored by Arrow Denmark and Nvidia through Danish Data Science Community.

The raw data was generated with the code found here:
https://github.com/KasperGroesLudvigsen/embedding_dataset 

It was later cleaned by Jesper Alkestrup. 