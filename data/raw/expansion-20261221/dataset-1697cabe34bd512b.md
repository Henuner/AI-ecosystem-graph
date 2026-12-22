---
license: bsd-3-clause
task_categories:
  - video-classification
  - image-classification
language:
  - en
tags:
  - video
  - deepfake-detection
  - video-manipulation
  - computer-vision
  - benchmark
  - deepfakes
  - multimodal
  - dataset-benchmarking
  - trustworthy-ai
size_categories:
  - 10K<n<100K
pretty_name: FakePartsBench

configs:
  - config_name: default
    data_files:
      - split: full
        path:
          - metadata.jsonl
          - fake/**/*.mp4
          - real/**/*.mp4
---

<h1 align="center">[NeurIPS'26] FakeParts: A New Family of AI-Generated Video Forgeries</h1>

<p align="center">
  <a href="https://github.com/hi-paris/FakeParts"><img src="https://img.shields.io/badge/Code-hi--paris/FakeParts-blue?logo=github" alt="Code"></a>
  <a href="https://huggingface.co/datasets/hi-paris/FakeParts"><img src="https://img.shields.io/badge/Dataset-hi--paris/FakeParts-yellow?logo=huggingface" alt="Dataset"></a>
  <a href="https://arxiv.org/abs/2508.21052"><img src="https://img.shields.io/badge/arXiv-2508.21052-B31B1B?logo=arxiv" alt="Paper"></a>
  <a href="https://opensource.org/licenses/BSD-3-Clause"><img src="https://img.shields.io/badge/License-BSD--3--Clause-455A64?logo=opensourceinitiative" alt="License"></a>
</p>

<p align="center">
  <a href="https://ziyiliu.top/"><strong>Ziyi Liu</strong></a><sup>1,*</sup> &ensp;·&ensp;
  <strong>Firas Gabetni</strong><sup>3,*</sup> &ensp;·&ensp;
  <strong>Awais Hussain Sani</strong><sup>1,*</sup> &ensp;·&ensp;
  <strong>Xi Wang</strong><sup>2,*</sup> &ensp;·&ensp;
  <strong>Soobash Daiboo</strong><sup>1</sup> &ensp;·&ensp;
  <strong>Gaëtan Brison</strong><sup>1</sup>
  <br/>
  <a href="https://giannifranchi.github.io/"><strong>Gianni Franchi</strong></a><sup>3,†</sup> &ensp;·&ensp;
  <a href="https://vicky.kalogeiton.info/"><strong>Vicky Kalogeiton</strong></a><sup>2,†</sup>
</p>

<p align="center">
  <sup>1</sup>Hi! PARIS, Institut Polytechnique de Paris, Palaiseau, France<br>
  <sup>2</sup>LIX, École Polytechnique, CNRS, Institut Polytechnique de Paris, Palaiseau, France<br>
  <sup>3</sup>U2IS, ENSTA Paris, Institut Polytechnique de Paris, Palaiseau, France<br>
  <sup>*</sup>Equal Contribution. &nbsp; <sup>†</sup>Equal supervision.
</p>

![FakePartsBench video examples](assets/readme/teaser.png)

## 🔍 Overview

**FakePartsBench** is a large-scale benchmark for detecting AI-generated and manipulated videos, comprising **85,115
videos**, including **66,814 fake videos** and **18,301 real videos**.

The benchmark covers two major categories of video forgery:

- **full-video synthesis**, including text-to-video and image-text-conditioned video generation;
- **partial video manipulation**, including face swapping, inpainting, outpainting, interpolation, extrapolation, and
  style transfer.

By bringing diverse generation and manipulation methods into a unified benchmark, FakePartsBench supports systematic
evaluation of video forgery detectors across different tasks, methods, and real-video sources.

<p align="center"><img src="assets/readme/pipeline.png" alt="FakePartsBench generation pipeline: source videos and prompts feed full-video, temporal, style and spatial manipulation methods"></p>
<p align="center">FakePartsBench Generation Pipelines</p>

## 📦 Dataset

| Category            |     Videos | Included methods or sources                                                        |
|---------------------|-----------:|------------------------------------------------------------------------------------|
| Text-to-video       |     16,412 | Allegro, CogVideoX, HunyuanVideo, LTX-Video, Mochi, Open-Sora, Sora, Veo2, Wan 2.1 |
| Image-Text-to-Video |      3,980 | Open-Sora, Wan 2.1                                                                 |
| Style transfer      |      5,266 | AnyV2V, RAVE                                                                       |
| Face swap           |      7,069 | HunyuanPortrait, InsightFace, LivePortrait                                         |
| Inpainting          |     13,577 | DiffuEraser, ProPainter, ROVI                                                      |
| Outpainting         |      7,275 | Akira                                                                              |
| Interpolation       |     10,000 | Framer                                                                             |
| Extrapolation       |      3,235 | Cosmos-Predict2                                                                    |
| Real videos         |     18,301 | TenK Real YouTube, YouTube VOS 2019                                                |
| **Total**           | **85,115** | **25 task–method groups**                                                          |

## 🗂️ Structure

```text
FakePartsBench/
├── metadata.jsonl                 # One row per benchmark video
├── fake/<task>/<method>/*.mp4     # Manipulated and generated videos
├── real/<dataset>/*.mp4           # Unmanipulated real videos grouped by source dataset
├── manifests/<task>__<method>.jsonl
└── assets/                        # Inputs and provenance, not benchmark samples
    ├── frames/                    # Retained source frame sequences
    ├── images/                    # Identity and condition images
    ├── masks/                     # Source annotation maps
    ├── prompts/                   # Prompt files and source records
    ├── provenance/                # Reconstruction and curation records
    ├── readme/                    # Dataset overview figures
    └── videos/                    # Paired source videos and sidecar metadata
```

## 📑 Metadata and provenance

`metadata.jsonl` is the canonical sample index. Each line describes one video with:

- `file_name`: video path relative to the dataset root.
- `sample_id`: stable identifier unique within the dataset.
- `label`: `fake` or `real`.
- `task` and `method`: benchmark category and method/source group.
- `manifest`: corresponding provenance record under `manifests/`.
- `fps`, `duration_seconds`, `frame_count`, `width`, and `height`: measured video properties.
- `real_frames` and `fake_frames`: zero-based, inclusive frame ranges. A contiguous range is stored as `[start, end]`;
  multiple disjoint ranges are stored as `[[start, end], ...]`. An empty list means there are no frames with that label.
  Cosmos-Predict2 has a real conditioning prefix and a generated suffix. Framer clips contain real context frames at
  both ends and 14 generated interpolation frames in the middle.

The machine-readable dataset schema and Responsible AI metadata are provided in [`croissant.json`](croissant.json).
The Croissant file describes the metadata index, video file sets, and per-method provenance manifests.

Prompts are stored under `assets/prompts/by_source/`; original prompt tables and related source records are kept under
`assets/prompts/source_records/`. Shared prompts may be referenced by multiple samples. Image, video, frame, and mask
inputs are organised by media type under `assets/`.

## 🚀 Access the dataset

<p align="center">
  <a href="https://huggingface.co/datasets/hi-paris/FakeParts"><strong>🔎 Explore the dataset viewer</strong></a>
  &ensp;·&ensp;
  <a href="https://huggingface.co/datasets/hi-paris/FakeParts/tree/main"><strong>📁 Browse files</strong></a>
</p>

Install the small set of packages used by the examples:

```bash
pip install datasets huggingface_hub opencv-python
```

### Preview metadata

Download the index and inspect a few rows without downloading video files:

```python
import json
from huggingface_hub import hf_hub_download

metadata_path = hf_hub_download(
    repo_id="hi-paris/FakeParts",
    filename="metadata.jsonl",
    repo_type="dataset",
)

with open(metadata_path, encoding="utf-8") as metadata_file:
    for _, line in zip(range(5), metadata_file):
        row = json.loads(line)
        print({
            "sample_id": row["sample_id"],
            "file_name": row["file_name"],
            "label": row["label"],
            "task": row["task"],
            "method": row["method"],
            "fps": row["fps"],
            "duration_seconds": row["duration_seconds"],
            "frame_count": row["frame_count"],
            "width": row["width"],
            "height": row["height"],
            "real_frames": row["real_frames"],
            "fake_frames": row["fake_frames"],
        })
```

### Stream sample rows and retrieve videos on demand

`streaming=True` iterates over dataset rows without materializing the whole split. Each `file_name` is a path relative
to the dataset repository root. Retrieve only the videos you plan to use:

```python
from datasets import load_dataset
from huggingface_hub import hf_hub_download

samples = load_dataset("hi-paris/FakeParts", split="full", streaming=True)

for row in samples:
    print(row["sample_id"], row["label"], row["fps"], row["file_name"])

    # Download this video's file into the Hugging Face cache when needed.
    video_path = hf_hub_download(
        repo_id="hi-paris/FakeParts",
        filename=row["file_name"],
        repo_type="dataset",
    )
    # Process video_path here, then continue to the next row.
    break  # Remove this line to iterate through the full split.
```

`hf_hub_download` keeps downloaded files in the local Hugging Face cache and reuses them on later calls. Processing the
full split can therefore use substantial bandwidth and cache space.

### Dynamically extract labelled frames

Frame images are not stored as separate files. The inclusive frame ranges in each row let you decode a video
sequentially and emit frames with their real/fake tag. The generator below yields one frame at a time, so callers can
process frames without keeping a whole video in memory:

```python
import cv2
from datasets import load_dataset
from huggingface_hub import hf_hub_download


def contains_frame(frame_range, frame_index):
    if len(frame_range) == 2 and all(isinstance(value, int) for value in frame_range):
        ranges = [frame_range]
    else:
        ranges = frame_range
    return any(start <= frame_index <= end for start, end in ranges)


def iter_labeled_frames(row):
    video_path = hf_hub_download(
        repo_id="hi-paris/FakeParts",
        filename=row["file_name"],
        repo_type="dataset",
    )
    capture = cv2.VideoCapture(video_path)
    if not capture.isOpened():
        raise RuntimeError(f"Could not open video: {row['file_name']}")

    try:
        frame_index = 0
        while True:
            ok, frame_bgr = capture.read()
            if not ok:
                break

            if contains_frame(row["real_frames"], frame_index):
                yield frame_index, "real", frame_bgr
            if contains_frame(row["fake_frames"], frame_index):
                yield frame_index, "fake", frame_bgr
            frame_index += 1
    finally:
        capture.release()


def process_frame(sample_id, frame_index, frame_label, frame_rgb):
    # Replace this body with your model, writer, or online aggregation step.
    pass


samples = load_dataset("hi-paris/FakeParts", split="full", streaming=True)
for row in samples:
    for frame_index, frame_label, frame_bgr in iter_labeled_frames(row):
        # OpenCV returns BGR pixels. Convert to RGB if your pipeline expects RGB.
        frame_rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
        process_frame(row["sample_id"], frame_index, frame_label, frame_rgb)
    break  # Remove this line to process every video.
```

The ranges use zero-based decoded frame indices with both endpoints included. Cosmos-Predict2 marks frames `[0, 39]` as
real conditioning frames and frames `[40, frame_count - 1]` as generated. Other fake videos mark the full video as fake;
real videos mark the full video as real. The example expects a `process_frame(...)` function supplied by your
application.

The `full` split is built from `metadata.jsonl`, `fake/**/*.mp4`, and the two real-video directories. Reference-only media under `assets/` is not part of that split. Video decoding support depends on the reader and codecs available in
the local environment.

## ⚖️ Data and licence notes

The dataset metadata, manifests, and original materials authored for FakePartsBench are released under the **BSD
3-Clause Licence**. The videos and other third-party media come from multiple source datasets and generation pipelines;
their original licences, copyright, consent, and platform terms may differ and are not replaced or broadened by this
repository licence. Please consult the source information in each manifest and comply with applicable terms when
accessing or reusing those materials.

## 📝 Citation

If you use FakePartsBench, please cite the accompanying paper:

```bibtex
@inproceedings{liu2026fakeparts,
    title = {FakeParts: A New Family of {AI}-Generated Video Forgeries},
    author = {Liu, Ziyi and Gabetni, Firas and Sani, Awais Hussain and Wang, Xi and Daiboo, Soobash and Brison, Gaetan and Franchi, Gianni and Kalogeiton, Vicky},
    booktitle = {The Fortieth Annual Conference on Neural Information Processing Systems Evaluations and Datasets Track},
    year = {2026},
    url = {https://arxiv.org/abs/2508.21052}
}
```

## 💡 Acknowledgements

This work was conducted at Hi! PARIS, Institut Polytechnique de Paris, LIX (École Polytechnique), and U2IS (ENSTA Paris). 

We thank the authors and teams behind Sora, Veo2, Allegro, Framer, RAVE, InsightFace, DiffuEraser, ProPainter, AKiRa, as well as the maintainers of DAVIS, YouTube-VOS, MOSE, LVD-2M, and Animal Kingdom.

A special thanks to the DeepMind team working on Veo2 and Veo3 for granting us early API access.

For questions about the dataset, please use
the [FakeParts project issue tracker](https://github.com/hi-paris/FakeParts/issues).
