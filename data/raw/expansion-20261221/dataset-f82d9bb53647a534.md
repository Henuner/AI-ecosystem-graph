---
dataset_info:
  features:
  - name: file_name
    dtype: string
  - name: hr
    dtype: image
  - name: lr
    dtype: image
  - name: scale
    dtype: int64
  - name: degradation
    dtype: string
  - name: width
    dtype: float64
  - name: height
    dtype: float64
  - name: url
    dtype: string
  - name: caption
    dtype: string
  - name: aspect_ratio
    dtype: float64
  - name: cogvlm_caption
    dtype: string
  - name: quality_score
    dtype: float64
  - name: aesthetic_score
    dtype: float64
  splits:
  - name: train_x4
    num_bytes: 823292888385.232
    num_examples: 129484
  - name: train_x8
    num_bytes: 770219259024.12
    num_examples: 129484
  - name: train_x16
    num_bytes: 755114409439.968
    num_examples: 129484
  - name: validation_x4
    num_bytes: 13293642873.0
    num_examples: 2000
  - name: validation_x8
    num_bytes: 12413143029.0
    num_examples: 2000
  - name: validation_x16
    num_bytes: 12164216623.0
    num_examples: 2000
  - name: test_bicubic_x4
    num_bytes: 13019356637.448
    num_examples: 1984
  - name: test_bicubic_x8
    num_bytes: 12163574530.056
    num_examples: 1984
  - name: test_bicubic_x16
    num_bytes: 11921408222.152
    num_examples: 1984
  - name: test_real_x4
    num_bytes: 11978521014.635
    num_examples: 1935
  - name: test_real_x8
    num_bytes: 11945265931.272
    num_examples: 1984
  - name: test_real_x16
    num_bytes: 11857349905.48
    num_examples: 1984
  download_size: 2624693834862
  dataset_size: 2459383035615.3633
configs:
- config_name: default
  data_files:
  - split: train_x4
    path: data/train_x4-*
  - split: train_x8
    path: data/train_x8-*
  - split: train_x16
    path: data/train_x16-*
  - split: validation_x4
    path: data/validation_x4-*
  - split: validation_x8
    path: data/validation_x8-*
  - split: validation_x16
    path: data/validation_x16-*
  - split: test_bicubic_x4
    path: data/test_bicubic_x4-*
  - split: test_bicubic_x8
    path: data/test_bicubic_x8-*
  - split: test_bicubic_x16
    path: data/test_bicubic_x16-*
  - split: test_real_x4
    path: data/test_real_x4-*
  - split: test_real_x8
    path: data/test_real_x8-*
  - split: test_real_x16
    path: data/test_real_x16-*
license: cc-by-4.0
task_categories:
- image-to-image
- text-to-image
language:
- en
pretty_name: 4KLSDB
size_categories:
- 100K<n<1M
tags:
- 4K
- super-resolution
- text-to-image
- diffusion
- restoration
- native-4K
---

# 4KLSDB: A Large-Scale Dataset for 4K Image Restoration and Generation

<p><strong><a href="https://arxiv.org/abs/2605.24762">DataCV @ CVPR 2026</a> · Accepted 🎉</strong></p>

<p>
  <a href="https://arxiv.org/abs/2605.24762"><img src="https://img.shields.io/badge/arXiv-2605.24762-b31b1b?style=flat-square&logo=arxiv&logoColor=white" alt="arXiv"></a>
  <a href="https://4klsdb.github.io/"><img src="https://img.shields.io/badge/🌐%20Project%20Page-4klsdb.github.io-4a6cf7?style=flat-square" alt="Project Page"></a>
  <a href="https://github.com/taco-group/4KLSDB"><img src="https://img.shields.io/badge/GitHub-Code-181717?style=flat-square&logo=github" alt="Code"></a>
  <a href="https://huggingface.co/datasets/SingleBicycle/4KLSDB"><img src="https://img.shields.io/badge/🤗%20Dataset-4KLSDB-FF6F00?style=flat-square" alt="Dataset"></a>
  <a href="https://huggingface.co/datasets/SingleBicycle/4KLSDB/tree/main/ckpts"><img src="https://img.shields.io/badge/🤗%20Checkpoints-ckpts%2F-FF6F00?style=flat-square" alt="Checkpoints"></a>
</p>

