---
license: cc-by-nc-4.0
pretty_name: "EHLE: Ego Hands' Last Exam"
language:
- en
size_categories:
- 1K<n<10K
task_categories:
- object-detection
- keypoint-detection
tags:
- egocentric
- hand-detection
- hand-pose
- stereo
- benchmark
- physical-ai
configs:
- config_name: clips
  default: true
  data_files:
  - split: test
    path: metadata/clips.parquet
---

# EHLE: Ego Hands' Last Exam

**Full-frame egocentric hand detection, ownership and temporal consistency under hard conditions.**

3,600 five-second stereo clips from head-mounted cameras, chosen around 13 hard conditions, with human-reviewed boxes for
every hand: the wearer's left and right hands and other people's hands, plus hand-like look-alikes on the look-alike clips.

🌐 [Website](https://ropedia.github.io/EHLE) · 💻 [Code and evaluation (GitHub)](https://github.com/Ropedia/EHLE) · 📄 Paper (coming soon)

| | |
|---|---|
| **3,600** | stereo clips (5.0 hours), 1,078 recording sessions on 301 recording devices |
| **363,600** | reviewed frames per view |
| **538,042** | wearer hand boxes (left view), each with side, visibility and a track id |
| **59,987** | other people's hand boxes (left view) |
| **527,190** | wearer hand-frames with 2D keypoints (left view, 21 joints); 77,389 corrected or confirmed by a reviewer (`kp_status`) |
| **13** | hard conditions, plus clean and random reference sets |

## What it tests

Systems get the full frame and calibration, never a reference box. They are scored on whether they

- find the wearer's hands (wearer AP50 and recall), including hands that are partly hidden, small, cut by the image border or
  in poor light;
- report no hands where there are none, and do not fire on look-alikes;
- tell the wearer's hands from other people's (owner accuracy);
- give the right side, and keep it and the hand over time (side flips, dropouts, identity switches) and across the two views.

## Quick start

Browse the clip table with 🤗 Datasets:

```python
from datasets import load_dataset
clips = load_dataset("ropedia-ai/EHLE", "clips", split="test")
print(clips[0]["clip_id"], clips[0]["conditions"])
```

Labels and calibration only (small), or one clip with its videos:

```bash
hf download ropedia-ai/EHLE --repo-type dataset \
    --include "metadata/*" "clips/*/labels.json" "clips/*/calib.json" "clips/*/frames.csv" --local-dir ehle
hf download ropedia-ai/EHLE --repo-type dataset --include "clips/0766e45a/*" --local-dir ehle
```

Score a run (format: [docs/predictions.md](https://github.com/Ropedia/EHLE/blob/main/docs/predictions.md)):

```bash
pip install git+https://github.com/Ropedia/EHLE
python -m ehle.evaluate --data ehle --pred my_run
```

## Sources

| Source | Clips | Sessions | Image size | fps | Frames per clip |
|---|---:|---:|---|---:|---:|
| [Xperience-10M](https://huggingface.co/datasets/ropedia-ai/xperience-10m) | 1,507 | 79 | 512 x 512 | 20 | 101 |
| Ropedia recordings | 2,093 | 999 | 1920 x 1088 (2,025), 1600 x 1300 (40), 1920 x 1200 (28) | 30 | 151 |

All clips are native rectified stereo with calibration. 101 frames per clip were reviewed: every frame of Xperience-10M clips
and two of every three frames of Ropedia clips (boxes on the other frames are interpolated and not scored).

## Hard conditions

| Group | Condition | Clips | Sessions |
|---|---|---:|---:|
| Presence and ownership | No hands | 221 | 117 |
| | One wearer hand | 347 | 173 |
| | Bystander | 751 | 164 |
| | Hand-like distractors | 210 | 168 |
| Interaction and visibility | Crossing | 295 | 236 |
| | Hand-hand overlap | 333 | 173 |
| | Hand-object occlusion | 782 | 558 |
| | Frame boundary (cut by the border 475, enters or leaves 1,077) | 1,328 | 625 |
| | Small hands | per box | |
| Appearance and motion | Gloves | 202 | 102 |
| | Low image quality (low light 184, overexposed 147, low resolution 30) | 346 | 229 |
| | Walking | 404 | 276 |
| | Fast head motion / blur (fast head motion 198, motion blur 18) | 203 | 131 |
| Reference sets | Clean | 131 | 131 |
| | Random | 91 | 44 |

Conditions are reviewer-confirmed and overlap; definitions are in
[docs/conditions.md](https://github.com/Ropedia/EHLE/blob/main/docs/conditions.md).

## Repository layout

```
metadata/
  clips.parquet, clips.jsonl    one row per clip: source, format, hashed session, conditions, sublabels, windows
clips/<clip_id>/
  left.mp4, right.mp4           native rectified stereo (H.264)
  calib.json                    pinhole intrinsics, baseline, T_right_from_left
  frames.csv                    frame index -> capture time
  labels.json                   reference boxes per reviewed frame: wearer L / R, other people (O), not a hand (X, look-alike
                                clips), ignore regions; 21-joint 2D keypoints on wearer hands with kp_status (format: docs/data.md)
baselines/
  <system>.zip                  predictions of the published systems, in the benchmark's prediction format
```

## Annotation

Boxes were labelled in several review rounds by trained reviewers: candidate boxes were checked, corrected, completed and given
an owner, a side and a visibility flag; disagreements were settled by a third reviewer. Boxes are amodal whole-hand boxes,
clipped to the scored image area (`scoring_frame` in `labels.json`: the whole frame for Xperience-10M clips, the central
region shown to reviewers for Ropedia clips). Boxes reviewers could not settle are ignore regions. Other people's hands are labelled where they were proposed and
confirmed, so all-hand results are secondary to wearer results. Only left-view boxes were adjudicated; left-view results are
primary.

## Use

This is a single test set with no training or development split. Do not train or tune on it. Report results with the scorer in
the GitHub repository and state the views, temporal context and operating point used.

## Privacy

Clips were recorded in homes, workplaces and public places. Faces of people other than the camera wearer are pixelated. If you
find personal information that should not be here, please open a discussion on this repository and we will remove it.

## License

[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) for research and other non-commercial use with attribution.
Clips from Xperience-10M also follow the Xperience-10M terms. The evaluation code is Apache-2.0.

## Citation

```bibtex
@misc{ropedia2026ehle,
  title  = {Ego Hands' Last Exam},
  author = {{Ropedia Algorithm Team}},
  year   = {2026},
  url    = {https://github.com/Ropedia/EHLE}
}
```
