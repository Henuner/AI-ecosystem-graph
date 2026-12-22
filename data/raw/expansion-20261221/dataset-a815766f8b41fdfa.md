---
pretty_name: WorldGround3D-Data
viewer: false
language:
- en
task_categories:
- object-detection
tags:
- visual-grounding
- 3d-visual-grounding
- 3d-object-detection
- monocular-3d-detection
- referring-expression
- rgb-d
- metric-depth
- arxiv:2612.11709
---

# WorldGround3D-Data

**Training data for any-prompt monocular 3D grounding in the wild**

[![arXiv](https://img.shields.io/badge/arXiv-2612.11709-b31b1b?style=flat-square)](https://arxiv.org/abs/2612.11709)
[![Project Page](https://img.shields.io/badge/Project-Page-A6192E?style=flat-square)](https://polyu-vclab.github.io/WorldGround3D-page/)
[![Model](https://img.shields.io/badge/🤗%20Model-WorldGround3D--2B-8B1A1E?style=flat-square)](https://huggingface.co/VCLab-PolyU/WorldGround3D-2B)
[![Benchmark](https://img.shields.io/badge/🤗%20Benchmark-WorldGround3D--Bench-454B54?style=flat-square)](https://huggingface.co/datasets/VCLab-PolyU/WorldGround3D-Bench)
[![Demo](https://img.shields.io/badge/🤗%20Demo-Online-9A6220?style=flat-square)](https://huggingface.co/spaces/VCLab-PolyU/WorldGround3D)

![Frames](https://img.shields.io/badge/Frames-5.76M-6D7785?style=flat-square)
![Instances](https://img.shields.io/badge/Annotated%20instances-100.8M-6D7785?style=flat-square)
![Size](https://img.shields.io/badge/Size-2.67%20TB-6D7785?style=flat-square)

**WorldGround3D** studies *any-prompt monocular 3D grounding in the wild*: given a single RGB image and a category, a 2D point or box, or a free-form request, find **every intended object—one, many, or none**—and predict its **metric 3D box** on any camera.

This repository is the complete training release behind **WorldGround3D-2B**. It contains **WorldGround3D-1M**, the 1,059,907 VLM-verified referring, reasoning, and zero-target queries produced by the **WorldGround3D Engine**, together with the category and visual-prompt supervision of every source, metric depth, and the exact Stage 1 / Stage 2 training schedules, all in one unified camera-frame format.

## 🎬 Film

<p align="left">
  <video src="https://huggingface.co/datasets/VCLab-PolyU/WorldGround3D-Data/resolve/main/assets/film_en.mp4" poster="https://huggingface.co/datasets/VCLab-PolyU/WorldGround3D-Data/resolve/main/assets/film_en.jpg" controls="controls" width="80%">
    Your browser does not support the video tag.
  </video>
</p>

Real clips from phones, tablets, robots, and cars are grounded in metric 3D by WorldGround3D-2B, then put to work by agents on real footage.

<p align="center">
  <img src="assets/teaser.jpg" alt="WorldGround3D: any prompt in, metric 3D boxes out" width="100%">
</p>

## ✨ Highlights

- **Beyond category names.** 1,011,473 positive queries describe targets by appearance, spatial relations, ordering, functional intent, multi-hop reasoning, and set composition, plus 48,434 explicit **zero-target** queries that teach the model to say *nothing matches*.
- **Complete, verified target sets.** Every positive query is bound to ground-truth instance IDs by an independent Set-of-Mark check, and every negative is re-checked on the raw image, so multi-target answers are complete rather than a single best guess.
- **One format for every camera.** Indoor RGB-D scans, handheld tablets and phones, car rigs, robots, and synthetic renders share one OpenCV camera frame, one cuboid convention, and one reader.
- **Every prompt type.** 25.7M category queries, 62.1M box/point visual prompts, and 1.06M referring/reasoning instructions over 5.76M frames and 100.8M annotated instances.
- **Metric depth included.** Source depth for 2.09M frames, plus LDCM-completed dense depth for 395K frames.

## 🏗️ WorldGround3D Engine

Existing 3D grounding datasets are domain-specific, and 3D detection datasets lack free-form queries. The engine converts the cuboid annotations of 12 public 3D sources into language queries with verified target sets.

<p align="center">
  <img src="assets/data-engine.jpg" alt="Data construction pipeline" width="100%">
</p>

1. **Scheduled query generation.** For positive queries, the VLM sees the image with its annotated categories and instance counts; a scheduler assigns the query type and the target cardinality (single or multiple) to keep the distribution diverse and controllable.
2. **Set-of-Mark target checking.** All candidate cuboids are projected onto the image with instance IDs. An independent VLM call selects the matching IDs, and a query survives only if its IDs are valid, unique, and match the scheduled cardinality; the verified IDs are then bound to ground-truth 3D boxes.
3. **Zero-target synthesis and re-check.** Negative queries are written from the raw image only (absent category or attribute, unmet relation, never-jointly-met combination) and kept only if a separate VLM judge confirms that nothing in the image matches.

## 📊 What's inside

<p align="center">
  <img src="assets/dataset-stats.png" alt="Training-set statistics" width="100%">
</p>

<p align="center"><sub>(a) Training queries per source. (b) Targets per query: 27% of training queries have two targets and 4.6% have none, versus 22% zero-target queries in WorldGround3D-Bench. (c) Query length: 14.6 words on average in training and 13.5 in the benchmark. (d) Depth of target box centers.</sub></p>

### Sources

| Domain | Source | Frames | Instances | Category | Visual prompts | Instructions (zero-target) |
|---|---|---:|---:|---:|---:|---:|
| Indoor scenes & embodied perception | [ARKitScenes](./data/arkitscenes) | 53,314 | 420,097 | 193,689 | 343,370 | 31,260 (18,248) |
| | [CA-1M](./data/ca1m) | 416,363 | 5,019,210 | 2,294,626 | 5,006,056 | 166,116 |
| | [EmbodiedScan / 3RScan](./data/embodiedscan_3rscan) | 228,850 | 11,172,006 | 1,219,673 | 1,558,416 | 51,887 |
| | [EmbodiedScan / ARKitScenes](./data/embodiedscan_arkitscenes) | 537,666 | 14,210,025 | 1,472,062 | 1,959,548 | 75,249 |
| | [EmbodiedScan / Matterport3D](./data/embodiedscan_matterport3d) | 104,275 | 5,840,513 | 531,622 | 873,449 | 51,060 |
| | [SUN RGB-D](./data/sunrgbd) | 5,285 | 40,688 | 20,409 | 40,688 | 43,834 (1,287) |
| Driving & mobile robotics | [3EED](./data/3eed) | 9,046 | 57,272 | 9,975 | 55,237 | 45,684 |
| | [CODa](./data/coda) | 38,874 | 1,904,430 | 202,908 | 619,276 | 68,493 |
| | [KITTI](./data/kitti) | 3,712 | 24,605 | 8,715 | 24,605 | 43,369 (735) |
| | [nuScenes](./data/nuscenes) | 28,130 | 298,703 | 75,291 | 282,284 | 41,609 (5,542) |
| | [Waymo](./data/waymo) | 30,994 | 2,664,393 | 71,539 | 470,315 | 14,160 |
| Object-level & in-the-wild 3D | [Objectron](./data/objectron) | 37,159 | 43,209 | 37,021 | 43,102 | 52,534 (13,153) |
| | [WildDet3D](./data/wilddet3d) | 102,979 | 1,615,347 | 597,858 | 1,615,347 | – |
| Synthetic 3D | [Hypersim](./data/hypersim) | 66,728 | 2,047,249 | 346,249 | 2,047,249 | 58,581 (9,469) |
| | [FoundationPose Synthetic](./data/foundationpose_synthetic) | 423,916 | 7,199,404 | 3,281,254 | 7,199,404 | 316,071 |
| General 2D detection | [Objects365](./data/object365) | 1,742,289 | 25,383,378 | 10,669,230 | 25,383,378 | – |
| | [Open Images V6](./data/openimages_v6) | 1,743,042 | 14,609,309 | 4,423,493 | 14,609,309 | – |
| Counting & dense 2D | [CLOC v1.1 / Count Anything](./data/cloc_v1_1) | 101,552 | 2,455,811 | 128,970 | – | – |
| | [KubriCount](./data/kubricount) | 78,959 | 5,492,765 | 137,743 | – | – |
| | [Open World Dense](./data/open_world_dense) | 7,985 | 342,370 | 8,953 | – | – |
| **Total** | | **5,761,118** | **100,840,784** | **25,731,280** | **62,131,033** | **1,059,907 (48,434)** |

Counts are summed over the splits of each source (ARKitScenes, Hypersim, KITTI, nuScenes, Objectron, and SUN RGB-D have `train` and `val`; WildDet3D has `train_essential`; all others have `train`). The 2D detection and counting sources carry 2D boxes only; Objects365 and Open Images V6 add category supervision to the main recipe, while the counting sources are released but not used by it.

## 🗂️ Repository layout

```text
.
├── README.md
├── PACKAGE.json                  # geometry contract, query views, partition list
├── MANIFEST.jsonl                # path, size, and SHA-256 of every file
├── COMPLETE.json / VALIDATION.json
├── CAMERA_TRAINING_POLICY.json   # Waymo camera visibility and supervision policy
├── verify_download.py            # size (and optional SHA-256) check against MANIFEST.jsonl
├── requirements.txt
├── unified_grounding/            # random-access reader (GroundingDataset)
├── recipes/training/main.json    # Stage 1 multi-source mixture
├── posttrain/                    # Stage 2 rebalanced refinement schedule
│   ├── annotations.json          # 512,000 Stage 2 training samples
│   ├── annotations.json.index.npy # offsets for random access
│   ├── annotations.json.index.json # index metadata and annotation SHA-256
│   ├── setting.env               # Stage 2 launch settings
│   ├── prepare.py                # optional reproduction from the source lists
│   ├── metadata.json
│   ├── replay.jsonl.gz
│   └── target_pairs.csv
├── assets/                       # figures and films of this card
└── data/<source>/<split>/
    ├── grounding.jsonl           # category queries
    ├── visual_grounding.jsonl    # box / point visual prompts
    ├── instructions.jsonl        # referring & reasoning instructions (WorldGround3D-1M)
    ├── media_index.jsonl         # frame -> RGB / depth byte ranges
    ├── annotation_index.jsonl    # frame -> MsgPack annotation byte ranges
    ├── media/ annotations/       # TAR shards
    └── summary.json              # partition counts
```

## 🧭 Annotation format

Each partition contains one or more query views. Open a view with the matching reader `task`:

| File | Reader task | Partitions | Prompt | Target |
|---|---|---:|---|---|
| `grounding.jsonl` | `category` | 26 | Category name or source expression | All matching instances in the frame |
| `visual_grounding.jsonl` | `visual_prompt` | 21 | Image-space box or point | The selected instance |
| `instructions.jsonl` | `instruction` | 20 | Referring expression or instruction | The verified target set, or an empty set for an explicit negative |

A query's `media_row` points to the frame in `media_index.jsonl` and its `annotation_row` to the MsgPack record through `annotation_index.jsonl`; both indices store the TAR member and its byte range. `instance_indices_2d` and `instance_indices_3d` select the targets in that frame's `instances` array. Some instances have only 2D supervision; use the explicit index arrays rather than treating a missing 3D box as a negative.

| Box field | Meaning |
|---|---|
| `bbox2d_tight_xyxy` | Left, top, right, bottom in image pixels |
| `center_cam_m` | Geometric box center in meters; OpenCV camera frame (X right, Y down, Z forward) |
| `dimensions_lwh_m` | Extents along the object's local X, Y, Z axes (length, width, height) in meters |
| `rotation_cam` | Rotation matrix mapping an object-local column vector into the camera frame |

The geometry contract is `local_xyz_lwh`, the same convention used by WorldGround3D-2B and WorldGround3D-Bench. Dimensions are not sorted, the local Z (height) axis is not necessarily gravity-aligned, and no semantic front is implied. Dense depth is an LDCM completion stored next to the source depth; it is supervision, not ground truth.

## 🚀 Quick start

Download one partition with the reader and its dependencies:

```bash
python -m pip install -U huggingface_hub
hf download VCLab-PolyU/WorldGround3D-Data --repo-type dataset --local-dir WorldGround3D-Data \
  --include 'data/kitti/val/**' --include 'unified_grounding/**' --include 'requirements.txt'
cd WorldGround3D-Data
python -m pip install -r requirements.txt
```

Read a category query, print its metric 3D boxes, and draw the ground-truth 2D boxes:

```python
from PIL import Image, ImageDraw
from unified_grounding import GroundingDataset

with GroundingDataset("data/kitti/val", task="category") as dataset:
    sample = dataset.sample(1, decode_rgb=True)
    instances = sample["annotation"]["instances"]
    print(sample["query"]["prompt"]["text"])                  # truck
    for i in sample["instance_indices_3d"]:
        print("center (m)", instances[i]["center_cam_m"])
        print("LWH (m)", instances[i]["dimensions_lwh_m"])

    image = Image.fromarray(sample["rgb"])
    draw = ImageDraw.Draw(image)
    for i in sample["instance_indices_2d"]:
        box = instances[i]["bbox2d_tight_xyxy"]
        if box is not None:
            draw.rectangle(tuple(box), outline="red", width=3)
    image.save("kitti-truck.png")
```

Referring and reasoning instructions, including explicit negatives, use the same reader:

```python
with GroundingDataset("data/kitti/val", task="instruction") as dataset:
    first, last = dataset.sample(0), dataset.sample(len(dataset) - 1)
    print(first["query"]["prompt"]["text"], len(first["instance_indices_3d"]))
    # Which cars are parked along the left side of the street? 3
    print(last["query"]["prompt"]["text"], len(last["instance_indices_3d"]))
    # a cyclist riding down the road 0   <- zero-target query
```

Pass `decode_depth=True` or `decode_depth_dense=True` to `sample` for metric depth, and use `task="visual_prompt"` for box and point prompts.

### Full download

```bash
hf download VCLab-PolyU/WorldGround3D-Data --repo-type dataset --local-dir WorldGround3D-Data
python WorldGround3D-Data/verify_download.py            # add --sha256 to check content hashes
```

## 🧪 Training recipe

- **Stage 1** (`recipes/training/main.json`): one pass over a budgeted mixture of 44 tasks across category, visual-prompt, and instruction views (45.2M rows with per-source repeats), trained at global batch 1,024; the released model ran 44,208 steps.
- **Stage 2** (`posttrain/`): a short rebalanced refinement of **512,000 samples** over 15 3D sources (2D-only sources excluded), run for 2,000 steps at global batch 256 (`LR=2e-6`, `WARMUP_STEPS=100`). Pass the pre-generated `posttrain/annotations.json` directly to `scripts/stage2.sh` in the training repository. The annotation file and both indexes are ready to use after download. The launch settings are in `posttrain/setting.env`.

> To reproduce the annotations and indexes from the source lists, optionally run `python posttrain/prepare.py --output-dir <new-directory>`.

<details>
<summary>Stage 2 per-source breakdown (512,000 samples)</summary>

| Source | Total | Share (%) | Category | Visual prompt | Referring & reasoning |
|:--|--:|--:|--:|--:|--:|
| Hypersim | 173,060 | 33.8 | 90,302 | 81,688 | 1,070 |
| ARKitScenes | 78,835 | 15.4 | 42,276 | 35,989 | 570 |
| Objectron | 77,526 | 15.1 | 39,727 | 36,840 | 959 |
| nuScenes | 73,913 | 14.4 | 36,512 | 36,642 | 759 |
| SUN RGB-D | 41,325 | 8.1 | 23,783 | 16,742 | 800 |
| KITTI | 19,111 | 3.7 | 9,507 | 8,814 | 790 |
| WildDet3D `train_essential` | 12,301 | 2.4 | 7,833 | 4,468 | — |
| EmbodiedScan / 3RScan | 7,309 | 1.4 | 5,435 | 927 | 947 |
| EmbodiedScan / ARKitScenes | 6,830 | 1.3 | 3,280 | 2,178 | 1,372 |
| FoundationPose Synthetic | 6,246 | 1.2 | 3,096 | 364 | 2,786 |
| CA-1M | 4,718 | 0.9 | — | 1,688 | 3,030 |
| CODa | 4,434 | 0.9 | 2,713 | 472 | 1,249 |
| EmbodiedScan / Matterport3D | 3,723 | 0.7 | 2,368 | 424 | 931 |
| Waymo | 1,592 | 0.3 | 956 | 378 | 258 |
| 3EED | 1,077 | 0.2 | 134 | 109 | 834 |
| **Total** | **512,000** | **100.0** | **267,922** | **227,723** | **16,355** |

</details>

## 🏆 Models trained on this data

**[WorldGround3D-2B](https://huggingface.co/VCLab-PolyU/WorldGround3D-2B)** (LoRA-adapted Qwen3.5-2B with a parallel 3D set decoder) is trained on this release:

| Benchmark | Prompt | WorldGround3D-2B | Strongest baseline |
|---|---|---:|---:|
| WorldGround3D-Bench | free-form | **56.31** ODS | 42.06 (WildDet3D-Agent) |
| WorldGround3D-Bench, unseen OOD split | free-form | **52.45** ODS | 40.56 (WildDet3D-Agent) |
| Omni3D | category / GT 2D box | **35.2** / **38.4** AP<sub>3D</sub> | 34.2 / 36.4 (WildDet3D) |
| WildDet3D-Bench | category / GT 2D box | **26.3** / **31.0** AP<sub>cd</sub> | 22.6 / 24.8 (WildDet3D) |
| Argoverse 2, zero-shot | category | **46.5** ODS | 40.3 (WildDet3D) |
| ScanNet, zero-shot | category | **55.2** ODS | 48.9 (WildDet3D) |

Language diversity drives reasoning: in the ablation on 10% of the data, removing WorldGround3D-1M lowers WorldGround3D-Bench ODS from 50.87 to 40.95 (−9.92), while category-level ScanNet transfer is unchanged.

## 🔗 Resources

| | |
|---|---|
| 🌐 Project page | [polyu-vclab.github.io/WorldGround3D-page](https://polyu-vclab.github.io/WorldGround3D-page/) |
| 📄 Paper | [arXiv:2612.11709](https://arxiv.org/abs/2612.11709) |
| 🤗 Model | [VCLab-PolyU/WorldGround3D-2B](https://huggingface.co/VCLab-PolyU/WorldGround3D-2B) |
| 🧪 Benchmark | [VCLab-PolyU/WorldGround3D-Bench](https://huggingface.co/datasets/VCLab-PolyU/WorldGround3D-Bench) |
| 🎮 Online demo | [VCLab-PolyU/WorldGround3D](https://huggingface.co/spaces/VCLab-PolyU/WorldGround3D) |

## ⚖️ Attribution and use

The original source terms apply to the corresponding images and annotations. Check those terms before using or redistributing a partition, including the [Waymo Open Dataset terms](https://waymo.com/open/terms/) for Waymo and the [Matterport3D agreement](https://niessner.github.io/Matterport/) for the Matterport3D portion of EmbodiedScan. Please cite the upstream datasets you use and record the dataset revision. For attribution questions, open a [discussion](https://huggingface.co/datasets/VCLab-PolyU/WorldGround3D-Data/discussions) with the source partition and sample ID.

## 📝 Citation

```bibtex
@article{worldground3d,
  title   = {{WorldGround3D}: Any-Prompt Monocular 3D Grounding in the Wild},
  author  = {Wang, Shihao and Qi, Zhiyuan and Wei, Xinyu and Guo, Yanjun and Wang, Pengfei and Liu, Xuyang and Yu, Zhiding and Zhang, Lei},
  journal = {arXiv preprint arXiv:2612.11709}
}
```

<div align="center"><sub>Visual Computing Lab, The Hong Kong Polytechnic University</sub></div>
