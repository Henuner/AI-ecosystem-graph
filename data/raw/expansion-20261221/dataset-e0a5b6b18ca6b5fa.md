---
pretty_name: ImageNet-Think 250K
dataset_name: imagenet-think-250k
license: cc-by-4.0
size_categories:
- 100K<n<1M
tags:
- images
- parquet
- multimodal
task_categories:
- summarization
annotations_creators:
- synthetic
language_creators:
- machine-generated
multilinguality: monolingual
viewer: true
---

# ImageNet-Think 250K

**ImageNet-Think 250K** is a large-scale synthetic multimodal reasoning dataset containing of **250,000 images** sampled from ImageNet-21K dataset. For each image, we provide a prompt and two different step-by-step reasoning tokens and outputs (answers), enabling evaluation and training for Vision Language Models on reasoning tasks. This dataset is primarily designed for research on multimodal summarization.

---

## Installation & Setup

Before downloading, ensure that your Hugging Face Hub environment is configured properly:

```bash
pip install --force-reinstall -v "hf_xet==1.1.2"

export HF_HUB_DISABLE_XET=1
export HF_HUB_ENABLE_HF_TRANSFER=0

export HF_XET_MAX_CONCURRENT_DOWNLOADS=2
export HF_XET_CHUNK_CACHE_SIZE_BYTES=0
ulimit -Sn 4096
```


## Load

```python
from datasets import load_dataset
ds = load_dataset("krishnateja95/ImageNet-Think", split="train", streaming=True)

print(ds)

IterableDataset({
    features: ['image', 'question', 'think_1', 'answer_1', 'think_2', 'answer_2'],
    num_shards: 1
})
```





## Citation

If you find our dataset useful, please consider citing the below paper:

```bash
@article{chitty2025imagenet,
  title={ImageNet-Think-250K: A Large-Scale Synthetic Dataset for Multimodal Reasoning for Vision Language Models},
  author={Chitty-Venkata, Krishna Teja and Emani, Murali},
  journal={arXiv preprint arXiv:2510.01582},
  year={2025}
}
```

