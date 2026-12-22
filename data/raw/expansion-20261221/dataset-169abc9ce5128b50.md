---
license: cc-by-4.0
task_categories:
  - object-detection
  - image-segmentation
language:
  - ru
tags:
  - engineering-drawings
  - gost
  - eskd
  - synthetic
  - yolo
---

# ESKD / ГОСТ synthetic drawings

4000 синтетических чертежей A3/A4 с полной геометрической разметкой. Генератор
детерминирован по seed: один и тот же seed всегда даёт один и тот же лист.

Датасет распространяется одним архивом `dataset.tar` (около 1.4 ГБ):

```bash
hf download <repo> dataset.tar --repo-type dataset --local-dir .
tar xf dataset.tar
```

## Примеры

Лист из test-сплита: слева оригинал, справа предсказание модели `layout`,
обученной на этом датасете (`yolo26s`, 60 эпох, mAP50 0.995).

![Оригинал и предсказание layout](assets/demo/layout_hero.jpg)

Штамп крупным планом — оригинал, разметка из датасета и предсказание:

![Штамп: оригинал, GT, предсказание](assets/demo/layout_title_crop.jpg)

Сложный лист: watermark, JPEG-сжатие, поворот. 37 объектов, min conf 0.82:

![Web-лист: оригинал и предсказание](assets/demo/layout_web.jpg)

Пре-разметка: 3 листа `accepted`, 1 `review` из-за `view_view` 0.82:

![Пре-разметка: accepted и review](assets/demo/prelabel_split.jpg)

Разметка текста: 44 области на том же листе — размеры, шероховатость, надписи,
позиции. Слева оригинал, справа предсказание модели `text` (mAP50 0.991):

![Текстовые области: оригинал и предсказание](assets/demo/text_hero.jpg)

Больше примеров, включая тяжёлые сканы, — в галерее GitHub:
<https://github.com/p4ulbr4dl3y/eskd-vision/blob/main/docs/gallery.md>.
Веса: <https://huggingface.co/p4ulbr4dl3y/eskd-yolo26>.

## Структура

```
dataset/images/         4000 jpg/png
dataset/annotations/    bbox + полигоны, связи размер-стрелка
dataset/targets/        семантический эталон schema 0.4
dataset/manifest.jsonl  seed, семейство, стиль, аугментация, split
dataset/coco_layout.json
dataset/coco_text.json
dataset/coco_arrows.json
dataset/coco_symbols.json
```

Генератор и конвертеры лежат в GitHub-репозитории `eskd-vision`, в архив не
входят.

`annotations` — то, что реально нарисовано. `targets` — смысл: обозначения,
размеры, допуски, позиции, материал. Для детекции используется первое, для
проверок и будущего OCR — второе.

## Статистика

| задача | объектов | классов |
|---|---:|---:|
| layout | 137 953 | 13 |
| text | 239 117 | 20 |
| arrows | 73 818 | 1 |
| symbols | 6 491 | 5 |

Split по листам: train 3200 / val 400 / test 400. Test не участвует в обучении.

Классы:

- layout: `additional_designation`, `frame`, `general_roughness`, `side_columns`,
  `specification`, `technical_requirements`, `title_block`, `title_cell`,
  `view_detail`, `view_flat_pattern`, `view_isometric`, `view_section`, `view_view`.
- text: `aux`, `bom_cell`, `bom_header`, `bom_section`, `datum_letter`,
  `detail_mark`, `deviation`, `dimension`, `dimension_note`, `gdt_datum`,
  `gdt_value`, `hole_callout`, `position_number`, `roughness`, `section_mark`,
  `table_cell`, `tech_requirement`, `title_label`, `title_value`, `view_label`.
- arrows: `arrow`.
- symbols: `bom_table`, `datum`, `gdt_frame`, `roughness_mark`, `table`.

Порядок классов фиксирован в `yolo/<task>/data.yaml` после конвертации.

## Генерация

```bash
pip install -r requirements-synth.txt
cd synth
PYTHONPATH=. python ../tools/make_dataset_fast.py 4000 ../dataset 70000 8
```

Семейства: корпус, вал, фланец, плита, шестерня, сборочные единицы, гнутые
детали. Стили: чистый CAD, скан, копия, синька, веб-снимок. Часть листов
имитирует низкое качество и водяные знаки.

## Проверка

```bash
python tools/validate_dataset.py dataset
python tools/to_yolo.py dataset yolo
python tools/check_yolo.py yolo
```

Валидатор: 0 ошибок, 551 предупреждение — штрихи/выноски выходят за рамку до
49 px, конвертер клипает. 926 стрелок после клипа отброшены как вырожденные.
`check_yolo.py`: 0 ошибок.

## Ограничения

- Синтетика. Split случайный по листам, а не по семействам, поэтому валидация
  завышена: тот же генератор, те же стили.
- Разметка геометрии, но не распознавание текста. Строки записаны как текст в
  эталоне, однако OCR-модели в датасете нет.
- Тяжёлые искажения (`heavy`, `web`) уменьшают качество; проверяйте метрики по
  стилям отдельно.
- TTF-файлы в датасет не входят. Листы отрендерены открытым osifont и
  проприетарными CAD-шрифтами Autodesk; для коммерческой поставки проверьте
  условия или перегенерируйте данные на osifont.

## Лицензия

Изображения и разметка — CC BY 4.0, атрибуция «eskd-vision, p4ulbr4dl3y».
Код генератора — AGPL-3.0-or-later. TTF-файлы в архив не входят; проприетарные
CAD-шрифты Autodesk не распространяются. Для коммерческой поставки проверьте
условия или перегенерируйте данные на osifont, см. `docs/third-party.md`.
