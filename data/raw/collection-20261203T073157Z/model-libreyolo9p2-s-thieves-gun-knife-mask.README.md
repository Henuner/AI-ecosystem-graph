---
library_name: libreyolo
pipeline_tag: object-detection
tags: [libreyolo, yolov9, object-detection, security]
---
# libreyolo9p2-s-thieves-gun-knife-mask
LibreYOLO9P2-s trained on Roboflow Universe `yolo-1fw7j/thieves-gun-knife-mask-detection-duplicate-3muw1` (v1), imgsz=640, epochs=100.
Classes: ['gun', 'hammer', 'helmet', 'knife', 'mask', 'person', 'rifle']

Check the dataset's license on Roboflow Universe before commercial use.

```python
from libreyolo import LibreYOLO
model = LibreYOLO("best.pt")
model.predict("image.jpg", imgsz=640, conf=0.25)
```
