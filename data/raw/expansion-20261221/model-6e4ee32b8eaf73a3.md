---
license: agpl-3.0
library_name: ultralytics
pipeline_tag: object-detection
tags:
- building-damage-assessment
- ordinal-regression
- disaster-response
- tornado
- rt-detr
- yolo
- dinov2
---

# TORAL checkpoints

Model weights for **TORAL: Transfer of ORdinal supervision Across reaL-time detectors for building damage
assessment**. TORAL grades each building found by a real-time detector with a lightweight head on frozen
DINOv2 features, trained with truncated Gaussian ordinal targets and fused with the detector's scores.
Without retraining the detector, it lowers the mean absolute ordinal error by up to 17%.

- **Paper:** [arXiv:2603.11557](https://arxiv.org/abs/2603.11557)
- **Code:** [github.com/crumeike/TORAL](https://github.com/crumeike/TORAL)
- **Dataset:** [crumeike/toral-datasets](https://huggingface.co/datasets/crumeike/toral-datasets)

## Contents

| Folder | Contents |
|---|---|
| `toral/detectors/` | RT-DETR-L and YOLOv8l detectors of the two-stage experiments, one per training seed |
| `toral/graders/` | TORAL grader heads on DINOv2 ViT-L/14 features, for argmax and median decoding, five seeds each |
| `tornadonet-v1/` | Detector checkpoints released with the first preprint version (TornadoNet, arXiv:2603.11557v1) |

All detectors predict five damage states, DS0 (undamaged) to DS4 (complete), on the IN-CORE scale.
Label indices: 0 = DS1, 1 = DS2, 2 = DS3, 3 = DS4, 4 = DS0.

## Usage

```bash
pip install ultralytics==8.3.240 huggingface_hub
```

```python
from huggingface_hub import hf_hub_download
from ultralytics import RTDETR

path = hf_hub_download("crumeike/tornadonet-checkpoints", "toral/detectors/rtdetr-l_focal_seed42/best.pt")
model = RTDETR(path)
results = model.predict("street_view.jpg", imgsz=896, conf=0.25, iou=0.1)
```

To grade the detected buildings with TORAL, see `tools/two_stage.py` and `tools/export_weights.py` in the
[code repository](https://github.com/crumeike/TORAL); the latter shows how to load a grader head.

## Citation

```bibtex
@article{umeike2026toral,
  title   = {{TORAL}: Transfer of {OR}dinal supervision Across rea{L}-time detectors for building damage assessment},
  author  = {Umeike, Robinson and Pham, Cuong and Hausen, Ryan and Dao, Thang and Crawford, Shane and
             Brown-Giammanco, Tanya and Lemson, Gerard and van de Lindt, John and Johnston, Blythe and
             Mitschang, Arik and Do, Trung},
  journal = {arXiv preprint arXiv:2603.11557},
  year    = {2026}
}
```

## License

AGPL-3.0, as the detectors are trained with [Ultralytics](https://github.com/ultralytics/ultralytics).
