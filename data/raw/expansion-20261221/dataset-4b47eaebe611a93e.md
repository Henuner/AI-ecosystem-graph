---
license: cc-by-4.0
task_categories:
- image-classification
tags:
- meteorology
- radar
- mesoscale-convective-systems
---

# MCS morphology — labeling frames

Two-panel radar plots (SL3D classification mask beside composite reflectivity) for
tracked mesoscale convective systems over the contiguous United States, packaged to be
served to the labeling platform at
<https://huggingface.co/spaces/skyan1002/mcs-morphology-labeler>.

Layout: `{year}/track_{id}/{frame:03d}.png`, where the frame number matches the index in
the original `mcstrack_YYYYMMDD_HHMMSS_N.png` file name and the time index of the
corresponding track NetCDF.

These are the frames that carry **no morphology label yet**. 2004 is fully labeled and
270 of the 370 tracks in 2005 are labeled; neither is included here.

Per-frame metadata — valid time, system motion direction and speed, precipitation-feature
shape — lives in the manifests inside the Space, not in this repo.

## MRMS tracks, 2021-2025

Under `mrms/{year}/track_{id}/{frame:03d}.png`: the same two-panel plots for the
MRMS-based tracking (2021-2025, 41,380 frames in 2,113 tracks), none labeled yet. The frame number is the position
of the plot in time order (the MRMS plot files carry no sequence suffix). These are
kept apart from the earlier `{year}/` folders because track numbers repeat between the
two tracking products.
