---
pretty_name: GSM8K Tamil - Math Reasoning
language:
- ta
license: mit
task_categories:
- question-answering
- text-generation
- reinforcement-learning
tags:
- gsm8k
- tamil
- math
- reasoning
- chain-of-thought
- low-resource-language
- regional-language
- qa
- indic
- dravidian
- cot
- benchmark
- evaluation
size_categories:
- 1K<n<10K
configs:
- config_name: default
  data_files:
  - split: train
    path: gsm8k_tamil.json
  default_config_name: true
  
---


# GSM8K Tamil: Mathematical Reasoning Dataset for Low-Resource Languages

## Dataset Summary
This dataset is a full Tamil translation of the highly popular **GSM8K** (Grade School Math 8K) dataset. It provides high-quality, linguistically diverse grade school math word problems translated into Tamil. 

This dataset bridges the gap for **regional and low-resource languages** in artificial intelligence, specifically targeting complex mathematical reasoning, Chain-of-Thought (CoT) prompting, and Question-Answering (QA) tasks in Tamil. It is highly optimized to help researchers and developers train models on logical problem-solving and math reasoning outside of standard English constraints.

## Dataset Details
- **Language:** Tamil (`ta`)
- **Format:** JSON
- **Number of Elements:** ~8,500 Question-Answer pairs
- **Task Types:** Question-Answering (QA), Mathematical Reasoning, Text Generation

## Target Use Cases
1. **Fine-Tuning LLMs:** Train regional language models to solve multi-step mathematical problems natively in Tamil.
2. **Chain-of-Thought (CoT):** Evaluate the reasoning capabilities of models on non-English text.
3. **Cross-Lingual Benchmarking:** Test if reasoning models trained on English math data can successfully generalize to Dravidian and regional languages.

## Dataset Structure
All data is contained in a single JSON configuration perfectly mapped to the `train` split. Each record consists of a dictionary containing a mathematical problem and its step-by-step solution.

**Sample Entry:**
```json
{
  "question": "[Math problem translated into Tamil]",
  "answer": "[Step-by-step reasoning and final numerical answer translated into Tamil]"
}
```
## ❤️ Community & Support
- **Support Open Source:** If this dataset helps your work or benchmarks, please consider dropping a **Like (❤️)** at the top of the page. It takes just one click and 2 seconds of your time, but it directly motivates our team to continue curating and open-sourcing high-quality resources for low-resource languages!
- **Feedback & Issues:** If you encounter translation nuances, formatting bugs, or have ideas for improvement, please open a thread in the **[Community Tab](../../discussions)**. We actively monitor and welcome your feedback.

## Paper & Citation
This dataset was curated and released as part of the research paper:  
**"From Vision to Reasoning: A Bilingual Fine-Tuning Approach for Vision-Language Models on Mathematical Reasoning Tasks"** (*The International Conference on Innovative Computing and Communication(ICICC, 2026*).

If you use this dataset in your research or applications, please cite our paper:

```bibtex
@inproceedings{vishal2026vision,
  author    = {Vishal, A. S. and Kannan, Sarvesh and Durai, Singh K. and Preetam, Teja B. and Duraisamy, Palmani and Keerthika, T.},
  editor    = {Hassanien, Aboul Ella and Anand, Sameer and Jaiswal, Ajay and Kumar, Prabhat},
  title     = {From Vision to Reasoning: A Bilingual Fine-Tuning Approach for Vision-Language Models on Mathematical Reasoning Tasks},
  booktitle = {Innovative Computing and Communications},
  year      = {2026},
  publisher = {Springer Nature Switzerland},
  address   = {Cham},
  pages     = {294--306},
  isbn      = {978-3-032-30005-8},
  doi       = {10.1007/978-3-032-30005-8_25}
}
```
## How to Load the Dataset
You can load this dataset directly using the Hugging Face datasets library.

```python
from datasets import load_dataset

# Load the dataset
dataset = load_dataset("Vishal0407/GSM8K_TAMIL")

# Access the first row
print(dataset["train"][0]["question"])
print(dataset["train"][0]["answer"])
```