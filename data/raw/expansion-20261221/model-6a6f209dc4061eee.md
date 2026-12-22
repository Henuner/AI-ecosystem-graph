---
library_name: ultralytics
pipeline_tag: object-detection
license: other
license_name: agpl-3.0-and-apache-2.0
license_link: https://github.com/ultralytics/ultralytics/blob/main/LICENSE
tags:
  - image-quality-assessment
  - object-detection
  - yolo11
  - rt-detr
  - vida-ugc
---

# Trọng số khoanh vùng lỗi chất lượng ảnh (ViDA-UGC)

Trọng số của đồ án "Khoanh vùng lỗi chất lượng ảnh trên ViDA-UGC" (bài báo gửi FJCAI 2027).
Mã nguồn, cách chấm và báo cáo nằm ở repo GitHub `PTIT-CLC-HK1-2026-2027/vida-research` (private).
Thư mục trong repo này **giống hệt thư mục `outputs/`** của repo GitHub: tải về bằng

```bash
hf download vincent1512/vida-flaw-localization --local-dir outputs
```

## Hai bản chốt

Điểm là Box F1 ở IoU 0,5, trung bình 6 loại lỗi chung, 1.106 ảnh mỗi tập, 1 seed (42).
Epoch và ngưỡng tin cậy chọn trên val, nên số val hơi lạc quan.

| Model | File | Val | Test (chạy một lần) |
|---|---|---|---|
| RT-DETR-L, lr 1e-3 | `vast_det_final/runs/rtdetr-l_lr0.001_pixel_safe_s42/weights/best.pt` | 0,497 | 0,479 |
| YOLO11l, lr 3e-4 | `vast_det_final/runs/yolo11l_lr0.0003_pixel_safe_s42/weights/best.pt` | 0,453 | 0,433 |

## Nội dung repo

| Đường dẫn | Là gì |
|---|---|
| `vast_det_final/runs/<model>_lr<lr>_pixel_safe_s42/weights/` | 6 lần train cuối (RT-DETR-L và YOLO11l, 3 mức lr): `best.pt`, `last.pt`, một số checkpoint theo epoch |
| `vast_det_final/runs/probe_*/` | lần chạy thăm dò trước khi train thật |
| `kaggle_det/probe_*/` | lần chạy thăm dò trên Kaggle |
| `kaggle/lora/` | adapter LoRA của Qwen2-VL-2B (lần thử đầu E0, **không** đưa vào bảng so chính) |

Không có trọng số COCO gốc của Ultralytics (tải lại được từ nguồn của họ).

## Cấu hình train

Giống hệt cho hai model: batch 8 cộng dồn tới 64, AdamW, tối đa 100 epoch, dừng sớm sau 20 epoch không khá hơn, ảnh vuông 768, biến đổi `pixel_safe` (lật ngang, lật dọc, ghép 4 ảnh; không đổi màu). Chi tiết: `ml/det/config.json` trong repo GitHub.

## Dữ liệu và giấy phép

- Huấn luyện trên ViDA-UGC (`DY-Evalab/ViDA-MIPI-dataset`, BSD-3). Khung lỗi do người gán.
- Trọng số YOLO11l và RT-DETR-L sinh từ Ultralytics nên theo **AGPL-3.0**; adapter LoRA theo Apache-2.0 như `Qwen/Qwen2-VL-2B-Instruct`.
- Repo này công khai; repo mã nguồn trên GitHub vẫn private.

## Giới hạn

Một seed, một bộ dữ liệu; khung lỗi trong ảnh vốn mơ hồ; ảnh thu về cạnh dài 768 có thể làm mất bớt nhiễu và vỡ khối.
