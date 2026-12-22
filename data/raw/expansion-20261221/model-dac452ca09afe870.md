---
license: agpl-3.0
library_name: ultralytics
tags: [yolo11, object-detection, traffic-signs, ethiopia, amharic, afaan-oromo, text-to-speech]
---
# Ethiopian Traffic Sign Detection (YOLO11)

- Detects 56 Ethiopian traffic sign classes.
- `weights/best.pt` (PyTorch) and the `.onnx` export.
- `taxonomy.json`: names and meanings in English, Amharic and Afaan Oromo.
- `voice/<lang>/`: spoken name and rule per sign (en, am, om), made with Meta MMS-TTS. `voice/manifest.csv` lists every clip.
- `evaluation/`: per-class metrics, confusion pairs, robustness, image-level accuracy. `checks/`: dataset check.

## Results (single dataset folder)

```
   split  boxes  precision  recall  mAP50  mAP75  mAP50-95  best_F1_conf  ms/img (inference)
 val_all   4615     0.8814  0.9431 0.9466 0.9056    0.8760         0.292               422.8
test_all   3170     0.8807  0.9348 0.9369 0.8870    0.8584         0.415               436.9
```
