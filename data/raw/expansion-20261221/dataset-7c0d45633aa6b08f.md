---
language:
- en
- zh
license: apache-2.0
size_categories:
- 100M<n<1B
task_categories:
- text-generation
pretty_name: UltraData-Code
tags:
- llm
- code
- code-pretraining
- algorithmic-code
- synthetic-data
configs:
- config_name: UltraData-Code-L2
  data_files:
  - split: cpp
    path: "data/UltraData-Code-L2/cpp/*.parquet"
  - split: cs
    path: "data/UltraData-Code-L2/cs/*.parquet"
  - split: go
    path: "data/UltraData-Code-L2/go/*.parquet"
  - split: java
    path: "data/UltraData-Code-L2/java/*.parquet"
  - split: js
    path: "data/UltraData-Code-L2/js/*.parquet"
  - split: php
    path: "data/UltraData-Code-L2/php/*.parquet"
  - split: py
    path: "data/UltraData-Code-L2/py/*.parquet"
  - split: r
    path: "data/UltraData-Code-L2/r/*.parquet"
  - split: rb
    path: "data/UltraData-Code-L2/rb/*.parquet"
  - split: rust
    path: "data/UltraData-Code-L2/rust/*.parquet"
  - split: sh
    path: "data/UltraData-Code-L2/sh/*.parquet"
- config_name: UltraData-Code-L3
  data_files:
  - split: cpp
    path: "data/UltraData-Code-L3/cpp/*.parquet"
  - split: cs
    path: "data/UltraData-Code-L3/cs/*.parquet"
  - split: go
    path: "data/UltraData-Code-L3/go/*.parquet"
  - split: java
    path: "data/UltraData-Code-L3/java/*.parquet"
  - split: js
    path: "data/UltraData-Code-L3/js/*.parquet"
  - split: php
    path: "data/UltraData-Code-L3/php/*.parquet"
  - split: py
    path: "data/UltraData-Code-L3/py/*.parquet"
  - split: r
    path: "data/UltraData-Code-L3/r/*.parquet"
  - split: rb
    path: "data/UltraData-Code-L3/rb/*.parquet"
  - split: rust
    path: "data/UltraData-Code-L3/rs/*.parquet"
  - split: sh
    path: "data/UltraData-Code-L3/sh/*.parquet"
default_config_name: UltraData-Code-L2
---

# UltraData-Code

<div align="center">
  <img src="assets/ultradata-code-logo.png" width="600" alt="UltraData-Code logo"/>
</div>

<p align="center">
<a href="https://huggingface.co/collections/openbmb/ultradata">📦 UltraData Collection</a> |
<a href="https://ultradata.openbmb.cn/">🌐 UltraData</a> |
<a href="https://huggingface.co/collections/openbmb/minicpm5">🤗 MiniCPM5 Series</a> |
<a href="https://arxiv.org/pdf/2610.23960">📖 Tech Report</a> |
<a href="https://huggingface.co/openbmb/UltraData-Code-L2-Classifier">🤗 UltraData-Code-L2 Classifier</a>
</p>

<p align="center">English | <a href="https://huggingface.co/datasets/openbmb/UltraData-Code/blob/main/README_ZH.md">中文</a></p>

## 📚 Introduction

