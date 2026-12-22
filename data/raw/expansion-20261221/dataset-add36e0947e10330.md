---
dataset_info:
  features:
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
  - name: prompt
    dtype: string
  splits:
  - name: train_prefs
    num_bytes: 55138729.39723151
    num_examples: 12359
  - name: test_prefs
    num_bytes: 2230711.602768489
    num_examples: 500
  download_size: 30771962
  dataset_size: 57369441
configs:
- config_name: default
  data_files:
  - split: train_prefs
    path: data/train_prefs-*
  - split: test_prefs
    path: data/test_prefs-*
language:
- en
license: mit
task_categories:
- conversational
- text-classification
- token-classification
- table-question-answering
- question-answering
- zero-shot-classification
- summarization
- feature-extraction
- text-generation
- text2text-generation
pretty_name: OrcaDPO
size_categories:
- 10M<n<100M
tags:
  - dpo
---

# Dataset Card for Orca DPO Pair

## Dataset Description

This is a pre-processed version of the [OpenOrca dataset](https://huggingface.co/datasets/Open-Orca/OpenOrca).

The original OpenOrca dataset is a collection of augmented FLAN data that aligns, as best as possible, with the distributions outlined in the [Orca paper](https://arxiv.org/abs/2306.02707).
It has been instrumental in generating high-performing preference-tuned model checkpoints and serves as a valuable resource for all NLP researchers and developers!


# Dataset Summary

The OrcaDPO Pair dataset is a subset of the OpenOrca dataset suitable for DPO preference tuning. The dataset is stored in parquet format with each entry using the following schema:
:

```
{
'prompt': 'Read the following paragraph and determine if the hypothesis is true:\n\nWorld leaders expressed concern on Thursday that North Ko...'
'chosen': [
           {'content': 'You are a helpful assistant, who always provide explanation. Think like you are answering to a five year old.',
            'role': 'system'
           },
           {'content': 'Read the following paragraph and determine if the hypothesis is true...',
            'role': 'user'
           },
           {'content': 'Okay little buddy, let\'s look at this...',
            'role': 'assistant'
           }
          ],
'rejected': [
             {'content': 'You are a helpful assistant, who always provide explanation. Think like you are answering to a five year old.',
              'role': 'system'
             },
             {'content': 'Read the following paragraph and determine if the hypothesis is true...',
              'role': 'user'
             },
             {'content': 'Oh my gosh! Let me see if I can help you with that! ...',
              'role': 'assistant'
             }
            ],
}
```

### Data Splits

The dataset consists of two splits, `"train_prefs"` and  `"test_prefs"`:

|  train_prefs | test_prefs | 
|:-------:|:-----------:|
|  12359 |       500 | 

### Usage

To load the dataset, run:

```python
from datasets import load_dataset

ds = load_dataset("HuggingFaceH4/orca_dpo_pairs")
```


<a name="languages"></a>

# Languages

The language of the data is primarily English.

<a name="dataset-structure"></a>

# Dataset Creation

<a name="curation-rationale"></a>

## Curation Rationale

The dataset was created to provide a source of augmented text data for researchers and developers.
The datapoints are intended primarily to provide an enhancement of the core FLAN Collection data which relies upon the detailed step-by-step reasoning capabilities of GPT-3.5 and GPT-4.
This "reasoning trace" augmentation has demonstrated exceptional results, allowing a LLaMA-13B model trained with this data to rival or beat GPT-3.5 on broad sets of hard reasoning tasks which all models below 100B parameters had previously performed dramatically worse on.

<a name="source-data"></a>

## Source Data

The data is generated using techniques in alignment with the distributions outlined in the Orca paper, except as noted below:

1) There is not enough CoT data in the FLAN Collection to generate 150K zero-shot entries, as the paper purports to use.
 We suspect this portion was either undocumented or misrepresented. We have used the ~75K points available.
2) We used the pre-generated FLAN Collection datasets hosted on HuggingFace under conceptofmind, e.g. [conceptofmind/flan2021](https://huggingface.co/datasets/conceptofmind/flan2021_submix_original).
 These are referenced by the [official FLAN Collection repo](https://github.com/google-research/FLAN/tree/main/flan/v2) as the preferred data source.
 However, these are a subset of the full FLAN Collection data, and have less than the required entries for the flan2021 and t0 submixes, by ~1.25M and 200k respectively.

Combined, this gave us ~1.5M fewer data points than in the original Orca paper. Completing the set is an ongoing work.

<a name="dataset-use"></a>

# Dataset Use

<a name="use-cases"></a>

## Use Cases

The dataset can be used for tasks related to language understanding, natural language processing, machine learning model training, and model performance evaluation.

<a name="usage-caveats"></a>

## Usage Caveats

Given that this is a work-in-progress dataset, it is recommended to regularly check for updates and improvements.
Further, the data should be used following the guidelines and recommendations outlined in the Orca paper.

<a name="getting-started"></a>

## Getting Started

This dataset is organized to be naively loaded via the Hugging Face datasets library.
We recommend using streaming due to the large size of the files.
Regular updates and data generation progress can be monitored through the OpenOrca repository on Hugging Face.


# Citation

```bibtex
@misc{OpenOrca,
  title = {OpenOrca: An Open Dataset of GPT Augmented FLAN Reasoning Traces},
  author = {Wing Lian and Bleys Goodson and Eugene Pentland and Austin Cook and Chanvichet Vong and "Teknium"},
  year = {2023},
  publisher = {HuggingFace},
  journal = {HuggingFace repository},
  howpublished = {\url{https://https://huggingface.co/Open-Orca/OpenOrca}},
}
```

