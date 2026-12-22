---
license: unknown
language:
- en
tags:
- Bible
- Jesus
- God
- dataset
- religion
- theology
- finetuning
- human-generated
- cleaned
pretty_name: GotQuestions Theology Q&A (Cleaned)
size_categories:
- 1K<n<10K
task_categories:
- text-generation
- question-answering
- text2text-generation
---

![image/jpeg](https://cdn-uploads.huggingface.co/production/uploads/6561b4942cd8dac568582fcd/sSS5IZwKvt0y8pB--RcWJ.jpeg)

# GotQuestions Theology Question-Answer Dataset (Cleaned)

## Description

This dataset (`Otozure/gotquestionsdotorg`) is a **cleaned, fine-tuning-ready** collection of **9,504** human-written Christian theology question-and-answer pairs sourced from [GotQuestions.org](https://www.gotquestions.org/).

Each row contains a `prompt` (question) and a clean, prose-formatted `response` (answer), ready to load directly into SFT / LoRA pipelines (such as Unsloth, TRL, or Axolotl) without additional preprocessing.

## Cleaning & Preprocessing Applied

Compared to the raw scraped export (9,527 rows), this cleaned version (`cleaned_articles.json`) applies the following fixes:

- **Removed leading `"Answer"` prefix** (9,458 rows previously started with `\nAnswer  \n  \n\n`, which causes repetition loops during greedy/low-temperature generation).
- **Converted inline markdown links to plain text** (removed 7,500+ broken relative `.html` links and affiliate URLs so fine-tuned models do not hallucinate dead links).
- **Removed broken relative image embeds** (e.g., `img/trinity.svg`).
- **Unescaped markdown punctuation** (cleaned 114,000+ escaped characters such as `\)`, `\-`, `\.`, `\[`).
- **Normalized whitespace** (stripped trailing double spaces, non-breaking spaces, and excess blank lines).
- **Filtered invalid & duplicate rows** (dropped 3 rows with empty prompts and 20 duplicate prompts, keeping the longest response).

| Metric | Count |
| --- | ---: |
| Raw entries | 9,527 |
| Dropped empty prompts | 3 |
| Dropped duplicate prompts | 20 |
| **Final cleaned entries** | **9,504** |

## Dataset Format

Each entry is a JSON object with two string fields:

```json
{
  "prompt": "Is once saved, always saved biblical?",
  "response": "Once a person is saved are they always saved? Yes, when people come to know Christ as their Savior, they are brought into a relationship with God that guarantees their salvation as eternally secure..."
}
```

## Quick Start (Python / `datasets`)

```python
from datasets import load_dataset

dataset = load_dataset("Otozure/gotquestionsdotorg", split="train")
print(len(dataset))
print(dataset[0])
```

## License & Attribution

All original articles are sourced from [GotQuestions.org](https://www.gotquestions.org/). Please credit GotQuestions.org appropriately when using this dataset. Because the original web content does not carry a standard open-source license, the license field is marked `unknown` and this dataset is shared for educational and research purposes only.

## Disclaimer

This dataset is intended for educational and research purposes. It is compiled from publicly available theological articles and is not an official publication of GotQuestions Ministries.

## Acknowledgments

- [GotQuestions.org](https://www.gotquestions.org/) for authoring the original theological Q&A articles.
- The original community compilation on Hugging Face (`vericudebuget/Bible-responses-dataset-gotquestions`).
