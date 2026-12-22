---
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: validation
    path: data/validation-*
  - split: test
    path: data/test-*
dataset_info:
  features:
  - name: image
    dtype: image
  - name: image_id
    dtype: int64
  - name: sha256
    dtype: string
  - name: width
    dtype: int32
  - name: height
    dtype: int32
  - name: objects
    struct:
    - name: id
      list: int64
    - name: area
      list: float64
    - name: bbox
      list:
        list: float64
    - name: category
      list: int64
  - name: alert_category
    dtype: string
  splits:
  - name: train
    num_examples: 105655
  - name: validation
    num_examples: 11266
  - name: test
    num_examples: 13523
pretty_name: FireViewer · Fire & Smoke — native annotations
task_categories:
- object-detection
- image-classification
size_categories:
- 100K<n<1M
tags:
- fireviewer
- fire
- smoke
- wildfire
- computer-vision
- bounding-boxes
---

![FireViewer logo](https://huggingface.co/spaces/fireviewer/README/resolve/main/docs/media/logo-fireviewer.png)

# Fire & Smoke v3

Fire & Smoke V3 provides bounding boxes for **visible flame and smoke** and six image-level context categories. Start with an annotated example or stream a single image in its native pixel coordinates.

**FR :** corpus d’images annotées pour localiser flammes et fumées, avec six catégories de contexte visuel.

[See annotated images](#bounding-box-examples) · [Dataset splits](#dataset-composition) · [Stream one image](#stream-and-draw-one-sample)

| Images | Bounding boxes | Detection classes | Context categories |
|---:|---:|---:|---:|
| **130,444** | **160,159** | **2** | **6** |

## Dataset composition

![Image split distribution and bounding-box counts](assets/dataset-overview.png)

| Split | Images | Share | Intended use |
|---|---:|---:|---|
| `train` | 105,655 | 81.0% | Training |
| `validation` | 11,266 | 8.6% | Checkpoint selection and tuning |
| `test` | 13,523 | 10.4% | Reserved final evaluation |
| **Total** | **130,444** | **100%** | |

The active annotations are in the Parquet files under `data/`. Keep the test split out of training and model selection.

## Classes and box coordinates

![Schematic conversion from native XYWH to XYXY coordinates](assets/box-coordinates.png)

| ID | Class | Meaning | Boxes |
|---:|---|---|---:|
| **0** | `flame` | Visible fire and flames, including historical `fire` and `flame_visible` labels. | 87,662 |
| **1** | `smoke` | Visible smoke, including small or light emissions. | 72,497 |

Each box is **`[x, y, width, height]` in native image pixels**, with a top-left origin, x increasing rightward and y downward. Coordinates are not normalized. `objects.bbox` and `objects.category` align by index. For drawing, convert to `[x, y, x + width, y + height]`.

Decode images without silently changing native orientation. Rotation, cropping or resizing must also transform the annotations. The example below draws the existing boxes; it does not move or enlarge them.

## Bounding-box examples

![Three published V3 images with human-reviewed smoke, flame, and combined flame and smoke boxes](assets/annotation-examples.png)

**These are dataset annotations, not model predictions.** Orange indicates `flame`; teal indicates `smoke`. The three images are an illustrative, non-random selection from the human-validated Cadryl import. They do not measure model accuracy or scene prevalence. Their source-media generation method is not established by this visualization.

[Exact example coordinates and provenance](assets/annotation-examples-source.json).

## Six image-level context categories

| `alert_category` | Interpretation |
|---|---|
| `human_useful_fire` | Apparently controlled human use: campfire, barbecue, agricultural or industrial activity. |
| `domestic_origin` | An identifiable fireplace, stove, cooking or domestic setting. |
| `suspect_origin` | Insufficient origin information or visual detail; potentially hazardous fire or smoke. |
| `fire_road_urban` | Vehicles, roads or an incident in a built environment. |
| `forest_natural_area_wildfire` | Apparent uncontrolled vegetation fire in a natural area. |
| `negative` | No visible fire or smoke according to the context annotation. |

**127,578 images have a context category; 2,866 values are null.** Exclude missing categories when training a classifier rather than converting them into `negative`. Use `objects` for detection targets. Context categories do not form an ordinal danger scale and do not establish the historical cause of a fire.

## Row schema

| Field | Content |
|---|---|
| `image` | Native image embedded in the Parquet row. |
| `image_id` | Image identifier. |
| `sha256` | Source-image byte hash. |
| `width`, `height` | Native dimensions in pixels. |
| `objects.id` | Object identifiers. |
| `objects.bbox` | XYWH boxes in native pixels. |
| `objects.category` | `0=flame`, `1=smoke`. |
| `objects.area` | Box areas in square pixels. |
| `alert_category` | One of the six context categories, or null. |

## Reading a dataset row

Use the example below to inspect a row and draw boxes in the original image coordinates.

## Stream and draw one sample

```bash
pip install datasets pillow
```

```python
import io
from datasets import load_dataset, Image as HFImage
from PIL import Image, ImageDraw

dataset = load_dataset(
    "fireviewer/fireviewer_fire_smoke_flame_v3_native",
    revision="416a15c2d36b363a4c1e8411653f91f3ba4b5c08",
    split="validation",
    streaming=True,
)
# Decode explicitly to preserve native pixel orientation.
dataset = dataset.cast_column("image", HFImage(decode=False))
sample = next(iter(dataset))
image = Image.open(io.BytesIO(sample["image"]["bytes"]))

print("Dimensions:", image.size)
print("XYWH boxes:", sample["objects"]["bbox"])
print("Classes:", sample["objects"]["category"])
print("Context:", sample["alert_category"])

# Draw reference annotations without changing their coordinates.
canvas = image.convert("RGB")
draw = ImageDraw.Draw(canvas)
names = {0: "flame", 1: "smoke"}
colors = {0: "#f27732", 1: "#078d97"}
line_width = max(2, round(min(canvas.size) / 250))
for (x, y, w, h), category in zip(
    sample["objects"]["bbox"], sample["objects"]["category"]
):
    category = int(category)
    draw.rectangle((x, y, x + w, y + h), outline=colors[category], width=line_width)
    draw.text((x, max(0, y - 14)), names[category], fill=colors[category])
canvas.save("annotations.png")
```

## Source rights

No blanket image licence is stated for this dataset. Check the original source terms for the images you use, especially before redistributing them.

[FireViewer catalogue](https://huggingface.co/spaces/fireviewer/README/blob/main/docs/RESOURCE_INDEX.md)