**4KLSDB** is a native-4K image dataset with 129,484 train / 2,000 val / 1,984 test images, spanning nature, urban scenes, people, food, artwork, CGI, animals, and architecture. It supports both image restoration (super-resolution) and 4K text-to-image generation.

**Quick links** · 🌐 [Project page](https://4klsdb.github.io/) · 💻 [Code (GitHub)](https://github.com/taco-group/4KLSDB) · 📄 [Paper (arXiv)](https://arxiv.org/abs/2605.24762) · 🤗 [Dataset](https://huggingface.co/datasets/SingleBicycle/4KLSDB) · 🧱 [Checkpoints](https://huggingface.co/datasets/SingleBicycle/4KLSDB/tree/main/ckpts)

## What's in this repo

```
SingleBicycle/4KLSDB/
├── data/                        # parquet shards — HR + LR (×4 / ×8 / ×16 bicubic and real) + captions
├── metadata.jsonl               # ← LATEST captions (Qwen2.5-VL-7B-Instruct recaptions, 129,484 entries)
├── test_metadata.csv            # test-set metadata sidecar
├── validation_metadata.csv      # val-set metadata sidecar
└── ckpts/                       # 4KLSDB-fine-tuned model checkpoints
    ├── hit_sr/                  # classical SR ×4
    ├── swinir/                  # classical / real SR ×4 (GAN-based)
    ├── mambair/                 # classical SR ×4
    ├── osediff/x4/              # one-step diffusion real-world SR
    ├── seesr/                   # semantics-aware real-world SR
    └── sana/                    # 4096² text-to-image generation
```

## 📝 Captions

**`metadata.jsonl`** is the authoritative caption source from May 2026 onwards. It contains 129,484 entries produced by **Qwen2.5-VL-7B-Instruct** prompted for detailed scene descriptions. Each line is a JSON object:

```json
{"file_name": "0.jpg", "text": "A meticulously restored vintage hot rod, painted in a striking combination of red and white, is displayed in a well-lit showroom..."}
```

The `caption` column inside the existing `data/*.parquet` shards reflects the **original** caption source (LAION-style short captions / CogVLM); we have not rewritten those in-place. Use `metadata.jsonl` for any task that wants the newest, longest, scene-grounded captions (most importantly **4K T2I fine-tuning**).

```python
import json
captions = {}
with open("metadata.jsonl") as f:
    for line in f:
        d = json.loads(line)
        captions[d["file_name"]] = d["text"]
print(captions["0.jpg"][:120])
```

Or via the Hub directly:

```python
from huggingface_hub import hf_hub_download
p = hf_hub_download("SingleBicycle/4KLSDB", "metadata.jsonl", repo_type="dataset")
```

## 🧱 Pre-trained checkpoints (`ckpts/`)

Every model used in the paper is released under `ckpts/<model>/`. They are 4KLSDB-fine-tuned variants of the upstream architectures:

| Folder              | Model                    | Used for                                  |
|---------------------|--------------------------|-------------------------------------------|
| `ckpts/hit_sr/`     | HiT-SR ×4                | classical SR ×4 + cascade ×8 / ×16        |
| `ckpts/swinir/`     | SwinIR-L GAN ×4          | classical / real-world SR ×4              |
| `ckpts/mambair/`    | MambaIR ×4               | classical SR ×4                           |
| `ckpts/osediff/x4/` | OSEDiff ×4               | real-world blind SR                       |
| `ckpts/seesr/`      | SeeSR ×4                 | semantics-aware real-world SR             |
| `ckpts/sana/`       | Sana 1600M @ 4096²       | native 4K text-to-image                   |

Download a single model with the Hub:

```python
from huggingface_hub import snapshot_download
snapshot_download("SingleBicycle/4KLSDB", allow_patterns="ckpts/hit_sr/*",
                  repo_type="dataset", local_dir="./release_ckpts")
```

Or grab everything via the bundled script in [the GitHub repo](https://github.com/taco-group/4KLSDB):

```bash
bash scripts/download_all_ckpts.sh
```

## 📝 Citation

```bibtex
@misc{zhu20264klsdblargescaledataset4k,
      title={4KLSDB: A Large-Scale Dataset for 4K Image Restoration and Generation}, 
      author={Zihao Zhu and Kuan-Ru Huang and Zhaoming Xu and Renjie Li and Bo Wu and Ruizheng Bai and Mingyang Wu and Sayak Paul and Zhengzhong Tu},
      year={2026},
      eprint={2605.24762},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2605.24762}, 
}
```
