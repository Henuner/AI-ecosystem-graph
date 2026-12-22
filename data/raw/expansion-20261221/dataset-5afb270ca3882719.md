---
license: cc-by-nc-4.0
pretty_name: MMH — Psychology-Inspired Multimodal Mental Health Dataset
task_categories:
  - audio-classification
  - video-classification
  - text-classification
language:
  - en
  - zh
tags:
  - mental-health
  - multimodal
  - differential-diagnosis
  - depression
  - anxiety
  - schizophrenia
  - audio
  - video
  - text
  - mfcc
  - openface
  - bert
size_categories:
  - 10K<n<100K
---

# Dataset Card for MMH

## Dataset Description

**MMH** (*Psychology-Inspired Multimodal Mental Health Dataset*) is a large-scale
multimodal dataset for **differential mental disorder detection** — telling
several disorders apart, rather than detecting a single one. Audio, video and text
are recorded from every participant under a five-task elicitation paradigm
designed from findings in experimental psychology, and all diagnostic labels are
clinically verified by licensed psychiatrists.

* **Paper:** *Differential Mental Disorder Detection with Psychology-Inspired
  Multimodal Stimuli* (ACM MM 2026) — [arXiv:2604.02798](https://arxiv.org/abs/2604.02798)
* **Code (training / evaluation):** <https://github.com/zhouzyhfut/MMH>
* **Published content:** extracted per-modality features only. No raw audio or
  video, and no personally identifying information, is contained in this
  repository.

### Supported tasks

| Task | Modalities | Description |
|---|---|---|
| Differential disorder classification | audio + video + text | 4-way classification (MD / SC / ANX / HC) |
| Cross-modal retrieval / alignment | video + text | Video features are aligned with MLLM-generated descriptions |

## Labels

| Label | Class |
|---|---|
| **0** | **MD** |
| **1** | **SC** |
| **2** | **ANX** |
| **3** | **HC** |

The label is the last field of every line in the stage-2 (`data/`) list files, and
is also the name of the top-level folder (`data/0/…` is MD, etc.).

## Dataset Structure

### Repository layout

```
data/                                     # features for training the classifier
├── trainpath/
│   ├── trainaudiopath.txt                # /0/07011970/combined_mfcc.npy 0
│   ├── traintextpath.txt                 # /0/07011970/07011970.npy 0
│   └── trainvideopath.txt                # /0/07011970/video.csv 0
├── valpath/                              # same layout, files prefixed val*
├── testpath/                             # same layout, files prefixed test*
└── {0,1,2,3}/<subject_id>/
    ├── combined_mfcc.npy                 # audio features  (13-d MFCC)
    ├── <subject_id>.npy                  # text features   (768-d BERT-base-Chinese)
    └── video.csv                         # video features  (714-d OpenFace)

pretraindata/                             # features for prompt-guided pretraining
├── pretrainpath/
│   ├── trainvideo.txt                    # /0/07011970/video_feature/video_01/video_01.csv
│   └── traintext.txt                     # /0/07011970/video_feature/video_01/video_01.txt
└── {0,1,2,3}/<subject_id>/video_feature/<clip_id>/
    ├── <clip_id>.csv                     # OpenFace frame-level features
    └── <clip_id>.txt                     # MLLM-generated clip description (CLIP text)
```

### Data splits

The split is subject-wise, and the class distribution is kept identical across
the three splits (matching the paper).

| Split | Samples | List files |
|---|---:|---|
| train | 557 | `data/trainpath/` |
| val | 185 | `data/valpath/` |
| test | 186 | `data/testpath/` |
| **total** | **928** |`data/`|






