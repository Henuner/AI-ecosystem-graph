---
license: agpl-3.0
library_name: ultralytics
pipeline_tag: object-detection
base_model: Ultralytics/YOLO11
base_model_relation: finetune
tags:
  - object-detection
  - image-classification
  - yolo
  - yolo11
  - ultralytics
  - road-signs
  - traffic-signs
  - uk-tsrgd
  - dashcam
  - tensorrt
  - jetson
model-index:
  - name: uk-traffic-signs-yolo11
    results:
      - task:
          type: object-detection
        dataset:
          name: UK front-dashcam 8-group sign test (742 frames, 1,406 boxes, machine-labelled, not published)
          type: road-sign-multi8-test-v1
          split: test
        metrics:
          - {type: map_50, value: 0.855, name: "multi8-v4-s mAP50"}
          - {type: map_50_95, value: 0.662, name: "multi8-v4-s mAP50-95"}
          - {type: precision, value: 0.834, name: "multi8-v4-s precision"}
          - {type: recall, value: 0.835, name: "multi8-v4-s recall"}
          - {type: map_50, value: 0.853, name: "multi8-v4-m mAP50"}
          - {type: map_50_95, value: 0.681, name: "multi8-v4-m mAP50-95"}
          - {type: map_50, value: 0.822, name: "multi8-v3-n mAP50"}
          - {type: map_50_95, value: 0.634, name: "multi8-v3-n mAP50-95"}
      - task:
          type: image-classification
        dataset:
          name: UK front-dashcam sign crops (532 signs + 150 non-signs, machine-labelled, not published)
          type: road-sign-tv
          split: test
        metrics:
          - {type: accuracy, value: 0.8891, name: "cls-tsrgd54-v9-reviewed top-1 after roll-up to 23 parent classes (7% answered other)"}
---

# UK road sign detector and classifier (TSRGD)

Finds and names UK road signs in front-dashcam video. A detector finds signs
by shape and colour; a small classifier then names each one, out of 54 UK
TSRGD (Traffic Signs Regulations and General Directions) classes: speed
limits, give way, no entry, weight limits, warning triangles, blue arrows and
the rest. Both are YOLO11 models, small enough to run faster than the camera
on a Jetson Orin.

![50 of the 54 sign classes, cut from the dashcam footage](sign-gallery.jpg)

Everything was trained on footage from one car (Tesla HW3 front camera,
1280×960 at 36 fps) on UK roads. This repository holds the weights and the
measurements. The training data and the code that built it are not published.

## Which files to use

| File | Use it for | Parameters | Size |
|---|---|---:|---:|
| `multi8-v4-s.pt` | Detector, 8 sign groups, YOLO11s. **The default.** | 9.4M | 19 MB |
| `multi8-v4-m.pt` | Same detector, YOLO11m. Highest scores on most tests, at about 70% of the speed. | 20.1M | 41 MB |
| `multi8-v3-n.pt` | Same detector, YOLO11n. For an Orin Nano, or wherever speed matters most. | 2.6M | 6 MB |
| `cls-tsrgd54-v9-reviewed.pt` | Classifier, 54 classes, YOLO11n-cls on 96×96 crops. Use it with any of the detectors. Answers `other` when it cannot tell. | 1.6M | 3 MB |

ONNX exports of these four are included (`*-960x1280.onnx` for the detectors,
`*-96.onnx` for the classifier; opset 17, fixed input size, batch 1), for
building TensorRT engines. `sha256sums.txt` lists every file.

Other detectors, for comparison:

| File | What it is |
|---|---|
| `multi8-v4-l.pt`, `multi8-v4-n.pt` | The largest (YOLO11l, 25.3M) and smallest (YOLO11n) detectors from the same training set as the default. |
| `multi8-v3-m.pt`, `multi8-v3-s.pt` | The previous training set, with fewer night frames and almost no empty frames. `v3-m` found the most signs after dark, by a margin too small to call. |
| `multi8-v2-m.pt`, `multi8-v2-l.pt` | Trained on daylight footage only. Clearly weaker after dark. |

## Quick start

```bash
pip install ultralytics opencv-python
```

