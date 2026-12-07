---
language:
- en

license: other
license_name: bdd100k-data-license
license_link: https://github.com/bdd100k/bdd100k/blob/master/doc/source/license.rst

pretty_name: BDD100K Object Detection Dataset

task_categories:
- object-detection

tags:
- object-detection
- autonomous-driving
- self-driving-cars
- advanced-driver-assistance-systems
- computer-vision

size_categories:
- 100K<n<1M

configs:
- config_name: default
  data_files:
  - split: train
    path:
    - data/images_100k/100k/train/shard_*/*.jpg
    - data/images_100k/100k/train/shard_*/metadata.jsonl
  - split: validation
    path:
    - data/images_100k/100k/val/shard_*/*.jpg
    - data/images_100k/100k/val/shard_*/metadata.jsonl
  - split: test
    path:
    - data/images_100k/100k/test/shard_*/*.jpg
    - data/images_100k/100k/test/shard_*/metadata.jsonl
---

<h1 align="center">BDD100K: Object Detection Dataset</h1>

<p align="center"><video controls autoplay loop muted playsinline width="900" poster="https://huggingface.co/datasets/dronefreak/BDD100K/resolve/main/assets/demo_banner_poster.jpg" src="https://huggingface.co/datasets/dronefreak/BDD100K/resolve/main/assets/demo_banner.mp4"><img src="https://huggingface.co/datasets/dronefreak/BDD100K/resolve/main/assets/demo_banner_poster.jpg" alt="BDD100K object detection ground truth: images with and without their boxes" width="900"></video></p>

