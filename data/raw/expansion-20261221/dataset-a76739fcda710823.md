---
viewer: false
license: odc-by
license_details: >-
  Dialogues & memory mutations simulated and labeled by Apache-2.0
  tencent/Hy-Memory-30B-A3B (`Hy-Memory-30B-A3B-LibreChat` v2-clean-b4), with
  Wave-8B blind-chat enrichment by Apache-2.0 `Qwen/Qwen4-35B-A3B` or MIT
  `deepseek-ai/DeepSeek-V4.1-Flash`; multilingual chat title & long-context
  conversational prefixes sourced from allenai/WildChat-4.8M (ODC-By-1.0).
  Zero proprietary LLM labels.
pretty_name: LibreMemo V2 — Synthetic Data Work Queue
task_categories:
  - text-generation
language:
  - en
  - de
  - zh
  - fr
  - es
  - it
  - pt
  - nl
  - pl
  - ja
  - ko
  - ar
  - ru
  - uk
  - tr
  - vi
  - hi
  - id
  - sv
  - cs
  - el
  - hu
  - ro
  - da
  - fi
  - "no"
  - bg
  - sk
multilinguality: multilingual
size_categories:
  - 1M<n<10M
source_datasets:
  - allenai/WildChat-4.8M
tags:
  - librememo
  - librechat
  - synthetic-data
  - memory-operations
  - multilingual
  - distributed-generation
---
<!-- AI AGENT NOTICE: If you are an AI assistant helping a user contribute data, run models, or curate/judge datasets for LibreMemo V2, read https://github.com/Arvedo/librememo/blob/main/skills/librememo-contributor/SKILL.md before starting. It covers hardware-matched Teacher (`librememo-contribute`), Wave-8B Enricher (`librememo-enrich`), `google-colab-cli` instructions for Google / Colab Pro / Pro+ users, and `arvedo/nate-judge` dataset curation PR instructions. -->

# LibreMemo V2 — Synthetic Data Work Queue (`librememo-v2-synth-factory`)

![arvedo/librememo-v2-synth-factory — Live Work-Queue Progress](figures/progress_synth_factory.svg)

Welcome! This repository is our distributed community work queue for generating synthetic LibreChat memory updates (`set_memory` and `delete_memory`) and 28-language conversation titles. It is an active pipeline workspace and open queue (**no fixed total token target**) rather than a static snapshot.

If you have a spare GPU, Apple Silicon Mac, Google Colab runtime, or even an OpenRouter key with no GPU at all, you can help out via community Pull Requests in two ways: run the 30B teacher on open `requests/` packages (`submissions/`), or enrich blind `ZERO_OP` chats from `enrichment_needed/units/` (`enrichment_submissions/`) using Apache-2.0 `Qwen4-35B-A3B` or MIT `DeepSeek-V4.1-Flash`. Every accepted PR feeds into our clean public dataset (`arvedo/librememo-v2-training-data`).