```python
import cv2
from ultralytics import YOLO

det = YOLO("multi8-v4-s.pt")
cls = YOLO("cls-tsrgd54-v9-reviewed.pt")

img = cv2.imread("frame.jpg")
res = det.predict(img, imgsz=1280, conf=0.35, verbose=False)[0]

for box in res.boxes:
    x0, y0, x1, y1 = [int(round(v)) for v in box.xyxy[0].tolist()]
    group = det.names[int(box.cls[0])]
    if group in ("direction_info", "sign_back"):
        continue  # these two groups are detected but not classified
    w, h = x1 - x0, y1 - y0
    # The classifier was trained on the sign face only. A tall box is a sign
    # with a plate under it, so keep its top square.
    y1_face = min(img.shape[0], y0 + w) if (w > 0 and h > 1.25 * w) else y1
    pad = int(round(0.15 * max(w, y1_face - y0)))
    crop = img[max(0, y0 - pad):min(img.shape[0], y1_face + pad),
               max(0, x0 - pad):min(img.shape[1], x1 + pad)]
    if crop.size == 0:
        continue
    pred = cls.predict(crop, imgsz=96, verbose=False)[0]
    print(group, "->", cls.names[int(pred.probs.top1)], f"{float(pred.probs.top1conf):.0%}")
```

Four things make the results better in practice:

- **Treat `other` as "no answer yet".** The classifier is trained to say
  `other` for things that are not signs, signs outside its 54 classes, and
  crops too small or blurred to read. On a distant sign it will often say
  `other` first and name the sign a few frames later.

- **Restrict the classifier to the detected group.** Take the best class
  among those that belong to the group (lists below), plus `other`. The two
  red-circle groups share one set, so a distant weight limit detected as a
  speed limit can still be read correctly.
- **On video, combine answers over time.** Track each sign and combine the
  classifier's answers over the frames it appears in, rather than trusting one
  frame.
- **Direction boards carry place names.** The detector boxes them as
  `direction_info`, so they are easy to blur if you publish footage.

## Classes

### Detector: 8 sign groups

| id | name | what it covers |
|---:|---|---|
| 0 | `speed_limit` | Red-ring speed limits, 20 to 70 mph, including LED gantry signs |
| 1 | `national_speed_limit` | White circle with a black diagonal bar (diagram 671) |
| 2 | `red_circle_other` | Other red circles: no entry, no turns, weight, width and height limits, clearway, no footway parking |
| 3 | `red_triangle` | Warning triangles, and sharp-deviation chevrons (515) |
| 4 | `blue_circle` | Blue mandatory circles: keep left or right, arrows, mini-roundabout, cycle and bus signs |
| 5 | `give_way_stop` | Give way (602) and stop (601.1) |
| 6 | `direction_info` | Rectangular direction, gantry and information boards |
| 7 | `sign_back` | The back of a sign |

### Classifier: 54 classes

- **Speed limits (6):** `speed_20`, `speed_30`, `speed_40`, `speed_50`, `speed_60`, `speed_70`
- **National speed limit (1):** `national_speed_limit`
- **Give way and stop (2):** `give_way`, `stop`
- **Blue circles (11):** `ahead_only`, `bus_cycle_lane`, `cycles_only`, `keep_left`, `keep_right`, `mini_roundabout`, `pass_either_side`, `segregated_cycle_ped`, `shared_cycle_ped`, `turn_left`, `turn_right`
- **Red circles (10):** `clearway_no_stopping`, `give_priority_oncoming`, `no_entry`, `no_left_turn`, `no_pavement_parking`, `no_right_turn`, `no_u_turn`, `prohibitory_other`, `weight_limit_7_5t`, `width_height_limit`
- **Warning triangles and chevron (23):** `warning_animals`, `warning_bend_left`, `warning_bend_right`, `warning_chevron`, `warning_children`, `warning_crossroads`, `warning_cyclists`, `warning_double_bend`, `warning_elderly`, `warning_hump`, `warning_low_bridge`, `warning_merge`, `warning_narrows`, `warning_other_danger`, `warning_pedestrians`, `warning_roadworks`, `warning_roundabout`, `warning_side_road`, `warning_signals`, `warning_slippery`, `warning_steep_hill`, `warning_two_way`, `warning_zebra`
- **Not one of the above (1):** `other`

