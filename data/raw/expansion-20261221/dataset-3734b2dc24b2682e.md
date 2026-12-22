---
license: apache-2.0
task_categories:
- image-to-text
language:
- en
tags:
- image
- text
- document
- video
- art
size_categories:
- 10K<n<100K
---

# **blip3o-caption-mini-arrow**

**blip3o-caption-mini-arrow** is a high-quality, curated image-caption dataset derived and optimized from the original [BLIP3o/BLIP3o-Pretrain-Long-Caption](https://huggingface.co/datasets/BLIP3o/BLIP3o-Pretrain-Long-Caption). This dataset is specifically filtered and processed for tasks involving long-form image captioning and vision-language understanding.

## Overview

* **Total Samples**: 91,600
* **Modality**: Image ↔ Text
* **Format**: Arrow (auto-converted to Parquet)
* **License**: Apache 2.0
* **Language**: English
* **Size**: \~4.5 GB

## Dataset Structure

| Field   | Type   | Description                                     |
| ------- | ------ | ----------------------------------------------- |
| image   | image  | Input image (stored in binary format)           |
| caption | string | Descriptive caption for the image (long format) |

## Quick start with Datasets🤗

```
pip install datasets
```

```py
from datasets import load_dataset

# Load the dataset
dataset = load_dataset("prithivMLmods/blip3o-caption-mini-arrow", split="train")

# View a sample
print(dataset[0])

```

## Example Entries

1. **Image**: A religious statue
   **Caption**: *The image depicts a religious figure adorned in elaborate, ornate attire, likely a statue or icon of a saint or Virgin Mary...*

2. **Image**: A historic building with a clock tower
   **Caption**: *The image captures a grand, historic building under a clear blue sky. The structure features ornate architectural details...*

3. **Image**: A vibrant South Asian temple
   **Caption**: *The image depicts the entrance of a vibrant and ornate temple, likely of South Asian origin...*

## Use Cases

This dataset is ideal for:

* Training image captioning models
* Evaluating visual grounding and long-text generation
* Multi-modal representation learning
* Fine-tuning vision-language models like BLIP, Flamingo, or IDEFICS

## Citation

If you use this dataset, please consider citing the original BLIP3o dataset and linking to this derivative version.