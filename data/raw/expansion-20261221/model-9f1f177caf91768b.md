---
tags:
- gguf
- llama.cpp
- unsloth
license: apache-2.0
datasets:
- abisee/cnn_dailymail
base_model:
- unsloth/gemma-4-E2B-it
base_model_relation: finetune
pipeline_tag: summarization
---

# PentaGemma: 5-Sentence Summarizer
PentaGemma is a fine-tuned version of Gemma 4 E2B IT, but for 5-sentence text summarization and general obsession with the number 5. This was done as an amateur hobby project.

Intended to be used in its dedicated [Space](https://huggingface.co/spaces/ianro04/PentaGemma). It runs on ZeroGPU if it's available, but uses basic CPU as a fallback, which can be *very* slow for large documents.

This project is licensed under [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).

([Kaggle Notebook](https://www.kaggle.com/code/cloudeerie/pentagemma/) | [GitHub](https://github.com/CloudEerie/PentaGemma))

This model was finetuned and converted to GGUF format using [Unsloth](https://github.com/unslothai/unsloth).

**Example usage**:
- `llama-cli -hf ianro04/PentaGemma --jinja`

## Available Model files:
- `gemma-4-e2b-it.Q4_K_S.gguf` (Primary purpose)
- `gemma-4-e2b-it.F16-mmproj.gguf` (For separate multimodal use)

This was trained with [Unsloth](https://github.com/unslothai/unsloth)
[<img src="https://raw.githubusercontent.com/unslothai/unsloth/main/images/unsloth%20made%20with%20love.png" width="200"/>](https://github.com/unslothai/unsloth)