## Results

### How to read these numbers

- **The test roads were never trained on.** The driven area is cut into 500 m
  squares, each assigned to train, validation or test, and no frame from a
  validation or test square is in any training set. The detection and
  classification tests below use the validation and test squares together.
- **Only the speed-limit test was checked by a person** (161 signs). The other
  test sets are machine-labelled: boxes proposed automatically, and kept as
  labels only where two independent vision models agreed on the sign. Boxes
  they disagreed on are painted out of the test images, and signs that were
  never proposed are not counted. Those scores therefore measure agreement
  with two vision models on signs both could read. On all real signs, recall
  will be lower: on the hand-checked set, a person added about 6% more speed
  signs than had been proposed.
- **The labels have errors.** A review of 37 test crops that one classifier
  got "wrong" found that 13 were label mistakes.
- **Small differences are ties.** Each model is one training run. When an
  earlier speed-limit detector was retrained with only the random seed
  changed, signs found moved by 2 to 6 of 161, precision by 0.02 to 0.07 and
  mAP50-95 by up to 0.025.
- **The tests also guided development.** Model versions were chosen partly on
  these scores, so they are somewhat optimistic.
- **The detection, speed-limit, classification and night figures were
  re-computed from the files in this repository** (detectors on 29 November
  2026, the classifier on 30 November 2026).

### Detection

8-group test: 742 frames, 1,406 boxes. 6-group test: the same roads without
direction boards and sign backs, 338 frames, 503 signs. Input size 1280;
precision and recall at the default operating point of Ultralytics `val`.

| Model | Precision | Recall | mAP50 | mAP50-95 | 6-group test: mAP50 / mAP50-95 |
|---|---:|---:|---:|---:|---:|
| `multi8-v4-s` | 0.834 | 0.835 | 0.855 | 0.662 | 0.890 / 0.667 |
| `multi8-v4-m` | 0.897 | 0.791 | 0.853 | 0.681 | 0.887 / 0.689 |
| `multi8-v3-n` | 0.842 | 0.765 | 0.822 | 0.634 | 0.858 / 0.645 |
| `multi8-v4-l` | 0.856 | 0.777 | 0.847 | 0.672 | 0.878 / 0.672 |
| `multi8-v4-n` | 0.849 | 0.726 | 0.805 | 0.627 | 0.843 / 0.642 |
| `multi8-v3-m` | 0.857 | 0.803 | 0.846 | 0.667 | 0.879 / 0.675 |
| `multi8-v3-s` | 0.886 | 0.767 | 0.838 | 0.656 | 0.880 / 0.669 |
| `multi8-v2-m` | 0.881 | 0.775 | 0.837 | 0.663 | 0.861 / 0.660 |
| `multi8-v2-l` | 0.893 | 0.743 | 0.816 | 0.655 | 0.832 / 0.647 |

The step from `n` to `s` is real. Among the `s`, `m` and `l` models of `v3`
and `v4` the spread (mAP50 0.838 to 0.855, mAP50-95 0.656 to 0.681) is about
what a change of seed alone produces. `multi8-v4-m` has the highest mAP50-95 on both tests;
read that as a lean, not a ranking.

By group, across the nine detectors, AP50 is lowest for sign backs (0.64 to
0.73), then warning triangles (0.77 to 0.81) and other red circles (0.74 to
0.81), and highest for speed limits (0.89 to 0.96). `national_speed_limit`
and `give_way_stop` have only 10 and 12 test signs, so their scores move a
lot between runs.

### Speed limits: the hand-checked test

161 readable speed-limit and national-speed-limit signs on 170 frames, 39 of
which have no such sign. Detector confidence 0.40.

