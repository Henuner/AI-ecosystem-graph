---
language:
- en
license:
- cc-by-4.0
- cc-by-sa-4.0
task_categories:
- text-generation
tags:
- mathematical-reasoning
- tool-use
- long-context
configs:
- config_name: default
  data_files:
  - split: high_part00
    path: data/high_part00.parquet
  - split: high_part01
    path: data/high_part01.parquet
  - split: high_part02
    path: data/high_part02.parquet
  - split: medium
    path: data/medium.parquet
  - split: low
    path: data/low.parquet
---

# Nemotron-Math-v2

<!-- models-trained:start -->
Selected examples from this dataset were used to train Nemotron 3 Nano.
<!-- models-trained:end -->

This repository contains the dataset accompanying the paper [Nemotron-Math: Efficient Long-Context Distillation of Mathematical Reasoning from Multi-Mode Supervision](https://arxiv.org/abs/2512.15489).

Code: [NeMo-Skills](https://github.com/NVIDIA-NeMo/Skills)

Documentation: [NeMo-Skills Nemotron-Math-v2 Documentation](https://nvidia-nemo.github.io/Skills/releases/nemotron-math-v2/)

## Dataset Description

Nemotron-Math-v2 is a large-scale mathematical reasoning dataset containing approximately 347K high-quality mathematical problems and 7M model-generated reasoning trajectories. The dataset integrates human-authored problem sets with systematically generated solution traces produced under multiple reasoning modes and tool-use configurations.

Each problem is solved multiple times by the [gpt-oss-120b](https://huggingface.co/openai/gpt-oss-120b) model under six settings (high/medium/low reasoning × with/without Python TIR). Answers are verified using an LLM-as-a-judge pipeline, and trivial or unreliable problems are removed through pass-rate filtering. Only solutions whose final answers match the verified reference are included, resulting in a challenging, clean, and high-quality dataset suitable for training and evaluating mathematical reasoning systems.

All components of the pipeline, including problem extraction and data generation, are implemented using [NeMo-Skills](https://github.com/NVIDIA-NeMo/Skills). For detailed information, please refer to the **[official documentation](https://nvidia-nemo.github.io/Skills/releases/nemotron-math-v2/)**.
<br><br>
This dataset is ready for commercial use.  

## Dataset Owner(s):
NVIDIA Corporation

## Dataset Creation Date:
Created on: Dec 3, 2025  
Last Modified on: Dec 18, 2025

## License/Terms of Use: 
The Math GPT-OSS AOPS dataset is governed by the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).  
The Math GPT-OSS StackOverflow and MathGenSelect datasets are governed by the [Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)](https://creativecommons.org/licenses/by/4.0/).

## Intended Usage:
This dataset is intended for:
* Training LLMs to perform structured mathematical reasoning

* Studying tool-augmented reasoning vs. pure language reasoning

* Building long-context or multi-trajectory reasoning systems

* Evaluating LLM reasoning robustness and solution diversity

* Research on reasoning modes, error patterns, and verification pipelines


### Dataset Composition and Generation
#### Problem Extraction

This dataset is constructed from AoPS and StackExchange-Math forums, but we do not use raw posts directly. Because forum threads contain discussion, commentary, and sometimes multiple or incomplete questions, we first use an LLM to perform problem extraction, isolating explicit mathematical problem statements from the original threads. Each extracted problem is then passed through a series of LLM-based classifiers to determine whether it is a proof-style question, a multiple-choice question, a binary yes/no question, or an invalid or context-dependent prompt; all such items are removed. For questions originally posed in proof format, we apply a proof-to-answer transformation that attempts to rewrite them into answer-based tasks while preserving conceptual difficulty, whereas for non-proof questions we attempt to extract the final answer from the discussion rather than the full solution. We further perform benchmark decontamination by removing problems that overlap with public math datasets. Although our pipeline includes a proof-conversion step, we ultimately discard all converted proof questions, as our goal is to retain only problems that admit clearly verifiable final answers. The final dataset therefore consists solely of nontrivial, high-quality mathematical problems.



##### AoPS Subset

The AoPS subset is derived from the [OpenMathReasoning](https://huggingface.co/datasets/nvidia/OpenMathReasoning) dataset, originally sourced from the Art of Problem Solving (AoPS) community.

**Characteristics:**
- Competition-style problems across algebra, geometry, number theory, and combinatorics  
- Proof-style questions removed to ensure answer verifiability  
- Difficulty filtering removes problems too easily solved by the model  
- Final subset size: **~85K problems** with validated reference answers  

##### StackExchange-Math Subset

The StackExchange-Math Subset consists of problems collected from [Math StackExchange](https://math.stackexchange.com/) and [MathOverflow](https://mathoverflow.net/), covering a wide range from undergraduate-level to research-oriented topics.

**Characteristics:**
- Proof-style questions filtered via an LLM classifier  
- Decontaminated to avoid overlap with public benchmarks  
- Difficulty filtering removes trivial items  
- Final subset size: **~262K problems**  

---

#### Reasoning Trace Generation 
A unified pipeline is used to generate solution traces for all problems.

##### Reasoning Configurations
Each problem is solved under **six configurations**:
- Reasoning depth: high, medium, low  
- Tool usage: with Python TIR, without Python TIR  

##### Sampling
- **8 solutions per configuration** using different random seeds  
- Temperature = 1.0, top-p = 1.0  

##### Answer Verification

Reference answers are established through the following procedure:

- If a problem includes an extracted answer from the forum (AoPS, or StackExchange), the answer is retained only if at least one of the 16 high-reasoning model-generated solutions (8 with Python TIR, 8 without) produces a final answer judged consistent with it.
- If no extracted answer is available, or if all model-generated solutions disagree with the extracted answer, the reference answer is replaced with the majority vote among the 16 high-reasoning model outputs.
 

##### Filtering
- Problems with a pass rate above 0.8 under low-reasoning settings are removed  
- Incorrect solutions are discarded via automated LLM-judge evaluation  

##### Final Output
The final dataset contains approximately **7.0M filtered reasoning trajectories** (from the original ~7.5M trajectories), reflecting diverse reasoning strategies, tool interactions, and long-form solution patterns.


#### Dataset fields

OpenMathReasoning dataset contains the following fields:

- **problem**: Problem statement derived from [OpenMathReasoning](https://huggingface.co/datasets/nvidia/OpenMathReasoning), and [Math StackExchange](https://math.stackexchange.com/) and [MathOverflow](https://mathoverflow.net/). 
- **messages**: user and assistant turns in standardized messages format for LLM training.
- **expected_answer**: Extracted answer if "problem_type" is "has_answer_extracted". Otherwise this is the majority-voting answer across all generated solutions for this problem.
"changed_answer_to_majority": true, or false, this label is set to `true` only if an extracted forum answer existed and was replaced by the majority-vote answer from the high-reasoning model solutions (i.e., when all model-generated solutions disagreed with the extracted answer). Otherwise, it is `false` (including cases with no forum answer).
- **metadata**: pass rates on different reasoning regimes and tool usage (list)
- **data_source**: AoPS or StackExchange-Math
- **tool**: empty for rows without available tools, python tool definition for rows with tool available.
- **url**: ‘the hyperlink of the question
- **user_url**: ‘the hyperlink of the user
- **user_name**: user name of the questions 



## Dataset Characterization
**Data Collection Method**  
Hybrid: Automated, Synthetic  


## Dataset Format
Modality: Text  
Format: JSONL  
Structure: Text + Metadata

## Reference(s):
Link to [paper](https://arxiv.org/abs/2512.15489).


BibTeX for citation:
```bibtex
@article{du2025nemotronmath,
  title   = {Nemotron-Math: Efficient Long-Context Distillation of Mathematical Reasoning from Multi-Mode Supervision},
  author  = {Du, Wei and Toshniwal, Shubham and Kisacanin, Branislav and Mahdavi, Sadegh and Moshkov, Ivan and Armstrong, George and Ge, Stephen and Minasyan, Edgar and Chen, Feng and Gitman, Igor},
  journal = {arXiv preprint arXiv:2512.15489},
  year    = {2025}
}
```



## Dataset Quantification

| Subset | Samples |
|--------|---------|
| low     | 1,718,159      |
| medium     | 2,502,305        |
| high     | 2,865,375      |
| Total       | 7,085,839         |


Total Disk Size:  ~143GB


## Ethical Considerations:
NVIDIA believes Trustworthy AI is a shared responsibility and we have established policies and practices to enable development for a wide array of AI applications. When downloaded or used in accordance with our terms of service, developers should work with their internal model team to ensure this model meets requirements for the relevant industry and use case and addresses unforeseen product misuse.  
Please report quality, risk, security vulnerabilities or NVIDIA AI Concerns [here](https://www.nvidia.com/en-us/support/submit-security-vulnerability/)