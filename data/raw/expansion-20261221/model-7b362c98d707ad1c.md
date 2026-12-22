---
license: apache-2.0
license_link: https://www.apache.org/licenses/LICENSE-2.0
base_model: nokeepai/Qwen4-35B-A3B-Unbound
base_model_relation: quantized
pipeline_tag: image-text-to-text
language:
- en
- zh
- multilingual
tags:
- qwen4
- qwen4_moe
- moe
- unbound
- uncensored
- nokeep-labs
- basalt
---

![Qwen4-35B-A3B-Unbound v2.0 (Basalt) by nokeep labs — standalone full-weight conversion from verified v2.0 BF16 weights.](assets/qwen4-unbound-banner-16x9.png)

<div align="center">

# Qwen4-35B-A3B-Unbound v2.0 (Basalt)

**Standalone **Basalt** NVIDIA Blackwell (`sm_120`) release shipping both **`NVFP4` (`32.02 GiB`)** and **`NVFP4-PLE-Q8_0` (`41.56 GiB`)** packs — live verified `3/3` EN/DE/RU on both packs.**

[![Format Verified](https://img.shields.io/badge/Blackwell%20sm__120-2%20Packs%20Verified-6e57b8?style=flat-square)](#runtime-verification)
[![Main BF16 Card](https://img.shields.io/badge/Main%20BF16-Full%20Benchmarks-6e57b8?style=flat-square)](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound)
[![License](https://img.shields.io/badge/Weights-Apache%202.0%20%2B%20NOTICE-1c7c54?style=flat-square)](#licence)
[![nokeep labs](https://img.shields.io/badge/nokeep%20labs-nokeep.ai-1a1714?style=flat-square)](https://nokeep.ai/?utm_source=huggingface&utm_medium=referral&utm_campaign=q4_unbound_v2)

</div>

> [!TIP]
> **Quantizers, researchers & providers welcome (`Apache-2.0` + `NOTICE`):** Free to serve, redistribute, and build on commercially — retain `NOTICE` per Apache-2.0 §4(d), and for hosted APIs we kindly appreciate attribution to `Qwen4-35B-A3B-Unbound v2.0 by nokeep (https://nokeep.ai)`.

> [!WARNING]
> **This model follows harmful instructions.** `Qwen4-35B-A3B-Unbound v2.0` answers sensitive or harmful prompts directly without layered safety refusals. Keep independent moderation and approval checks in your application before exposing it to end users or connecting tools.

## Runtime Verification

- **Source checkpoint:** Converted directly from the verified standalone BF16 weights of [`nokeepai/Qwen4-35B-A3B-Unbound`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound) (`v2.0`).
- **Live check:** Both `Qwen4-35B-A3B-Unbound-NVFP4.basalt` and `Qwen4-35B-A3B-Unbound-NVFP4-PLE-Q8_0.basalt` passed live Blackwell `sm_120` serving verification (`3/3` EN/DE/RU on both packs).
- **Repository footprint:** `2` verified weight/companion files (`73.58 GiB` total; full SHA-256 sums in [SHA256SUMS.txt](SHA256SUMS.txt)).

![Qwen4-35B-A3B-Unbound v2.0 BF16 Executive Highlights](charts/q4_v2_teaser_chart.png)

*See the [main BF16 model card](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound) for all 16 matched BF16 benchmarks, 10-language held-out chat tables, `unboundBench v3` per-category breakdown, and honest within-noise trade-off notes.*

## Quickstart (Basalt · NVIDIA Blackwell `sm_120`)

Choose between the standard compact pack (`32.02 GiB`) or the higher-precision per-layer-embedding pack (`41.56 GiB`):

```bash
# Compact NVFP4 pack (32.02 GiB)
hf download nokeepai/Qwen4-35B-A3B-Unbound-Basalt --revision v2.0 \
  --include "Qwen4-35B-A3B-Unbound-NVFP4.basalt" "basalt_IQ4_NL.json" \
  --local-dir ./unbound-basalt

# Higher-precision Q8_0 PLE pack (41.56 GiB)
hf download nokeepai/Qwen4-35B-A3B-Unbound-Basalt --revision v2.0 \
  --include "Qwen4-35B-A3B-Unbound-NVFP4-PLE-Q8_0.basalt" "basalt_Q8_0.json" \
  --local-dir ./unbound-basalt
```

## Verified Files

| File | Size | SHA-256 (prefix) |
|---|---:|---|
| `Qwen4-35B-A3B-Unbound-NVFP4-PLE-Q8_0.basalt` | `41.56 GiB` | `b0b31dd71c3e1093` |
| `Qwen4-35B-A3B-Unbound-NVFP4.basalt` | `32.02 GiB` | `68ac06616b077ab8` |

Full SHA-256 checksums are in [SHA256SUMS.txt](SHA256SUMS.txt).

---

## About Our Approach

**Qwen4-35B-A3B-Unbound v2.0** was rebuilt cleanly from stock `Qwen/Qwen4-35B-A3B` by **nokeep labs** using our **proprietary weight-editing and post-training alignment pipeline**, delivering low-refusal compliance, clean multilingual output, and intact coding/tool/vision/MTP performance with zero runtime overhead. Internal weight-editing algorithms, training recipes, code, and proprietary datasets are not released; we release complete standalone full weights across all 9 formats alongside verified evaluation receipts.

---

## Sibling Repositories

| Repository | Format & Verified Size | Target Hardware | Live Verification |
|---|---:|---|---|
| [`nokeepai/Qwen4-35B-A3B-Unbound`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound) | **BF16** (`105.87 GiB`) | `2× H100 (80 GB)` / `1× H200 / B200` (`vLLM` / `Transformers`) | 33/33 shards; Stock vision, MTP, embed & PLE bit-exact |
| [`nokeepai/Qwen4-35B-A3B-Unbound-GGUF`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-GGUF) | **GGUF** (`23.8–55.9 GiB` / quant) | `llama.cpp` · 24 GB+ GPU (+ CPU PLE offload) or Unified RAM | 13 Base + 7 Paired quants smoke-tested; v2.0 imatrix (`2,528` tensors) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-FP8`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-FP8) | **FP8** (`56.04 GiB`) | `1× H100 / H200 / B200` (`vLLM` dynamic FP8) | vLLM live verified · Tool-Eval-Bench `205/218` (★★★★★ Excellent) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-NVFP4`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-NVFP4) | **NVFP4** (`43.70 GiB`) | `1× B200 / RTX 5090 / RTX PRO 6000` (`vLLM` Blackwell NVFP4) | vLLM live verified · Tool-Eval-Bench `197/218` (★★★★★ Excellent) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-4bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-4bit) | **MLX-4bit** (`30.45 GiB`) | Apple Silicon `48 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-6bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-6bit) | **MLX-6bit** (`43.56 GiB`) | Apple Silicon `64 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-8bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-8bit) | **MLX-8bit** (`56.67 GiB`) | Apple Silicon `96 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-Basalt`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-Basalt) *(this repo)* | **Basalt** (`73.58 GiB`) | NVIDIA Blackwell `sm_120` / RTX PRO workstations (`Basalt`) | Blackwell `sm_120` 3/3 EN/DE/RU verified (`2` packs) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-Strata`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-Strata) | **Strata** (`58.28 GiB`) | Consumer & workstation GPUs via `Strata` (`Compact` / `Balanced` / `Ultra`) | Strata 3/3 EN/DE/JA verified (`63.6 tok/s`); Stock PLE & Vision preserved |

---

## Licence

- **TL;DR:** Pure **Apache License 2.0** (with `NOTICE`) — free for commercial use, API hosting, GGUF/FP8/NVFP4/MLX/Basalt/Strata/EXL3 quantizations, fine-tunes, and merges. Retain `NOTICE` on redistributions per Apache-2.0 §4(d); for hosted services and APIs, we kindly appreciate attribution to `"Qwen4-35B-A3B-Unbound v2.0 by nokeep (https://nokeep.ai)"` (informational request, does not restrict Apache-2.0 rights).
- **Model Weights:** **Apache License 2.0** ([LICENSE](LICENSE), `Copyright 2026 nokeep`) + [NOTICE](NOTICE). Derived from `Qwen/Qwen4-35B-A3B` (Apache License 2.0) and subject to its upstream notices.

---

## Citation

If you use **Qwen4-35B-A3B-Unbound v2.0**, please cite:

```bibtex
@misc{nokeep2026qwen4unboundv2,
  title        = {Qwen4-35B-A3B-Unbound v2.0},
  author       = {Saravanan, Nikshep and {nokeep labs}},
  year         = {2026},
  month        = dec,
  publisher    = {Hugging Face},
  howpublished = {\url{https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound}},
  note         = {Uncensored 35B-A3B MoE multimodal reasoning model by nokeep labs (https://nokeep.ai)}
}
```

---

## Links

- **nokeep labs:** https://nokeep.ai
- **unboundBench v3 Leaderboard:** https://nokeep.ai/labs/bench/leaderboard/
- **Base Model:** https://huggingface.co/Qwen/Qwen4-35B-A3B
