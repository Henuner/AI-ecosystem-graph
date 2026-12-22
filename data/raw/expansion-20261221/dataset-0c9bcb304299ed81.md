---
license: apache-2.0
task_categories:
- question-answering
- summarization
- text-generation
language:
- en
tags:
- finetuning
size_categories:
- 100K<n<1M
pretty_name: Aloe Beta - General Collection
---

# Aloe-Beta-Medical-Collection

<div align="center">
  <img src="https://cdn-uploads.huggingface.co/production/uploads/6620f941eba5274b5c12f83d/DlPW2CN-qErpC3QJqdNho.png" width="400" alt="HPAI"/>
</div>
<hr style="margin: 15px">
<div align="center" style="line-height: 1;">
  <a href="https://hpai.bsc.es/" target="_blank" style="margin: 1px;">
    <img alt="Web" src="https://img.shields.io/badge/Website-HPAI-8A2BE2" style="display: inline-block; vertical-align: middle;"/>
  </a>
  <a href="https://huggingface.co/HPAI-BSC" target="_blank" style="margin: 1px;">
    <img alt="Hugging Face" src="https://img.shields.io/badge/%F0%9F%A4%97%20Hugging%20Face-HPAI-ffc107?color=ffc107&logoColor=white" style="display: inline-block; vertical-align: middle;"/>
  </a>
  <a href="https://github.com/HPAI-BSC" target="_blank" style="margin: 1px;">
    <img alt="GitHub" src="https://img.shields.io/badge/GitHub-HPAI-%23121011.svg?logo=github&logoColor=white" style="display: inline-block; vertical-align: middle;"/>
  </a>
</div>
<div align="center" style="line-height: 1;">
  <a href="https://www.linkedin.com/company/hpai" target="_blank" style="margin: 1px;">
    <img alt="Linkedin" src="https://img.shields.io/badge/Linkedin-HPAI-blue" style="display: inline-block; vertical-align: middle;"/>
  </a>
  <a href="https://bsky.app/profile/hpai.bsky.social" target="_blank" style="margin: 1px;">
    <img alt="BlueSky" src="https://img.shields.io/badge/Bluesky-HPAI-0285FF?logo=bluesky&logoColor=fff" style="display: inline-block; vertical-align: middle;"/>
  </a>
  <a href="https://linktr.ee/hpai_bsc" target="_blank" style="margin: 1px;">
    <img alt="LinkTree" src="https://img.shields.io/badge/Linktree-HPAI-43E55E?style=flat&logo=linktree&logoColor=white" style="display: inline-block; vertical-align: middle;"/>
  </a>
</div>
<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2405.01886" target="_blank" style="margin: 1px;">
    <img alt="Arxiv" src="https://img.shields.io/badge/arXiv-2405.01886-b31b1b.svg" style="display: inline-block; vertical-align: middle;"/>
  </a>
  <a href="LICENSE" style="margin: 1px;">
    <img alt="License" src="https://img.shields.io/badge/license-Apache%202.0-green" style="display: inline-block; vertical-align: middle;"/>
  </a>
</div>

<!-- Provide a quick summary of the dataset. -->

Collection of curated general datasets used to fine-tune [Aloe-Beta](https://huggingface.co/HPAI-BSC/Llama3.1-Aloe-Beta-70B).

## Dataset Details

### Dataset Description

<!-- Provide a longer summary of what this dataset is. -->

We curated data from many publicly available general instruction tuning data sources (QA format). It consists of 400k instructions including:

- Coding, math, data analysis, STEM, etc.

- Function calling

- Creative writing, advice seeking, brainstorming, etc.

- Long sequence data



- **Curated by:** [Jordi Bayarri Planas](https://huggingface.co/JordiBayarri), [Ashwin Kumar Gururajan](https://huggingface.co/G-AshwinKumar)
- **Language(s) (NLP):** English
- **License:** Apache 2.0

### Dataset Sources

<!-- Provide the basic links for the dataset. -->
-  **Paper:** [Aloe: A Family of Fine-tuned Open Healthcare LLMs](https://arxiv.org/abs/2405.01886)
- **Original datasets**:
  - [argilla/magpie-ultra-v0.1](https://huggingface.co/datasets/argilla/magpie-ultra-v0.1)
  - [mlabonne/FineTome-100k](https://huggingface.co/datasets/mlabonne/FineTome-100k)
  - [THUDM/AgentInstruct](https://huggingface.co/datasets/THUDM/AgentInstruct)
  - [https://huggingface.co/datasets/NousResearch/hermes-function-calling-v1](https://huggingface.co/datasets/NousResearch/hermes-function-calling-v1)
  - [Salesforce/xlam-function-calling-60k](https://huggingface.co/datasets/Salesforce/xlam-function-calling-60k)
  - [THUDM/LongWriter-6k](https://huggingface.co/datasets/THUDM/LongWriter-6k)
  - [THUDM/LongAlign-10k](https://huggingface.co/datasets/THUDM/LongAlign-10k)
  - [THUDM/LongCite-45k](https://huggingface.co/datasets/THUDM/LongCite-45k)
  - [Magpie-Align/Magpie-Llama-3.1-Pro-MT-300K-Filtered](https://huggingface.co/datasets/Magpie-Align/Magpie-Llama-3.1-Pro-MT-300K-Filtered)

## Dataset Creation

### Curation Rationale

This dataset was created to provide a high-quality easy-to-use instruction tuning dataset.

## Citation

<!-- If there is a paper or blog post introducing the dataset, the APA and Bibtex information for that should go in this section. -->

**BibTeX:**
```
@article{garcia2025aloe,
      title={The Aloe Family Recipe for Open and Specialized Healthcare LLMs}, 
      author={Garcia-Gasulla, Dario and Bayarri-Planas, Jordi and Gururajan, Ashwin Kumar and Lopez-Cuena, Enrique and Tormos, Adrian and Hinjos, Daniel and Bernabeu-Perez, Pablo and Arias-Duart, Anna and Martin-Torres, Pablo Agustin and Gonzalez-Mallo, Marta and others},
      year={2025},
      eprint={2505.04388},
      archivePrefix={arXiv},
}
```

## Dataset Card Authors

[Jordi Bayarri Planas](https://huggingface.co/JordiBayarri)

## Dataset Card Contact

[hpai@bsc.es](mailto:hpai@bsc.es)