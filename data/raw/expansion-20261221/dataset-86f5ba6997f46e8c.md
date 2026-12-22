---
license: cc-by-nc-4.0
size_categories:
- 100K<n<1M
task_categories:
- any-to-any
- image-text-to-text
- visual-question-answering
tags:
- visual-reasoning
- multimodal
- chain-of-thought
dataset_info:
- config_name: 2D Visual Reasoning - Visual Jigsaw
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  splits:
  - name: train
    num_bytes: 12582901580.818
    num_examples: 21899
  download_size: 12050671761
  dataset_size: 12582901580.818
- config_name: 2D Visual Reasoning - Visual Search
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  splits:
  - name: train
    num_bytes: 13219910500
    num_examples: 30000
  download_size: 12844156433
  dataset_size: 13219910500
- config_name: 3D Visual Reasoning - Embodied CoT
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: problem_image_2
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  - name: reasoning_image_10
    dtype: image
  - name: reasoning_image_11
    dtype: image
  - name: reasoning_image_12
    dtype: image
  - name: reasoning_image_13
    dtype: image
  - name: reasoning_image_14
    dtype: image
  - name: reasoning_image_15
    dtype: image
  - name: reasoning_image_16
    dtype: image
  - name: reasoning_image_17
    dtype: image
  - name: reasoning_image_18
    dtype: image
  - name: reasoning_image_19
    dtype: image
  splits:
  - name: train
    num_bytes: 3951703486.138
    num_examples: 22666
  download_size: 3915085114
  dataset_size: 3951703486.138
- config_name: 3D Visual Reasoning - Multi-Hop Objects Counting
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  splits:
  - name: train
    num_bytes: 19515039955
    num_examples: 10000
  download_size: 19790655896
  dataset_size: 19515039955
- config_name: 3D Visual Reasoning - Robot Planning
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: problem_image_2
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  - name: reasoning_image_10
    dtype: image
  - name: reasoning_image_11
    dtype: image
  - name: reasoning_image_12
    dtype: image
  - name: reasoning_image_13
    dtype: image
  - name: reasoning_image_14
    dtype: image
  - name: reasoning_image_15
    dtype: image
  - name: reasoning_image_16
    dtype: image
  - name: reasoning_image_17
    dtype: image
  - name: reasoning_image_18
    dtype: image
  - name: reasoning_image_19
    dtype: image
  splits:
  - name: train
    num_bytes: 1898502775.976
    num_examples: 6944
  download_size: 1942223260
  dataset_size: 1898502775.976
- config_name: Scientific Reasoning - Chemistry
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  splits:
  - name: train
    num_bytes: 163590839.116
    num_examples: 4666
  download_size: 146028450
  dataset_size: 163590839.116
- config_name: Scientific Reasoning - Competitive Programming
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  splits:
  - name: train
    num_bytes: 34048163.736
    num_examples: 1207
  download_size: 22819479
  dataset_size: 34048163.736
- config_name: Scientific Reasoning - Geometry
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  splits:
  - name: train
    num_bytes: 166153915.182
    num_examples: 1058
  download_size: 71915579
  dataset_size: 166153915.182
- config_name: Scientific Reasoning - Graph Algorithms
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  splits:
  - name: train
    num_bytes: 3137613949
    num_examples: 10000
  download_size: 2795027626
  dataset_size: 3137613949
- config_name: Scientific Reasoning - Physics
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: problem_image_2
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  splits:
  - name: train
    num_bytes: 860083796.85
    num_examples: 7090
  download_size: 350630960
  dataset_size: 860083796.85
