---
language: 
  - en
license: agpl-3.0
datasets:
- dsilbermann/european_traffic_signs
base_model: Ultralytics/YOLO26
library_name: ultralytics
pipeline_tag: object-detection
tags:
- traffic-sign-detection
- object-detection
- yolo26
- yolo
- ultralytics
---

# Traffic Sign Detection in Europe

This model is an [Ultralytics](https://docs.ultralytics.com/) YOLO26m trained on the European Traffic Sign Collection for the detection and recognition of traffic signs. The collection contains 22,130 images with 38,828 annotated traffic signs from 157 classes, covering 6 European countries.

## Usage

The checkpoint can be used for inference with Ultralytics:
```
from ultralytics import YOLO

model = YOLO("model.pt") # load checkpoint
results = model("path/to/input.jpg") # point to input image
```

## Performance

The model achieves the following performance on the entire ETSC and each of the individual countries. Note that ETSC uses different classes and filters out some images and annotations, so the results reported on these datasets are not directly comparable with those reported elsewhere.

| Dataset          | Region   | mAP50   | mAP50-95 |
|------------------|----------|---------|----------|
| MASTIF-10        | Croatia  | 93.5%   | 78.8%    |
| GTSDB + karl-TSD | Germany  | 83.5%   | 66.5%    |
| BTSD             | Belgium  | 74.6%   | 66.5%    |
| DFG              | Slovenia | 84.6%   | 78.5%    |
| TROD-Polish12k   | Poland   | 58.7%   | 40.5%    |
| Russian-RSSD     | Russia   | 92.2%   | 76.1%    |
| **ETSC**         |**Europe**|**82.3%**|**72.7%** |

## Limitations

This model is intended for research purposes. Do not use it in safety-critical applications, such as autonomous driving or driver assistance systems.