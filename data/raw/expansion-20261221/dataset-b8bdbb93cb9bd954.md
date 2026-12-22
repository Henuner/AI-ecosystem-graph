---
license: apache-2.0
task_categories:
  - robotics
  - image-text-to-text
tags:
  - robotics
  - robot-use-agent
  - embodied-ai
  - continual-pretraining
  - robodesk
  - spar
---

# SPAR-CPT-RoboDesk

Pre-tokenized, 16K-packed **Embodied Continual Pre-Training (CPT)** corpus derived from the open-source [MeituanRobotics/RoboDesk](https://huggingface.co/datasets/MeituanRobotics/RoboDesk) collection (all 6 sources, 846 datasets, 306,202 real-robot episodes) for **SPAR: Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment** (*Meituan Robotics*).

| [Project Page](https://manyuan97.github.io/spar/) | [Technical Report](https://github.com/manyuan97/spar/blob/main/assets/paper/SPAR_Technical_Report.pdf) | [GitHub](https://github.com/manyuan97/spar) | [Collection](https://huggingface.co/collections/manyuan97/spar) |

## Overview

Raw 15–30 Hz teleoperation logs are converted through SPAR's four-stage geometry-preserving setpoint tokenizer (dual-branch $SO(3)$ unwrapping, chord- and SLERP-bounded segmentation, dual-threshold Schmitt-trigger gripper alignment, and stationary-run compression), formatted into four complementary native JSON `ΔEEF` pre-training tasks for `Qwen/Qwen3.5-9B`, and packed via Best-Fit Decreasing into **16,384-token** pack-locality shards (**98.50% fill rate**, zero aspect distortion across `448×320` and `512×288` buckets).

- **Total Real-Robot Episodes:** `306,202` (from `306,409` targets; `99.93%` pass rate, `0` missing MP4s)
- **Valid CPT Samples:** `2,684,938` (`subtask_multiturn`: `1,109,387` · `idm`: `782,776` · `multistep_waypoints`: `460,707` · `rot_multiturn`: `278,182` · `grounding_2d3d`: `53,886`)
- **Packed 16K Rows:** `537,715` across `211` shards (`8.68B` expanded tokens · `1.52B` supervised tokens · `31,799,367` JPEGs)
- **Zero Simulation Overlap:** Strictly real-world trajectories (zero overlap with LIBERO, RoboDojo, RoboTwin 2.0, RoboCasa, or CALVIN)

## Composition by Source

| Source (`by_source/`) | Robot Morphologies | Datasets | Episodes | 16K Rows | Expanded Tokens | Shards | JPEG `.bin` Size |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `agibotworld-beta` | Bimanual 14-DoF Humanoid (3-cam) | 160 | 133,831 | 262,991 | 4.24B | 90 | 403.29 GiB |
| `droid` | Single-Arm 7-DoF Franka Panda (3-cam) | 159 | 58,203 | 70,591 | 1.14B | 39 | 119.66 GiB |
| `robocoin` | Multi-Platform Dual-Arm (Piper, Realman, AgileX, G1, R1) | 179 | 51,064 | 97,606 | 1.57B | 37 | 89.87 GiB |
| `galaxea-open-world` | Bimanual 14-DoF Mobile Torso (3-cam) | 172 | 19,454 | 45,632 | 0.74B | 13 | 71.27 GiB |
| `robomind-v1.2` | AgileX Dual-Arm & Franka (1/3-cam, Dual) | 158 | 33,708 | 39,180 | 0.63B | 25 | 40.17 GiB |
| `let-base` | Bimanual 14-DoF Tabletop (3-cam) | 18 | 9,942 | 21,715 | 0.35B | 7 | 34.62 GiB |
| **Total (`all_full/`)** | **6 Sources · 13 Embodiment Groups** | **846** | **306,202** | **537,715** | **8.68B** | **211** | **758.89 GiB** |

## Ready-to-Use Balanced Presets (`selections/`)

Train directly with zero repacking via `selection.json` + `rows.npy` in `spar.training.packed_reader.PackedNpySource`:

- **`selections/balanced_6src_norepeat/selection.json`** — `271,436` unique 16K rows (`~4.45B` tokens), 6-source balanced weights (`agibotworld-beta 0.30`, `robocoin 0.20`, `droid 0.18`, `galaxea-open-world 0.12`, `robomind-v1.2 0.12`, `let-base 0.08`), zero row repetition.
- **`selections/balanced_6src_500k_rep/selection.json`** — `500,000` 16K rows (`~8.19B` tokens), same 6-source balanced mixture with bounded upsampling (max `1.84×`).

## Repository Layout

All index files (`output.index`), selection manifests (`selection.json`), and shard metadata (`*_metas.data`) use **portable relative paths** — download locally and point `SPAR` directly at the index file with zero path rewriting:

```text
SPAR-CPT-RoboDesk/
├── all_full/
│   ├── output.index              # Full 211-shard index (537,715 rows)
│   ├── row_sources.json          # Per-shard row ranges & metadata
│   └── summary.json              # Compact dataset statistics
├── by_source/
│   ├── <source>/output.index     # Per-source index (agibotworld-beta, droid, galaxea-open-world, let-base, robocoin, robomind-v1.2)
│   └── <source>.index            # Flat per-source index alias
├── selections/
│   ├── balanced_6src_norepeat/   # selection.json + rows.npy (271,436 unique rows)
│   └── balanced_6src_500k_rep/   # selection.json + rows.npy (500,000 balanced rows)
├── shards/
│   └── chunk_0000_*/
│       ├── part-0000_frames.bin            # Pack-locality contiguous JPEG container
│       ├── part-0000_tokens.data.npy       # Packed 16K Qwen3.5 token IDs
│       ├── part-0000_token_types.data.npy  # Supervision mask (31=ignore, 32=supervised)
│       ├── part-0000_metas.data            # Per-row JSONL metadata (relative bin_path)
│       └── part-0000_metas.data.offsets.npy
└── AUDIT_SUMMARY.json
```

## Quick Start

```bash
# Download a single source (e.g. robocoin) or the full corpus
hf download manyuan97/SPAR-CPT-RoboDesk --repo-type dataset --local-dir ./SPAR-CPT-RoboDesk
```

```python
from spar.training.packed_reader import PackedNpySource

# Load full corpus with balanced no-repeat preset (portable relative paths)
src = PackedNpySource(
    index_path="./SPAR-CPT-RoboDesk/all_full/output.index",
    packed_length=16384,
    row_selection="./SPAR-CPT-RoboDesk/selections/balanced_6src_norepeat/selection.json",
)
tokens, token_types, meta = src.read_raw_row(0)
print("Rows:", len(src), "| Source:", meta["source"], "| Tasks:", meta["task_types"])
```

See [`examples/train/stage1_cpt`](https://github.com/manyuan97/spar/tree/main/examples/train/stage1_cpt) for full Stage-1 CPT launch scripts.

## Citation

```bibtex
@article{zhang2026spar,
  title   = {SPAR: Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment},
  author  = {Zhang, Manyuan and Zhang, Pingrui and Lin, Jinjia and Wan, Guanglu and Hu, Jie},
  journal = {arXiv preprint},
  year    = {2026},
  url     = {https://github.com/manyuan97/spar}
}
```