- config_name: Visual Logic & Strategic Games - ARC-AGI
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: problem_image_2
    dtype: image
  - name: problem_image_3
    dtype: image
  - name: problem_image_4
    dtype: image
  - name: problem_image_5
    dtype: image
  - name: problem_image_6
    dtype: image
  - name: problem_image_7
    dtype: image
  - name: problem_image_8
    dtype: image
  - name: problem_image_9
    dtype: image
  - name: problem_image_10
    dtype: image
  - name: problem_image_11
    dtype: image
  - name: problem_image_12
    dtype: image
  - name: problem_image_13
    dtype: image
  - name: problem_image_14
    dtype: image
  - name: problem_image_15
    dtype: image
  - name: problem_image_16
    dtype: image
  - name: problem_image_17
    dtype: image
  - name: problem_image_18
    dtype: image
  - name: problem_image_19
    dtype: image
  - name: problem_image_20
    dtype: image
  - name: problem_image_21
    dtype: image
  - name: problem_image_22
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  - name: reasoning_image_10
    dtype: image
  - name: reasoning_image_11
    dtype: image
  - name: reasoning_image_12
    dtype: image
  - name: reasoning_image_13
    dtype: image
  - name: reasoning_image_14
    dtype: image
  - name: reasoning_image_15
    dtype: image
  - name: reasoning_image_16
    dtype: image
  - name: reasoning_image_17
    dtype: image
  - name: reasoning_image_18
    dtype: image
  - name: reasoning_image_19
    dtype: image
  - name: reasoning_image_20
    dtype: image
  - name: reasoning_image_21
    dtype: image
  - name: reasoning_image_22
    dtype: image
  - name: reasoning_image_23
    dtype: image
  - name: reasoning_image_24
    dtype: image
  splits:
  - name: train
    num_bytes: 3491272989
    num_examples: 2000
  download_size: 1089272199
  dataset_size: 3491272989
- config_name: Visual Logic & Strategic Games - Checkers
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  splits:
  - name: train
    num_bytes: 798412047.376
    num_examples: 2753
  download_size: 784302007
  dataset_size: 798412047.376
- config_name: Visual Logic & Strategic Games - Chess
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  splits:
  - name: train
    num_bytes: 3914720265.394
    num_examples: 20483
  download_size: 3872363943
  dataset_size: 3914720265.394
- config_name: Visual Logic & Strategic Games - Ciphers
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  - name: reasoning_image_8
    dtype: image
  - name: reasoning_image_9
    dtype: image
  - name: reasoning_image_10
    dtype: image
  - name: reasoning_image_11
    dtype: image
  - name: reasoning_image_12
    dtype: image
  splits:
  - name: train
    num_bytes: 2351943317.756
    num_examples: 6589
  download_size: 1956729740
  dataset_size: 2351943317.756
- config_name: Visual Logic & Strategic Games - Connect Four
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  splits:
  - name: train
    num_bytes: 1602931211.081
    num_examples: 2029
  download_size: 1570393636
  dataset_size: 1602931211.081
- config_name: Visual Logic & Strategic Games - Maze
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  splits:
  - name: train
    num_bytes: 5418428166
    num_examples: 20000
  download_size: 5958257563
  dataset_size: 5418428166
- config_name: Visual Logic & Strategic Games - RPM
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  splits:
  - name: train
    num_bytes: 1113615987
    num_examples: 3000
  download_size: 631931331
  dataset_size: 1113615987
- config_name: Visual Logic & Strategic Games - Tetris
  features:
  - name: Question
    dtype: string
  - name: Text Reasoning Trace
    dtype: string
  - name: Final Answer
    dtype: string
  - name: problem_image_1
    dtype: image
  - name: reasoning_image_1
    dtype: image
  - name: reasoning_image_2
    dtype: image
  - name: reasoning_image_3
    dtype: image
  - name: reasoning_image_4
    dtype: image
  - name: reasoning_image_5
    dtype: image
  - name: reasoning_image_6
    dtype: image
  - name: reasoning_image_7
    dtype: image
  splits:
  - name: train
    num_bytes: 2745762328
    num_examples: 10000
  download_size: 1176544601
  dataset_size: 2745762328
