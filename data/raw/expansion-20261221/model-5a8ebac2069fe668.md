---
library_name: ultralytics
pipeline_tag: object-detection
tags:
- fireviewer
- yolo11
- fire-detection
- smoke-detection
- wildfire
license: agpl-3.0
datasets:
- fireviewer/fireviewer_fire_smoke_flame_v3_native
---

# Fire Viewer · YOLO11M Historical

Detects visible fire and smoke and returns boxes and confidence scores.

**FR :** Détecte le feu et la fumée visibles dans l’image.

[Quick inference](#example-inference) · [Evaluation](#fasdd_cv-v9-test-filtered-for-known-overlaps) · [FireViewer catalogue](https://huggingface.co/spaces/fireviewer/README/blob/main/docs/RESOURCE_INDEX.md)

## FASDD_CV V9 test, filtered for known overlaps

![Fire Viewer · YOLO11M Historical: 46.79% mAP50–95, 69.15% box recall, 5.98% of negative images triggered](assets/public-benchmark-fasdd-2026-12-09.png)

| mAP50–95 | Box recall at conf. 0.25 / IoU 0.50 | Negative images with a detection at conf. 0.25 |
|---:|---:|---:|
| 46.79% | 69.15% | 291 / 4,863 (5.98%) |

**9 December 2026.** [FASDD_CV](https://doi.org/10.57760/sciencedb.j00104.00103) subset: 13,789 images after excluding 2,095 known overlapping IDs. Further overlap can remain. Negative-image triggers are not emergency false-alert rates. [Compare models on this test](https://huggingface.co/spaces/fireviewer/README/blob/main/README.md#model-comparison).

<details>
<summary>Evaluation settings</summary>

Ultralytics `8.4.210`, NVIDIA L4, FP32. Class-aware NMS (IoU 0.70). No augmentation. Native AP uses a confidence floor of 0.001 and up to 300 detections per image. Box recall pools matched boxes; the negative-image metric counts images with one or more detections.

</details>

## Evaluated checkpoint

[Get the evaluated `best.pt`](https://huggingface.co/fireviewer/yolo11m-fire-smoke-histrical-first/blob/96c02e0404ff47db85b0aca2b66046d3564bb8b9/best.pt). RGB image, Ultralytics letterbox, `imgsz=928`. Class IDs: `0 = fire`, `1 = smoke`.

The original output label `fire` is mapped to flame for this benchmark only.

## Example inference

![Actual predictions on Wedge Fire and KNP Complex photographs, including the boxes and scores output by this model](assets/public-inference-examples.jpg)

Two real inference runs, using this card’s pinned checkpoint and confidence 0.25 (Ultralytics 8.4.126). Boxes and scores are model outputs, not reference labels. Photography: U.S. National Park Service, public domain ([Wedge Fire](https://npgallery.nps.gov/AssetDetail/5b0434ca-0d09-42d9-b9a7-0b2a1371bfc2) · [KNP Complex](https://npgallery.nps.gov/AssetDetail/704a5870-6772-4288-82f1-f39628facab4)).

Install `ultralytics==8.4.210` and `huggingface_hub`. Use an image you are authorised to process. The example prints predictions, not reference annotations. The threshold is illustrative, not a deployment recommendation.

```python
from huggingface_hub import hf_hub_download
from ultralytics import YOLO

weights = hf_hub_download(
    repo_id="fireviewer/yolo11m-fire-smoke-histrical-first",
    filename="best.pt",
    revision="96c02e0404ff47db85b0aca2b66046d3564bb8b9",
)
detector = YOLO(weights)
result = detector.predict("image.jpg", imgsz=928, conf=0.25,
                          max_det=300, iou=0.70, augment=False, verbose=False)[0]
for box in result.boxes:
    print(result.names[int(box.cls.item())], float(box.conf.item()),
          box.xyxy[0].tolist())
result.save(filename="prediction.jpg")
```

## Use and rights

For offline research, not for emergency decisions.

The repository declares AGPL-3.0. Training and evaluation imagery retain their own source terms.
