---
license: apache-2.0
task_categories:
- image-to-text
language:
- en
tags:
- document
- image
- art
- text
- caption
size_categories:
- 10K<n<100K
---

# **Caption3o-Opt-v2**

**Caption3o-Opt-v2** is a high-quality, compact image-caption dataset designed for training and evaluating image-to-text models. Derived from the larger [BLIP3o/BLIP3o-Pretrain-Long-Caption](https://huggingface.co/datasets/BLIP3o/BLIP3o-Pretrain-Long-Caption), this optimized subset emphasizes long-form captions and covers a wide range of real-world and artistic scenes.

## Dataset Summary

* **Size**: 10,277 image-caption pairs
* **Format**: Parquet
* **Image resolution**: 512x512
* **Languages**: English
* **Modality**: Image-to-Text
* **License**: Apache-2.0
* **Split**: `train` (10.3k rows)

Each image is paired with a detailed, descriptive caption generated to support long-context understanding and fine-grained reasoning in vision-language tasks.

## Features

* `image`: 512x512 RGB image
* `caption`: Long-form English text (average length \~500 characters)

Example:

```text
The image depicts the upper section of a classical-style building, featuring a decorative frieze with relief sculptures...
```

## Use Cases

* Pretraining or finetuning vision-language models (e.g., BLIP, Flamingo, SigLIP)
* Evaluating long-form image captioning capabilities
* Enhancing datasets for visual storytelling, scene understanding, and artistic interpretation

## How to Use

You can load the dataset using the Hugging Face `datasets` library:

```python
from datasets import load_dataset

dataset = load_dataset("prithivMLmods/Caption3o-Opt-v2", split="train")
```

## Citation

If you use this dataset, please cite the original dataset:

> **BLIP3o/BLIP3o-Pretrain-Long-Caption**
> [https://huggingface.co/datasets/BLIP3o/BLIP3o-Pretrain-Long-Caption](https://huggingface.co/datasets/BLIP3o/BLIP3o-Pretrain-Long-Caption)

And reference this curated derivative:

> **Caption3o-Opt-v2 by prithivMLmods**