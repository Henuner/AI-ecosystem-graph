---
pretty_name: DesignWorld-SFT
license: other
license_name: designworld-data-notice
license_link: https://huggingface.co/datasets/perpetual-research/designworld-sft/blob/main/NOTICE.md
language:
- en
task_categories:
- image-text-to-text
tags:
- computer-use
- gui-agent
- agent-traces
- trajectories
- design
- openenv
size_categories:
- 10K<n<100K
configs:
- config_name: real_inkscape
  data_files: data/real_inkscape/v*-*.parquet
- config_name: real_penpot
  data_files: data/real_penpot/v*-*.parquet
- config_name: real_impress
  data_files: data/real_impress/v*-*.parquet
- config_name: real_draw
  data_files: data/real_draw/v*-*.parquet
- config_name: real_scribus
  data_files: data/real_scribus/v*-*.parquet
- config_name: real_onlyoffice
  data_files: data/real_onlyoffice/v*-*.parquet
- config_name: real_photocraft
  data_files: data/real_photocraft/v*-*.parquet
- config_name: real_drawio
  data_files: data/real_drawio/v*-*.parquet
- config_name: gui_figma
  data_files: data/gui_figma/v*-*.parquet
- config_name: gui_canva
  data_files: data/gui_canva/v*-*.parquet
- config_name: gui_photoshop
  data_files: data/gui_photoshop/v*-*.parquet
- config_name: gui_slides
  data_files: data/gui_slides/v*-*.parquet
- config_name: gui_powerpoint
  data_files: data/gui_powerpoint/v*-*.parquet
- config_name: gui_inkscape
  data_files: data/gui_inkscape/v*-*.parquet
- config_name: html
  data_files: data/html/v*-*.parquet
- config_name: tools
  data_files: data/tools/v*-*.parquet
- config_name: catalog
  data_files: catalog/traces.parquet
- config_name: designs
  data_files: catalog/designs.parquet
---

# DesignWorld-SFT

<p align="center"><img src="https://huggingface.co/FineEnvs/DesignWorld-35B-RL/resolve/main/assets/banner.jpg" alt="DesignWorld" width="100%"></p>

<p align="center">A <a href="https://perpetualresearch.si"><b>Perpetual Research</b></a> release, built in collaboration with Hugging Face's <a href="https://huggingface.co/FineEnvs"><b>FineEnvs</b></a> team · real apps run in <a href="https://www.daytona.io"><b>Daytona</b></a> sandboxes</p>

<p align="center"><a href="https://perpetualresearch.si/designworld/">Blog</a> · <a href="https://huggingface.co/collections/FineEnvs/designworld-6b0d2eaea75522cac763304d">Collection</a> · <a href="https://huggingface.co/spaces/FineEnvs/designworld-env">Environment</a> · <a href="https://huggingface.co/datasets/perpetual-research/designworld-bench">Benchmark</a> · <a href="https://huggingface.co/datasets/perpetual-research/designworld-sft">SFT data</a> · <a href="https://huggingface.co/spaces/FineEnvs/designworld-explorer">Explorer</a> · <a href="https://huggingface.co/FineEnvs/DesignWorld-35B-SFT">SFT model</a> · <a href="https://huggingface.co/FineEnvs/DesignWorld-35B-RL">RL model</a> · <a href="https://github.com/adithya-s-k/FineEnvs/tree/main/10-design-world">Code</a></p>

> [!TIP]
> **50,000+ more verified trajectories are available to license**: 66,000+ in all, 4,700+ hours of design work across
> all 14 apps, verified to the same standard, plus custom trajectories from your own designs.
> **[founders@vibemotion.ai](mailto:founders@vibemotion.ai?subject=DesignWorld%20data)**

DesignWorld-SFT is a dataset of computer-use trajectories that rebuild layered graphic designs in 14 graphic-design
apps. In each trajectory, an agent gets a target design and an empty document. It rebuilds the design from
screenshots alone, with mouse and keyboard, and saves it. Every trajectory is verified against its target before it
is kept.

