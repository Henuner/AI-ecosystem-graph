---
pretty_name: PaveBench
size_categories:
- 10K<n<100K
license: cc-by-nc-sa-4.0
tags:
- computer-vision
- vision-language
- visual-question-answering
- image-segmentation
- object-detection
- image-classification
- multimodal-learning
- benchmark
task_categories:
- question-answering
- image-segmentation
- object-detection
- image-classification
language:
- en

# configs:

# - config_name: classification
#   data_files:
#   - split: train
#     path: data/Distress_Classification/train
#   - split: validation
#     path: data/Distress_Classification/val
#   - split: test
#     path: data/Distress_Classification/test
    
# - config_name: pavevqa_single_turn
#   data_files:
#   - split: single_turn
#     path: data/Distress_PaveVQA/single_turn.jsonl

# - config_name: pavevqa_multi_turn
#   data_files:
#   - split: multi_turn
#     path: data/Distress_PaveVQA/multi_turn.jsonl

# - config_name: pavevqa_correction
#   data_files:
#   - split: correction
#     path: data/Distress_PaveVQA/correction.jsonl
---




<div align="center">
  <img src="figures/logo.png" width="75%" />
</div>

<!-- <p align="center">
    <p align="center">A Versatile Benchmark for Pavement Distress Perception and Interactive Vision-Language Analysis
    <br>
</p> -->

<!-- <p align="center">
    <p align="center"><b>NeurIPS 2024 Datasets and Benchmarks Track</b>
    <br>
</p> -->

<!-- <h4 align="center">
    <a href="https://arxiv.org/abs/2404.01318" target="_blank">Paper</a> |
    <a href="https://jailbreakbench.github.io/"target="_blank">Leaderboard</a> |
    <a href="https://github.com/JailbreakBench/jailbreakbench/" target="_blank">Benchmark code</a>
</h4> -->
---



<h1 align="center">PaveBench: A Versatile Benchmark for Pavement Distress Perception and Interactive Vision-Language Analysis</h1>
<!-- # PaveBench: A Versatile Benchmark for Pavement Distress Perception and Interactive Vision-Language Analysis -->

![PaveBench Overview](figures/PaveBench.png)
<!-- <div align="center">
  <img src="figures/PaveBench.png" width="90%" />
</div>
-->


<!-- 📍 Data Availability: The dataset will be publicly released under the CC BY-NC-SA 4.0 license upon official acceptance of the associated paper. -->

<!-- 📍 Stay tuned for updates — the Hugging Face repository will be updated with download links and detailed documentation once the paper is accepted. -->


## Abstract

PaveBench is a large-scale benchmark for pavement distress perception and interactive vision-language analysis on real-world highway inspection images. It supports four core tasks: classification, object detection, semantic segmentation, and vision-language question answering. On the visual side, PaveBench provides large-scale annotations on real top-down pavement images and includes a curated hard-distractor subset for robustness evaluation. On the multimodal side, it introduces PaveVQA, a real-image question answering dataset supporting single-turn, multi-turn, and expert-corrected interactions, covering recognition, localization, quantitative estimation, and maintenance reasoning.



## About the Dataset

PaveBench is built on real-world highway inspection images collected in Liaoning Province, China, using a highway inspection vehicle equipped with a high-resolution line-scan camera. The captured images are top-down orthographic pavement views, which preserve the geometric properties of distress patterns and support reliable downstream quantification. The dataset provides unified annotations for multiple pavement distress tasks and is designed to connect visual perception with interactive vision-language analysis.

The visual subset, **Multi-Task Visual Perception**, contains **20,124** high-resolution pavement images of size **512 × 512**. It supports:
- image classification
- object detection
- semantic segmentation

In addition, the multimodal subset, **PaveVQA**, contains **32,160** question-answer pairs, including:
- **10,050** single-turn queries
- **20,100** multi-turn interactions
- **2,010** error-correction pairs

These question-answer pairs cover recognition, localization, quantitative estimation, severity assessment, and maintenance recommendation. 

The overall dataset statistics are summarized in the figure below.

<div align="center">
    <img src="figures/dataset-stat.png" width="75%">
</div>