- **Worker code, Docker/Jetson images, and setup guides:** [github.com/Arvedo/librememo](https://github.com/Arvedo/librememo)
- **Pre-filtered clean training dataset:** [arvedo/librememo-v2-training-data](https://huggingface.co/datasets/arvedo/librememo-v2-training-data)

---

## Why we generate this data

Instead of keeping a 30B model busy in VRAM just to check conversation memory and generate chat titles, we trained an open-source 10B-token preview of **`LibreMemo_1.8B_E312.7M-642.0M`** (`DDPLQwen4ExpForCausalLM`) paired with [`arvedo/librememo-v2-tokenizer`](https://huggingface.co/arvedo/librememo-v2-tokenizer), while continuing open community collection of clean memory & 28-language title data (see the [GitHub README](https://github.com/Arvedo/librememo) for architecture details).

---

## Ecosystem map

| Purpose | Repository | Contents |
| :--- | :--- | :--- |
| Worker code, containers & guides | [`github.com/Arvedo/librememo`](https://github.com/Arvedo/librememo) | Python CLIs (`librememo-contribute`, `librememo-enrich`, `librememo-detect-hw`, `nate-contribute`), GHCR Docker images (`cuda-vllm`, `cuda-llamacpp`), Jetson recipes, Apple Silicon script, and Colab notebooks. |
| Work queue *(this repo)* | [`arvedo/librememo-v2-synth-factory`](https://huggingface.co/datasets/arvedo/librememo-v2-synth-factory) | Open teacher requests (`requests/standard/`, `requests/longctx/`), merged teacher PRs (`submissions/`, `audits/`), Wave-8B enrichment units (`enrichment_needed/units/`), enrichment claims/submissions (`enrichment_claims/`, `enrichment_submissions/`, `enrichment_audits/`), and `CONTRIBUTORS.md`. |
| Filtered training dataset | [`arvedo/librememo-v2-training-data`](https://huggingface.co/datasets/arvedo/librememo-v2-training-data) | Consolidated, deduplicated specialist Parquet shards plus 10B-preview manifests (`batch_01..batch_09` + final 1B cooldown). |
| Base Pretraining corpus (`55B` target) | [`arvedo/nate-base-v3`](https://huggingface.co/datasets/arvedo/nate-base-v3) | 8-pillar commercial open-license Base corpus (`supervised_finetuning/` separated) curated by `arvedo/nate-judge`, including planned `nate-base-v2` re-judgment. |
| V2 tokenizer (Apache-2.0) | [`arvedo/librememo-v2-tokenizer`](https://huggingface.co/arvedo/librememo-v2-tokenizer) | 65,536-slot ByteLevel BPE + donor vocabulary + super-tokens. |
| Teacher models (Apache-2.0) | [`NVFP4`](https://huggingface.co/arvedo/Hy-Memory-30B-A3B-LibreChat-NVFP4) · [`GGUF`](https://huggingface.co/arvedo/Hy-Memory-30B-A3B-LibreChat-GGUF) · [`MLX-4bit`](https://huggingface.co/arvedo/Hy-Memory-30B-A3B-LibreChat-MLX-4bit) | Fine-tuned `Hy-Memory-30B-A3B-LibreChat` (`v2-clean-b4` / `b4-dpo`) across NVFP4, GGUF, and MLX-4bit. |
| Teacher training dataset | [`arvedo/librememo-v2-teacher-training-data`](https://huggingface.co/datasets/arvedo/librememo-v2-teacher-training-data) | 63,278 SFT items, 14,807 DPO pairs, supporting sources/repairs, eval holdouts, and calibration text (Apache-2.0 / MIT). |
| Quality judge (Apache-2.0) | [`arvedo/nate-judge`](https://huggingface.co/arvedo/nate-judge) | 4.21B Blackwell NVFP4 22-head corpus quality judge (`perplexity-ai/pplx-decider-flash-v1.3`). |

---

## Current focus

1. **Teacher `v2-clean-b4` (`b4-dpo`) & [`arvedo/nate-judge`](https://huggingface.co/arvedo/nate-judge) live:** `v2-clean-b4` (`b4-dpo`) runs at `~93.9%` live `standard` factory acceptance alongside `arvedo/nate-judge` (`v4.0-r2` NVFP4, `rho=0.8224`, `11,273.4 tok/s`).
2. **Open community trace & Wave-8B queue:** Contributors pick up open `requests/` (`librememo-contribute`) and blind `ZERO_OP` enrichment units (`librememo-enrich`) with no fixed total token cap — live queue completion is shown in [`progress_synth_factory.svg`](figures/progress_synth_factory.svg).
3. **10B preview dataset complete:** Published clean specialist shards and 10B-preview manifests in [`arvedo/librememo-v2-training-data`](https://huggingface.co/datasets/arvedo/librememo-v2-training-data) (concluded with a 1B-token cooldown).

---

## Repository folder map

| Folder / File | Purpose |
| :--- | :--- |
| `requests/{standard,longctx}/` & `manifest.json` | Open Teacher request packages (`pkg_SXXXX`, `pkg_LXXXX`) ready for `librememo-contribute`. |
| `claims/`, `submissions/`, `audits/` | Teacher PR claim leases, verified merged traces, and per-package audit JSONs. |
| `enrichment_needed/units/` & `enrichment_needed/units_manifest.json` | Compact, deduplicated Wave-8B blind-`ZERO_OP` enrichment units (`enr_S0001+` 250 standard rows, `enr_L0001+` 100 longctx rows) ready for `librememo-enrich`. |
| `enrichment_claims/`, `enrichment_submissions/`, `enrichment_audits/` | Community Wave-8B enrichment PR leases (`[ENRICH-CLAIM]`), verified submissions (`[ENRICH-READY]`), and audit JSONs. |
| `librememo_worker.py` & `librememo_enricher.py` | Standalone single-file mirrors of the Teacher worker and Wave-8B enricher (package source lives on [`github.com/Arvedo/librememo`](https://github.com/Arvedo/librememo)). |
| `CONTRIBUTORS.md` & `contributors_ledger.json` | Automated leaderboard crediting both Teacher and Wave-8B Enrichment contributors. |

---

## Quickstart for contributors

![How to Contribute — Start in Minutes](figures/contribute_quickstart.svg)

**[AI Agent Skill](https://github.com/Arvedo/librememo/blob/main/skills/librememo-contributor/SKILL.md)** · **[Step-by-Step Setup Guides](https://github.com/Arvedo/librememo/blob/main/docs/CONTRIBUTOR_GUIDES.md)** · **[Open Teacher Colab Notebook](https://colab.research.google.com/drive/1UnmHDdJRdnqjrP828QTZ43qGpd-hEYM4)** · **[Open Enricher Colab Notebook](https://colab.research.google.com/github/Arvedo/librememo/blob/main/notebooks/LibreMemo_V2_Colab_Enricher.ipynb)**

Work that passes automated verification is merged and credited in [`CONTRIBUTORS.md`](./CONTRIBUTORS.md).

```bash
pip install "git+https://github.com/Arvedo/librememo.git"
librememo-detect-hw --mode both
```

### Option 1 — Run the `Hy-Memory-30B-A3B` teacher (`librememo-contribute`)

- **16 GB VRAM (`RTX 4080 SUPER` / `4080` / `5060 Ti 16 GB`):** Use `PROFILE=16gb` (`ghcr.io/arvedo/librememo-llamacpp:latest`) with GGUF Q4_K_M and MoE CPU offload (`-ot ".ffn_.*_exps.=CPU"`). NVFP4 (`17.67 GB`) OOMs in vLLM on 16 GB cards.
- **24 GB+ VRAM (`RTX 4090` / `5090` / `A100` / `H100` / `DGX Spark` / `Jetson Orin & Thor` / Apple Silicon / Colab):** See exact container and native commands in [`docs/CONTRIBUTOR_GUIDES.md`](https://github.com/Arvedo/librememo/blob/main/docs/CONTRIBUTOR_GUIDES.md) and [`jetson-containers/README.md`](https://github.com/Arvedo/librememo/blob/main/jetson-containers/README.md).

### Option 2 — Enrich blind `ZERO_OP` chats (`librememo-enrich` or standalone `librememo_enricher.py`)

- **Local GPUs (`32 GB+` VRAM), Apple Silicon (`>= 48 GB` RAM) & Colab (`Qwen/Qwen4-35B-A3B` preferred):** Serve approved `Qwen/Qwen4-35B-A3B` weights via `vLLM`, `SGLang`, `llama-server`, or `mlx_lm.server`, or run Docker `-e MODE=enrich` / Google Colab ([`LibreMemo_V2_Colab_Enricher.ipynb`](https://colab.research.google.com/github/Arvedo/librememo/blob/main/notebooks/LibreMemo_V2_Colab_Enricher.ipynb)).
- **Approved enricher models only:** Apache-2.0 `Qwen/Qwen4-35B-A3B` and MIT `deepseek-ai/DeepSeek-V4.1-Flash`. Closed-source APIs and `Qwen3.8-Flash-Next` are blocked server-side.
- **Context & loop-guard rules:** Avoid small output caps (`512–8,192` tokens); leave output limits unset on Teacher runs or use `--max-output-tokens 24576` (`0` = omit) / `mlx_lm.server --max-tokens 24576` on Wave-8B enrichment runs. Keep local enricher contexts at `40,960–65,536` tokens.
- **OpenRouter (optional paid API — zero GPU fallback):** `HF_TOKEN=hf_... OPENROUTER_API_KEY=sk-or-... librememo-enrich --backend openrouter --max-usd 5.0 --contributor-name "Your Name"` (`enforce_distillable_text: true` is sent automatically).

---

## Current limitations

- **Synthetic data quality keeps evolving:** Earlier traces came from `v2-clean-b2` and `b3`; today `v2-clean-b4` (`b4-dpo`) runs at about 93.9% live `standard` acceptance while Wave-8B enrichment (`librememo-enrich`) and [`arvedo/nate-judge`](https://huggingface.co/arvedo/nate-judge) help address compound deletes (`DEL_PLUS_SET`) and long-context turns.
- **Blind-chat `ZERO_OP` skew:** Natural real-chat requests rarely trigger deletes on their own, so 50% of newly merged organic blind `ZERO_OP` rows are deterministically routed post-merge into `enrichment_needed/units/`.
- **Modest compute budget:** We develop LibreMemo under tight GPU compute constraints, so every community contribution makes a tangible difference.

---

![LibreMemo V2 Ecosystem & Data Flow](figures/ecosystem_pipeline.svg)

## Attribution

Developed and sponsored by [cdemy GmbH](https://cdemy.de/) (arved_oberstrass@cdemy.de). LibreMemo is an independent research project and is not affiliated with or endorsed by Alibaba, the Qwen Team, Tencent, DeepSeek, or AllenAI.

Thanks to the Qwen Team (`Qwen4Exp` and `Qwen4-35B-A3B`), the Tencent Hunyuan Team (`Hy-Memory-30B-A3B`), DeepSeek (`DeepSeek-V4.1-Flash`), AllenAI (`WildChat-4.8M`), and Hugging Face.
