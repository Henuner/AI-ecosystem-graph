---
license: cc-by-4.0
language:
- en
configs:
- config_name: default
  data_files:
  - split: MCQ
    path: data/MCQ.jsonl
  - split: RQA
    path: data/RQA.jsonl
---
<!-- models-trained:start -->
Selected examples from this dataset were used to train Nemotron 3 Nano.
<!-- models-trained:end -->

## Dataset Description:
Nemotron-Science-v1 is a synthetic science reasoning dataset with two subsets: an MCQA set that improves on the STEM portion of Nemotron-Post-Training-v1 using GPT-OSS-120B to generate GPQA-style questions and reasoning traces, and an RQA set of synthetic chemistry questions. 

This dataset is ready for commercial use.

The Nemotron-Science-v1  dataset contains the following subsets:

### MCQA
This subset is an improvement of the STEM subset in [Nemotron-Post-Training-Dataset-v1](https://huggingface.co/datasets/nvidia/Nemotron-Post-Training-Dataset-v1) with reasoning traces generated with GPT-OSS-120B. The dataset consists of synthetic science questions designed to mimic GPQA-style topics and subtopics, generated to enhance large language model reasoning capabilities in scientific domains. 

### RQA
This dataset consists of synthetic chemistry questions, generated to enhance large language model reasoning capabilities in scientific domains.


## Dataset Owner(s):
NVIDIA Corporation

## Dataset Creation Date:
Created on: Dec 3, 2025  
Last Modified on: Dec 3, 2025

## License/Terms of Use: 
This dataset is governed by the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).

## Intended Usage:
This dataset is intended for LLM engineers and research teams developing and training large language models with a focus on improving scientific reasoning and problem-solving capabilities. It is suitable for supervised training and data augmentation in science-based model development pipelines.

## Dataset Characterization
**Data Collection Method**  
Synthetic - LLM-generated scientific question and solution pairs 


**Labeling Method**  
Synthetic - Model-generated solutions and annotations

## Dataset Format
Modality: Text  
Format: JSONL  
Structure: Text + Metadata


## Dataset Quantification


| Subset | Samples |
|--------|---------|
| MCQA     | 174,155       |
| RQA     | 52,179       |
| Total       | 226,334       |


Total Disk Size:  ~2.5 GB


## Ethical Considerations:
NVIDIA believes Trustworthy AI is a shared responsibility and we have established policies and practices to enable development for a wide array of AI applications.  When downloaded or used in accordance with our terms of service, developers should work with their internal developer teams to ensure this dataset meets requirements for the relevant industry and use case and addresses unforeseen product misuse.    
Please report quality, risk, security vulnerabilities or NVIDIA AI Concerns [here](https://www.nvidia.com/en-us/support/submit-security-vulnerability/)