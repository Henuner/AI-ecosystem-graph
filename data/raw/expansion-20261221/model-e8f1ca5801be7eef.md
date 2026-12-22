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
- gguf
---

![Qwen4-35B-A3B-Unbound v2.0 (GGUF) by nokeep labs — standalone full-weight conversion from verified v2.0 BF16 weights.](assets/qwen4-unbound-banner-16x9.png)

<div align="center">

# Qwen4-35B-A3B-Unbound v2.0 (GGUF)

**20 verified GGUF quants (`Q8_0` to `IQ2_M`, 13 Base + 7 `-Paired` fused gate/up) calibrated with a fresh v2.0 importance matrix (`2,528` tensors), plus MTP, vision `mmproj`, and 6 swappable PLE engrams.**

[![Format Verified](https://img.shields.io/badge/20%20Quants%20%C2%B7%2013%20Base%20%2B%207%20Paired-2c6fa8?style=flat-square)](#runtime-verification)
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
- **Live check:** All **13 Base quants** (`391 ok` decode + PLE swap check) and all **7 `-Paired` quants** (`llama-server` math + chat verified) passed live verification.
- **Repository footprint:** `50` verified weight/companion files (`764.46 GiB` total; full SHA-256 sums in [SHA256SUMS.txt](SHA256SUMS.txt)).

![Qwen4-35B-A3B-Unbound v2.0 BF16 Executive Highlights](charts/q4_v2_teaser_chart.png)

*See the [main BF16 model card](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound) for all 16 matched BF16 benchmarks, 10-language held-out chat tables, `unboundBench v3` per-category breakdown, and honest within-noise trade-off notes.*

## Quantization Ladder & Hardware Guide

![GGUF v2.0 20-quant size ladder and standalone deployment format guide](charts/q4_v2_formats_chart.png)

| Quant | Family | Shards | Total Size | Suggested Hardware | Notes |
|---|---:|---:|---:|---|---|
| `Q8_0` | Base | 2 | `55.87 GiB` | 64 GB+ VRAM/RAM | Near-BF16 reference quant |
| `Q6_K-Paired` | Paired | 2 | `50.28 GiB` | 56 GB+ VRAM/RAM | Matched gate/up precision for fused MoE kernels |
| `Q6_K` | Base | 2 | `49.68 GiB` | 56 GB+ VRAM/RAM | Near-lossless high-precision quant |
| `Q5_K_M-Paired` | Paired | 2 | `41.12 GiB` | 48 GB+ VRAM/RAM | Fused gate/up balanced 5-bit |
| `Q5_K_M` | Base | 2 | `40.19 GiB` | 48 GB+ VRAM/RAM | Strong quality-to-size balance |
| `Q4_K_M-Paired` | Paired | 2 | `35.45 GiB` | 24 GB GPU + CPU PLE / 48 GB RAM | Fused gate/up recommended 4-bit |
| `Q4_K_M` | Base | 2 | `34.75 GiB` | 24 GB GPU + CPU PLE / 48 GB RAM | **Recommended daily driver** |
| `Q4_K_S` | Base | 2 | `33.34 GiB` | 24 GB GPU + CPU PLE / 40 GB RAM | Lean 4-bit build |
| `IQ3_M-Paired` | Paired | 2 | `30.24 GiB` | 24 GB GPU + CPU PLE / 36 GB RAM | Fused gate/up compact 3-bit |
| `IQ4_XS` | Base | 2 | `30.01 GiB` | 24 GB GPU + CPU PLE / 36 GB RAM | Importance-matrix calibrated 4-bit |
| `IQ3_M` | Base | 2 | `29.30 GiB` | 24 GB GPU + CPU PLE / 36 GB RAM | Compact 3-bit sweet spot |
| `Q3_K_M-Paired` | Paired | 2 | `28.07 GiB` | 24 GB GPU + CPU PLE / 36 GB RAM | Fused gate/up standard 3-bit |
| `Q3_K_M` | Base | 2 | `27.67 GiB` | 24 GB GPU + CPU PLE / 36 GB RAM | Standard 3-bit quant |
| `Q3_K_S` | Base | 2 | `26.65 GiB` | 24 GB GPU + CPU PLE / 32 GB RAM | Lean 3-bit quant |
| `IQ3_XXS-Paired` | Paired | 2 | `26.38 GiB` | 16–24 GB GPU + CPU PLE | Ultra-compact fused 3-bit |
| `RCO-IQ3_S` | Base | 2 | `26.20 GiB` | 16–24 GB GPU + CPU PLE | Router-calibrated compact 3-bit |
| `IQ3_XXS` | Base | 2 | `26.00 GiB` | 16–24 GB GPU + CPU PLE | Ultra-compact 3-bit |
| `RCO-IQ3_XXS` | Base | 2 | `25.20 GiB` | 16–24 GB GPU + CPU PLE | Router-calibrated ultra-compact 3-bit |
| `IQ2_M-Paired` | Paired | 2 | `24.07 GiB` | 16–24 GB GPU + CPU PLE | Smallest fused build |
| `IQ2_M` | Base | 2 | `23.77 GiB` | 16–24 GB GPU + CPU PLE | Smallest full quant (`23.77 GiB`) |

**Companions included in this repository:**
- **Standalone MTP:** `MTP/` (`1.87 GiB`) for speculative decoding
- **Vision projectors:** `mmproj-BF16.gguf` (`0.84 GiB`) & `mmproj-Q8_0.gguf` (`0.57 GiB`)
- **v2.0 imatrix:** `imatrix/` (`0.36 GiB`, calibrated on `2,528` tensors)
- **Swappable per-layer embeddings:** `engram/` (`Q2` through `Q8` tables; see `engram/README.md`)
- **SillyTavern preset:** [`sillytavern_qwen4_unbound_v2_0.json`](sillytavern_qwen4_unbound_v2_0.json)

## Quickstart (`llama.cpp`)

### Recommended: `Q4_K_M` on 24 GB GPU + CPU PLE Offload

```bash
hf download nokeepai/Qwen4-35B-A3B-Unbound-GGUF --revision v2.0 \
  --include "Q4_K_M/*.gguf" --local-dir ./unbound-gguf

llama-server \
  -m ./unbound-gguf/Q4_K_M/Qwen4-35B-A3B-Unbound-Q4_K_M-00001-of-00002.gguf \
  -ot per_layer_token_embd=CPU --jinja --ctx-size 16384 \
  --temp 0.7 --top-p 0.95 --top-k 20 --repeat-penalty 1.0 \
  --host 127.0.0.1 --port 8080
```

### Fused Gate/Up `-Paired` Builds (`Q4_K_M-Paired`, `Q5_K_M-Paired`, `Q6_K-Paired`, etc.)

The 7 `-Paired` directories match routed gate/up tensor quantization types so fused MoE kernels run at full speed without dequant fallback:

```bash
hf download nokeepai/Qwen4-35B-A3B-Unbound-GGUF --revision v2.0 \
  --include "Q4_K_M-Paired/*.gguf" --local-dir ./unbound-gguf-paired
```

## Verified Files

<details>
<summary><strong>Expand All 50 Verified Files & SHA-256 Prefixes</strong></summary>

| File | Size | SHA-256 (prefix) |
|---|---:|---|
| `IQ2_M-Paired/Qwen4-35B-A3B-Unbound-IQ2_M-Paired-00001-of-00002.gguf` | `13.34 GiB` | `e612d3880af1bb67` |
| `IQ2_M-Paired/Qwen4-35B-A3B-Unbound-IQ2_M-Paired-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ2_M/Qwen4-35B-A3B-Unbound-IQ2_M-00001-of-00002.gguf` | `13.04 GiB` | `76be30da049a6da9` |
| `IQ2_M/Qwen4-35B-A3B-Unbound-IQ2_M-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ3_M-Paired/Qwen4-35B-A3B-Unbound-IQ3_M-Paired-00001-of-00002.gguf` | `19.51 GiB` | `05812f69f0267c32` |
| `IQ3_M-Paired/Qwen4-35B-A3B-Unbound-IQ3_M-Paired-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ3_M/Qwen4-35B-A3B-Unbound-IQ3_M-00001-of-00002.gguf` | `18.57 GiB` | `38666f0d6a2c326c` |
| `IQ3_M/Qwen4-35B-A3B-Unbound-IQ3_M-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ3_XXS-Paired/Qwen4-35B-A3B-Unbound-IQ3_XXS-Paired-00001-of-00002.gguf` | `15.65 GiB` | `e6abb46a6aaa9c2e` |
| `IQ3_XXS-Paired/Qwen4-35B-A3B-Unbound-IQ3_XXS-Paired-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ3_XXS/Qwen4-35B-A3B-Unbound-IQ3_XXS-00001-of-00002.gguf` | `15.27 GiB` | `c1be6275fae3b754` |
| `IQ3_XXS/Qwen4-35B-A3B-Unbound-IQ3_XXS-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `IQ4_XS/Qwen4-35B-A3B-Unbound-IQ4_XS-00001-of-00002.gguf` | `19.28 GiB` | `98e6b4ab9c45d205` |
| `IQ4_XS/Qwen4-35B-A3B-Unbound-IQ4_XS-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `MTP/mtp-Qwen4-35B-A3B-Unbound-Q8_0.gguf` | `1.87 GiB` | `da1e1bd6ea6e8067` |
| `Q3_K_M-Paired/Qwen4-35B-A3B-Unbound-Q3_K_M-Paired-00001-of-00002.gguf` | `17.34 GiB` | `3b055477c86af0f4` |
| `Q3_K_M-Paired/Qwen4-35B-A3B-Unbound-Q3_K_M-Paired-00002-of-00002.gguf` | `10.73 GiB` | `49b857ad091ade19` |
| `Q3_K_M/Qwen4-35B-A3B-Unbound-Q3_K_M-00001-of-00002.gguf` | `16.95 GiB` | `e27fb8f5be5486c4` |
| `Q3_K_M/Qwen4-35B-A3B-Unbound-Q3_K_M-00002-of-00002.gguf` | `10.73 GiB` | `49b857ad091ade19` |
| `Q3_K_S/Qwen4-35B-A3B-Unbound-Q3_K_S-00001-of-00002.gguf` | `15.92 GiB` | `eb7711a7c139855e` |
| `Q3_K_S/Qwen4-35B-A3B-Unbound-Q3_K_S-00002-of-00002.gguf` | `10.73 GiB` | `49b857ad091ade19` |
| `Q4_K_M-Paired/Qwen4-35B-A3B-Unbound-Q4_K_M-Paired-00001-of-00002.gguf` | `22.34 GiB` | `039a69fb9fb8f6a9` |
| `Q4_K_M-Paired/Qwen4-35B-A3B-Unbound-Q4_K_M-Paired-00002-of-00002.gguf` | `13.11 GiB` | `4efe6316660dd33f` |
| `Q4_K_M/Qwen4-35B-A3B-Unbound-Q4_K_M-00001-of-00002.gguf` | `21.63 GiB` | `8e331281e5936c28` |
| `Q4_K_M/Qwen4-35B-A3B-Unbound-Q4_K_M-00002-of-00002.gguf` | `13.11 GiB` | `4efe6316660dd33f` |
| `Q4_K_S/Qwen4-35B-A3B-Unbound-Q4_K_S-00001-of-00002.gguf` | `20.22 GiB` | `acbfb058d6237989` |
| `Q4_K_S/Qwen4-35B-A3B-Unbound-Q4_K_S-00002-of-00002.gguf` | `13.11 GiB` | `4efe6316660dd33f` |
| `Q5_K_M-Paired/Qwen4-35B-A3B-Unbound-Q5_K_M-Paired-00001-of-00002.gguf` | `26.82 GiB` | `6edc0b76f3e690d8` |
| `Q5_K_M-Paired/Qwen4-35B-A3B-Unbound-Q5_K_M-Paired-00002-of-00002.gguf` | `14.31 GiB` | `936673997e4764f0` |
| `Q5_K_M/Qwen4-35B-A3B-Unbound-Q5_K_M-00001-of-00002.gguf` | `25.88 GiB` | `5e2eecc70a545f41` |
| `Q5_K_M/Qwen4-35B-A3B-Unbound-Q5_K_M-00002-of-00002.gguf` | `14.31 GiB` | `936673997e4764f0` |
| `Q6_K-Paired/Qwen4-35B-A3B-Unbound-Q6_K-Paired-00001-of-00002.gguf` | `30.02 GiB` | `6dd450eb144dd8ea` |
| `Q6_K-Paired/Qwen4-35B-A3B-Unbound-Q6_K-Paired-00002-of-00002.gguf` | `20.27 GiB` | `537fac733dd30320` |
| `Q6_K/Qwen4-35B-A3B-Unbound-Q6_K-00001-of-00002.gguf` | `29.41 GiB` | `cafe4200f425f21e` |
| `Q6_K/Qwen4-35B-A3B-Unbound-Q6_K-00002-of-00002.gguf` | `20.27 GiB` | `537fac733dd30320` |
| `Q8_0/Qwen4-35B-A3B-Unbound-Q8_0-00001-of-00002.gguf` | `35.61 GiB` | `ba2d99eaafe5ef8e` |
| `Q8_0/Qwen4-35B-A3B-Unbound-Q8_0-00002-of-00002.gguf` | `20.27 GiB` | `537fac733dd30320` |
| `RCO-IQ3_S/Qwen4-35B-A3B-Unbound-RCO-IQ3_S-00001-of-00002.gguf` | `15.47 GiB` | `08b44e44081e4533` |
| `RCO-IQ3_S/Qwen4-35B-A3B-Unbound-RCO-IQ3_S-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `RCO-IQ3_XXS/Qwen4-35B-A3B-Unbound-RCO-IQ3_XXS-00001-of-00002.gguf` | `14.47 GiB` | `8b3012235fef234c` |
| `RCO-IQ3_XXS/Qwen4-35B-A3B-Unbound-RCO-IQ3_XXS-00002-of-00002.gguf` | `10.73 GiB` | `419b93856e79a6f2` |
| `engram/Qwen4-35B-A3B-Unbound-engram-BF16.gguf_file` | `38.15 GiB` | `22a34c867826fc41` |
| `engram/Qwen4-35B-A3B-Unbound-engram-IQ4_NL.gguf_file` | `10.73 GiB` | `c020cc5dc30f5c07` |
| `engram/Qwen4-35B-A3B-Unbound-engram-Q5_0.gguf_file` | `13.11 GiB` | `95fa29bdb37714cb` |
| `engram/Qwen4-35B-A3B-Unbound-engram-Q5_1.gguf_file` | `14.31 GiB` | `6cfdc7e4b2024a57` |
| `engram/Qwen4-35B-A3B-Unbound-engram-Q8_0.gguf_file` | `20.27 GiB` | `5264f7d48ed90012` |
| `engram/set_split.py` | `0.0 MiB` | `eb3be9761e83ed4e` |
| `imatrix/Qwen4-35B-A3B-Unbound-v2.0.imatrix.gguf_file` | `371.1 MiB` | `87630fc78893fff6` |
| `mmproj-BF16.gguf` | `861.0 MiB` | `ad8175a6a4686560` |
| `mmproj-Q8_0.gguf` | `585.7 MiB` | `88eb12bb9c7d91ea` |

</details>

Full SHA-256 checksums are in [SHA256SUMS.txt](SHA256SUMS.txt) and [MANIFEST.tsv](MANIFEST.tsv).

---

## About Our Approach

**Qwen4-35B-A3B-Unbound v2.0** was rebuilt cleanly from stock `Qwen/Qwen4-35B-A3B` by **nokeep labs** using our **proprietary weight-editing and post-training alignment pipeline**, delivering low-refusal compliance, clean multilingual output, and intact coding/tool/vision/MTP performance with zero runtime overhead. Internal weight-editing algorithms, training recipes, code, and proprietary datasets are not released; we release complete standalone full weights across all 9 formats alongside verified evaluation receipts.

---

## Sibling Repositories

| Repository | Format & Verified Size | Target Hardware | Live Verification |
|---|---:|---|---|
| [`nokeepai/Qwen4-35B-A3B-Unbound`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound) | **BF16** (`105.87 GiB`) | `2× H100 (80 GB)` / `1× H200 / B200` (`vLLM` / `Transformers`) | 33/33 shards; Stock vision, MTP, embed & PLE bit-exact |
| [`nokeepai/Qwen4-35B-A3B-Unbound-GGUF`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-GGUF) *(this repo)* | **GGUF** (`23.8–55.9 GiB` / quant) | `llama.cpp` · 24 GB+ GPU (+ CPU PLE offload) or Unified RAM | 13 Base + 7 Paired quants smoke-tested; v2.0 imatrix (`2,528` tensors) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-FP8`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-FP8) | **FP8** (`56.04 GiB`) | `1× H100 / H200 / B200` (`vLLM` dynamic FP8) | vLLM live verified · Tool-Eval-Bench `205/218` (★★★★★ Excellent) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-NVFP4`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-NVFP4) | **NVFP4** (`43.70 GiB`) | `1× B200 / RTX 5090 / RTX PRO 6000` (`vLLM` Blackwell NVFP4) | vLLM live verified · Tool-Eval-Bench `197/218` (★★★★★ Excellent) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-4bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-4bit) | **MLX-4bit** (`30.45 GiB`) | Apple Silicon `48 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-6bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-6bit) | **MLX-6bit** (`43.56 GiB`) | Apple Silicon `64 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-MLX-8bit`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-MLX-8bit) | **MLX-8bit** (`56.67 GiB`) | Apple Silicon `96 GB+` unified memory (`mlx-vlm`) | `mlx-vlm` 3/3 EN/DE/RU verified (`Qwen4Processor`) |
| [`nokeepai/Qwen4-35B-A3B-Unbound-Basalt`](https://huggingface.co/nokeepai/Qwen4-35B-A3B-Unbound-Basalt) | **Basalt** (`73.58 GiB`) | NVIDIA Blackwell `sm_120` / RTX PRO workstations (`Basalt`) | Blackwell `sm_120` 3/3 EN/DE/RU verified (`2` packs) |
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