| Model | Signs found (of 161) | Precision | Frames with a false alarm (of 39) |
|---|---:|---:|---:|
| `multi8-v4-s` | 148 (92%) | 0.925 | 3 |
| `multi8-v4-m` | 154 (96%) | 0.945 | 3 |
| `multi8-v3-n` | 143 (89%) | 0.911 | 5 |
| `multi8-v4-l` | 149 (93%) | 0.909 | 5 |
| `multi8-v4-n` | 143 (89%) | 0.894 | 4 |
| `multi8-v3-m` | 145 (90%) | 0.918 | 2 |
| `multi8-v3-s` | 147 (91%) | 0.902 | 6 |
| `multi8-v2-m` | 146 (91%) | 0.948 | 3 |
| `multi8-v2-l` | 148 (92%) | 0.949 | 1 |

With 161 signs each recall figure is uncertain by about ±4 points (154 of 161
is 91% to 98% at 95% confidence). `multi8-v4-m` found every sign that
`multi8-v4-s` found and six more, which is the best result here but still the
size of a seed change. Six signs were missed by all nine detectors. The
false-alarm counts, 1 to 6 frames of 39, are too small to rank the models.

### Classification

Test: 532 sign crops and 150 non-sign crops, 96×96. The test labels use 23
broader classes, so a 54-class answer counts as correct when it falls in the
right one of those 23. **There is no held-out test of all 54 classes yet.**

Each sign crop is either named correctly, answered `other` (no name given),
or given a wrong name. Restricted to the detected group; allowing any class
gives the same counts.

| | This version | Previous (`v8-relabel`) |
|---|---:|---:|
| Signs named correctly | 473 of 532 (88.9%) | 486 (91.4%) |
| Signs answered `other` | 39 (7.3%) | 14 (2.6%) |
| Signs given a wrong name | 20 (3.8%) | 32 (6.0%) |
| Non-signs rejected as `other` | 146 of 150 (97%) | 136 (91%) |

With 532 crops the uncertainty is about ±2 points; a second training run of
this version gave 472, 38 and 22. By group, the share named correctly is
highest for speed limits (95% of 162) and lowest for warning triangles (84%
of 143) and give way and stop (12 of 15). On its own validation crops the classifier scores 95.0% on the exact
class (663 of 698); those crops come from roads it also trained on, and some
are blurred crops that this version is trained to call `other`.

**What changed in this version.** The camera gives very poor crops of distant
signs, and earlier versions answered with a sign name anyway: after voting,
the previous one gave a name to 13 of 33 hand-labelled non-signs in held-out
squares. Three changes:

- The owner sorted 1,525 crops by hand, taken from tracks where two earlier
  versions disagreed. More than half of those judged were not a sign of any
  class. The 973 from training roads went into training, 614 of them as
  `other`.
- 594 training crops that two vision models both called unreadable were left
  out, so the classifier is no longer taught to guess at them.
- The weights are from the last training epoch, because the validation crops
  still carry class names on unreadable crops.

What matters on video is the name a track gets after combining frames. The
tracking and voting were replayed on recordings that pass through held-out
test squares; only tracks whose own position is in such a square are counted:

| Tracks in held-out test squares | This version | Previous |
|---|---:|---:|
| Hand-labelled real signs (66): right / no name / wrong | 40 / 20 / 6 | 32 / 20 / 14 |
| Hand-labelled non-signs (33): given a name | 0 | 13 |
| Signs two vision models agree on (520): right / no name / wrong | 506 / 3 / 11 | 504 / 3 / 13 |

Read these with care. The sets are small. The hand-labelled tracks are hard
cases chosen because earlier versions disagreed on them, so they flatter this
version, and this training variant was picked after looking at crops of some
of the same tracks. On signs the two vision models agree on, the two versions
are level. A sign that is named is named, on average, 0.2 s later than before.

### Night and twilight

There are no hand labels after dark. Instead, a sign found confidently in
daylight becomes a landmark, and the test is whether the detector finds it
again from the same spot (within 15 m and 35° of heading) on a pass after
dark. The landmarks are on validation and test squares: 170 at night, 138 at
twilight.

Two cautions. The landmarks are signs a detector already finds easily by day,
so this is recall on the easier signs. And a position mismatch between the
two passes counts as a miss.

Landmarks found again at detector confidence 0.20, and found and named with
the exact daylight class by `cls-tsrgd54-v9-reviewed`:

| Detector | Night: found (of 170) | Night: found and named | Twilight: found (of 138) | Twilight: found and named |
|---|---:|---:|---:|---:|
| `multi8-v4-s` | 144 (85%) | 115 (68%) | 132 (96%) | 102 (74%) |
| `multi8-v4-m` | 146 (86%) | 114 (67%) | 131 (95%) | 104 (75%) |
| `multi8-v3-n` | 144 (85%) | 112 (66%) | 132 (96%) | 100 (72%) |
| `multi8-v4-l` | 145 (85%) | 118 (69%) | 133 (96%) | 103 (75%) |
| `multi8-v4-n` | 148 (87%) | 117 (69%) | 134 (97%) | 102 (74%) |
| `multi8-v3-m` | 149 (88%) | 124 (73%) | 133 (96%) | 101 (73%) |
| `multi8-v3-s` | 146 (86%) | 117 (69%) | 133 (96%) | 101 (73%) |
| `multi8-v2-m` (daylight only) | 139 (82%) | 115 (68%) | 127 (92%) | 96 (70%) |
| `multi8-v2-l` (daylight only) | 139 (82%) | 115 (68%) | 123 (89%) | 93 (67%) |

Training on night and twilight frames (`v3`, `v4`) finds 5 to 10 more of the
170 night landmarks than daylight-only training, and the gain is largest on
unlit blue bollards (16 to 21 of 24, against 12 or 13). It did not improve
how often the sign is then named correctly: that stays near two in three at
night. The seven night-trained detectors cannot be told apart on this test.
Of the night landmarks found, this classifier answers `other` on 5 to 17 and
gives a name other than the daylight one on 15 to 23, depending on the
detector; the previous classifier did so on 23 to 34.
**False alarms after dark have not been measured.**

### How far ahead

On tracks of one physical sign through a clip, with distance estimated from
the car's own motion. These tracks are from clips held out of training but
**not** from the held-out squares, so the same signs may have been seen in
training on another day. Treat these as optimistic. Detector confidence 0.25;
a "lock" is a confident, stable answer over several frames. Measured with
this version's classifier; 12 of the 53 speed-limit clips also gave crops to
its training.

| Detector | Speed-limit tracks detected (of 76) | Median distance | Read correctly | Median distance | Locked | Locked on a wrong value |
|---|---:|---:|---:|---:|---:|---:|
| `multi8-v4-s` | 61 | 47 m | 50 | 42 m | 18 | 0 |
| `multi8-v4-m` | 64 | 47 m | 51 | 42 m | 19 | 0 |
| `multi8-v3-n` | 60 | 44 m | 50 | 41 m | 17 | 0 |

With 17 to 19 locks and no errors, the true error rate among locks could
still be as high as about 17%. Of 15 tracks of other signs, 12 were detected
and 9 read correctly, at a median of 34 to 36 m. The first published
classifier read 49 to 52 of the 76 and locked 18 to 21, so this test does not
separate the versions.

### Speed on Jetson

TensorRT FP16, batch 1, detector input 960×1280 (the camera's 4:3 shape, so
no padding). "Engine" is `trtexec` throughput. "Full loop" is detector,
tracker and classifier in Python on one 2,137-frame clip; it leaves out video
decoding, drawing and encoding, so a complete application will be slower.

| Model | AGX Orin 64 GB: engine | AGX Orin: full loop | Orin Nano 8 GB: engine | Orin Nano: full loop |
|---|---:|---:|---:|---:|
| `multi8-v3-n` | 208 FPS | 75 FPS | 103 FPS | 51 FPS |
| `multi8-v4-s` | 128 FPS | 61 FPS | 60 FPS | 38 FPS |
| `multi8-v4-m` | 67 FPS | 43 FPS | 29 FPS* | 23 FPS* |
| `multi8-v4-l` | 51 FPS | 36 FPS | – | – |
| `cls-tsrgd54-v9-reviewed` | 2,160 crops/s | | 1,630 crops/s | |