## Multi-Task Visual Perception

For the classification task, PaveBench includes six visual categories:
- Longitudinal Crack
- Transverse Crack
- Alligator Crack
- Patch
- Pothole
- Negative Sample

All images are annotated through a hierarchical multi-task pipeline, where image-level labels, instance-level bounding boxes, and pixel-level masks are constructed to support consistent evaluation across different perception settings.

A key feature of PaveBench is its curated **hard-distractors**. During annotation, the dataset explicitly retains visually confusing real-world patterns such as:
- pavement stains
- tree shadows
- road markings
- ...

These distractors often co-occur with real pavement distress and closely resemble true distress patterns, making the benchmark more realistic and more challenging for robustness evaluation. 

## PaveVQA

PaveVQA is a real-image visual question answering benchmark built on top of PaveBench. It supports:
- single-turn QA
- multi-turn dialogue
- expert-corrected interactions

<div align="center">
    <img src="figures/vqa_annotation.png" width="100%">
</div>

The questions are designed around practical pavement inspection needs, including:
- presence verification
- distress classification
- localization
- quantitative analysis
- severity assessment
- maintenance recommendation
- ...

Structured metadata derived from visual annotations, such as bounding boxes, pixel area, and skeleton length, is used to support grounded and low-hallucination question answering.


<!-- ## Dataset Statistics

According to the paper:
- Visual subset: **20,124** images
- Image resolution: **512 × 512**
- VQA subset: **32,160** QA pairs
- Four primary analysis tasks
- Fourteen fine-grained VQA sub-categories

PaveBench is designed to provide a unified foundation for both precise visual perception and interactive multimodal reasoning in the pavement domain.  -->



## Benchmark and Experiments

1. **Visual Perception Evaluation.** PaveBench supports classification, detection, and segmentation under a unified benchmark and remains challenging in realistic scenes with hard distractors. For detection and segmentation, Longitudinal Crack and Transverse Crack are merged into **Linear Crack**, because their distinction mainly lies in global direction, whereas these two tasks focus on accurately localizing crack instances and extracting crack regions.

<div align="center">
    <img src="figures/table_compare.png" width="100%">
</div>

2. **Multimodal VQA Evaluation.** LoRA fine-tuning significantly improves VLM performance on pavement-specific question answering.

<div align="center">
    <img src="figures/table_compare2.png" width="75%">
</div>


3. **Agent-Augmented VQA Framework.** The agent-augmented framework improves quantitative reliability by grounding VLM responses with specialized visual tools.


## Dataset Tree

```text
data/
├── Distress_Classification/
│   ├── train/
│   │   ├── alligator_crack/
│   │   ├── longitudinal_crack/
│   │   ├── negative/
│   │   ├── patch/
│   │   ├── pothole/
│   │   └── transverse_crack/
│   ├── val/   (same as train)
│   └── test/   (same as train)
│
├── Distress_Detection/
│   ├── annotations/
│   │   ├── instances_train.json
│   │   ├── instances_val.json
│   │   └── instances_test.json
│   └── images/
│       ├── train/
│       ├── val/
│       └── test/
│
├── Distress_PaveVQA/
│   ├── images/
│   ├── single_turn.jsonl
│   ├── multi_turn.jsonl
│   └── correction.jsonl
│
└── Distress_Segmentation/
    ├── images/
    │   ├── train/
    │   ├── val/
    │   └── test/
    ├── masks/
    │   ├── train/
    │   ├── val/
    │   └── test/
    ├── masks_vis/    (same as mask)
    ├── color_map.txt
    └── label_map.txt
```



## Citation
If you use this dataset in your work, please cite it as:
```bibtex
@article{li2026pavebench,
  title={PaveBench: A Versatile Benchmark for Pavement Distress Perception and Interactive Vision-Language Analysis},
  author={Li, Dexiang and Che, Zhenning and Zhang, Haijun and Zhou, Dongliang and Zhang, Zhao and Han, Yahong},
  journal={arXiv preprint arXiv:2604.02804},
  year={2026},
  url={https://arxiv.org/abs/2604.02804}
}
```

---
license: cc-by-nc-sa-4.0
---