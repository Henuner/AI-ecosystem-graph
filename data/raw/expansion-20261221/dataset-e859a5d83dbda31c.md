---
dataset_info:
  features:
  - name: text
    dtype: string
  - name: true_labels
    sequence: string
  - name: all_labels
    sequence: string
  splits:
  - name: train
    num_bytes: 8157690
    num_examples: 7776
  download_size: 4729534
  dataset_size: 8157690
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
license: apache-2.0
task_categories:
- text-classification
- question-answering
- sentence-similarity
language:
- en
tags:
- logic
- reasoning
size_categories:
- 1K<n<10K
---
![image/png](https://cdn-uploads.huggingface.co/production/uploads/6405f62ba577649430be5124/I9RAQol7giilBHbbf2T7M.png)

# GLiClass‑V3 Logic Dataset

**Rows**  7 776 | **Split**  train only | **Format**  Parquet | **Language**  EN | **License**  Apache‑2.0

## What it is
A length‑balanced corpus of single‑sentence prompts built purely for inducing reasoning in language models.

## Why it helps
* Teaches symbolic‑logic patterns and multi‑label behaviour.  
* Buckets cover 15 word‑length ranges (4 → 1,024) in equal proportions, exposing models to both tiny and very long inputs.  
* Each example has **1‑50 true** and **1‑50 false** labels, forcing the model to cope with large, variable answer sets.

## Where the prompts come from
Re‑annotated snippets drawn from three public resources:

| Source dataset | Notes |
|----------------|-------|
| **FineWeb** (clean web crawl) | Plain sentences automatically filtered for quality, then labelled with LLM. |
| **tau/CommonsenseQA** | Question stems only; each converted to a declarative premise and re‑labelled multi‑label style. |
| **GLiClass‑2k prototype** (`BioMike/formal‑logic‑reasoning‑gliclass‑2k`) | Earlier formal‑logic items. |
| **nyu‑mll/MultiNLI** | Premise/hypothesis pairs. |


## Data schema
| Column        | Type            | Notes                                    |
|---------------|-----------------|------------------------------------------|
| `text`        | string          | Sentence or short passage.               |
| `true_labels` | list\<string\>  | All correct answers.                     |
| `all_labels`  | list\<string\>  | `true_labels` + distractors (shuffled).   |

## Quick load
```python
from datasets import load_dataset
ds = load_dataset("knowledgator/gliclass-v3-logic-dataset")["train"]
```

## Citation
```bibtex
@misc{stepanov2025gliclassgeneralistlightweightmodel,
      title={GLiClass: Generalist Lightweight Model for Sequence Classification Tasks}, 
      author={Ihor Stepanov and Mykhailo Shtopko and Dmytro Vodianytskyi and Oleksandr Lukashov and Alexander Yavorskyi and Mykyta Yaroshenko},
      year={2025},
      eprint={2508.07662},
      archivePrefix={arXiv},
      primaryClass={cs.LG},
      url={https://arxiv.org/abs/2508.07662}, 
}
```
