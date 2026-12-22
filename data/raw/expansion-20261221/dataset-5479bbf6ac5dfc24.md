---
license: cc-by-nc-4.0
language:
- en
- ase
task_categories:
- translation
tags:
- sign-language
- pose
- glosl
pretty_name: GloSL — DailyMoth-70h (American Sign Language, news)
---

# GloSL — DailyMoth-70h (American Sign Language, news)

Part of GloSL, a set of continuous sign language translation corpora in one format.

- **Sign language:** American Sign Language (ASL) (`ase`)
- **Spoken language:** English (`en`)
- **Domain:** daily news (The Daily Moth), one Deaf signer
- **Samples:** 48,386 (75.82 h) — splits {'train': 41412, 'dev': 2789, 'test': 4185}
- **Split policy:** glosl-splits-v1, imported — DailyMoth-70h official train/val/test (Rust et al., ACL 2024) (see `card.json` and `diagnostics/`)
- **License:** CC BY-NC 4.0 — public; source: https://github.com/facebookresearch/ssvp_slt
- **Cite:** Rust et al., Towards Privacy-Aware Sign Language Translation at Scale, ACL 2024

## Files

`annotations.csv`, `card.json`, `index.csv`, and the per-clip files packed in tar shards of about 1 GB: `tars/poses/<split>-<NNNNN>.tar`, `tars/videos/...`. Each member is named `poses/<NNNN>/<id>.pose` or `videos/<NNNN>/<id>.mp4`; `index.csv` gives each clip's tar, byte offset and size, so `glosl.load` reads one clip with a single ranged request, and extracting the tars gives the unpacked layout (GloSL format 0.3). `card.json` holds the full provenance.

`annotations.csv` columns (same in every GloSL dataset; empty when not applicable):
`id, split, text, gloss, gloss_type, signer, start, end, fps, n_frames, video_ref, pose_file, video_file`.

## Poses

mediapipe-holistic, 543 points (POSE_LANDMARKS 33, FACE_LANDMARKS 468, LEFT_HAND_LANDMARKS 21, RIGHT_HAND_LANDMARKS 21), 3D.
Coordinates: pixels of the frame the pose refers to (header width x height, depth 0); z raw. Confidence: body = MediaPipe visibility (1.0 where the source shipped none); face/hands 1 when detected; missing point = (0,0,0) with confidence 0. Frame rate: native, per file (also in annotations.csv).
Normalization (`glosl-norm-v1`) is applied at load time, not stored.
Note: MediaPipe Holistic 0.10.21 (model_complexity 1) on the hosted clip.
