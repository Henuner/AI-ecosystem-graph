---
license: mit
task_categories:
- image-text-to-text
---

# VenusBench-GD: A Comprehensive Multi-Platform GUI Benchmark for Diverse Grounding Tasks

Project Page: https://ui-venus.github.io/VenusBench-GD/

## Introduction

<div align="center">
  <img src="assets/framework.png" alt="Dataset Overview" class="img-fluid" />
</div>

GUI grounding is a critical component in building capable GUI agents. However, existing grounding benchmarks suffer from significant limitations: they either provide insufficient data volume and narrow domain coverage, or focus excessively on a single platform and require highly specialized domain knowledge, hindering the development and fair evaluation of GUI grounding models. In this work, we present VenusBench-GD, a comprehensive, bilingual benchmark for GUI grounding that spans multiple platforms, enabling hierarchical evaluation for real-word applications. VenusBench-GD contributes as follows: (i) we introduce a large-scale, cross-platform benchmark with extensive coverage of applications, diverse UI elements, and rich annotated data, (ii) we establish a high-quality data construction pipeline for grounding tasks, achieving higher annotation accuracy than existing benchmarks as verified through rigorous sampling-based evaluation. (ii) We extend the scope of element grounding by proposing a hierarchical task taxonomy that divides grounding into basic and advanced categories, encompassing six distinct subtasks designed to evaluate models from complementary perspectives. Our experimental findings reveal critical insights not captured by previous benchmarks: general-purpose multimodal models now match or even surpass specialized GUI models on basic grounding tasks, suggesting these tasks are nearing performance saturation and losing discriminative power. In contrast, advanced tasks—particularly those requiring functional understanding or multi-step reasoning—still favor GUI-specialized models, though they exhibit significant overfitting and poor robustness, especially on refusal grounding. These results underscore the necessity of comprehensive, multi-tiered evaluation frameworks like VenusBench-GD to guide future progress in GUI agent development.

## Data Structure

The repository is organized as follows:

```
VenusBench-GD/
├── instruction/                     # Dataset annotations
│   ├── element_grounding.json
│   ├── spatial_grounding.json
│   ├── visual_grounding.json
│   ├── reasoning_grounding.json
│   ├── functional_grounding.json
│   └── refusal_spatial.json
├── images/                         # Dataset images
│   ├── web/
│   └── mobile/
│   └── desktop/
├── assets/
├── meta.json
└── README.md
```

## Usage

To compare with the models listed in our work, visit the Github repository for evaluation code. If you have any suggestions or problems regarding the dataset, please contact the authors.

## Citation

If you find this work useful in your research, please consider citing:

```bibtex
@misc{zhou2025venusbenchgdcomprehensivemultiplatformgui,
      title={VenusBench-GD: A Comprehensive Multi-Platform GUI Benchmark for Diverse Grounding Tasks}, 
      author={Beitong Zhou and Zhexiao Huang and Yuan Guo and Zhangxuan Gu and Tianyu Xia and Zichen Luo and Fei Tang and Dehan Kong and Yanyi Shang and Suling Ou and Zhenlin Guo and Changhua Meng and Shuheng Shen},
      year={2025},
      eprint={2512.16501},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2512.16501}, 
}
```