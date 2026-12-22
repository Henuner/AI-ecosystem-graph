---
license: cc-by-4.0
configs:
- config_name: main
  default: true
  data_files:
  - path:
    - main.jsonl.zst
    split: train
- config_name: pretrain
  data_files:
  - path:
    - pretrain.jsonl.zst
    split: train
- config_name: sft
  data_files:
  - path:
    - sft.jsonl.zst
    split: train
language:
- en
task_categories:
- text-generation
- summarization
tags:
- creative-writing
- summary
---
# Short Story Summarization Dataset

- Short stories from [agentlans/euclaise-WritingPromptsX](https://huggingface.co/datasets/agentlans/euclaise-WritingPromptsX)
- Summarized using [Qwen/Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) with the following prompt:
```
Summarize the short story below in a single well-written paragraph that captures the main plot, key characters, central conflict, and resolution while preserving the original meaning and tone. Focus only on the most important details, avoid unnecessary specifics or minor subplots, and do not add interpretations or information that is not present in the text. Maintain clear, natural language and keep the summary concise. Here is the story:
[STORY]
```