Both boards on JetPack 6.2 with TensorRT 10.3; AGX Orin in MAXN, Orin Nano in
MAXN_SUPER. Engines built from the ONNX files in this repository. \*Timed
with `multi8-v2-m`, which has the same architecture. The classifier row and
the full-loop column were timed again with the `cls-tsrgd54-v9-reviewed`
engine; the full-loop figures did not change.

The camera runs at 36 fps. On the Orin Nano, `multi8-v4-s` at 38 FPS has no
headroom once decoding is added; use `multi8-v3-n` there.

## Training data

Apart from the 50 crops in the sample image above, no video, frames or crops
are published, and no positions or times.

- **Detectors.** `v2`: 5,813 daylight frames with 8,005 boxes. `v3` adds
  night, twilight and more daylight frames: 7,628 frames, 10,563 boxes. `v4`
  adds more night and twilight frames and 257 frames with no sign, to reduce
  false alarms: 8,975 frames and 11,745 boxes, of which 1,241 frames are at
  night and 933 at twilight.
- **Labels.** Most are machine-made and were not checked by a person. The
  owner hand-checked 250 speed-limit frames.
- **Classifier.** 7,434 training crops, 1,081 of them `other`. Its labels
  were checked by two vision models and a person, and 973 crops were sorted
  by hand (see Classification). It started from a model trained on UK sign crops from Zenodo 7831751
  and on renders of official sign artwork, then was fine-tuned on dashcam
  crops. Every class except `warning_pedestrians` has real examples.

## Limitations

- One car, one camera, UK roads, mostly daylight and dry weather. Heavy rain,
  low sun and other cameras are untested. Signs of other countries are out of
  scope.
- After dark, about two in three of the landmark signs are found and named
  exactly, and the false-alarm rate is unmeasured.
- The classifier answers `other` on about 7% of test sign crops, more on
  distant and night crops. That is by design, but a sign seen only briefly
  or far away may get no name.
- Hand labels cover hard cases only (tracks where two earlier versions
  disagreed), and were made by one person from one crop of each track.
- Most test labels are machine-made and incomplete, so real-world recall is
  lower than the tables suggest.
- Each model is a single training run. Differences of a few points between
  models here may not hold on a retrain.
- The rarest classes (`speed_70`, `stop`, `pass_either_side`,
  `segregated_cycle_ped`, `warning_elderly`) have fewer than ten real
  training examples each, `bus_cycle_lane` has 5, and `warning_pedestrians`
  has only synthetic examples. Do not rely on those classes.
- A small prohibitory sign set inside a direction board can be missed: the
  detector also boxes the board around it.
- Confidence values are not calibrated probabilities.
- Not for driver assistance, navigation or any safety use. This is a
  personal research project.

## Licences and credits

- **Weights and sample image:** Copyright © 2026 Piotr Godlewski. Licensed
  under AGPL-3.0; see `LICENSE` and `NOTICE`. Trained with Ultralytics
  YOLO11, starting from its pretrained `yolo11` and `yolo11-cls` weights.
- **SAM 3.1 (Meta):** produced box proposals used in building the first
  training labels and the machine-labelled test sets. No SAM weights are
  included.
- **English roadsigns, Jensvold (Zenodo 7831751, CC BY 4.0):** UK sign crops
  used to pre-train the classifier.
- **UK Department for Transport traffic sign images:** Crown copyright, used
  under the Open Government Licence v3.0 for synthetic training crops.
- **OpenStreetMap contributors (ODbL):** map data, used locally when choosing
  footage. No map data is redistributed.
- **Not used:** Mapillary MTSD, DFG, TT100K, GTSRB/GTSDB and LISA, because of
  non-commercial, no-derivatives or unclear terms.

## Versions

- **30 November 2026 (second update):** classifier replaced by
  `cls-tsrgd54-v9-reviewed` (hand-sorted crops added, unreadable training
  crops left out; it answers `other` rather than guess). The previous
  `cls-tsrgd54-v8-relabel` remains in this repository's history.
- **30 November 2026:** classifier replaced by `cls-tsrgd54-v8-relabel`
  (corrected training labels). The previous `cls-tsrgd54-v6-night-ft` remains
  in this repository's history.
- **29 November 2026:** first release.