UltraData-Code is a complete implementation of the [UltraData](https://ultradata.openbmb.cn/) [L0-L4 tiered data management framework](https://arxiv.org/pdf/2602.09003). It covers four code data states from L0 through L3, with each level corresponding to a distinct construction stage. The pipeline starts from approximately **192 million** public GitHub repositories at L0. This release provides **UltraData-Code-L2** (\~**400B tokens**) and **UltraData-Code-L3** (\~**150B tokens**) across **11 programming languages**.

<div align="center">
  <img src="assets/ultradata-code-l0-l3-overview.png" width="760" alt="UltraData-Code L0-L3 construction pipeline"/>
</div>

**L0: Repository archival.** We preserve the latest revision on the default branch of approximately 192 million public [GitHub](https://github.com/) repositories, together with code, directory structure, file relationships, and provenance metadata. This archive provides complete raw data and traceability for subsequent processing.

**L1: Standardized natural code.** Starting from L0, we perform large-scale filtering, cleaning, format normalization, and near-duplicate deduplication. General rules remove oversized files, invalid paths, unsupported text, and obvious anomalies. Checks tailored to each language and file type then normalize and clean the remaining content. For deduplication, files are partitioned by extension. MinHash signatures are generated and LSH retrieves near-duplicate candidates. Similarity edges define connected components. For groups containing multiple near-duplicates, the highest ranked 50% are retained. Files with no detected near duplicate are all kept. The result is a standardized natural code corpus.

**L2: Algorithmically relevant code.** Across 11 programming languages, we select approximately **400B tokens** of algorithmically relevant code from L1. We develop a language-adaptive selection framework that combines file role supervision with language-specific heuristic cues to learn algorithmic relevance beyond explicit ALGO files. The framework reuses precomputed semantic embeddings across role, relevance, and quality models, and applies role and quality constraints during selection. Under controlled 10B-token continual pre-training of a 1B model, L2 improves over L1 by 7.80 and 5.13 points on EvalPlus and MultiPL-E, and over Stack-Edu by 4.37 and 3.05 points.

**L3: Task-oriented synthesis.** We introduce a structured synthesis protocol that uses ALGO files at L2 as seeds and generates aligned task, analysis, solution, and test fields grounded in the source implementation. L3 covers the same 11 programming languages and contains approximately **150B tokens**. Under controlled 10B-token continual pre-training of a 1B model, replacing half of the L2 training tokens with L3 further improves EvalPlus and MultiPL-E by 8.42 and 8.07 points over L2-only training.

## 📢 What's New

- **[2026.10.16]** The [***UltraData-Code technical report***](https://huggingface.co/datasets/openbmb/UltraData-Code/blob/main/tech_report/UltraData_Code_Tech_Report.pdf) is released! 🚀🚀🚀
- **[2026.10.12]** The [***UltraData-Stack-v3-L2***](https://huggingface.co/datasets/openbmb/UltraData-Stack-v3-L2) dataset is released! 🚀🚀🚀
- **[2026.09.07]** The [***UltraData-Code***](https://huggingface.co/datasets/openbmb/UltraData-Code) dataset is released! It is a complete implementation of the [UltraData](https://ultradata.openbmb.cn/) [L0-L4 tiered data management framework](https://arxiv.org/pdf/2602.09003). It covers four code data states from L0 through L3, with each level corresponding to a distinct construction stage. This release currently open-sources **L2** (\~400B tokens) and **L3** (\~150B tokens) across 11 programming languages. 🚀🚀🚀
- **[2026.09.07]** ***[MiniCPM5-2B](https://huggingface.co/openbmb/MiniCPM5-2B) is released!***, the second model in the MiniCPM5 series after MiniCPM5-1B. It is a dense 2B Transformer that scales up the same training recipe, built for on-device, local deployment, and resource-constrained scenarios. It reaches **2B-class open-source SOTA**, remains competitive with 4B-class models, and shows particular advantages in coding, mathematics, long-context understanding, tool use, and agentic tasks. UltraData-RL-2609 serves as the core RL dataset for MiniCPM5-2B. 🚀🚀🚀
- **[2026.02.08]** The [***UltraData***](https://ultradata.openbmb.cn/) platform is now live, introducing the [L0-L4 tiered data management framework](https://arxiv.org/pdf/2602.09003).  🔍🔍🔍

## 💡 Highlights

> **Abstract:** Code generation has become a core capability of large language models (LLMs), and code data is central to the pre-training process that develops it. As obtaining public code of sufficient quality becomes more difficult, further progress cannot rely on corpus expansion alone. Tiered data management instead applies increasingly targeted processing to smaller data pools, producing data states suited to different training objectives. Following this perspective, we present **UltraData-Code** as four connected data states spanning repository archival at L0, standardized natural code at L1, algorithmic selection at L2, and task-oriented synthesis at L3. L0 preserves repository data and provenance for reprocessing, while L1 applies scalable filtering, normalization, and near-deduplication for broad pre-training. L2 selects high-quality algorithmically relevant files using language-adaptive relevance signals and quality constraints, yielding approximately 400B tokens of **UltraData-Code-L2** across 11 programming languages for focused continual pre-training. L3 converts selected implementations into structured programming exercises, yielding approximately 150B tokens of **UltraData-Code-L3** across the same 11 languages for task-oriented mid-training or supervised fine-tuning (SFT). Under controlled 10B-token continual pre-training of a 1B model, L2 improves pass@1 over L1 by **7.80** percentage points (pp) on EvalPlus and **5.13pp** on MultiPL-E. Replacing half of the L2 training tokens with L3 yields a further gain of **8.42pp** and **8.07pp** on the two benchmarks, respectively. Both gains increase when the training budget scales to 100B tokens. We have released our datasets and classifiers to support further research on LLMs.

- **A connected code data construction pipeline.** UltraData-Code links repository archival and standardized natural code with selection and structured synthesis, yielding approximately 400B tokens at L2 and 150B tokens at L3 across 11 programming languages. The datasets have been released to facilitate the development of LLMs.
- **Fine-grained curation of algorithmically relevant code.** We develop a language-adaptive selection framework that combines file role supervision with language-specific heuristic cues to learn algorithmic relevance. The framework reuses precomputed semantic embeddings across role, relevance, and quality models, and applies role and quality constraints during selection.
- **Implementation-grounded, task-oriented synthesis.** We introduce a structured synthesis protocol that converts each algorithmically relevant implementation selected by L2 into a programming exercise, jointly generating a standalone task, analysis, solution, and test candidates from the same source implementation. This transformation preserves the source code's computational intent while adding explicit task and solution supervision for code generation.

## 📈 Evaluation Results

The 10B-token comparisons use the same 1B foundation model, training settings, decontamination, and evaluation protocol.

### Python Results

- **Algorithmic selection yields the strongest natural code result.** UltraData-Code-L2-py improves the average EvalPlus pass@1 by **17.91 points** over UltraData-Code-L1-py and by **8.46 points** over Stack-Edu-py.
- **Structured synthesis improves the matched mixture.** The equal-token UltraData-Code-L2-py + UltraData-Code-L3-py mixture reaches a **46.43** average pass@1, **3.30 points** above training on L2 alone and **4.46 points** above the matched L2 + SwallowCode-v2 mixture.

<div align="center">
  <img src="assets/python-training-dynamics.png" alt="Python training dynamics" width="760"/>
</div>

<div align="center">
  <img src="assets/python_results.png" alt="Python main results table" width="900"/>
</div>

### Multilingual Results

- **L2 selection improves over L1 baselines.** UltraData-Code-L2 exceeds UltraData-Code-L1 by **7.80 points** on EvalPlus and **5.13 points** on MultiPL-E, and exceeds Stack-Edu by **4.37** and **3.05 points**, respectively.
- **L3 synthesis provides a further gain.** Replacing half of the L2 training tokens with L3 yields **8.42** and **8.07 points** over training on L2 alone on EvalPlus and MultiPL-E. Under the same 1:1 token mix, UltraData-Code-L2-L3 exceeds the strongest reported synthetic baseline by **5.57** and **7.80 points**, respectively.
- **The advantage persists during scaling.** At 100B tokens, the L2-L3 mixture reaches 57.06 on EvalPlus and 39.54 on MultiPL-E, exceeding training on L2 alone by 10.11 and 12.39 points.

<div align="center">
  <img src="assets/multilingual-training-dynamics.png" alt="Multilingual training dynamics" width="760"/>
</div>

<div align="center">
  <img src="assets/multilingual_results.png" alt="Multilingual main results table" width="900"/>
</div>

## 🧾 Data Formats

### UltraData-Code-L2

Each row represents one selected source file. The fields are:

- `uuid`: unique file identifier.
- `repo_name`: source repository name.
- `relative_path`: file path relative to the repository.
- `content`: source code text.
- `category`: predicted file role, such as `ALGO`, `WEB`, `TOOL`, `DATA`, `TEST`, `CONFIG`.
- `algo_rel_score`: algorithmic relevance score in `[0, 1]`.
- `quality_score`: code quality score in `[0, 10]`.

### UltraData-Code-L3

Each row is a programming exercise grounded in a real implementation:

- `uuid`: unique file identifier.
- `content`: serialization containing task and solution.
- `content_format`: serialization format for `content`.
- `raw_content`: original generated record before serialization.
- `task`: generated standalone problem statement.
- `analysis`: algorithm, edge cases, and complexity discussion.
- `solution`: generated self-contained reference implementation.
- `test`: generated test candidates.
- `full_content`: serialization containing all generated fields.
- `full_content_format`: serialization format for `full_content`.

## ❤️ Acknowledgements

- The ***UltraData-Code-L2*** file-level semantic embeddings are computed with [Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B).

Thanks for their awesome work! Open source contributions make UltraData-Code possible! 🙌

## 💳 License and Data Sources

This project is released under the [Apache 2.0](./LICENSE) license. ***UltraData-Code*** is built from code in multiple public repositories (L2) and from model-generated task records derived from those files (L3). Users must also comply with the **LICENSE of each source repository**. Apache 2.0 does not override those terms.

Public availability of a repository is not a grant of redistribution, commercial use, or training rights. Rights holders may request removal via the contact channel on the dataset page.

The dataset should not contain plaintext secrets or unauthorized personal data. Please report sensitive content or takedown requests through the same channel.

**No unauthorized unchanged redistribution:** Without prior written permission from the original authors (or this organization), any institution, organization, or third-party platform is strictly prohibited from directly reposting, mirroring, re-hosting, or commercially repackaging and republishing any artifacts of this project in any form.

## 📖 Citation

If you find **UltraData-Code** useful in your research, please consider citing:

```bibtex
@article{tu2026ultradata,
  title={{UltraData-Code}: From Raw Repositories to Algorithmically Dense and Task-Oriented Code Data},
  author={Tu, Chengying and Zhao, Hengyu and Xue, Shuaikang and Qu, Zhongming and Zhou, Jihao and Lin, Xinle and Guo, Junshao and Fu, Zixuan and Ma, Qiang and Zhou, Jie and others},
  journal={arXiv preprint arXiv:2610.23960},
  year={2026}
}
```
