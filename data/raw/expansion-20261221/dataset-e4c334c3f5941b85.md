---
license: apache-2.0
task_categories:
- text-generation
- question-answering
language:
- en
tags:
- DCLM
- fineweb
- edu
- pretrain
- pretraining
- web
- reason
- reasoning
- dense
- fine
- fine data
- ultra
- pro
- DCLM Pro
- DCLM baseline
- thought
- thoughts
- think
- thinking
- post train
- posttrain
size_categories:
- 100K<n<1M
---
# DCLM Ultra

**DCLM Ultra 1.1** is an improved version of **DCLM Ultra** (Heavily filtered and deduplicated DCLM Pro).

It achieves **superior performance** across benchmarks including hellaswag and piqa, also achieving better loss compared to the original ultra.

**3M model trained on only DCLM Ultra vs DCLM Ultra 1.1, same architecture, same training budget.**

| Metric | DCLM Ultra | DCLM Ultra 1.1 |
|---|---:|---:|
| Training loss | 3.27 | **3.25** |
| PIQA | 54.95% | **55.55%** |
| HellaSwag | 25.54% | **26.34%** |

## Dataset Details

- **Curated by:** AInion
- **Funded by:** ArrowAI
- **Shared by:** MoreThought
- **Language:** english
- **License:** apache 2.0

### Dataset Sources

- **Main Source:** https://huggingface.co/datasets/mlfoundations/dclm-baseline-1.0
- **Ultra Source:** https://huggingface.co/datasets/gair-prox/DCLM-pro
- **Ultra Repo:** https://huggingface.co/datasets/ArrowLabs/DCLM-Ultra

## Uses

- PreTraining SLMs on clean, heavily filtered data.
- PostTraining LLMs on clean, heavily filtered data.
- PreTraining data quality benefits on SLMs research.


UltraDCLM-2.0 official release date: 01/02/2027