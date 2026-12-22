---
pretty_name: Manga109 Segmentation
license: other
language:
  - ja
task_categories:
  - image-segmentation
  - object-detection
size_categories:
  - 10K<n<100K
tags:
  - manga
  - comics
  - layout-analysis
  - instance-segmentation
  - text-detection
  - onomatopoeia
---

# Manga109 Segmentation

Manga109 Segmentation is an **annotation-only** dataset for manga layout and
instance segmentation. The current release is **v3.0.0**. It contains COCO RLE
masks for `text`, `onomatopoeia`, `bubble`, and `panel`, plus containment
relations, Japanese transcriptions, and the human polygons behind every
onomatopoeia.

> **Manga109 images are not included.** Obtain Manga109 separately and follow
> its terms. Every `images[].file_name` is relative to the Manga109 `images/`
> directory.

## What changed in v3.0.0

v3.0.0 refines v2.0.0. Pages, splits, annotation ids, masks, bubbles, panels,
and relations carry over, except where listed here:

- **Human boxes.** A text box is its Manga109 v2026 box (158,939 instances),
  and an onomatopoeia box spans its COO polygons (58,938). v2.0.0 tightened
  both to the mask, so a stroke the mask missed also shrank the box. A mask
  reaching outside its human box or polygons is clipped to it (1,060
  instances, 2,715 pixels).
- **No filled rectangles.** A text or onomatopoeia mask covering at least 95%
  of its own box is a filled fallback, not ink. 187 are replaced with the
  MangaSegmentation or Zenodo ink for the same instance. The 61 with no ink
  behind them keep their box and class, with an empty mask and
  `has_mask: false`.
- **No page numbers.** 1,930 of v2.0.0's 3,372 PP-DocLayoutV3 pseudo-instances
  were page numbers, which Manga109 leaves unlabelled on every other page.
  They are dropped. The 1,442 kept are editorial notes, titles, and credits.
- **No orphan onomatopoeia.** 10 onomatopoeia fragments (1–68 pixels) with no
  COO polygon behind them are dropped.
