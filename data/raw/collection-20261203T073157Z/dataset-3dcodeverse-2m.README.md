---
license: cc-by-nc-sa-4.0
task_categories:
  - text-to-3d
  - image-to-3d
  - text-generation
language:
  - en
tags:
  - 3d
  - code-generation
  - procedural-3d
  - blender
  - cadquery
  - glsl
  - threejs
  - openscad
  - urdf
pretty_name: 3DCodeVerse-2M
size_categories:
  - 1M<n<10M
configs:
  - config_name: default
    data_files:
      - split: text
        path: data/text/*.parquet
  - config_name: index
    data_files:
      - split: train
        path: viewer/*.parquet
  - config_name: bioinspired3d_instances_geo
    data_files:
      - split: train
        path: bioinspired3d/instances_geo*/metadata.parquet
  - config_name: bioinspired3d_instances_tex
    data_files:
      - split: train
        path: bioinspired3d/instances_tex*/metadata.parquet
  - config_name: thingiverse_blender_5_0
    data_files:
      - split: train
        path: thingiverse/blender_5_0*/metadata.parquet
  - config_name: thingiverse_blender_5_1_2_parametric
    data_files:
      - split: train
        path: thingiverse/blender_5_1_2_parametric*/metadata.parquet
extra_gated_heading: Access 3DCodeVerse
extra_gated_prompt: >-
  3DCodeVerse is shared for non-commercial research (CC BY-NC-SA 4.0; per-source
  licenses also apply). Please tell us who you are to access the data. The
  information you provide is visible to the dataset authors.
extra_gated_fields:
  Full name: text
  Affiliation (company / university): text
  Country: country
  Intended use: text
  I will use 3DCodeVerse only for non-commercial research and will respect each source license: checkbox
  I will attribute 3DCodeVerse and the original sources in any resulting work: checkbox
extra_gated_button_content: Request access
---

# 3DCodeVerse-2M