configs:
- config_name: 2D Visual Reasoning - Visual Jigsaw
  data_files:
  - split: train
    path: 2D Visual Reasoning - Visual Jigsaw/train-*
- config_name: 2D Visual Reasoning - Visual Search
  data_files:
  - split: train
    path: 2D Visual Reasoning - Visual Search/train-*
- config_name: 3D Visual Reasoning - Embodied CoT
  data_files:
  - split: train
    path: 3D Visual Reasoning - Embodied CoT/train-*
- config_name: 3D Visual Reasoning - Multi-Hop Objects Counting
  data_files:
  - split: train
    path: 3D Visual Reasoning - Multi-Hop Objects Counting/train-*
- config_name: 3D Visual Reasoning - Robot Planning
  data_files:
  - split: train
    path: 3D Visual Reasoning - Robot Planning/train-*
- config_name: Scientific Reasoning - Chemistry
  data_files:
  - split: train
    path: Scientific Reasoning - Chemistry/train-*
- config_name: Scientific Reasoning - Competitive Programming
  data_files:
  - split: train
    path: Scientific Reasoning - Competitive Programming/train-*
- config_name: Scientific Reasoning - Geometry
  data_files:
  - split: train
    path: Scientific Reasoning - Geometry/train-*
- config_name: Scientific Reasoning - Graph Algorithms
  data_files:
  - split: train
    path: Scientific Reasoning - Graph Algorithms/train-*
- config_name: Scientific Reasoning - Physics
  data_files:
  - split: train
    path: Scientific Reasoning - Physics/train-*
- config_name: Visual Logic & Strategic Games - ARC-AGI
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - ARC-AGI/train-*
- config_name: Visual Logic & Strategic Games - Checkers
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Checkers/train-*
- config_name: Visual Logic & Strategic Games - Chess
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Chess/train-*
- config_name: Visual Logic & Strategic Games - Ciphers
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Ciphers/train-*
- config_name: Visual Logic & Strategic Games - Connect Four
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Connect Four/train-*
- config_name: Visual Logic & Strategic Games - Maze
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Maze/train-*
- config_name: Visual Logic & Strategic Games - RPM
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - RPM/train-*
- config_name: Visual Logic & Strategic Games - Tetris
  data_files:
  - split: train
    path: Visual Logic & Strategic Games - Tetris/train-*
---

# Zebra‑CoT

> A diverse large-scale dataset for interleaved vision‑language reasoning traces.