![Task](https://img.shields.io/badge/Task-Object%20Detection-blue?style=flat-square)
![Dataset](https://img.shields.io/badge/Dataset-BDD100K-0aa1a7?style=flat-square)
![Format](https://img.shields.io/badge/Format-Original%20BDD100K%20JSON-orange?style=flat-square)
![Classes](https://img.shields.io/badge/Classes-10-success?style=flat-square)
![Splits](https://img.shields.io/badge/Splits-Train%20%7C%20Val%20%7C%20Test-blueviolet?style=flat-square)
![License](https://img.shields.io/badge/License-BDD100K%20Data%20License-lightgrey?style=flat-square)

> **Unofficial redistribution of BDD100K's 100K images and per-image labels, exactly as Berkeley ships them, under BDD100K's own data license (non-commercial/educational/research redistribution, with notice, explicitly permitted).**

## Dataset Description

- **Homepage:** https://www.vis.xyz/bdd100k/
- **Paper:** https://doi.org/10.1109/CVPR42600.2020.00271
- **Repository:** https://github.com/bdd100k/bdd100k

## Disclaimer

This repository is **not** an official release of BDD100K.

BDD100K was created by Fisher Yu, Haofeng Chen, Xin Wang, Wenqi Xian, Yingying Chen, Fangchen Liu, Vashisht Madhavan, and Trevor Darrell at UC Berkeley (BAIR), who retain all copyright. This repository does **not** claim ownership of any images, annotations, or metadata.

**Provenance.** The files are the original BDD100K zips, `bdd100k_images_100k.zip` and `bdd100k_labels.zip`, downloaded from Berkeley's file server, http://128.32.162.150/bdd100k/ (the official download portal, https://bdd-data.berkeley.edu/, is no longer reachable). Every image and label file is byte-identical to the one in the zip; only the folders are sharded (see below).

Companion repositories cover BDD100K's per-image scene attributes as separate image-classification tasks: [weather](https://huggingface.co/datasets/dronefreak/BDD100K-Weather-Classification), [scenario](https://huggingface.co/datasets/dronefreak/BDD100K-Scenario-Classification), and [period/time-of-day](https://huggingface.co/datasets/dronefreak/BDD100K-Period-Classification).

**Label release.** The labels are the per-image JSON files from `bdd100k_labels.zip`, one file per image, not the older 2018 single-file release (`bdd100k_labels_images_{train,val}.json`). The two agree on `val` (the same 10,000 images and the same box counts per class), but the per-image release also covers the 137 train images the 2018 file misses and the 20,000 `test` images, which the 2018 release withheld. The test labels look like full annotations (18.4 boxes per image, as in train, with the same class mix), but they have not been checked against an independent source.

---

# Dataset Overview

BDD100K is a large-scale, diverse driving dataset spanning 10 tasks; this repository holds its **100K-image set** with the per-image labels: 100,000 labelled 1280x720 dashcam images (70,000 train, 10,000 val and 20,000 test, the official splits) annotated with 10 object-detection classes spanning vulnerable road users (`person`, `rider`), vehicles (`car`, `truck`, `bus`, `train`, `motor`, `bike`), and traffic control (`traffic light`, `traffic sign`), captured across diverse weather, time-of-day, and scene conditions in the US. The same label files also carry each image's weather, scene and time-of-day attributes and the lane-marking and drivable-area polygons.

---

# Changes from the Official Release

- **Nothing converted.** Images and label files are exactly as in the official zips, with the official `train` / `val` / `test` splits and nothing carved out of `train`.
- **Sharded for Hub limits.** Each split folder is split into `shard_NNN/` subdirectories of ≤8,000 files to stay under Hugging Face's practical per-directory file-count ceiling (train: 9 shards, val: 2, test: 3). This has no effect on the data itself.
- **Viewer table added.** One `metadata.jsonl` per image shard (see below) so the dataset viewer and `load_dataset("dronefreak/BDD100K")` work; the `configs` in this card point at the images and these files only, so the label JSON is not loaded by `datasets`.
- **Conversion is done by a toolkit, not stored here.** [`bdd100k-toolkit`](https://github.com/dronefreak/bdd100k-toolkit) reads this layout and writes COCO or YOLO detection data (`bdd100k-prepare`, `bdd100k-coco-to-yolo`) or the classification splits.

---

# Dataset Structure

```text
<repo>/
├── README.md
└── data/
    ├── images_100k/100k/
    │   ├── train/   shard_000 … shard_008/   (*.jpg + metadata.jsonl, ~7,800 per shard)
    │   ├── val/     shard_000 … shard_001/
    │   └── test/    shard_000 … shard_002/
    └── labels/100k/
        ├── train/   shard_000 … shard_008/   (<name>.json, one per image)
        ├── val/     shard_000 … shard_001/
        └── test/    shard_000 … shard_002/
```

where:

* `data/images_100k/100k/<split>/shard_NNN/` contains the 1280x720 RGB dashcam images.
* `data/labels/100k/<split>/shard_NNN/<name>.json` is the label file of `<name>.jpg`: `name`, frame `attributes` (`weather`, `scene`, `timeofday`) and `frames[0].objects`, a list of objects with a `category`, an `id`, object `attributes` (such as `occluded`, `truncated`, `trafficLightColor`) and either a `box2d` (`x1`, `y1`, `x2`, `y2` in pixels) for detection or a `poly2d` for lane markings (`lane/...`) and drivable areas (`area/...`).
* `data/images_100k/100k/<split>/shard_NNN/metadata.jsonl` is a table view of the same labels for the dataset viewer and `datasets.load_dataset`, one row per image: `file_name`, `weather`, `scene`, `timeofday` and `objects` with the `box2d` boxes as COCO `[x, y, w, h]` in pixels, their raw `category`, `occluded`, `truncated` and `traffic_light_color`. It is generated from the label files, which stay the source of truth (the lane and drivable-area polygons are only there).
* Splits: **train** 70,000 images / 1,288,405 boxes &middot; **val** 10,000 images / 185,578 boxes &middot; **test** 20,000 images / 367,728 boxes (100,000 images / 1,841,711 boxes total).

### Classes (10)

| class name | train | val | test | share (all splits) |
|---|---:|---:|---:|---:|
| `person` | 91,435 | 13,265 | 24,650 | 7.0% |
| `rider` | 4,522 | 649 | 1,294 | 0.4% |
| `car` | 714,121 | 102,540 | 205,150 | 55.5% |
| `truck` | 30,012 | 4,247 | 8,704 | 2.3% |
| `bus` | 11,688 | 1,597 | 3,217 | 0.9% |
| `train` | 136 | 15 | 28 | 0.01% |
| `motor` | 3,002 | 452 | 841 | 0.2% |
| `bike` | 7,227 | 1,007 | 1,998 | 0.6% |
| `traffic light` | 186,301 | 26,891 | 52,840 | 14.4% |
| `traffic sign` | 239,961 | 34,915 | 69,006 | 18.7% |

Counts are raw `box2d` objects, including 395 zero-size boxes in train that a training pipeline would drop.

`car` dominates at over half of all boxes; `train` is vanishingly rare (179 instances total). See [`docs/datasets/bdd100k`](https://github.com/dronefreak/DetectionBench/tree/main/docs/datasets/bdd100k) in the DetectionBench repository for box-geometry statistics.

---

# Dataset Sources

## Original Paper

**BDD100K: A Diverse Driving Dataset for Heterogeneous Multitask Learning**

Fisher Yu, Haofeng Chen, Xin Wang, Wenqi Xian, Yingying Chen, Fangchen Liu, Vashisht Madhavan, Trevor Darrell

Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2020, pages 2633-2642. DOI: [10.1109/CVPR42600.2020.00271](https://doi.org/10.1109/CVPR42600.2020.00271)

## Official Resources

- **Official Website:** https://www.vis.xyz/bdd100k/
- **Official Download Portal:** https://bdd-data.berkeley.edu/ (no longer reachable)
- **Berkeley File Server (original zips):** http://128.32.162.150/bdd100k/
- **Official Code Repository:** https://github.com/bdd100k/bdd100k

---

# Attribution

**All credit for collecting and annotating this dataset belongs entirely to the original BDD100K authors: Fisher Yu, Haofeng Chen, Xin Wang, Wenqi Xian, Yingying Chen, Fangchen Liu, Vashisht Madhavan, and Trevor Darrell**, and UC Berkeley / BAIR.

This repository only converts their `box2d` detection annotations to a YOLO-compatible layout and adds a validation split; it does not modify, reinterpret, or take credit for the underlying imagery or labels.

If you use this dataset in your research, **please cite the original publication below.**

---

# License

BDD100K's code repository is BSD-3-Clause, but **that license applies only to the code**, not the data. The data and labels (originally from https://bdd-data.berkeley.edu/, now served at http://128.32.162.150/bdd100k/) carry their own license, reproduced here in full as required by its own terms:

> Copyright ©2018. The Regents of the University of California (Regents). All Rights Reserved.
>
> THIS SOFTWARE AND/OR DATA WAS DEPOSITED IN THE BAIR OPEN RESEARCH COMMONS REPOSITORY ON 1/1/2021
>
> Permission to use, copy, modify, and distribute this software and its documentation for educational, research, and not-for-profit purposes, without fee and without a signed licensing agreement; and permission to use, copy, modify and distribute this software for commercial purposes (such rights not subject to transfer) to BDD and BAIR Commons members and their affiliates, is hereby granted, provided that the above copyright notice, this paragraph and the following two paragraphs appear in all copies, modifications, and distributions. Contact The Office of Technology Licensing, UC Berkeley, 2150 Shattuck Avenue, Suite 510, Berkeley, CA 94720-1620, (510) 643-7201, otl@berkeley.edu, http://ipira.berkeley.edu/industry-info for commercial licensing opportunities.
>
> IN NO EVENT SHALL REGENTS BE LIABLE TO ANY PARTY FOR DIRECT, INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOST PROFITS, ARISING OUT OF THE USE OF THIS SOFTWARE AND ITS DOCUMENTATION, EVEN IF REGENTS HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
>
> REGENTS SPECIFICALLY DISCLAIMS ANY WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. THE SOFTWARE AND ACCOMPANYING DOCUMENTATION, IF ANY, PROVIDED HEREUNDER IS PROVIDED "AS IS". REGENTS HAS NO OBLIGATION TO PROVIDE MAINTENANCE, SUPPORT, UPDATES, ENHANCEMENTS, OR MODIFICATIONS.

Source: https://github.com/bdd100k/bdd100k/blob/master/doc/source/license.rst

Accordingly:

- **Redistribution for educational, research, and not-for-profit purposes is explicitly permitted**, without fee, provided this notice is carried forward — which is what this repository does.
- **Commercial use and distribution is restricted** to BDD and BAIR Commons members and their affiliates. Contact UC Berkeley's Office of Technology Licensing (contact details above) for commercial licensing.
- This repository, and any further redistribution of it, must carry this same notice.

---

# Citation

If you use this dataset, please cite:

```bibtex
@inproceedings{yu2020bdd100k,
  title={BDD100K: A Diverse Driving Dataset for Heterogeneous Multitask Learning},
  author={Yu, Fisher and Chen, Haofeng and Wang, Xin and Xian, Wenqi and Chen, Yingying and Liu, Fangchen and Madhavan, Vashisht and Darrell, Trevor},
  booktitle={Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition},
  pages={2633--2642},
  year={2020}
}
```

---

# Acknowledgements

We sincerely thank Fisher Yu, Haofeng Chen, Xin Wang, Wenqi Xian, Yingying Chen, Fangchen Liu, Vashisht Madhavan, and Trevor Darrell, and UC Berkeley / BAIR, for creating and publicly releasing this valuable driving-scene benchmark.
