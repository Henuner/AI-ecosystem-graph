---
license: apache-2.0
task_categories:
- image-classification
- object-detection
- image-segmentation
language:
- en
pretty_name: VLM Plant Sim
size_categories:
- 10K<n<100K
tags:
- plant-simulation
- helios
- fspm
- vision-language-models
- cowpea
- agriculture
---

# VLM Plant Sim

Official dataset for **Using Vision Language Foundation Models to Generate Plant Simulation Configurations via In-Context Learning** (arXiv:2603.08930v2).

| | |
|---|---|
| **Paper** | Using Vision Language Foundation Models to Generate Plant Simulation Configurations via In-Context Learning |
| **Authors** | Heesup Yun, Isaac Kazuo Uyehara, Earl Ranario, Lars Lundqvist, Christine H. Diepenbrock, Brian N. Bailey, J. Mason Earles (University of California, Davis) |
| **arXiv** | [2603.08930](https://arxiv.org/abs/2603.08930) · [PDF](https://arxiv.org/pdf/2603.08930) · DOI [10.48550/arXiv.2603.08930](https://doi.org/10.48550/arXiv.2603.08930) |
| **Versions** | [v1](https://arxiv.org/abs/2603.08930v1) (2026-03-09) · [v2](https://arxiv.org/abs/2603.08930v2) (2026-09-22, current) |
| **Code** | [github.com/heesup/vlm-plant-sim](https://github.com/heesup/vlm-plant-sim) |
| **LoRA Weights** | [heesup/gemma4-31b-vlm-plant-sim-lora](https://huggingface.co/heesup/gemma4-31b-vlm-plant-sim-lora) · [heesup/qwen3.5-27b-vlm-plant-sim-lora](https://huggingface.co/heesup/qwen3.5-27b-vlm-plant-sim-lora) |

## Splits & Contents
- `synthetic` (2800): Helios 3D cowpea plot simulations (560 plots across 40 beds x 14 tiers x 5 DAPs: 10, 30, 50, 70, 90). Includes radiometric JPEGs (`data/synthetic/`), 6-class organ-level YOLO boxes (`internode`, `petiole`, `leaf`, `floral_bud`, `flower`, `pod`) and COCO segmentation masks (`data/synthetic/annotations/`), scene/camera/params JSONs (`data/synthetic/metadata/`), and plant XMLs (`data/synthetic/xml/`).
- `real` (560): 2025 Davis cowpea drone orthophoto patches (`data/real/`, beds 1-8 x 14 tiers x 5 DAPs: 10, 28, 49, 70, 87). Includes:
  - `data/real/metadata/`: 1,120 field ground-truth `*_params.json` configurations covering beds 1-16 (beds 1-8 linked in `manifests/real.*`).
  - `data/real/golden_fewshot_set.json`: Real 3-shot few-shot example set (DAP 10, 49, 87).
  - `data/real/field_sources/`: Field source files (`Davis_2025_Chlorophyll_scaled.csv`, `interpolated_ch_real_ortho_2025.csv`, `Plot-Boundary-WGS84.geojson`, `template.json`).
- `real_dap10_boxes` (224): Annotated DAP 10 LabelMe plant bounding-box subset (`data/initial_plant/`, plots 1-16).
- `twin`: Five real T4 rover cowpea frames (2023) with their refined digital twins (`data/twin/`, see its README).

## Notes
- Real split intentionally excludes model inference outputs (`*.json` and `*.md`) from evaluation runs.
- Initial-plant split includes only samples where both `*_orig.json` and `*_orig.png` exist.
- `data/real/golden_fewshot_set.json` is a fixed evaluation snapshot from the HELIOS_20260215 materialization (DAP 10, 49, 87). `scripts/prompt_generation.py` loads `{dataset_dir}/golden_fewshot_set.json` when present and otherwise auto-selects one example per DAP tercile (early/mid/late), so a freshly generated set may differ slightly.
- Materialization mode used for this package: `none`.

## Files
- `manifests/synthetic.csv` and `manifests/synthetic.jsonl`
- `manifests/real.csv` and `manifests/real.jsonl`
- `manifests/initial_plant.csv` and `manifests/initial_plant.jsonl`
- `summary.json`

## Citation
```bibtex
@article{yun2026image2plant,
  title={Using Vision Language Foundation Models to Generate Plant Simulation Configurations via In-Context Learning},
  author={Yun, Heesup and Uyehara, Isaac Kazuo and Ranario, Earl and Lundqvist, Lars and Diepenbrock, Christine H. and Bailey, Brian N. and Earles, J. Mason},
  journal={arXiv preprint arXiv:2603.08930},
  year={2026},
  eprint={2603.08930},
  archivePrefix={arXiv},
  primaryClass={cs.CV},
  doi={10.48550/arXiv.2603.08930},
  url={https://arxiv.org/abs/2603.08930}
}
```
