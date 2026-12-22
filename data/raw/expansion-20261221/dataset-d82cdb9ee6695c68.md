---
license: cc-by-nc-4.0
task_categories:
  - image-text-to-text
  - visual-question-answering
language:
  - en
  - zh
tags:
  - deep-research
  - multimodal
  - agent
  - tool-use
  - report-generation
size_categories:
  - 1K<n<10K
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/*.parquet
---

# MIRA-Harness-Data

Agent trajectories in which a multimodal deep-research agent searches the web, opens pages and inspects their images,
and delivers an illustrated Markdown report whose length, image count and source count follow the request.
Part of [MIRA](https://mira-mmdeepresearch.github.io/) (model: [MIRA-SFT-35B-A3B](https://huggingface.co/MIRA-MMDeepResearch/MIRA-SFT-35B-A3B)).

## Size
3,400 trajectories (rows) and 60,762 images.

## Files
```
data/train-*.parquet     one trajectory per row (zstd)
images/xx/<hash>.<ext>   images referenced by the `images` column (paths relative to the repo root)
```

## Fields
| field | type | description |
|---|---|---|
| `id` | string | row id |
| `mode` | string | `detail` or `concise` report request |
| `query` | string | the user request |
| `images` | list[string] | relative paths of the images in the trajectory, in order of their `<image>` placeholders |
| `system` | string | system prompt; tool definitions are inside `<tools>…</tools>` |
| `tools` | string | the same tool definitions as a JSON list |
| `conversations` | list[{from, value}] | ShareGPT turns: `system`, `human`, `function_call`, `observation` |

Every assistant turn starts with `<think>…</think>`, followed by tool calls as a JSON list `[{"name": ..., "arguments": {...}}]`.
Each row ends with the accepted `submit_report` call; its `report` argument is the delivered report.

## Loading
```python
from datasets import load_dataset
ds = load_dataset("MIRA-MMDeepResearch/MIRA-Harness-Data-4K", split="train")
```

## Limitations
Reports were written by an agent and are not guaranteed to be factually accurate. Web content reflects the time of
collection. Images are third-party web content included for research use; rights remain with their owners.

## License
Released under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).

## Citation
```bibtex
@article{mira2027,
  title   = {MIRA: A Multimodal Illustrated Deep Research Agent for Controllable Reports},
  author  = {Wu, Hongrui and Tuo, Kaiwen and Wang, Congcong and Li, Gen and Dong, Shuai and
             Yu, Xinlei and Hou, Haowen and Peng, Zelin and Wang, Jiaqi},
  year    = {2027}
}
```
