---
license: cc-by-sa-4.0
task_categories:
- object-detection
- robotics
tags:
- autonomous-driving
- multimodal
- 3d
- lidar
- image
- radar
- video
- camera
- sensor-fusion
- lidar-object-detection
- lidar-semantic-segmentation
- object-detection-3d
- semantic-segmentation
- fmcw-lidar
- motion-compensation
- geospatial
- tabular
- timeseries
pretty_name: FZI-AURA
language:
- en
annotations_creators:
- expert-generated
source_datasets:
- original
viewer: false
gated: true
extra_gated_heading: Acknowledge the terms and conditions to access the dataset
extra_gated_description: |
  **Terms and conditions:**

  The FZI-AURA dataset is provided under the Creative Commons
  Attribution-ShareAlike 4.0 International Public License
  (CC BY-SA 4.0).

  **Dataset terms:**

  - If you use the dataset in academic work, please cite the dataset
    release using the citation provided in the dataset card.
  - We take steps to protect the privacy of individuals by anonymizing
    faces and license plates using state-of-the-art anonymization software.
    To request removal of specific images or data frames, please contact
    datenschutz@fzi.de.
  - The dataset is provided as is, and you take full responsibility for
    risks arising from its use.
extra_gated_button_content: Acknowledge terms and conditions
---

<p align="center">
  <img src="assets/FZI_Logo.svg" alt="FZI" width="40">
</p>

<h1 align="center">FZI-AURA</h1>

<p align="center">
  <strong>
  A multimodal autonomous-driving dataset featuring the largest LiDAR sensor
  suite of any public autonomous-driving dataset.
  </strong>
</p>

<p align="center"> <video src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/header_video_moving_web.mp4" type="video/mp4" alt="FZI-AURA Preview Video" width="100%" autoplay loop muted controls/> </p>

<p align="center">
  <a href="#download">Download</a> |
  <a href="#fzi-aura-sdk">Python SDK</a> |
  <a href="#data-organization">Data format</a> |
  <a href="#license-and-third-party-data">License</a>
</p>

<p align="center">
  <strong>2,473 scenes</strong> |
  <strong>13.70 hours</strong> |
  <strong>8 cameras</strong> |
  <strong>up to 12 LiDARs</strong> |
  <strong>4.11 million 3D-box annotations</strong> |
  <strong>30.01 billion segmented LiDAR points</strong>
</p>

> **Public preview release:** Images and annotations may still receive minor updates as the dataset is refined.
>For reproducible experiments, please pin a specific Hugging Face commit revision.

# Overview

