---
license: other
language:
- es
- aed
task_categories:
- translation
tags:
- sign-language
- pose
- glosl
pretty_name: 'GloSL: TV Pública (LSA, interpreted TV news)'
---

# GloSL: TV Pública (LSA, interpreted TV news)

A sign language translation corpus in the GloSL format (version 0.3).

- **Sign language:** Argentine Sign Language (`aed`)
- **Spoken language:** Spanish (`es`)
- **Domain:** TV news, live interpretation in the corner of the screen
- **Samples:** 636,926 (1135.93 h); splits {'train': 612136, 'dev': 11996, 'test': 12794}
- **Split policy:** by video: about 2% of the videos dev, 2% test (hash of the YouTube id)
- **License:** poses and text derived from public broadcasts; original release: https://www.youtube.com/@CanalSieteNoticias
- **Cite:** GloSL (in preparation)

## Files

`annotations.csv`, `card.json`, `index.csv`, and the per-clip files packed in tar shards of about 1 GB: `tars/poses/<split>-<NNNNN>.tar`. Each member is named `poses/<NNNN>/<id>.pose`; `index.csv` gives each clip's tar, byte offset and size, so `glosl.load` reads one clip with a single ranged request, and extracting the tars gives the unpacked layout. `card.json` holds the full provenance; `diagnostics/` the split statistics and the pose audit.

`annotations.csv` columns (the same in every GloSL dataset; empty when not applicable):
`id, split, text, gloss, gloss_type, signer, start, end, fps, n_frames, video_ref, pose_file, video_file`.

## Poses

rtmpose (rtmlib Wholebody: YOLOX person detector, then RTMPose) rtmlib 0.0.16, 133 points (BODY 23, FACE 68, LEFT_HAND 21, RIGHT_HAND 21).
Settings: mode 'lightweight' (Uni-Sign's choice), onnxruntime; every frame at its display shape; the most confident person per frame.
Coordinates: pixels of the displayed frame (header width x height, depth 0); no z. Confidence: RTMPose's raw score per point, kept as Uni-Sign reads it (not a probability: about 0 to 1.2); a frame without anybody is all 0 with score 0. Frame rate: native, per file (also in annotations.csv).
Note: Poses of the interpreter's corner of the YouTube frame: crop x 0.76-1, y 0.58-1 at the video's resolution (up to 1080p), so header width x height is the crop; add 0.76 x the video width and 0.58 x its height to place them in the full frame.
