---
license: other
license_name: academic-only
task_categories:
- image-classification
- object-detection
- visual-question-answering
language:
- en
- ja
tags:
- manga
- comics
- character-recognition
- graph-neural-networks
- multimodal
pretty_name: OmnigraphCanvas Dataset
size_categories:
- 10K<n<100K
extra_gated_heading: OmnigraphCanvas Dataset Access Request
extra_gated_description: "This dataset is strictly restricted to Academic and Research purposes only. Please ensure that the Primary email address in your Hugging Face account settings corresponds to your university or affiliated academic organization. Applications using personal email addresses will be rejected. Processing requests may take up to a week."
extra_gated_prompt: I understand and agree to the academic-only license for this dataset.
extra_gated_fields:
  Full Name: text
  Country: country
  Postal Code: text
  Address: text
  Affiliation (University/Institution): text
  Department (Faculty): text
  Title: text
  Purpose for the access:
    type: select
    options:
    - label: Academic Research
      value: research
    - label: Education
      value: education
  Purpose for the access (Detail): text
  I agree to use this dataset strictly for non-commercial, academic and research purposes ONLY: checkbox
dataset_info:
  features:
  - name: png
    dtype: image
  - name: __key__
    dtype: string
  - name: __url__
    dtype: string
  splits:
  - name: train
    num_bytes: 45576717012
    num_examples: 43533
  download_size: 29920609326
  dataset_size: 45576717012
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

<div align="center">
  <img src="assets/ait_logo.jpg" alt="Asian Institute of Technology Logo" width="400"/>
</div>

# OmnigraphCanvas Dataset

<div align="center">
  <a href="https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset"><img src="https://img.shields.io/badge/Dataset_Size-45%2C499_Images-blue" alt="Dataset Size"></a>
  <a href="https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset"><img src="https://img.shields.io/badge/Task-Manga_Analysis-orange" alt="Task"></a>
  <a href="https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset"><img src="https://img.shields.io/badge/Format-WebDataset-lightgrey" alt="Format"></a>
  <a href="https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset"><img src="https://img.shields.io/badge/Access-Gated-red" alt="Access"></a>
  <a href="https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset"><img src="https://img.shields.io/badge/License-Academic_Only-green" alt="License"></a>
</div>

## ⚠️ IMPORTANT NOTICE ⚠️ 

**Academic and Research Purposes Only:** The OmnigraphCanvas Dataset is distributed strictly for non-commercial, academic, and research purposes. By requesting access to this dataset, you agree that you will not distribute, reproduce, or use the contents of this repository for any commercial applications. All underlying manga artwork remains the intellectual property of its respective original creators and publishers. The dataset is provided under the principle of fair use for advancing scientific research in computer vision and natural language processing.

## Dataset Overview

Manga understanding requires complex spatial and temporal reasoning. Models must interpret non-standard right-to-left reading order, varying panel layouts, and the continuity of character states across time. The OmnigraphCanvas Dataset is a high-fidelity collection of raw manga pages compiled specifically for multimodal machine learning, panel segmentation, temporal graph reasoning, and character re-identification. 

OmnigraphCanvas provides tens of thousands of high-resolution pages across diverse art styles, functioning as the foundational infrastructure for training robust Vision-Language Models (VLMs) and OmniGraph architectures.

- **Character Re-identification:** Tracking visually shifting characters across episodes.
- **Panel Extraction & Reading Order:** Interpreting complex, overlapping manga panel grids.
- **Temporal Graph ML (OmniGraph):** Mapping the chronological causal states (Flashbacks, Present, Next) of narrative sequences.

## Dataset Structure

The dataset utilizes the standard WebDataset format optimized for scalable machine learning pipelines.

### Data Instances
Each row in the dataset corresponds to a single, high-resolution manga page and its associated metadata.
```json
{
  "png": "<PIL.Image.Image>",
  "__key__": "Gavactik Squad/Vol. 1 Ch. 0/page_0",
  "__url__": "hf://datasets/mastersubhajit/OmnigraphCanvas-Dataset"
}
```

### Data Fields
- **`png`**: The raw visual image of the manga page.
- **`__key__`**: A unique string identifier encoding the original manga title, chapter, and index in the format `{manga_title}/{chapter}/page_{index}`.
- **`__url__`**: The Hugging Face dataset repository URI.

### Data Splits
The dataset consists of a single `train` split containing **43,533 images**.

## Use Cases & Supported Tasks

1. **Unsupervised Panel Segmentation (Object Detection):** Train models such as YOLO or Mask-RCNN to isolate irregular comic panels.
2. **Vision-Language Alignment:** Fine-tune foundational VLMs (e.g., Qwen-VL, LLaVA) on complex, high-contrast line art.
3. **Temporal Dependency Modeling:** Pre-train sequence models to predict chronological panel continuity based on dense visual context.

## Curation & Processing

If you use this dataset in your research, please cite it as follows:
```bibtex
@misc{subhajit_ghosh_2026,
	author       = { Subhajit Ghosh },
	title        = { OmnigraphCanvas-Dataset (Revision 310c25c) },
	year         = 2026,
	url          = { https://huggingface.co/datasets/mastersubhajit/OmnigraphCanvas-Dataset },
	doi          = { 10.57967/hf/10640 },
	publisher    = { Hugging Face }
}
```
Images were aggregated from raw digital manga scans and normalized for Hugging Face ingestion. All directory structures were systematically flattened and aligned with standard data streaming conventions to ensure maximum compatibility with the Hugging Face `datasets` library.

## Affiliation & Credits

The OmnigraphCanvas Dataset was created and curated by [Subhajit Ghosh](https://huggingface.co/mastersubhajit). It is maintained exclusively for academic research and is proudly associated with the AI and Simulation Lab (ASL).

