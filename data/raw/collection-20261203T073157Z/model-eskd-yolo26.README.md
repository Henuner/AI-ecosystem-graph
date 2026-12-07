---
license: agpl-3.0
library_name: ultralytics
tags:
  - yolo26
  - object-detection
  - engineering-drawings
  - gost
  - eskd
datasets:
  - p4ulbr4dl3y/eskd-drawings-yolo
---

# ESKD vision — модель

Детекторы YOLO26s для синтетических и реальных чертежей ЕСКД/ГОСТ. Модель
размечает геометрию: рамку, штамп, ячейки, зоны видов, текст как области,
стрелки и символы. Текст не распознаётся.

## Задачи

| задача | классов | эпох | test mAP50 | test mAP50-95 | состояние |
|---|---:|---:|---:|---:|---|
| layout | 13 | 60/60 | 0.995 | 0.993 | готово |
| text | 20 | 80/80 | 0.991 | 0.927 | готово |
| arrows | 1 | 0/60 | — | — | обучение |
| symbols | 5 | 0/80 | — | — | не начато |

Метрики — синтетический test, 400 листов. Это не оценка на реальных сканах.

Проверка на реальных веб-листах (54 листа после автофильтра, `conf≥0.25`):
детекции на 53 листах, 4011 объектов, медиана уверенности 0.849, найдены все 20
классов. Это покрытие, а не качество: эталонной разметки нет, precision и recall
на реальных данных не измерялись.

### text: качество по классам

| метрика | значение |
|---|---:|
| precision | 0.9960 |
| recall | 0.9867 |
| mAP50 | 0.9912 |
| mAP50-95 | 0.9270 |

Сильнее всего проседают мелкие знаки и ячейки: `datum_letter` 0.853,
`section_mark` 0.854, `gdt_datum` 0.861, `deviation` 0.869, `bom_cell` 0.889
(mAP50-95). Лучшие — `hole_callout` 0.978, `dimension_note` 0.974, `roughness`
0.972. Текст детектируется как область, содержимое не распознаётся.

![Предсказание text](assets/demo/text_hero.jpg)

44 области на чистом листе при `conf≥0.4`; легенда классов — внизу изображения.

![Оригинал и предсказание layout](assets/demo/layout_hero.jpg)

Лист из test-сплита: слева оригинал, справа предсказание `layout`, 12 объектов,
min conf 0.96. Штамп крупным планом и сложные листы — в
[галерее](https://github.com/p4ulbr4dl3y/eskd-vision/blob/main/docs/gallery.md).

## Веса

Публичный репозиторий `p4ulbr4dl3y/eskd-yolo26`:

```
layout/best.pt
layout/last.pt
layout/epoch_010.pt ... epoch_060.pt
layout/results.csv, results.png, test_metrics.json, README.md
text/...
```

Скачать:

```bash
export HF_MODEL_REPO=p4ulbr4dl3y/eskd-yolo26
bash scripts/download_model.sh layout
```

## Инференс

```bash
python tools/infer.py --weights models/layout/best.pt \
  --source photos/ --out runs/infer \
  --imgsz 1280 --conf 0.25 --max-det 3000 --coco
```

Для `text` используйте `--imgsz 1536` и `--max-det 3000`: на листе сотни
текстовых областей. Для `layout` достаточно 1280.

## Реальные снимки

Проверка на 58 отобранных изображениях:

- детекции на 58/58, 2040 объектов;
- `title_block` mean conf 0.975;
- `title_cell` 0.926;
- `view_detail` 0.659 — ненадёжно, проверять вручную;
- 5 листов без `frame`, 3 без `title_block`;
- реальный mAP не измерен.

Режим использования — черновая разметка с обязательной проверкой. Стартовые
пороги: 0.6–0.7; для `title_cell` 0.85, для `view_detail` 0.9
(`configs/layout_thresholds.json`). До калибровки на 50–100 реальных листах это
эвристика.

```bash
python tools/prelabel.py --weights models/layout/best.pt \
  --source selected/ --out runs/prelabel \
  --accept-conf 0.65 --review-conf 0.25 \
  --required frame,title_block --copy-images
```

## Обучение

```bash
export HF_MODEL_REPO=org/eskd-yolo26
python tools/train_hf.py --task layout
```

Параметры: `yolo26s`, 1280 (text 1536), batch 8 (text 4), AMP fp16, MuSGD,
cosine, `mosaic=0.3`, без flips, `close_mosaic=10`. Чекпоинты на HF после каждой
эпохи, resume с `last.pt`.

## Ограничения

- Домен синтетический; реальные сканы дают сдвиг распределения.
- Нет OCR и распознавания содержимого штампа.
- Уверенность не откалибрована.
- Сегментационные маски для зон без полигона — прямоугольники.
- AGPL-3.0 Ultralytics: проверьте условия использования, см.
  `docs/third-party.md`.

## Данные

Описание датасета — [DATASET_CARD.md](DATASET_CARD.md).
