---
license: apache-2.0
task_categories:
- question-answering
- text-generation
language:
- en
tags:
- medical
- biology
- reasoning
- chain-of-thought
- chat
configs:
- config_name: default
  data_files:
  - split: train
    path:  train_medical_o1_sft_en.json
  - split: eval
    path:  eval_medical_o1_sft_en.json
size_categories:
- 10K<n<100K
source_datasets:
- FreedomIntelligence/medical-o1-reasoning-SFT
---

# Medical O1 Reasoning SFT — Chat Format

**A cleaned and reformatted English-only version of [FreedomIntelligence/medical-o1-reasoning-SFT](https://huggingface.co/datasets/FreedomIntelligence/medical-o1-reasoning-SFT), prepared for supervised fine-tuning (SFT) of chat-based language models.**

This dataset converts the original medical reasoning examples into a conversational message format, making them easier to use with instruction-tuned language models such as Qwen and SmolLM.

## Dataset Overview

| Property | Value |
|---|---|
| Dataset | `xtools-at/medical-o1-reasoning-SFT-chat` |
| Source dataset | `FreedomIntelligence/medical-o1-reasoning-SFT` |
| Language | English |
| Training examples | 18,200 |
| Evaluation examples | 979 (~5%) |
| Maximum response length | 4,000 characters |
| Format | Chat messages |
| Primary tasks | Medical question answering, reasoning, text generation |
| License | Apache-2.0 |

## What's Included?

- **Chat-formatted examples:** Converts the original dataset into conversational messages suitable for chat-based SFT.
- **Reasoning traces:** Merges the original `Complex_CoT` reasoning content into the assistant response using `<think>...</think>` tags.
- **English-only subset:** Retains English medical examples from the original dataset, excluding the Chinese-language data.
- **Train/evaluation splits:** Provides 18,200 unique training- and 979 evaluation examples.
- **Length-limited responses:** Uses a maximum response length of 4,000, according to the preprocessing configuration.

## Data Format

Assistant responses contain a reasoning section enclosed in `<think>` and `</think>` tags, followed by the final answer.

Example:

```json
{
  "messages": [
    {
      "role": "user",
      "content": "What is a possible cause of iron-deficiency anemia?"
    },
    {
      "role": "assistant",
      "content": "<think>\nIron deficiency can result from inadequate dietary intake, impaired absorption, or chronic blood loss. The clinical context helps distinguish these causes.\n</think>\n\nIron-deficiency anemia can result from insufficient iron intake, impaired absorption, or chronic blood loss. The underlying cause depends on the patient's clinical history and evaluation."
    }
  ]
}
```

*This example illustrates the format only and is not an actual dataset record.*

The `<think>` markers are plain text delimiters. Their presence does not guarantee that a model will learn accurate reasoning or that every supported model will interpret them as intended.

## Intended Use

This dataset is intended for:

- Supervised fine-tuning of conversational language models on medical question-answering tasks.
- Experiments with reasoning-oriented training formats.
- Research into medical language-model adaptation and response generation.
- Fine-tuning compatible Qwen, SmolLM, and other instruction-tuned models, provided their chat templates and training configurations support the chosen format.

## Source Dataset and Attribution

This dataset is derived from [FreedomIntelligence/medical-o1-reasoning-SFT](https://huggingface.co/datasets/FreedomIntelligence/medical-o1-reasoning-SFT), developed for training HuatuoGPT-o1.

The original dataset contains medical question-answering examples with reasoning traces and final answers. Its construction uses GPT-4o to generate solutions to medical problems and a medical verifier to validate them.

This repository provides a reformatted English-only subset rather than an independently collected medical dataset.

For details about the original data, methodology, and research, see:

- [Original dataset card](https://huggingface.co/datasets/FreedomIntelligence/medical-o1-reasoning-SFT)
- [HuatuoGPT-o1 paper](https://arxiv.org/abs/2412.18925)
- [HuatuoGPT-o1 GitHub repository](https://github.com/FreedomIntelligence/HuatuoGPT-o1)

## Recommended Training Considerations

- **Chat templates:** Apply the target model's intended chat template during preprocessing. Avoid formatting examples twice.
- **Reasoning markers:** Verify that the model's tokenizer and chat template handle `<think>` and `</think>` consistently.
- **Sequence length:** Set the training sequence-length limit according to the actual tokenized examples and the target model's context window.
- **Loss masking:** Decide explicitly whether training loss should include both the reasoning traces and final answers.
- **Evaluation:** Evaluate on held-out data and, where possible, independent medical benchmarks. Check for data leakage and overlap with training examples.

See the [Hugging Face TRL chat-template documentation](https://huggingface.co/docs/trl/main/chat_templates) for guidance on formatting conversational training data.

## Limitations and Safety

- **Not a clinical reference:** The dataset is intended for research and model training, not direct clinical decision-making.
- **Potential errors:** Source examples may contain incorrect, incomplete, outdated, or misleading medical information.
- **Synthetic reasoning:** Reasoning traces are model-generated and should not be treated as verified clinical explanations.
- **English-only coverage:** This version does not represent the multilingual coverage of the original dataset.
- **Potential bias:** The data may reflect limitations and biases in its source models, verification process, and underlying medical examples.
- **No performance guarantees:** Using this dataset does not establish clinical accuracy, safety, or improved reasoning performance.

Models trained on this dataset should undergo appropriate validation and safety evaluation before use in medical applications. They should not replace qualified healthcare professionals.

## License

This repository declares the Apache-2.0 license. Review the original dataset's license and applicable terms when redistributing or using derived data.

## Citation

If you use this dataset, please also cite the original HuatuoGPT-o1 work:

```bibtex
@misc{chen2024huatuogpto1medicalcomplexreasoning,
  title        = {HuatuoGPT-o1, Towards Medical Complex Reasoning with LLMs},
  author       = {Chen, Junying and Cai, Zhenyang and Ji, Ke and Wang, Xidong and Liu, Wanlong and Wang, Rongsheng and Hou, Jianye and Wang, Benyou},
  year         = {2024},
  eprint       = {2412.18925},
  archivePrefix = {arXiv},
  primaryClass = {cs.CL},
  url          = {https://arxiv.org/abs/2412.18925}
}
```

If you publish work using this reformatted version, please reference `xtools-at/medical-o1-reasoning-SFT-chat` alongside the original dataset.