---
license: mit
task_categories:
- image-text-to-text
language:
- en
tags:
- multimodal
- vision-language
- visual-instruction-tuning
- supervised-fine-tuning
- sft
- instruction-following
- chain-of-thought
- multi-step-reasoning
- scientific-reasoning
- science
---

# Innovator-VL-Instruct-46M

[Paper](https://huggingface.co/papers/2601.19325) | [Code](https://github.com/InnovatorLM/Innovator-VL)

**🤗🤗 The data is being uploaded continuously**

## Introduction

To further enhance the model’s ability to handle a broad range of visual tasks with **accurate, grounded, and instruction-aligned responses**, we perform **full-parameter visual instruction supervised fine-tuning (SFT)**.  
This SFT stage serves as a critical bridge between multimodal pretraining and subsequent reinforcement learning, providing both **general capability coverage** and a **stable initialization** for later policy optimization.

Our SFT design targets three objectives:

1. **Fundamental Visual Instruction Following**  
   We endow the model with strong instruction-following behavior in multimodal settings, enabling it to effectively leverage pretrained knowledge to solve diverse vision-language understanding tasks.

2. **Cold Start for Reinforcement Learning**  
   To prepare the model for the upcoming RL stage, we equip it with preliminary **chain-of-thought** and **multi-step reasoning** capabilities, improving reasoning coherence and step-wise problem solving.

3. **Scientific Understanding Enhancement**  
   Most importantly, we strengthen the model’s capability in scientific domains by training it to solve problems that require domain knowledge, structured reasoning, and precise answers.

Accordingly, we curate **three categories of training data** for SFT:
- **General multimodal instruction data** for broad visual understanding and instruction compliance,
- **Chain-of-thought and multi-step reasoning data** for structured reasoning behaviors,
- **Scientific understanding data** for improving performance on science-oriented multimodal tasks.

## Data Analysis

<div align="center">
  <img src="assets/pie.png" width="600" alt="Pie chart">
</div>

The dataset (**Innovator-VL-Instruct-46M**) covers a diverse set of multimodal instruction types, with an emphasis on general-purpose visual understanding and text-centric tasks. The category breakdown is as follows:

- **General**: **27.5%**
- **Text**: **15.8%**
- **Chart & Table**: **12.1%**
- **Science**: **9.6%**
- **Domain-specific**: **9.1%**
- **OCR**: **7.8%**
- **Caption**: **7.6%**
- **STEM & Code**: **6.6%**
- **Grounding / Counting**: **2.0%**
- **Document**: **1.9%**

## Citation

```bibtex
@article{wen2026innovator,
  title={Innovator-VL: A Multimodal Large Language Model for Scientific Discovery},
  author={Wen, Zichen and Yang, Boxue and Chen, Shuang and Zhang, Yaojie and Han, Yuhang and Ke, Junlong and Wang, Cong and others},
  journal={arXiv preprint arXiv:2601.19325},
  year={2026}
}
```