The training set has **16,140 trajectories**: about 1,170 hours of recorded design work and 2.2 million
screenshots, with a median of 126 steps per trajectory. It is built from 1,296 designs, and most of them are built
in all 14 apps. That makes DesignWorld-SFT one of the largest verified trajectory datasets for graphic-design
software.

Fine-tuning Qwen3.6-35B-A3B on it gives DesignWorld-35B-SFT. On
[DesignWorld-Bench](https://huggingface.co/datasets/perpetual-research/designworld-bench), its score rises from 4.1
to 35.6, with the 200-screenshot history it was trained on. The
[DesignWorld report](https://perpetualresearch.si/designworld) describes the data and the model, and the
[DesignWorld explorer](https://huggingface.co/spaces/FineEnvs/designworld-explorer) replays any trajectory
in the browser.

## How the trajectories were made

The trajectories come from practitioner workflows that design experts authored for each of the 14 apps. Each workflow
is executed in the running application. The workflows work the way designers do:

- they search folders for the right image;
- they drag and nudge layers into place;
- they check the target again mid-build;
- now and then they make a realistic mistake and correct it.

Each step keeps only what an agent could see and do: the screenshot, a short note grounded in it, and the actions.
When the trajectory ends, the environment's grader parses the app's saved file into layers and scores it against the
target. Only trajectories that pass this check enter the training set.

**Apps.** 8 real applications run in [Daytona](https://www.daytona.io) sandboxes, with native file dialogs, units
and formats. 6 browser replicas are editors we built ourselves, each modeled on a commercial app. The replicas are our
own software and are not affiliated with the apps they are modeled on. A config's name gives its app:

| Config | App | Kind |
| --- | --- | --- |
| `real_inkscape` | Inkscape | real app, open environment |
| `real_penpot` | Penpot | real app, open environment |
| `real_impress` | LibreOffice Impress | real app |
| `real_draw` | LibreOffice Draw | real app |
| `real_scribus` | Scribus | real app |
| `real_onlyoffice` | ONLYOFFICE | real app |
| `real_photocraft` | PhotoCraft | real app |
| `real_drawio` | draw.io | real app |
| `gui_figma` | Studio (Figma-like) | browser replica, open environment |
| `gui_canva` | Template (Canva-like) | browser replica, open environment |
| `gui_photoshop` | Pixel (Photoshop-like) | browser replica, open environment |
| `gui_slides` | Deck (Google Slides-like) | browser replica, open environment |
| `gui_powerpoint` | Present (PowerPoint-like) | browser replica, open environment |
| `gui_inkscape` | Vector (Inkscape-like) | browser replica, open environment |
| `html`, `tools` | the canvas written as HTML; structured tool calls | 30-trace pilots, not in the training set |

The 8 open environments are in [FineEnvs](https://github.com/adithya-s-k/FineEnvs/tree/main/10-design-world). The
other 6 real apps are available for hosted evaluation.

## What this repository contains

The repository holds 18,332 trajectories. The training set is a filter on them, and `sft/` lists it.

```
summary.json                  training-set counts by app
catalog/traces.parquet        one row per trajectory, without images (config `catalog`)
catalog/designs.parquet       one row per design: format, category, tier, layers, which apps have a training
                              trajectory, train or eval split (config `designs`)
catalog/missing_images.json   trajectories left out of data/ because a screenshot was lost
data/<config>/*.parquet
                              the trajectories with their screenshots, one row per row group
sft/train.jsonl, eval.jsonl   the training set: {trace_id, task_id, config, shard, row} for 16,043 + 97 trajectories
previews/<config>/<trace_id>.webp
                              the final screen of each trajectory, 480 px (the catalog's `preview` column)
targets/<task_id>.webp        each design's target, 480 px
```

**Training set.** A trajectory is in the training set when it meets all of these:

- `status == "kept"`;
- `latest` is true, so it is the newest kept trajectory of its design in its app;
- the quality gate passed (`quality_gate` is `pass` or null).

`eval.jsonl` holds 1% of the designs, chosen by hashing the task id. These designs are disjoint from the 30 designs of
DesignWorld-Bench.

**Rows.** Rows use the `cua-v1` schema of DesignGym (`designgym.cua_format`):

| Column | Meaning |
| --- | --- |
| `messages` | The conversation in OpenAI chat format: the system prompt, the task with the target image, and assistant turns with `tool_calls` (screenshot, click, drag, type, key, scroll, `view_reference`, `submit` and others), each followed by its tool result and screenshot. `trainable` marks the assistant turns to train on. |
| `images` | Every image in the conversation, in order: WebP or PNG bytes. |
| `tools` | The tool schemas, as JSON. |
| `task_id`, `design_id`, `mode`, `surface`, `editor`, `screen`, `coordinates` | The task and the app, its look (theme, layout, file dialog) and the screen (1280 × 800). |
| `reward`, `turns`, `actions`, `n_elements`, `mistakes` | The grader's score of the saved file (0 to 1), the length, the number of layers and the mistakes the trajectory corrects. |
| `trace_id`, `set`, `status`, `version`, `latest`, `superseded_by`, `quality_gate`, `recorded_at` | Bookkeeping. `status`, `latest` and `quality_gate` select the training set (above). |

## Load it

The shards keep one trajectory per row group, so one trajectory is one ranged read:

```python
import json
import pyarrow.parquet as pq
from huggingface_hub import HfFileSystem, hf_hub_download

repo = "perpetual-research/designworld-sft"
train = [json.loads(l) for l in open(hf_hub_download(repo, "sft/train.jsonl", repo_type="dataset"))]
t = train[0]                                   # {trace_id, task_id, config, shard, row}

fs = HfFileSystem()
with fs.open(f"datasets/{repo}/{t['shard']}") as f:
    row = pq.ParquetFile(f).read_row_group(t["row"]).to_pylist()[0]
print(row["editor"], row["reward"], len(row["messages"]), len(row["images"]))
```

Each config can also be loaded with `datasets`. Stream it, since a config is about 10 GB:

```python
from datasets import load_dataset

penpot = load_dataset("perpetual-research/designworld-sft", "real_penpot", split="train", streaming=True)
clean = penpot.filter(lambda r: r["status"] == "kept" and r["latest"] and r["quality_gate"] in ("pass", None))

catalog = load_dataset("perpetual-research/designworld-sft", "catalog", split="train").to_pandas()
```

The SFT trainer in [FineEnvs](https://github.com/adithya-s-k/FineEnvs/tree/main/10-design-world/training/sft)
trains on this data. See `train.py --data-source` for the ways it can read the data.

Files outside the paths listed above are from an earlier release and are not used by the configs.

## Source data and licence

The designs are adapted from the corpus of layered graphic designs released with CanvasVAE (Yamaguchi, ICCV 2021).
They are re-set in more than 260 open fonts. The data is under CDLA-Permissive-2.0, and the design templates are
© VistaCreate. See [NOTICE.md](NOTICE.md). Product names belong to their owners.

## Citation

```bibtex
@misc{perpetual2026designworld,
  title  = {DesignWorld: Benchmarking and Learning Visual Design Craft for Computer-Use Agents},
  author = {{Perpetual Research}},
  year   = {2026},
  url    = {https://perpetualresearch.si/designworld}
}

@inproceedings{yamaguchi2021canvasvae,
  title     = {CanvasVAE: Learning to Generate Vector Graphic Documents},
  author    = {Yamaguchi, Kota},
  booktitle = {Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV)},
  year      = {2021}
}
```

DesignWorld is a Perpetual Research release built in collaboration with Hugging Face's [FineEnvs](https://huggingface.co/FineEnvs)
team. The real apps run in [Daytona](https://www.daytona.io) sandboxes; thanks to Daytona for supporting this work.

Perpetual is a research lab crafting RL environments for creative intelligence. Contact: founders@vibemotion.ai ·
[@perpetual_si](https://x.com/perpetual_si)
