---
license: apache-2.0
library_name: libreyolo
tags:
  - object-detection
  - rf-detr
  - detr
---

# LibreRFDETRs

RF-DETR-Small weights repackaged for the
[LibreYOLO](https://github.com/LibreYOLO/libreyolo) framework.

## Source

Detector: [roboflow/rf-detr](https://github.com/roboflow/rf-detr).
Copyright (c) 2024-2025 Roboflow, Inc. Licensed under the Apache License,
Version 2.0.

Backbone: DINOv2 from
[facebookresearch/dinov2](https://github.com/facebookresearch/dinov2).
Copyright (c) Meta Platforms, Inc. and affiliates. Licensed under the
Apache License, Version 2.0.

## Modifications

The original checkpoint (`rf-detr-small.pth`) was renamed to
`LibreRFDETRs.pt` / `LibreRFDETRs.pth` for consistency with other LibreYOLO weight
repositories. Learned parameters are unchanged.

## Usage

```bash
pip install "libreyolo[rfdetr]"
```

```python
from libreyolo import LibreYOLO

model = LibreYOLO("LibreRFDETRs.pt")
results = model("image.jpg", save=True)
```

## License

Apache License 2.0. See the [`LICENSE`](./LICENSE) and [`NOTICE`](./NOTICE)
files in this repository.