**A large-scale corpus of standalone, executable 3D code** — Blender Python, CadQuery, GLSL, Three.js, OpenSCAD and URDF — released with the paper
[**3DCodeVerse: Exploring 3D Worlds as Code**](https://arxiv.org/abs/2610.22341).

📄 [Paper](https://arxiv.org/abs/2610.22341) · 🤗 [Paper page](https://huggingface.co/papers/2610.22341) · 🌐 [Project page](https://3dcodeverse.com) · 💻 [Code](https://github.com/gaoypeng/3dcodeverse) · 🧩 [Collection](https://huggingface.co/collections/3dcodeverse/3dcodeverse)

Each program is packaged with the files it needs to run in its declared environment, plus rendered views,
captions (instruction / detailed description / construction procedure) and, where available, meshes and
verification records. The `default` config merges everything into **2,028,286 training rows** (program × caption type)
on one schema, ready for `datasets` and LLaMA-Factory.

## Quick start

```python
from datasets import load_dataset

ds = load_dataset("3dcodeverse/3dcodeverse-2m", split="text")   # 2,028,286 rows, text only
ds = ds.filter(lambda r: r["source"] == "deepcad" and r["caption_type"] == "instruction")
```

Each row is a ShareGPT record (`system`, `conversations` = human prompt → gpt code) plus filter columns:
`source`, `subset`, `variant`, `caption_type`, `compiles`, `repair`, `n_tokens`, `model`.
Nothing is pre-filtered — e.g. GLSL rows with `compiles == False` are kept, so select with a predicate.

## Contents

| Source (folder) | Language | Content | Rows in `text` | Origin license |
|---|---|---|---:|---|
| `shadertoy` | GLSL | shaders, multi-pass flattened, compile-checked | 972,014 | per shader, mostly CC BY-NC-SA |
| `deepcad` | CadQuery | CAD models converted from DeepCAD sequences | 765,676 | MIT |
| `3dcodebench` | Blender Python | Infinigen-derived procedural objects ([3DCodeBench](https://huggingface.co/datasets/YipengGao/3DCodeBench)) | 170,188 | BSD-3-Clause |
| `articraft` | CadQuery + URDF | articulated objects | 71,850 | CC BY 4.0 |
| `bioinspired3d` | Blender Python | from [lamm-mit/Bioinspired3D](https://huggingface.co/datasets/lamm-mit/Bioinspired3D) | 33,287 | MIT |
| `thingiverse` | OpenSCAD | parametric models | 6,989 | per item |
| `threejs_coding_agent` | Three.js (HTML) | agent-written scenes, zero JS errors in headless Chromium | 3,050 | CC BY 4.0 |
| `animation2code` | HTML / CSS / JS | web animations | 2,834 | per item |
| `blender_coding_agent` | Blender Python | agent-written objects and scenes | 2,398 | CC BY 4.0 |
| **Total** | | | **2,028,286** | dataset: CC BY-NC-SA 4.0 |

Also in the repo, not yet in the merged `text` split: `procthor/` (scene specs → Blender / Three.js reconstructions,
train/val/test), `threejs_repos/` (multi-file Three.js / R3F projects), `3dcodeverse_harness/` and `tsh_runs/`
(programs and run logs produced by the 3DCodeVerse harness), and:

| Folder | Language | Content | Samples |
|---|---|---|---:|
| `thingiverse/blender_5_0*` | Blender Python (5.0) | Blender translations of the `thingiverse/openscad` models (same keys); hybrid native CSG + `assets/reference_mesh.json` fallback | 1,193 |
| `thingiverse/blender_5_1_2_parametric*` | Blender Python (5.1.2) | parametric Blender projects translated from `redcathode/thingiverse-openscad`, original `.scad` kept under `openscad/`; all passed validate / execute / render / GLB export | 6,919 |

`thingiverse/blender_*` were merged on 2026-11-07 from the former private repos
`thingiverse-openscad-blender-5-0` and `thingiverse-openscad-blender-5-1-2-parametric`.

## Layout

```
<source>/                         one folder per origin
  <subset>/<sample>/              a self-contained, runnable sample
    code.py | *.html | *.scad …   the program
    meta.json                     id, language, environment, source, license, renders[]
    captions.json                 {instruction, detailed, …}
    renders/                      multi-view PNGs (+ object.glb where available)
  <subset>_llamafactory*/         the same samples as ShareGPT parquet
                                  (_text = text prompt, _img / _imgtext = with reference renders)
  pair_renders/                   448px JPEG renders referenced by the _img / _imgtext rows
data/text/                        all *_llamafactory* text rows merged on one schema (default config)
viewer/                           one row per sample for the dataset viewer (index config)
_reports/                         QC records: folder index, dedup, GLSL compile reports
dataset_info_text.json            LLaMA-Factory registry, text-only subsets
dataset_info_image.json           LLaMA-Factory registry, image subsets
```

## Training with LLaMA-Factory

**Text-only** — read straight from the Hub:

```yaml
dataset_dir: REMOTE:3dcodeverse/3dcodeverse-2m
dataset: 3dcv_shadertoy__33_text,3dcv_deepcad__v1_text   # names from dataset_info_text.json
template: qwen3_5
```

**With images** — download first; `REMOTE:` does not resolve relative image paths:

```bash
huggingface-cli download 3dcodeverse/3dcodeverse-2m --repo-type dataset --local-dir ./3dcodeverse \
  --include "*_llamafactory_*/*" "*/pair_renders/*" "dataset_info*.json"
```

```yaml
dataset_dir: ./3dcodeverse
media_dir: ./3dcodeverse
dataset: 3dcv_3dcodebench__factories_geo_imgtext
template: qwen3_5
```

## License

The dataset is released under **CC BY-NC-SA 4.0** for non-commercial research. Each source keeps its own
license (table above); where they differ, the stricter terms apply.

## Citation

```bibtex
@misc{gao2026_3dcodeverse,
  title  = {{3DCodeVerse}: Exploring {3D} Worlds as Code},
  author = {Gao, Yipeng and Zeng, Ziyao and Huang, Jinfa and Li, Yijiang and Xiong, Haolin and
            Qin, Wang and Yu, Xinlei and Yao, Youheng and Zhang, Jie and Lin, Kun-Yu and
            Liu, Rong and Zhao, Yinyuan and Zhao, Yajie and Guo, Meiqi and Luo, Jiebo and
            Shu, Lei and Ge, Yunhao and Hu, Xinyu and Itti, Laurent},
  year   = {2026},
  eprint = {2610.22341},
  archivePrefix = {arXiv},
  primaryClass = {cs.CV},
  url    = {https://arxiv.org/abs/2610.22341}
}
```
