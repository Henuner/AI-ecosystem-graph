---
license: mit
language:
  - zh
  - en
task_categories:
  - question-answering
  - image-text-to-text
task_ids:
  - visual-question-answering
pretty_name: OceanInstruction
tags:
  - ocean
  - marine-science
  - sonar
  - multimodal
  - instruction-tuning

configs:
  - config_name: example
    default: true  
    data_files: "example.parquet"
    description: "example dataset，Randomly select 100 rows from each of the three subsets RGB, Sonar, and Visual, which include the four columns of input/output/image/source."

dataset_info:
  - config_name: example
    features:
      - name: input
        dtype: string
      - name: output
        dtype: string
      - name: image
        dtype: image
      - name: type
        dtype: string
    splits:
      - name: train
        num_examples: 300
---

# OceanInstruction Dataset

## 1. Dataset Description

OceanInstruction is a specialized instruction-tuning dataset designed for multimodal large language models (MLLMs) in the marine domain. The data has been rigorously curated, deduplicated, and standardized. It encompasses a diverse range of tasks, spanning from text-only encyclopedic QA and sonar image-based QA to RGB natural image QA (covering biological specimens and scientific diagrams).


## 2. Dataset Structure

The dataset is partitioned into three primary subsets, organized in their respective directories:

| Subset Name | File Name(s) | Sample Size | Modality | Description |
|:---|---|---:|:---:|:---|
| **Science** | `unimodal_train_merged_dedup.csv` | 69,192 | Text | Text-only instructions covering marine encyclopedic knowledge, scientific QA, and Chain-of-Thought (CoT) reasoning data. |
| **MultiModel-Science**|	`multimodal_non_sonar.csv`	| 44,211	|Image + Text	|General Marine `MultiModel-Science`: Includes scientific charts, temperature/concentration maps, and non-sonar image QA.|
| **Sonar-Open** | `sonar_train_merged.csv` | 26,356 | Image + Text | Target recognition and QA based on side-scan and forward-looking sonar imagery. |
|**Bio**|	`multimodal_biology_train.csv`	|1,365	|Image + Text	|Marine Biology Identification: Specialized high-precision dataset for fish and coral classification.

> **Note on Biology Data**: The 1,365 entries represent a strictly filtered, high-quality dataset for biological species classification (e.g., fish, coral). Broader marine ecology and biology-related QA samples are naturally integrated within the larger `multimodal_non_sonar.csv` collection.
> **Total**: Approximately 142,000 training instructions.

## 3. Data Fields


- `input` (string): User prompt or query.
- `output` (string): Expected ground-truth response.
- `thinking` (string, optional): Available exclusively in the `Science` subset; contains the Chain-of-Thought (CoT) reasoning traces.
- `image_path` (string, optional): Relative path to the associated image (applicable only to multimodal samples).

## 4. Usage Example

```python
from datasets import load_dataset
```
# Load `Science`
ds = load_dataset("zjunlp/OceanInstruction", "Science")
df = ds['train'].to_pandas()

# Load `Sonar-Open`
ds_sonar = load_dataset("zjunlp/OceanInstruction", "Sonar-Open")

## 5. Creation & Curation

- Source: Compiled from publicly available datasets within the marine domain, encyclopedic knowledge (e.g., Wikipedia), and synthetically generated data.

- Curation: The dataset has been rigorously deduplicated, with bilingual (Chinese-English) text formatting standardized. Additionally, absolute file paths have been converted to relative paths to ensure seamless portability across different computing environments.
## 6. License 
License: MIT

## 7. Citation
If you use the data in your work, please cite:
```bibtex
@article{xue2026oceanpile,
  title={OceanPile: A Large-Scale Multimodal Ocean Corpus for Foundation Models},
  author={Xue, Yida and Zhang, Ningyu and Wu, Tingwei and Ma, Zhe and Ji, Daxiong and Wang, Zhao and Zheng, Guozhou and Chen, Huajun},
  journal={arXiv preprint arXiv:2605.00877},
  year={2026}
}
```