FZI-AURA is a multimodal autonomous-driving dataset recorded by FZI Research Center for Information Technology
across southern Germany. The data was recorded using 
[CoCar NextGen](https://www.fzi.de/en/research/research-infrastructure/cocarnextgen/), 
FZI's research platform for automated and connected driving. The dataset contains 2,473 scenes captured with eight surround-view cameras, 
up to twelve LiDAR sensors, and up to three radar sensors. It also includes 3D bounding boxes, 
semantic LiDAR labels, ego and vehicle data, as well as road and weather information. 
To the best of our knowledge, FZI-AURA provides the densest point-cloud coverage and the 
largest number of semantically labeled LiDAR points of any publicly available autonomous-driving dataset. 
Most scenes were recorded in urban traffic, but the dataset also covers overland roads and motorways, 
with different weather and lighting conditions. 
It can be used for work on perception, sensor fusion, tracking, motion compensation, and end-to-end driving.

## Why FZI-AURA?

* **The most segmented LiDAR points of any public non-synthetic autonomous-driving dataset:**
  FZI-AURA contains more than 30 billion human-annotated semantic LiDAR points
  across over 450,000 annotated LiDAR scans.
* **The largest public autonomous-driving LiDAR suite:** FZI-AURA provides up
  to 12 synchronized LiDAR sensors, comprising four Ouster OS1-64,
  two Ouster OS2-128, and six Aeva Aeries II FMCW sensors.
  This configuration combines rotating and FMCW LiDAR
  technologies in a single public dataset.
* **Large-scale 3D annotations:** The dataset includes more than 4.1 million
  3D-box annotations across nearly 100,000 annotated keyframes.
* **Rich multimodal sensing:** Eight synchronized surround-view cameras, up to three radar
  sensors, IMU/GNSS and vehicle signals complement the recorded data.
* **Context beyond the sensors:** Samples are associated with
  OpenStreetMap-derived road information and weather metadata from
  OpenWeather.
* **Raw and motion-compensated point clouds:** LiDAR data is available both as
  raw sensor clouds and as motion-compensated clouds, enabling research on
  sensor motion, temporal alignment, and downstream perception.
* **Multiple perception and driving tasks:** FZI-AURA supports research in 3D
  object detection, LiDAR semantic segmentation, sensor fusion, tracking,
  motion compensation, multimodal scene understanding, and
  end-to-end driving.
* **Framework-neutral access:** The files can be inspected directly or
  accessed through the companion FZI-AURA Python SDK with minimal dependencies.
* **Open for research and commercial use:** FZI-AURA is released under
  CC BY-SA 4.0, allowing the dataset to be used, shared, and adapted for both
  academic and commercial purposes, provided appropriate attribution is given
  and adaptations are shared under the same license. Unlike many widely used
  autonomous-driving datasets, FZI-AURA does not impose a non-commercial-use
  restriction.

## Sensor Setup
The FZI-AURA dataset was recorded using FZI's research vehicle [CoCar NextGen](https://www.fzi.de/en/research/research-infrastructure/cocarnextgen/).
It includes 12 lidar sensors: 6 ouster 360° sensors (4x OS1, 2x OS2), and 6 AEVA Aeries II FMCW LiDAR Sensors, providing 360° coverage with both the AEVA and Ouster sensor sets.
The setup additionally includes 360° camera coverage using 8 Cameras with global shutter. 3 ARS 548 RDI Radar Sensors are also included in some scenes.
While some scenes do not contain the full sensor setup, most scenes include at minimum 6 Ouster LiDAR sensors.
The below image provides an overview of sensor positions and FOVs, with more precise, scene-specific values provided via the SDK.
<p align="center">
  <img src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/aura_sensor_layout.png" alt="Sensor Setup Overview" width="100%"  class="dark:hidden">
  <img src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/aura_sensor_layout_dark.png" alt="Sensor Setup Overview" width="100%"  class="hidden dark:block">
</p>

## Dataset Statistics

| Quantity | Current value |
| --- | ---: |
| Scenes | 2,473 |
| Split sizes | 1,979 train / 247 validation / 247 test |
| Total scene duration | 13.70 h (13 h 42 min) |
| Samples | 493,754 at 10 Hz |
| Cameras per scene | 8 |
| LiDAR sensors per scene | 4–12 |
| Radar sensors per scene | 0–3 |
| LiDAR frames indexed | 4,239,982 |
| Radar frames indexed | 2,707,107 |
| Semantic LiDAR labels | 30,008,440,687 points in 450,762 sensor-frame arrays |
| 3D-box annotated keyframes | 98,920 |
| 3D-box rows | 4,106,333 |

The shared class metadata for both semantic labels and 3D boxes is stored in each scene's 
`labels/semantic/classes.json`. This file is present independently of whether the scene 
contains semantic label payloads. The SDK preserves all exported
semantic IDs; FZI-AURA does not define a universal ignored-class set. Training
pipelines should explicitly decide whether to retain, ignore, or remap classes
such as `unlabeled` and `noise`.

## Class Distribution
<table border="0" cellspacing="0" cellpadding="0"
       style="border-collapse: collapse; border: none; width: 100%;">
  <tr>
    <td colspan="2" style="border: none; padding: 0;">
      <img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_points.png"
        alt="Class distribution across points"
        style="width: 100%;"  class="dark:hidden" />
      <img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_points_dark.png"
        alt="Class distribution across points"
        style="width: 100%;"  class="hidden dark:block" />
    </td>
  </tr>
  <tr>
    <td style="border: none; padding: 0; width: 50%;">
      <img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_unique_ids.png"
        alt="Class distribution across unique tracked objects"
        style="width: 100%;" class="dark:hidden" /><img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_unique_ids_dark.png"
        alt="Class distribution across unique tracked objects"
        style="width: 100%;" class="hidden dark:block" />
    </td>
    <td style="border: none; padding: 0; width: 50%;">
      <img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_boxes.png"
        alt="Class distribution across object bounding box annotations"
        style="width: 100%;" class="dark:hidden" />
      <img
        src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/class_distribution_boxes_dark.png"
        alt="Class distribution across object bounding box annotations"
        style="width: 100%;" class="hidden dark:block" />
    </td>
  </tr>
</table>

## Download

We suggest to use the [FZI-AURA SDK downloader](https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk).
The SDK will handle the downloading and extraction for you and allows you to select only the data you need.
After accepting the dataset terms and authenticating with `hf auth login`:

```bash
git clone https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk.git
cd fzi-aura-sdk
python -m pip install ".[download]"

# Inspect the selected blocks and compressed size without downloading.
fzi-aura-download /data/fzi-aura --dry-run

# Download and extract camera and motion-compensated LiDAR keyframes from the train split.
fzi-aura-download /data/fzi-aura \
  --splits train \
  --layers camera_keyframes,lidar_motion_compensated_keyframes \
  --jobs 8 --verify
```

The release is packaged in synchronized blocks of up to 20 scenes.
`base_keyframes` is added automatically because it contains the indexes,
calibration, ego data, and annotations required by the SDK. Camera, raw LiDAR,
motion-compensated LiDAR, and radar are available at keyframes. Camera, raw
LiDAR, and radar also provide non-keyframe layers for dense temporal context.

LiDAR sizes reported by `--dry-run` are compressed. Extracted PCD files and the
uncompressed TAR files used for mounting require approximately 40–60% more
space for those layers. During normal extraction, each archive is removed as
soon as it has been extracted successfully.

Re-running the downloader discovers newly published complete blocks. See the
SDK's [download documentation](https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk/blob/main/docs/downloading.md)
for scene selection, verification, archive retention, and mounting.


## FZI-AURA SDK

The companion Python SDK provides lazy scene/frame access,
camera and point-cloud loading, calibration transforms, ego poses, 3D boxes,
semantic labels, and projection helpers. See the
[FZI-AURA SDK repository](https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk)
for installation instructions, example notebooks and helper functions.

```python
from fzi_aura import FZIAURADataset

dataset = FZIAURADataset("/path/to/fzi-aura", split="train")
scene = dataset[0]

# Requirements respect frame references and the selected release layers.
sensor_frames = scene.frames(
    sample_filter="sensor_available",
    require_cameras=["front_medium"],
    require_lidars=["top_left"],
)
if len(sensor_frames):
    frame = sensor_frames[0]
    image = frame.load_camera("front_medium")
    cloud = frame.load_lidar("top_left", stage="motion_compensated")

box_frames = scene.frames(sample_filter="boxes_3d")
if len(box_frames):
    boxes = box_frames[0].load_boxes(frame="base_link")

semantic_frames = scene.frames(
    sample_filter="semantic_lidar",
    require_lidars=["top_left"],
    require_semantics_for=["top_left"],
)
if len(semantic_frames):
    cloud, labels = semantic_frames[0].load_lidar_semantic_pair(
        "top_left", stage="motion_compensated"
    )
```


## Data organization

After extraction or mounting, the downloaded layers form the following directory:

```text
fzi-aura/
  dataset.json
  available_data.json
  README.md
  LICENSE
  THIRD_PARTY_NOTICES.MD
  splits/
    v1.0/
      train.txt
      val.txt
      test.txt
  scenes/
    <scene_directory>/
      scene.json
      samples.jsonl
      samples.parquet
      calibration.json
      camera/<camera_id>/*.jpg
      lidar/raw/<sensor_id>/*.pcd
      lidar/motion_compensated/<sensor_id>/*.pcd
      radar/<sensor_id>/*.pcd                             # when available
      labels/
        boxes_3d.jsonl                                    # all 3D BBoxes in base_link
        boxes_3d_sensor_frame/<sensor_id>/boxes_3d.jsonl  # in sensor frame and trimmed to boxes with at least one point
        semantic/<sensor_id>/*.label                      # when available
        semantic/classes.json
      ego/poses.parquet
      ego/vehicle_signals.parquet
```

`dataset.json` is the dataset-level scene index. `scene.json` describes the
scene's sensors, modalities, counts, and relative paths. `samples.jsonl` and
`samples.parquet` provide frame-level references; paths in those indexes are
relative to the scene directory. More information is available in the 
[SDK documentation](https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk/blob/main/docs/data-format.md).

## Splits

Version 1.0 provides scene-level train, validation, and test splits under
`splits/v1.0/`: 1,979 train scenes, 247 validation scenes, and 247 test scenes.
The split is stratified by labels, weather, and time, with no geographic
overlap between the three partitions. Use these files rather than deriving a
split from scene order.

## Sampling and annotation conventions

- Scenes contain 10 Hz samples. 3D boxes and semantic LiDAR labels are provided
  at 2 Hz annotation keyframes.
- `labels/boxes_3d.jsonl` contains canonical boxes in `base_link`. A box with
  `boxes_3d_count: 0` is a valid annotated negative frame, not a
  missing annotation.
- Per-sensor box files are expressed in the corresponding
  sensor frame and are filtered to boxes containing points.
- Box `object_id` values are stable within a scene, but are not globally unique
  across scenes.
- Semantic label arrays are point-index aligned with both the raw and motion-compensated clouds
  and use `uint32` values:

  ```python
  semantic_id = value & 0xFFFF
  instance_id = value >> 16
  ```

- Raw and motion-compensated point clouds use sensor coordinate frames from
  `calibration.json`.
- Raw LiDAR clouds retain the original sweep geometry, and their timestamp
  marks the start of the sweep. Motion-compensated clouds express all points at
  the end-of-sweep reference time, and their timestamp marks the end of the sweep.
  `samples.jsonl` records the association between samples and sensor
  files, and the SDK resolves these associations directly.
- Camera projection matrices and sensor-to-`base_link` transforms are stored
  in `calibration.json`. Ego poses describe the transform from `base_link` to
  the exported odometry frame.
- `base_link` follows the standard ROS convention: X forward, Y left, and Z
  up. Positive box yaw is counter-clockwise when viewed from +Z. Boxes use a
  center origin, full `size_lwh` dimensions along their local X/Y/Z axes, and
  a full `rotation_xyzw` quaternion.

Always use the class metadata shipped with the exact revision being evaluated.

## Context metadata

FZI-AURA augments the recorded sensor data with contextual road and historical
weather information associated with the recording time and location. Coverage
is scene-dependent, and individual values can be missing.
<details><summary>details</summary>

| Metadata group  | Source                       | Representative fields                                                                   |
| --------------- | ---------------------------- | --------------------------------------------------------------------------------------- |
| Road context    | OpenStreetMap                | `osm_highway_tag`, `osm_highway_distance`, `road_type`                                  |
| Weather context | OpenWeather One Call API 3.0 | weather condition, temperature, humidity, visibility, cloud cover, wind, rain, and snow |

### Road context

Recorded positions are matched to road geometries derived from
[OpenStreetMap](https://www.openstreetmap.org/copyright/). The metadata
contains:

* the matched OpenStreetMap `highway` tag
* the distance to the matched road geometry
* a derived coarse road-context classification

The available `road_type` values are:

* `motorway`
* `overland`
* `urban`
* `unknown`

The classification uses the matched road category and, where available,
additional OpenStreetMap traffic-context and administrative-boundary
information.

### Weather context

Historical weather data was retrieved for the recording time and location
using the OpenWeather One Call API 3.0 Time Machine endpoint. Requests were
grouped into 10-minute time bins and associated with the corresponding dataset
samples.

Available fields can include:

* weather condition
* temperature and feels-like temperature
* pressure, humidity, and dew point
* cloud cover and visibility
* wind speed, gust, and direction
* sunrise and sunset
* rain and snow

Exact field names and availability are recorded in the scene metadata shipped
with the selected dataset revision. The SDK documents the supported access
patterns; version 1.0 does not publish a separate JSON Schema.

### Metadata Attribution

Contains information from
[OpenStreetMap](https://www.openstreetmap.org/copyright/), made available under
the [Open Data Commons Open Database License 1.0](https://opendatacommons.org/licenses/odbl/).

Attribution: OpenStreetMap contributors.

<p align="left">
  <a href="https://openweathermap.org/">
    <img
      src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/OMW_logo.png"
      alt="OpenWeather"
      width="180"
    >
  </a>
  <br>
  <small>
    Weather data provided by
    <a href="https://openweathermap.org/">OpenWeather</a>.
  </small>
</p>

Detailed source, transformation, attribution, and licensing information is
provided in
[`THIRD_PARTY_NOTICES.MD`](THIRD_PARTY_NOTICES.MD).
</details>

## Intended use

FZI-AURA is intended for research and education in autonomous-driving
perception, 3D object detection, LiDAR semantic segmentation, sensor fusion,
calibration, tracking, motion compensation, end-to-end driving, and multimodal
scene understanding.
The version 1.0 release is suitable for data inspection, model training, and
evaluation. Pin the dataset revision and split version when reporting results.


## Release notes

**Version 1.0.2 official preview** We made small adjustments to individual 3D boxes, object tracks and LiDAR labels across 950 scenes. We also corrected localization errors in 11 scenes. New downloads include these fixes. If you already have 1.0.1, you can [update your copy with the SDK](https://github.com/fzi-forschungszentrum-informatik/fzi-aura-sdk#update-an-existing-101-download) without downloading the dataset again.

**2026-11-25 - Version 1.0.1 official preview:** Publication of all 2473 scenes. Sensor data and labels may still receive minor updates.

**2026-09-09 - Version 1.0.0 official preview:** Publication of the first 1081 scenes.


## License and third-party data

Unless stated otherwise, FZI-AURA is released under the
[Creative Commons Attribution-ShareAlike 4.0 International](LICENSE) license.

The contextual metadata contains information derived from third-party data
sources:

* OpenStreetMap-derived metadata is subject to the Open Data Commons Open
  Database License 1.0 and the applicable attribution requirements.
* OpenWeather-derived metadata is subject to the applicable OpenWeather
  content and database licensing terms.

See [`THIRD_PARTY_NOTICES.MD`](THIRD_PARTY_NOTICES.MD) for the exact
attribution, provenance, transformations, and license notices associated with
these metadata fields.

## Maintainers and contact

- Rupert Polley - `polley@fzi.de`
- Marc Heinrich - `heinrich@fzi.de`
- Marc Uecker - `uecker@fzi.de`
- Sven Ochs - `ochs@fzi.de`
- Philip Schörner - `schoerner@fzi.de`

## Contributors
<!-- lead -->
<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:stretch;justify-content:flex-start;margin-top:0;">
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:0;background:#2FAE7A !important;box-shadow:0 6px 18px rgba(0,0,0,0.16);">
  <tbody style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
    <tr style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
      <td bgcolor="#2FAE7A" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#2FAE7A !important;color:#ffffff !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://cdn-avatars.huggingface.co/v1/production/uploads/639c95ef8a34ed9a405173ff/tmg4O8pyGgtMOaZAGq7uA.jpeg" alt="Rupert Polley" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#ffffff !important;font-size:18px;font-weight:700;line-height:1.3;">Rupert Polley</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#e6fffb !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Principal Implementer · Lead Author · Data Platform Owner · SDK Owner · Anonymization · Label Integration & QA</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:rgba(255,255,255,0.28) !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/rupert-polley" style="color:#ffffff !important;text-decoration:none;">LinkedIn</a><span style="color:#9fe3d8 !important;"> · </span><a href="https://scholar.google.com/citations?user=7ck2Ch8AAAAJ" style="color:#ffffff !important;text-decoration:none;">G-Scholar</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:0;background:#2FAE7A !important;box-shadow:0 6px 18px rgba(0,0,0,0.16);">
  <tbody style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
    <tr style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
      <td bgcolor="#2FAE7A" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#2FAE7A !important;color:#ffffff !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2022/01/personal-photo-marc-heinrich.jpg" alt="Marc Heinrich" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#ffffff !important;font-size:18px;font-weight:700;line-height:1.3;">Marc Heinrich</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#e6fffb !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Lead Author · Requirement Engineering · Labeling Guidelines · Project Management · Quality Control · SDK · Data Collection · Vehicle</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:rgba(255,255,255,0.28) !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/marc-heinrich-03599a170/" style="color:#ffffff !important;text-decoration:none;">LinkedIn</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:0;background:#2FAE7A !important;box-shadow:0 6px 18px rgba(0,0,0,0.16);">
  <tbody style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
    <tr style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
      <td bgcolor="#2FAE7A" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#2FAE7A !important;color:#ffffff !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2025/01/personal-photo-philip-schorner.jpg" alt="Philip Schörner" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#ffffff !important;font-size:18px;font-weight:700;line-height:1.3;">Philip Schörner</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#e6fffb !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Lead Author · Research Direction · Project Management</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:rgba(255,255,255,0.28) !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/philip-schoerner/" style="color:#ffffff !important;text-decoration:none;">LinkedIn</a><span style="color:#9fe3d8 !important;"> · </span><a href="https://scholar.google.com/citations?user=xqptEhUAAAAJ" style="color:#ffffff !important;text-decoration:none;">G-Scholar</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:0;background:#2FAE7A !important;box-shadow:0 6px 18px rgba(0,0,0,0.16);">
  <tbody style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
    <tr style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
      <td bgcolor="#2FAE7A" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#2FAE7A !important;color:#ffffff !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2022/09/personal-photo-marc-uecker.jpg" alt="Marc Uecker" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#ffffff !important;font-size:18px;font-weight:700;line-height:1.3;">Marc Uecker</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#e6fffb !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Lead Author · Instance Segmentation · Calibration · Data Visualization · Quality Control · Odometry &amp; Motion Correction</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:rgba(255,255,255,0.28) !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/marc-uecker/" style="color:#ffffff !important;text-decoration:none;">LinkedIn</a><span style="color:#9fe3d8 !important;"> · </span><a href="https://scholar.google.com/citations?user=ad5UxSAAAAAJ" style="color:#ffffff !important;text-decoration:none;">G-Scholar</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:0;background:#2FAE7A !important;box-shadow:0 6px 18px rgba(0,0,0,0.16);">
  <tbody style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
    <tr style="display:block;width:100%;height:100%;background:#2FAE7A !important;">
      <td bgcolor="#2FAE7A" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#2FAE7A !important;color:#ffffff !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2022/01/personal-photo-sven-ochs.jpg" alt="Sven Ochs" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#ffffff !important;font-size:18px;font-weight:700;line-height:1.3;">Sven Ochs</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#e6fffb !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Lead Author · Localization · Odometry &amp; Motion Correction · Data Collection</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:rgba(255,255,255,0.28) !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/sven-ochs-ab8aa7244/" style="color:#ffffff !important;text-decoration:none;">LinkedIn</a><span style="color:#9fe3d8 !important;"> · </span><a href="https://scholar.google.com/citations?user=EqoONsEAAAAJ" style="color:#ffffff !important;text-decoration:none;">G-Scholar</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
</div>

<!-- senior -->
<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:stretch;justify-content:flex-start;margin-top:32px;">
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:1px solid #d8dee3;background:#e3e3e3 !important;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
  <tbody style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
    <tr style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
      <td bgcolor="#e3e3e3" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#e3e3e3 !important;color:#444444 !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2025/06/personal-photo-tobias-fleck.jpg" alt="Tobias Fleck" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#444444 !important;font-size:18px;font-weight:700;line-height:1.3;">Tobias Fleck</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#525353 !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Senior Author &middot; Label Requirements &middot; Research Direction</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:#b5bdc2 !important;"></div><div style="font-size:13px;line-height:1.6;"><a href="https://www.linkedin.com/in/tobias-fleck-aa1640226/" style="color:#007749 !important;text-decoration:none;">LinkedIn</a><span style="color:#7b8f87 !important;"> &middot; </span><a href="https://scholar.google.com/citations?user=_A9QC2oAAAAJ" style="color:#007749 !important;text-decoration:none;">G-Scholar</a></div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:1px solid #d8dee3;background:#e3e3e3 !important;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
  <tbody style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
    <tr style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
      <td bgcolor="#e3e3e3" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#e3e3e3 !important;color:#444444 !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2026/03/personal-photo-168.jpg" alt="Marc Ren&eacute; Zofka" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#444444 !important;font-size:18px;font-weight:700;line-height:1.3;">Marc Ren&eacute; Zofka</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#525353 !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Senior Author &middot; Research Direction</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:#b5bdc2 !important;"></div>
          <div style="font-size:13px;line-height:1.6;">
            <a href="https://www.linkedin.com/in/marc-rene-zofka/" style="color:#007749 !important;text-decoration:none;">LinkedIn</a><span style="color:#7b8f87 !important;"> &middot; </span><a href="https://scholar.google.com/citations?user=oKqD4OQAAAAJ" style="color:#007749 !important;text-decoration:none;">G-Scholar</a>
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
<table role="presentation" cellspacing="0" cellpadding="0" style="display:block;flex:0 1 calc((100% - 64px) / 5);width:calc((100% - 64px) / 5);min-width:150px;max-width:320px;table-layout:fixed;box-sizing:border-box;margin:0;border-spacing:0;border-collapse:separate;border-radius:16px;overflow:hidden;border:1px solid #d8dee3;background:#e3e3e3 !important;box-shadow:0 4px 12px rgba(0,0,0,0.08);">
  <tbody style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
    <tr style="display:block;width:100%;height:100%;background:#e3e3e3 !important;">
      <td bgcolor="#e3e3e3" style="display:block;width:100%;height:100%;box-sizing:border-box;padding:26px 24px 22px;border:0;background:#e3e3e3 !important;color:#444444 !important;text-align:center !important;vertical-align:top;">
        <div style="display:flex;flex-direction:column;align-items:stretch;width:100%;height:100%;min-height:335px;margin:0;text-align:center !important;">
          <img src="https://www.fzi.de/wp-content/uploads/2020/11/bild-portrait-zoellner-marius.jpg" alt="J. Marius Z&ouml;llner" width="96" height="96" style="display:block;width:96px;height:96px;margin:0 auto 14px;border:3px solid #62cabb;border-radius:50%;box-sizing:border-box;object-fit:cover;" />
          <div style="margin:0 0 10px;color:#444444 !important;font-size:18px;font-weight:700;line-height:1.3;">J. Marius Z&ouml;llner</div>
          <div style="margin:0 0 16px;"><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">KIT</span><span style="display:inline-block;margin:0 3px;padding:4px 10px;border-radius:999px;background:#007749 !important;color:#ffffff !important;font-size:12px;font-weight:700;">FZI</span></div>
          <div style="flex:1 1 auto;min-height:46px;margin:0;color:#525353 !important;font-size:14px;line-height:1.55;overflow-wrap:break-word;">Senior Author &middot; Research Direction</div>
          <div style="width:100%;height:1px;margin:20px auto 16px;background:#b5bdc2 !important;"></div>
          <div style="font-size:13px;line-height:1.6;">
            <a href="https://scholar.google.com/citations?user=4PRFXzwAAAAJ" style="color:#007749 !important;text-decoration:none;">G-Scholar</a>
          </div>
        </div>
      </td>
    </tr>
  </tbody>
</table>
</div>

### Acknowledgement of Further Contributors

The creation of the FZI-AURA Dataset includes additional contributions by the following colleagues, whom we thank for their assistance in data collection and discussions surrounding the dataset:  
Melih Yazgan, Helen Gremmelmaier, Abhishek Vivekanandan, Dominik Heid, Tim Joseph, Christian Hubschneider, Nikolai Polley, Albert Schotschneider, and Yacin Boualili.

The manual labeling was conducted by [Deepen AI](https://www.deepen.ai/). We are grateful for the great collaboration and results.

## Citation

Please cite FZI-AURA as follows. We will replace this citation once the accompanying paper or technical report is available:

```bibtex
@misc{polley_fzi_aura_2026,
  author    = {Polley, Rupert and
               Heinrich, Marc and
               Sch{\"o}rner, Philip and
               Uecker, Marc and
               Ochs, Sven and
               Fleck, Tobias and
               Zofka, Marc Ren{\'e} and
               Z{\"o}llner, J. Marius},
  title     = {{FZI-AURA: A Multimodal Autonomous Driving Dataset}},
  year      = {2026},
  version   = {1.0.2},
  publisher = {FZI Forschungszentrum Informatik},
  url       = {https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA}
}

@inproceedings{heinrich2024cocar,
  title={{CoCar NextGen: A Multi-purpose Platform for Connected Autonomous Driving Research}},
  author={Heinrich, Marc and Zipfl, Maximilian and Uecker, Marc and Ochs, Sven and Gontscharow, Martin and Fleck, Tobias and Doll, Jens 
          and Sch{\"o}rner, Philip and Hubschneider, Christian and Zofka, Marc Ren{\'e} and Viehl, Alexander and Z{\"o}llner, J. Marius},
  booktitle={2024 IEEE 27th International Conference on Intelligent Transportation Systems (ITSC)},
  pages={482--489},
  year={2024},
  organization={IEEE}
}

```

## Funding

FZI-AURA was developed as part of the [just better DATA (jbDATA)](https://www.justbetterdata.de/en) project and is partially included in the jbDATAset. 
jbData was supported by the German Federal Ministry for Economic Affairs and Energy 
(BMWE) and the European Union through NextGenerationEU. Visit the official jbDATA website for more information regarding the project and the jbDATAset:
[https://www.justbetterdata.de/en/](https://www.justbetterdata.de/en).

<p align="left">
  <a href="https://www.justbetterdata.de/en">
    <img
      src="https://huggingface.co/datasets/fzi-forschungszentrum-informatik/FZI-AURA/resolve/main/assets/FundingLogos_jbDATA_EU_BMWE.svg"
      alt="The just better DATA project logo alongside the European Union NextGenerationEU and German Federal Ministry for Economic Affairs and Energy funding logos."
      width="350"
    >
  </a>
</p>