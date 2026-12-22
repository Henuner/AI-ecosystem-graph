---
license: mit
task_categories:
- image-to-image
- text-to-image
tags:
- face-generation
- cvpr2026
- multimodal
- CelebA-HQ
- FFHQ
---

# MMFace-DiT Dataset: Multimodal Face Generation Benchmarks

<!-- [![Conference](https://img.shields.io/badge/CVPR-2026-blue)](https://cvpr.thecvf.com/) -->
[![CVPR Paper](https://img.shields.io/badge/CVPR-Paper-blue)](https://openaccess.thecvf.com/content/CVPR2026/html/Krishnamurthy_MMFace-DiT_A_Dual-Stream_Diffusion_Transformer_for_High-Fidelity_Multimodal_Face_Generation_CVPR_2026_paper.html)
[![arXiv](https://img.shields.io/badge/ArXiv-Paper-red)](https://arxiv.org/abs/2603.29029)
[![Project Page](https://img.shields.io/badge/Project_Page-GitHub.io-blue)](https://vcbsl.github.io/MMFace-DiT/) 
[![Models](https://img.shields.io/badge/Models-HuggingFace-green)](https://huggingface.co/BharathK333/MMFace-DiT-Models)
[![Demo](https://img.shields.io/badge/Demo-HuggingFace-orange)](https://huggingface.co/spaces/BharathK333/MMFace-DiT) 
[![Dataset](https://img.shields.io/badge/Dataset-HuggingFace-yellow)](https://huggingface.co/datasets/BharathK333/MMFace-DiT-Dataset) 
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This repository contains the multimodal conditioning data and high-quality captions for **MMFace-DiT**, accepted to **CVPR 2026**. This dataset provides the necessary spatial (masks, sketches) and semantic (VLM-enriched captions) pairs to enable high-fidelity, controllable face synthesis.

## 📂 Dataset Components

The dataset is organized to be plug-and-play with the MMFace-DiT repository:

1.  **`Celeb_Dataset/`**: 
    *   **Masks**: 19-class semantic segmentation maps for CelebA-HQ.
    *   **Sketches**: Precise edge-map sketches extracted via HED/Canny for fine-grained structural control.
2.  **`Celeb_Captions_Final/`**: 30,000+ VLM-enriched descriptive captions for CelebA-HQ generated using **InternVL3** and **Qwen3**.
3.  **`FFHQ/`**: 
    *   **Masks**: High-resolution semantic masks for the Flickr-Faces-HQ (FFHQ) dataset.
    *   **Sketches**: Corresponding edge-map sketches for FFHQ.
4.  **`FFHQ_Captions_Final/`**: 70,000+ detailed captions describing facial features, accessories, lighting, and background in natural language.

> **Note on Original Images**: This repository provides the multimodal conditioning maps and captions. To respect the original licenses, the raw RGB images for **CelebA-HQ** and **FFHQ** must be downloaded from their respective official repositories:
> - [CelebA-HQ Repository](https://github.com/tkarras/progressive_growing_of_gans)
> - [FFHQ Repository](https://github.com/NVlabs/ffhq-dataset)

---

## 🚀 How to Use

### 1. Project Integration
For the MMFace-DiT codebase to recognize the data, ensure your project root is structured as follows:

```text
MMFace-DiT/
└── Datasets/
    ├── Celeb_Dataset/
    │   └── Celeb_Final/ (masks, sketches)
    ├── Celeb_Captions_Final/
    ├── FFHQ/
    │   ├── Masks_Colored_1024/
    │   └── sketches/
    └── FFHQ_Captions_Final/
```

### 2. Loading with PyTorch
You can use the following snippet to load image-mask-caption triplets:

```python
from PIL import Image
import os

def load_mmface_triplet(dataset_root, image_id):
    # Paths (Adjust based on your local structure)
    mask_path = os.path.join(dataset_root, "Celeb_Dataset/Celeb_Final/train/masks", f"{image_id}.png")
    sketch_path = os.path.join(dataset_root, "Celeb_Dataset/Celeb_Final/train/sketches", f"{image_id}.png")
    caption_path = os.path.join(dataset_root, "Celeb_Captions_Final", f"{image_id}.txt")

    # Load Data
    mask = Image.open(mask_path).convert("RGB")
    sketch = Image.open(sketch_path).convert("L")
    with open(caption_path, "r") as f:
        caption = f.read().strip()

    return mask, sketch, caption

# Example Usage
# mask, sketch, caption = load_mmface_triplet("./Datasets", "0")
```

---

## 📜 Citation
If you find this dataset useful for your research, please cite our CVPR 2026 paper:

```bibtex
@inproceedings{krishnamurthy2026mmface,
  title={MMFace-DiT: A Dual-Stream Diffusion Transformer for High-Fidelity Multimodal Face Generation},
  author={Krishnamurthy, Bharath and Rattani, Ajita},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  pages={4580--4589},
  year={2026}
}

@article{krishnamurthy2026mmface_arxiv,
  title={MMFace-DiT: A Dual-Stream Diffusion Transformer for High-Fidelity Multimodal Face Generation},
  author={Krishnamurthy, Bharath and Rattani, Ajita},
  journal={arXiv preprint arXiv:2603.29029},
  year={2026}
}
```