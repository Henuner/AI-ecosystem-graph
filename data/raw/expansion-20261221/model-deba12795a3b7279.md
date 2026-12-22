---
library_name: ultralytics
pipeline_tag: object-detection
tags:
- yolo
- object-detection
- video-text
- subtitle-detection
- watermark-detection
- logo-detection
- computer-vision
metrics:
- mAP50
- mAP50-95
- precision
- recall
model-index:
- name: yolo26n-video-detecter
  results:
  - task:
      type: object-detection
      name: Burned-in Video Text Detection
    dataset:
      type: yolo26n-dataset
      name: MediaFlow 2626 Dataset
    metrics:
    - type: mAP50
      value: 0.9192
    - type: mAP50-95
      value: 0.7815
    - type: precision
      value: 0.9703
    - type: recall
      value: 0.8705
---

# YOLO26n Video Text Detector (Production v5)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![mAP@50](https://img.shields.io/badge/mAP%4050-91.92%25-brightgreen)](#1-key-performance-highlights)
[![mAP@50-95](https://img.shields.io/badge/mAP%4050--95-78.15%25-green)](#1-key-performance-highlights)
[![Precision](https://img.shields.io/badge/Precision-97.03%25-blue)](#1-key-performance-highlights)
[![Ultralytics YOLO](https://img.shields.io/badge/Ultralytics-YOLO-purple)](https://github.com/ultralytics/ultralytics)

Fine-tuned YOLO detector optimized for high-precision detection and spatial localization of burned-in video captions, dialogue subtitles, corner & floating watermarks, channel logos, and video text overlays.

---

## 1. Key Performance Highlights

Evaluated on the independent, strictly non-leaked **464-image validation benchmark** (1,217 ground-truth instances):

### 1.1 Overall Metrics (Head-to-Head Comparison)

| Metric | Starting Baseline (`best_start.pt`) | **Production Model (`best.pt`)** | Improvement ($\Delta$) | Technical Assessment |
| :--- | :---: | :---: | :---: | :--- |
| **Precision** | 88.64% | **97.03%** | 🟢 **+8.39%** | Severe reduction in False Positives |
| **Recall** | 81.66% | **87.05%** | 🟢 **+5.39%** | Fewer missed text instances |
| **mAP@50** | 85.41% | **91.92%** | 🟢 **+6.51%** | Substantial overall detection boost |
| **mAP@50-95** | 74.33% | **78.15%** | 🟢 **+3.82%** | Tighter, more accurate bounding boxes |
| **val/box_loss** | 0.581 | **0.435** | 🟢 **-25.1% error** | Superior box coordinate convergence |
| **val/cls_loss** | 0.420 | **0.249** | 🟢 **-40.7% error** | Crisp class discrimination |

### 1.2 Class-by-Class Breakdown (mAP@50)

| Class ID | Class Label | Baseline mAP@50 | **New Model mAP@50** | Improvement ($\Delta$) |
| :---: | :--- | :---: | :---: | :---: |
| `0` | **`subtitle`** | 98.34% | **99.10%** | +0.76% (Near-perfect detection) |
| `1` | **`watermark`** | 98.08% | **99.05%** | +0.97% (Handles floating/moving watermarks) |
| `2` | **`logo`** | 98.03% | **99.26%** | +1.23% (High-fidelity brand mark detection) |
| `3` | **`other_burn_in_text`** | 47.17% | **70.28%** | 🚀 **+23.11%** (Major breakthrough on complex overlays) |

---

## 2. Canonical 4-Class Taxonomy

| Class ID | Label | Definition & Boundaries |
| :---: | :--- | :--- |
| `0` | **`subtitle`** | Spoken dialogue, narration captions, stacked multilingual subtitles (enclosed in single bounding box per utterance). |
| `1` | **`watermark`** | Creator/account attribution, handles, floating and static watermark tags. |
| `2` | **`logo`** | Channel logos, station badges, graphical platform marks. |
| `3` | **`other_burn_in_text`** | Titles, infographics, financial tables, banners, disclaimers, stickers. |

---

## 3. Quick Start & Inference

### Installation
```bash
pip install ultralytics opencv-python
```

### Python Inference Example
```python
from ultralytics import YOLO

# Load the production checkpoint
model = YOLO('weights/best.pt')

# Run inference on image or video
results = model.predict(
    source='input_video.mp4',
    imgsz=1024,
    conf=0.25,
    device=0,
    save=True
)

for r in results:
    for box in r.boxes:
        cls_id = int(box.cls[0])
        conf = float(box.conf[0])
        coords = box.xyxy[0].tolist()
        print(f"Detected {model.names[cls_id]} ({conf:.2f}) at {coords}")
```

---

## 4. Training Configuration Details

- **Dataset**: 2,626 images (2,162 train, 464 validation) across 118 source videos ([BnhHo/yolo26n-dataset](https://huggingface.co/datasets/BnhHo/yolo26n-dataset)).
- **Image Resolution**: `1024 x 1024` (preserves small fonts, diacritics, and semi-transparent watermarks).
- **Optimizer**: `AdamW` (lr0: `1e-4`, weight_decay: `0.0005`).
- **Text-Safe Augmentations**: `fliplr=0.0`, `flipud=0.0`, `mosaic=0.0`, `degrees=0.0`.
- **Early Stopping**: Epoch 18/60 (patience 7).

---

## 5. Citation

```bibtex
@model{yolo26n_video_detecter_2026,
  title={YOLO26n Burned-in Video Text Detector},
  author={BnhHo and MediaFlow Team},
  year={2026},
  publisher={Hugging Face},
  url={https://huggingface.co/BnhHo/yolo26n-video-detecter}
}
```
