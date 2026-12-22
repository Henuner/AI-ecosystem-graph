---
license: cc-by-nc-4.0
task_categories:
  - object-detection
tags:
  - dental
  - panoramic-xray
  - radiology
  - yolo
  - caries
  - periapical-lesion
language:
  - en
size_categories:
  - 10K<n<100K
---

# Dental Panoramic X-Ray Detection Dataset (YOLO Format)

Combined dataset for dental pathology detection on panoramic radiographs, in YOLO format. Built for training [liodon-ai/dental-panoramic-detector](https://huggingface.co/liodon-ai).

## Classes

| ID | Name | Description |
|---|---|---|
| 0 | `caries` | Dental caries and deep caries |
| 1 | `periapical_lesion` | Periapical / apical periodontitis |
| 2 | `impacted_tooth` | Impacted and wisdom teeth |

## Dataset Sources

| Source | Images | Boxes | License |
|---|---|---|---|
| [DENTEX](https://huggingface.co/datasets/ibrahimhamamci/DENTEX) | 724 | 3,711 | CC BY 4.0 |
| [OralXrays-9](https://openaccess.thecvf.com/content/CVPR2025/html/Chen_OralXrays-9_Towards_Hospital-Scale_Panoramic_X-ray_Anomaly_Detection_via_Personalized_Multi-Object_CVPR_2025_paper.html) (CVPR 2025) | 9,250 | 36,186 | Research use |

**DENTEX** provides: caries, periapical lesion, impacted tooth annotations on panoramic X-rays from 3 institutions.

**OralXrays-9** provides: decay (→ caries), apical periodontitis (→ periapical_lesion), wisdom tooth (→ impacted_tooth) annotations across a hospital-scale panoramic X-ray collection.

## Splits

| Split | Images | Boxes |
|---|---|---|
| train | 9,928 | 39,715 |
| val | 46 | 182 |

Validation uses DENTEX val set only for consistent benchmarking.

## Class Distribution (train)

| Class | Boxes | Share |
|---|---|---|
| caries | 12,386 | 31.2% |
| periapical_lesion | 4,672 | 11.8% |
| impacted_tooth | 22,657 | 57.0% |

## Format

Standard YOLO format:
```
dental-panoramic-xray-yolo/
├── images/
│   ├── train/   # 9,928 images (.png / .jpg)
│   └── val/     # 46 images (.png)
├── labels/
│   ├── train/   # YOLO .txt per image
│   └── val/
└── dental.yaml
```

Each label file: one line per box — `class cx cy w h` (normalised 0–1).

## Usage

```python
from huggingface_hub import snapshot_download
path = snapshot_download(repo_id="liodon-ai/dental-panoramic-xray-yolo", repo_type="dataset")
```

Then point your YOLO config `data:` to `{path}/dental.yaml`.

## Citation

If you use this dataset, please cite:

```
@dataset{liodonai2026dental,
  title={Dental Panoramic X-Ray Detection Dataset (YOLO Format)},
  author={Liodon AI},
  year={2026},
  publisher={Hugging Face},
  url={https://huggingface.co/datasets/liodon-ai/dental-panoramic-xray-yolo}
}
```

This dataset combines and remaps annotations from the following sources — please also cite them:

```
@inproceedings{hamamci2023dentex,
  title={DENTEX: An Abnormal Tooth Detection with Dental Enumeration and Diagnosis Benchmark for Panoramic X-Rays},
  author={Hamamci, Ibrahim Ethem and others},
  booktitle={MICCAI},
  year={2023}
}

@inproceedings{chen2025oralxrays9,
  title={OralXrays-9: Towards Hospital-Scale Panoramic X-ray Anomaly Detection via Personalized Multi-Object Query-Aware Mining},
  author={Chen, Bingzhi and others},
  booktitle={CVPR},
  year={2025}
}
```
