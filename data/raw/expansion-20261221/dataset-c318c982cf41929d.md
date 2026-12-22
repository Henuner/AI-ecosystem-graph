---
license: cc-by-4.0
language:
- en
configs:
- config_name: default
  data_files:
  - split: competitive_coding_cpp_part00
    path: data/competitive_coding_cpp.part_00.jsonl
  - split: competitive_coding_cpp_part01
    path: data/competitive_coding_cpp.part_01.jsonl
  - split: competitive_coding_python_part00
    path: data/competitive_coding_python.part_00.jsonl
  - split: competitive_coding_python_part01
    path: data/competitive_coding_python.part_01.jsonl
  - split: infinibyte_part00
    path: data/infinibyte.part_00.jsonl
  - split: infinibyte_part01
    path: data/infinibyte.part_01.jsonl
---
## Dataset Description:

Nemotron-Competitive-Programming-v1 is a large-scale synthetic coding and reasoning dataset designed to push LLM performance on challenging programming and systems tasks. It combines Python and C++ samples across unique competitive programming questions.

Beyond problem solving, the dataset includes InfiniByte, a cross-domain subset with problems derived from scientific fields.  

This dataset is ready for commercial use.

### Competitive Coding
The competitive coding subset of Nemotron-Competitive-Programming-v1 is the largest reasoning-based synthetic dataset to date for coding, comprising 2M+ samples in Python and 1M+ samples in C++ across 34,799 unique competitive programming questions. 

This subset is designed for supervised fine-tuning (SFT) tasks of code completion and code critique.

- [Github Repo](https://github.com/NVIDIA/NeMo-Skills) - Access the complete pipeline used to generate the data and perform SFT.

## How to use it

```
from tqdm import tqdm
from datasets import load_dataset

hf_datasets = {
    "taco": load_dataset("BAAI/TACO", trust_remote_code=True),
    "apps": load_dataset("codeparrot/apps", trust_remote_code=True),
    "code_contests": load_dataset("deepmind/code_contests"),
    "open-r1/codeforces": load_dataset("open-r1/codeforces")
}


def get_question(ds_name, split, index):
    benchmark = hf_datasets[ds_name][split][int(index)]
    if ds_name == "code_contests":
        if not benchmark["description"]:
            return None
        return benchmark["description"]
    elif ds_name in ["taco", "apps"]:
        return benchmark["question"]
    elif ds_name == "open-r1/codeforces":
        if not benchmark["description"]:
            return None
        question = benchmark["description"]
        if benchmark["input_format"]:
            question += "\n\nInput\n\n" + benchmark["input_format"]
        if benchmark["output_format"]:
            question += "\n\nOutput\n\n" + benchmark["output_format"]
        if benchmark["examples"]:
            question += "\n\nExamples"
            for example in benchmark["examples"]:
                if "input" in example:
                    question += "\n\nInput\n\n" + example["input"]
                if "output" in example:
                    question += "\n\nOutput\n\n" + example["output"]
        if benchmark["note"]:
            question += "\n\nNote\n\n" + benchmark["note"]
        return question

    return None


ocr2_dataset = load_dataset("nvidia/OpenCodeReasoning-2")
for ocr2_ds in [ocr2_dataset["python"], ocr2_dataset["cpp"]]:
    for ocr2_ds_item in tqdm(ocr2_ds):
        assert ocr2_ds_item["dataset"] in ["taco", "apps", "code_contests", "open-r1/codeforces"]
        ds_name, ds_split, ds_index = ocr2_ds_item["dataset"], ocr2_ds_item["split"], int(ocr2_ds_item["index"])
        question = get_question(ds_name, ds_split, ds_index)
        assert question is not None
        assert ocr2_ds_item["question"] == "-"
        ocr2_ds_item["question"] = question
```


### InfiniByte
We also include InfiniByte, a new cross-domain coding oriented subset that cross-breeds multiple datasets together. When applied to code, InfiniByte creates entirely new programming problems by bringing together concepts from different scientific fields to create new questions. 


Starting with a curated list of competitive coding problems from OpenCodeReasoning, we systematically inject concepts from datasets across mathematics, physics, chemistry, and other sciences. We generate multiple problem candidates per (problem, concept) combination, select the best problem candidate, based on LLM-as-critic rubric that tests for clarity, difficulty, and adherence to the employed cross-breeding strategy. We then generate solutions to each new coding problem using a reasoning model.

## Dataset Owner(s):
NVIDIA Corporation

## Dataset Creation Date:
Created on: Dec 3, 2025  
Last Modified on: Dec 3, 2025

## License/Terms of Use: 
This dataset is governed by the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).  

NOTICE FOR SCRIPTS: You may run the scripts below to pull datasets from their original source. The underlying datasets are available from the original sources subject to their own license terms.

## Intended Usage:
The Nemotron-Competitive-Programming-v1 Dataset is intended to be used by the community to continue to improve open models on code writing and reviewing tasks.


## Dataset Characterization
**Data Collection Method**  
Hybrid: Automated, Synthetic  

**Data Collection Method**  
Hybrid: Automated, Synthetic  

## Dataset Format
Modality: Text  
Format: JSONL  
Structure: Text + Metadata


## Dataset Quantification

| Subset | Samples |
|--------|---------|
| competitive_coding_cpp      | 932,012       |
| competitive_coding_python      | 1,821,278       |
| infinibyte       |   1,174,694      |
| Total       | 3,927,984        |


Total Disk Size: ~178 GB

## Reference(s):

* [OpenCodeReasoning: Advancing Data Distillation for Competitive Coding](https://arxiv.org/abs/2504.01943)
* [OpenCodeReasoning-II: A Simple Test Time Scaling Approach via Self-Critique](https://arxiv.org/abs/2507.09075)
* [GenSelect: A Generative Approach to Best-of-N](https://arxiv.org/abs/2507.17797)
* [DeepSeek-R1-0528](https://huggingface.co/deepseek-ai/DeepSeek-R1-0528)

## Ethical Considerations:
NVIDIA believes Trustworthy AI is a shared responsibility and we have established policies and practices to enable development for a wide array of AI applications.  When downloaded or used in accordance with our terms of service, developers should work with their internal developer teams to ensure this dataset meets requirements for the relevant industry and use case and addresses unforeseen product misuse.  
Please report quality, risk, security vulnerabilities or NVIDIA AI Concerns [here](https://www.nvidia.com/en-us/support/submit-security-vulnerability/)