- **New attributes.** Onomatopoeia gain `human_polygon`, `rotated_box`, and
  `transcription`; text gains `manga109_id` and `transcription`. See
  [Boxes](#boxes) and [Masks](#masks).

v2.0.0 remains available at the immutable `v2.0.0` tag.

## Dataset summary

The split is book-disjoint and unchanged from v2.0.0.

| Split | Books | Pages | Text | Onomatopoeia | Bubbles | Panels | All annotations |
|---|---:|---:|---:|---:|---:|---:|---:|
| Train | 87 | 8,128 | 127,678 | 45,158 | 102,088 | 81,638 | 356,562 |
| Validation | 11 | 1,001 | 15,877 | 7,392 | 13,784 | 11,157 | 48,210 |
| Test | 11 | 969 | 16,826 | 6,388 | 13,835 | 10,845 | 47,894 |
| **Total** | **109** | **10,098** | **160,381** | **58,938** | **129,707** | **103,640** | **452,666** |

The annotations contain 355,807 containment relations.

## Package layout

```text
manga109-segmentation/
├── annotations/
│   ├── train.coco.json
│   ├── validation.coco.json
│   └── test.coco.json
├── review/
│   ├── train.jsonl
│   ├── train.v3_changes.jsonl
│   ├── validation.jsonl
│   ├── validation.v3_changes.jsonl
│   ├── test.jsonl
│   └── test.v3_changes.jsonl
├── build.json
├── checksums.sha256
└── package_manifest.json
```

`review/{split}.jsonl` are v2.0.0's per-page diagnostics, unchanged.
`review/{split}.v3_changes.jsonl` record each instance v3.0.0 dropped or whose
rectangle mask it replaced or removed. Neither is a training annotation.

Use the relative image paths with a separately obtained Manga109 release:

```python
import json
from pathlib import Path

dataset_root = Path("manga109-segmentation")
image_root = Path("Manga109_released_2026_05_21/images")

with (dataset_root / "annotations/train.coco.json").open(encoding="utf-8") as f:
    coco = json.load(f)

image_path = image_root / coco["images"][0]["file_name"]
```

## Categories and relations

| ID | Category |
|---:|---|
| 1 | `text` |
| 2 | `onomatopoeia` |
| 3 | `bubble` |
| 4 | `panel` |

The top-level `relations` array records `contained_by_bubble` and
`contained_by_panel` geometry. Image and bubble reading-order fields are
heuristic hints, not human reading-order ground truth.

## Boxes

`bbox` is COCO `[x, y, width, height]`. `attributes.box_source` says where it
comes from:

| `box_source` | Category | Box |
|---|---|---|
| `manga109_v2026` | text | The Manga109 v2026 box, clipped to the page; `manga109_id` names it |
| `coo` | onomatopoeia | The extent of its COO polygons, stored in `human_polygon` |
| `pp_doclayoutv3` | text | v2.0.0's box, tightened to its TextSeg mask; train only |
| absent | bubble, panel | v2.0.0's box, from MangaSegmentation |

Human boxes surround the text with the annotator's margin, so a text or
onomatopoeia box is usually larger than its mask. An onomatopoeia linked
across several COO polygons has one polygon per piece. Its `rotated_box` is
the minimum-area rectangle around all of them, as
`{"center", "size", "angle", "convention"}` from OpenCV's `minAreaRect`.

## Masks

Masks use compressed COCO RLE, `area` is the mask's pixel count, and every
annotation uses `iscrowd: 0`. A text or onomatopoeia mask always lies inside
its human box or polygons.

`attributes.has_mask` is `false` on 61 instances: 44 text and 17 onomatopoeia,
of which 57 are in train and 4 in test. Their mask is empty and their `area`
is the box area. Skip their mask loss in training, or drop them, since an
ordinary COCO loader would teach the model that these instances have no
pixels. Drop them from the ground truth when evaluating masks.

`attributes.quality_tier` gives v2.0.0's mask provenance:

| Tier | Text | Onomatopoeia | Bubble | Panel |
|---|---:|---:|---:|---:|
| `gold_mangaseg`: MangaSegmentation mask | | | 129,707 | 103,640 |
| `gold_zenodo_refined`: manually painted Zenodo pixels | 6,095 | 2,239 | | |
| `silver_textseg_refined`: refined by TextSeg | 152,844 | 56,699 | | |
| `silver_pp_bbox_textseg_mask`: PP-DocLayoutV3 box, TextSeg pixels; train only | 1,442 | | | |

Where v3.0.0 replaced a rectangle, `attributes.mask_replaced_by` names the new
pixels' source: `mangaseg` (186) or `zenodo` (1).

## Page filtering

v3.0.0 keeps v2.0.0's pages. v2.0.0 removed 504 pages whose unlabelled text
would have become false-negative background, including 102 `000.jpg` covers.
A page is excluded when it has no target typography but at least 512 teacher
foreground pixels, or when it has at least 10,000 teacher pixels and final
recall below 0.20. There is deliberately no `negative` category: ordinary COCO
background is the negative signal.

## Limitations

- Most text and onomatopoeia identities and boxes are human-authored, but many
  final pixel masks are model-assisted.
- Manga109 labels neither editorial notes nor page numbers, and COO misses
  some small handwritten onomatopoeia. Outside the train-only pseudo-instances
  these stay background.
- PP-DocLayoutV3 can introduce class and box errors in the 1,442 train-only
  pseudo-instances.
- Validation and test include teacher-refined pixels, so use independent human
  or Zenodo evaluation when measuring absolute mask quality.
- Bubble and panel masks inherit MangaSegmentation's ambiguity and source
  errors.
- Relations and reading order are geometric heuristics.
- Manga109 images and their usage rights are not distributed here.

## License and sources

`license: other` is intentional because the package combines derived
annotations from multiple sources. Users must follow every upstream license
and attribution requirement. In particular:

- [Manga109 and Manga109-v2026](https://manga109.github.io/manga109-project-website/en/)
- [MangaSegmentation](https://huggingface.co/datasets/MS92/MangaSegmentation)
- [COO: Comic Onomatopoeia Dataset](https://github.com/ku21fan/COO-Comic-Onomatopoeia)
- [Zenodo Manga text-mask dataset](https://doi.org/10.5281/zenodo.4511796)
  (CC BY 4.0)
- [`mayocream/koharu-text-sam-ts-l`](https://huggingface.co/mayocream/koharu-text-sam-ts-l)
- [`PaddlePaddle/PP-DocLayoutV3_safetensors`](https://huggingface.co/PaddlePaddle/PP-DocLayoutV3_safetensors)

The package does not grant access to or a license for Manga109 images. Never
upload the Manga109 image files with this repository. Exact source checksums
and revisions, policy thresholds, and per-split change counts are in
`build.json`; file integrity is recorded in `checksums.sha256` and
`package_manifest.json`.