[![Paper on ArXiv](https://img.shields.io/badge/arxiv-2507.16746-red)](https://arxiv.org/abs/2507.16746)
[![Code on GitHub](https://img.shields.io/badge/github-Code-black)](https://github.com/multimodal-reasoning-lab/Bagel-Zebra-CoT)
[![Dataset on Hugging Face](https://img.shields.io/badge/huggingface-Zebra--CoT-lightblue)](https://huggingface.co/datasets/multimodal-reasoning-lab/Zebra-CoT) 
[![Model on Hugging Face](https://img.shields.io/badge/huggingface-Anole--Zebra--CoT-green)](https://huggingface.co/multimodal-reasoning-lab/Anole-Zebra-CoT)
[![Model on Hugging Face](https://img.shields.io/badge/huggingface-Bagel--Zebra--CoT-orange)](https://huggingface.co/multimodal-reasoning-lab/Bagel-Zebra-CoT)

![Image](zebra_cot_datacard.png)

---

## Dataset Description

Zebra‑CoT is a diverse large‑scale dataset with 182,384 samples containing logically coherent interleaved text‑image reasoning traces across four major categories: scientific reasoning, 2D visual reasoning, 3D visual reasoning, and visual logic & strategic games.

---

## Dataset Structure

Each example in Zebra‑CoT consists of:

*   **Problem statement**: textual description of the question.
*   **Problem image**: Zero or more images accompanying the problem, depending on its nature.
*   **Reasoning image**: At least one or more visual aids that support intermediate reasoning steps during problem solving.
*   **Text Reasoning Trace**: a sequence of text thoughts (`THOUGHT x`) and corresponding visual sketches or diagrams placeholders, such as `<image_start>[problem_image_1]<image_end>` and `<image_start>[reasoning_image_1]<image_end>`.
*   **Final answer**: the solution to the problem.

---

## Usage

*   To prepare the interleaved text-image traces for training, replace all `<image_start>[problem_image_x]<image_end>` and `<image_start>[reasoning_image_x]<image_end>` in the text trace with the actual images. We performed careful data cleaning to make sure each image and image placeholder has a one to one mapping.
*   For process supervision related training, you can search for the pattern `THOUGHT_x` and treat it as a step. We also performed rigorous check to make sure each `THOUGHT_x` only appears once in a single reasoning trace.
*   Additionally, to wrap the text thoughts with thinking tokens such as `<think>` and `</think>`, simply look for the adjacent image placeholders such as `<image_start>[reasoning_image_i]<image_end>` and `<image_start>[reasoning_image_{i+1}]<image_end>`, and wrap the text within the thinking tokens. You can further remove the `THOUGHT_x` patterns to create clean thinking flows.
---

## Statistics

| General Category               | Sample Count | Percentage |
| :----------------------------- | -----------: | ---------: |
| [2D Visual Reasoning](https://huggingface.co/collections/multimodal-reasoning-lab/zebra-cot-v10-2d-visual-reasoning-687d70857ea0d27207bc3b33)            |       51,899 |      28.5% |
| [3D Visual Reasoning](https://huggingface.co/collections/multimodal-reasoning-lab/zebra-cot-v10-3d-visual-reasoning-687d7271fe67cd788003e715)            |       39,610 |      21.7% |
| [Scientific Reasoning](https://huggingface.co/collections/multimodal-reasoning-lab/zebra-cot-v10-scientific-reasoning-687d6fd3e18f55a97e14b0b5)           |       24,021 |      13.2% |
| [Visual Logic & Strategic Games](https://huggingface.co/collections/multimodal-reasoning-lab/zebra-cot-v10-visual-logic-and-strategic-games-687d71776e9680460237f533) |       66,854 |      36.7% |
| **Total**                      |      182,384 |     100.0% |

Statistics are detailed in Table 3 of the paper.

---

## Models Finetuned with Zebra‑CoT

*   **Anole‑Zebra‑CoT**: A 7B parameter vision–language model based on Anole‑7B and fine‑tuned on Zebra‑CoT to generate interleaved visual Chain‑of‑Thought (CoT) reasoning. [![Model on Hugging Face](https://img.shields.io/badge/huggingface-Anole--Zebra--CoT-orange)](https://huggingface.co/multimodal-reasoning-lab/Anole-Zebra-CoT)
*   **Bagel‑Zebra‑CoT**: A 7B parameter vision–language model based on Bagel‑7B and fine‑tuned on Zebra‑CoT to generate interleaved visual Chain‑of‑Thought (CoT) reasoning. [![Model on Hugging Face](https://img.shields.io/badge/huggingface-Bagel--Zebra--CoT-orange)](https://huggingface.co/multimodal-reasoning-lab/Bagel-Zebra-CoT)


---

## Citation

If you use Zebra‑CoT, please cite:

```bibtex
@inproceedings{
  li2026zebracot,
  title={Zebra-CoT: A Dataset for Interleaved Vision-Language Reasoning},
  author={Ang Li and Charles Wang and Deqing Fu and Kaiyu Yue and Zikui Cai and Wang Bill Zhu and Ollie Liu and Peng Guo and Willie Neiswanger and Furong Huang and Tom Goldstein and Micah Goldblum},
  booktitle={The Fourteenth International Conference on Learning Representations},
  year={2026},
  url={https://openreview.net/forum?id=c6XIVI3TiQ}
}
```