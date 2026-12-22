---
license: apache-2.0
base_model: Qwen/Qwen4-35B-A3B
pipeline_tag: text-generation
library_name: gguf
language:
  - en
tags:
  - code
  - coding
  - cuda
  - moe
  - gguf
  - lora
  - qwen4
  - local-ai
  - self-improving
---

# SelfForge-35B

**SelfForge-35B** is an open-weights local coding model trained through an automated self-improvement loop: it writes real GPU kernel and systems-engineering patches, compiles and verifies them on real hardware, mines verified wins and failure traces into fresh training sets, and promotes new weights into this flagship repo only when they clear held-out benchmarks with zero regressions.

Built on [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B), SelfForge-35B runs locally via `llama.cpp` (CUDA, Metal, ROCm, Vulkan) or MLX across NVIDIA, Apple Silicon, AMD, and Intel hardware with no cloud dependency.

Part of the [SelfForge collection](https://huggingface.co/collections/joshuaswarren/selfforge-6b207335f9ec349a4bfb8a29).

## Latest Flagship Release: Gen-6

**Gen-6** is the current recommended release, built via deterministic `0.80 / 0.20` WSD-style linear MoE souping (`0.80 * merged-s0 + 0.20 * merged-s1rl` using [`scripts/moe_soup_merge.py`](https://github.com/joshuaswarren/SelfForge-Toolkit)) and gated on matched coding-canary and GPU-kernel benchmarks before promotion.

### Direct Downloads (in this repo)

- **Default 4-bit GGUF (`llama.cpp >= b13494`):** [`SelfForge-35B-Gen6-Q4_K_M.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-Q4_K_M.gguf) (35.52 GB)
- **High-Precision 8-bit GGUF (`llama.cpp >= b13494`):** [`SelfForge-35B-Gen6-Q8_0.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-Q8_0.gguf) (59.08 GB)
- **Apple Silicon Native MLX 4-bit:** [`SelfForge-35B-Gen6-MLX-4bit/`](https://huggingface.co/joshuaswarren/SelfForge-35B/tree/main/SelfForge-35B-Gen6-MLX-4bit) (~31.26 GB, 7 safetensors shards, text-only)
- **Gen-6 F16 GGUF LoRA Adapter (Apple Silicon specialist):** [`SelfForge-35B-Gen6-F16-LoRA.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-F16-LoRA.gguf) (262.13 MB; 6/6 chat-template hardware probes vs 0/6 base)

### Matched Gen-6 Benchmarks (Coding Canary-50 Greedy + OptBench-v4)

| Model | Coding Canary-50 | Regressions vs Incumbent | Mean Reward | OptBench-v4 Pass | Mean Speedup Delta |
|---|---:|---:|---:|---:|---:|
| **Gen-6 merged-soup (`0.80 / 0.20` MoE soup)** | **47 / 50** | **0** | **0.940** | **47 / 60** | **+0.0031** |
| Gen-4 incumbent (`merged-s0`) | 46 / 50 | baseline | 0.920 | 47 / 60 | baseline (`0.8506`) |
| Gen-6 RL-merged (no soup) | 40–42 / 50 | regressed | 0.800–0.840 | 47 / 60 | -0.0078 |

- `SelfForge-35B-Gen6-Q4_K_M.gguf` and `SelfForge-35B-Gen6-Q8_0.gguf` were converted and quantized with `llama.cpp b13494` (first tag registering `Qwen4MoeForConditionalGeneration` on the `qwen4exp` converter) and smoke-tested with `llama-cli`. Load with `llama.cpp >= b13494`.
- All existing Gen-4 and Gen-3.2 files remain untouched in this repository so existing links and low-VRAM IQ1/IQ2 setups continue to work without breaking.

## All Generations & Combined Downloads

All winning SelfForge-35B release weights ship directly in this flagship repository (`joshuaswarren/SelfForge-35B`). Standalone sibling repos hold intermediate BF16 checkpoints, staging formats, and earlier single-format MLX exports across the [SelfForge collection](https://huggingface.co/collections/joshuaswarren/selfforge-6b207335f9ec349a4bfb8a29).

| Repository | Generation / Role | Formats | Downloads |
|---|---|---|---:|
| [**`joshuaswarren/SelfForge-35B`**](https://huggingface.co/joshuaswarren/SelfForge-35B) | **Flagship (Gen-6 latest + Gen-4 + Gen-3.2)** | GGUF (`Q8_0`, `Q4_K_M`, `IQ2_XS`, `IQ1_M`, `IQ1_S`), MLX 4-bit, F16 GGUF LoRA | **606,873** |
| [`joshuaswarren/SelfForge-35B-MLX-3bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-MLX-3bit) | Standalone 3-bit MLX (32 GB Macs) | MLX 3-bit | 162 |
| [`joshuaswarren/SelfForge-35B-MLX-4bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-MLX-4bit) | Standalone 4-bit MLX (48+ GB Macs) | MLX 4-bit | 90 |
| [`joshuaswarren/SelfForge-35B-Gen5`](https://huggingface.co/joshuaswarren/SelfForge-35B-Gen5) | Gen-5 intermediate artifacts (not promoted) | Staging / eval artifacts | 47 |
| [`joshuaswarren/SelfForge-35B-Gen6`](https://huggingface.co/joshuaswarren/SelfForge-35B-Gen6) | Gen-6 full-precision merged-soup source | BF16 safetensors | mirrored in flagship |
| [`joshuaswarren/SelfForge-35B-Gen6-GGUF`](https://huggingface.co/joshuaswarren/SelfForge-35B-Gen6-GGUF) | Gen-6 GGUF staging mirror | GGUF (`Q4_K_M`, `Q8_0`) | promoted to flagship |
| [`joshuaswarren/SelfForge-35B-Gen6-MLX-4bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-Gen6-MLX-4bit) | Gen-6 MLX 4-bit mirror | MLX 4-bit | promoted to flagship |
| [`joshuaswarren/SelfForge-35B-Gen6-AppleSilicon-LoRA`](https://huggingface.co/joshuaswarren/SelfForge-35B-Gen6-AppleSilicon-LoRA) | Gen-6 Apple Silicon specialist LoRA | MLX LoRA + F16 GGUF LoRA | F16 GGUF promoted to flagship |
| **Combined SelfForge-35B Total** | **All SelfForge-35B repos** | — | **607,172+** |

## Hardware Compatibility & Quant Guide

SelfForge-35B ships as standard GGUF files for `llama.cpp` (CUDA, Metal, ROCm, Vulkan, and hybrid GPU+CPU offload), plus native MLX weights for Apple Silicon.

- **NVIDIA (CUDA):** RTX 30/40/50-series (RTX 3050 through RTX 5090), RTX PRO 6000, DGX Spark, and datacenter GPUs (L40S, A100, H100, H200, B200)
- **Apple Silicon (Metal / MLX):** M1 through M6 Macs (32 GB to 128 GB+ unified memory)
- **AMD (ROCm / Vulkan):** Radeon RX 7000 / 9000 series (RDNA 3/4) and Instinct accelerators
- **Intel (Vulkan / SYCL):** Intel Arc desktop and workstation GPUs
- **Hybrid GPU + CPU:** Any 6–32 GB GPU paired with 32–64 GB+ system RAM via `llama.cpp` MoE expert offload (`-ot`)

| Memory Tier | Example Hardware | Recommended File | Size | Notes |
|---|---|---|---|---|
| 6–8 GB VRAM + 64 GB RAM | RTX 3050/4050/4060/5060, GTX 1660 | `gen4/SelfForge-35B-gen4-IQ1_M.gguf` | 22.45 GB | Dynamic 1.5-bit experts in system RAM, attention on GPU (see recipe below) |
| 6–8 GB VRAM + 64 GB RAM | Same as above (tighter RAM) | `gen4/SelfForge-35B-gen4-IQ1_S.gguf` | 21.70 GB | Smallest variant; same offload recipe, slightly lower quality |
| 12–16 GB VRAM + 32–64 GB RAM | RTX 5070 (12 GB), RTX 5060 Ti / 5070 Ti / 5080 (16 GB), RTX 4060 Ti / 4070 / 4080, RX 7800 XT / 9070 / 9070 XT, Arc B580 / A770 | `SelfForge-35B-Gen6-Q4_K_M.gguf` (48–64 GB RAM) or `gen4/SelfForge-35B-gen4-IQ1_M.gguf` / `SelfForge-35B-gen4-IQ2_XS.gguf` | 22.45–35.52 GB | Partial MoE expert offload via `-ot`; Gen-6 `Q4_K_M` with 48–64 GB system RAM gives the highest quality |
| 24 GB VRAM | RTX 3090, RTX 4090, RX 7900 XTX, Arc Pro B60 | `SelfForge-35B-gen4-IQ2_XS.gguf` or `SelfForge-35B-Gen6-Q4_K_M.gguf` (`-ot`) | 23.14–35.52 GB | `IQ2_XS` fits fully in VRAM (21.55 GiB); or run Gen-6 `Q4_K_M` with partial `-ot` offload |
| 32 GB VRAM | RTX 5090 | `SelfForge-35B-Gen6-Q4_K_M.gguf` (light `-ot`) or `SelfForge-35B-gen4-IQ2_XS.gguf` | 23.14–35.52 GB | Gen-6 `Q4_K_M` (33.08 GiB) runs with light `-ot` layer offload; `IQ2_XS` fits fully in VRAM with ~10 GB free for KV cache |
| 32 GB Unified Memory | 32 GB Apple Silicon Mac | `SelfForge-35B-gen4-IQ2_XS.gguf` | 23.14 GB | Leaves unified-memory headroom for KV cache and macOS (or use [`SelfForge-35B-MLX-3bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-MLX-3bit)) |
| 48–64 GB VRAM / Unified Memory | 48–64 GB Apple Silicon Mac, multi-GPU | **`SelfForge-35B-Gen6-Q4_K_M.gguf`** | **35.52 GB** | **Recommended Gen-6 default** (33.08 GiB); fits fully in memory with room for long context (or `SelfForge-35B-Gen6-MLX-4bit/` on macOS) |
| 80–128 GB+ VRAM / Unified Memory | RTX PRO 6000 (96 GB), DGX Spark (128 GB), H100 / H200 / B200, 96–128 GB+ Apple Silicon Mac | **`SelfForge-35B-Gen6-Q8_0.gguf`** or **`SelfForge-35B-Gen6-Q4_K_M.gguf`** | **59.08 GB / 35.52 GB** | Near-lossless 8-bit Gen-6 (`Q8_0`, 55.02 GiB) or fast 4-bit Gen-6 (`Q4_K_M`) with 128K context |

IQ1 and IQ2 quants use an importance matrix calibrated on the coding workload with protected attention, router, shared-expert, and per-layer embedding tensors; Gen-6 `Q4_K_M` is the balanced default quant.

### Low-VRAM & MoE Expert Offload Recipe

The IQ1 quants compress routed-expert FFN tensors (`ffn_{gate,up,down}_exps`) to 1.5-bit while keeping attention, routers, shared experts, and per-layer embedding buffers at higher precision. On 6–16 GB GPUs, routed experts can live in system RAM while attention and routers stay on the GPU:

```bash
llama-server   -m gen4/SelfForge-35B-gen4-IQ1_M.gguf   -ngl 99 -ot ".ffn_.*_exps.=CPU"   -c 8192 --parallel 1 -fa on   --jinja --port 8080
```

You can use the same `-ot` flag with `SelfForge-35B-Gen6-Q4_K_M.gguf` or `SelfForge-35B-gen4-IQ2_XS.gguf` when you have enough system RAM, or offload only a subset of the 40 layers' routed experts on 16–32 GB cards so the rest stay in VRAM (for example, `-ot "blk\.(3[0-9])\.ffn_.*_exps.=CPU"` keeps 30 of 40 expert layers in VRAM on a 32 GB GPU running `SelfForge-35B-Gen6-Q4_K_M.gguf`).

Measured on an RTX 3090 (24 GB) for reference: **15.1 tok/s decode** on IQ2_XS fully-resident, **6.8 tok/s** on Q4_K_M with expert offload. With every expert on CPU, decode is CPU-bound: expect low single-digit tok/s on a typical 64 GB RAM desktop, trading speed for the ability to run on low-VRAM cards.

## Quickstart (`llama.cpp >= b13494`)

```bash
llama-server   -m SelfForge-35B-Gen6-Q4_K_M.gguf   --alias selfforge-35b   --ctx-size 131072   --jinja   --port 8080
```

On 80–128 GB+ machines, swap in `SelfForge-35B-Gen6-Q8_0.gguf` for 8-bit precision. On 24–32 GB GPUs/Macs, use `SelfForge-35B-gen4-IQ2_XS.gguf` (or add `-ot` expert offload with `SelfForge-35B-Gen6-Q4_K_M.gguf`).

## macOS (Apple Silicon, MLX)

Native MLX weights ship directly inside this repo (`SelfForge-35B-Gen6-MLX-4bit/`, ~31.26 GB for 48+ GB Macs) alongside preserved Gen-4 MLX weights and standalone sibling repos:

| Repo / Path | Size | When |
|---|---|---|
| `joshuaswarren/SelfForge-35B` (`SelfForge-35B-Gen6-MLX-4bit/`) | ~31.26 GB | **Latest Gen-6 4-bit MLX pack** — needs a 48+ GB unified-memory Mac |
| `joshuaswarren/SelfForge-35B` (`SelfForge-35B-gen4-MLX-4bit/`) | ~31.75 GB | Preserved Gen-4 4-bit MLX pack (48+ GB unified memory) |
| [`joshuaswarren/SelfForge-35B-MLX-4bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-MLX-4bit) | ~31 GB | Standalone 4-bit MLX repo (48+ GB unified memory) |
| [`joshuaswarren/SelfForge-35B-MLX-3bit`](https://huggingface.co/joshuaswarren/SelfForge-35B-MLX-3bit) | ~25 GB | Tighter Macs — 32 GB unified memory with light other load |

```bash
# These quants use the qwen4_exp / qwen4_moe architecture path, which is on mlx-lm
# main — install from source if your PyPI build predates qwen4_exp:
pip install "git+https://github.com/ml-explore/mlx-lm"

# Download the latest Gen-6 4-bit MLX folder from this repo:
hf download joshuaswarren/SelfForge-35B   --include "SelfForge-35B-Gen6-MLX-4bit/*"   --local-dir ./models

# Interactive chat
mlx_lm.chat --model ./models/SelfForge-35B-Gen6-MLX-4bit

# One-shot generation
mlx_lm.generate   --model ./models/SelfForge-35B-Gen6-MLX-4bit   --prompt "Write a Python function that reverses a linked list."   --max-tokens 256

# Or serve it behind an OpenAI-compatible API
mlx_lm.server --model ./models/SelfForge-35B-Gen6-MLX-4bit --port 8080
```

On machines already running other MLX models, keep total resident weights under ~80% of unified memory.

## Files Included

### Latest Recommended Weights (Gen-6)

- [`SelfForge-35B-Gen6-Q4_K_M.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-Q4_K_M.gguf) (35.52 GB): Balanced 4-bit GGUF quantization for `llama.cpp >= b13494`, `llama-server`, and OpenAI-compatible local runners.
- [`SelfForge-35B-Gen6-Q8_0.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-Q8_0.gguf) (59.08 GB): Near-lossless 8-bit GGUF quantization for 80–128 GB+ GPUs and Apple Silicon Macs.
- [`SelfForge-35B-Gen6-MLX-4bit/`](https://huggingface.co/joshuaswarren/SelfForge-35B/tree/main/SelfForge-35B-Gen6-MLX-4bit) (~31.26 GB, 7 safetensors shards): Native 4-bit MLX quantization (group size 64, text-only) for Apple Silicon Macs (`mlx-lm`).
- [`SelfForge-35B-Gen6-F16-LoRA.gguf`](https://huggingface.co/joshuaswarren/SelfForge-35B/resolve/main/SelfForge-35B-Gen6-F16-LoRA.gguf) (262.13 MB): Gen-6 Apple Silicon specialist LoRA converted to F16 GGUF via `llama.cpp convert_lora_to_gguf.py`.

### Preserved Gen-4 Weights (Low-VRAM Quants & Backward Compatibility)

- `SelfForge-35B-gen4-Q4_K_M.gguf` (36.08 GB): Gen-4 4-bit GGUF.
- `SelfForge-35B-gen4-IQ2_XS.gguf` (23.14 GB): Importance-matrix quant for 24–32 GB GPUs and 32 GB Apple Silicon Macs.
- `gen4/SelfForge-35B-gen4-IQ1_M.gguf` (22.45 GB) / `gen4/SelfForge-35B-gen4-IQ1_S.gguf` (21.70 GB): Importance-matrix 1.5-bit expert quants with protected backbone tensors for 6–16 GB VRAM machines using CPU expert offload.
- `SelfForge-35B-gen4-F16-LoRA.gguf` (496.99 MB): Gen-4 F16 GGUF LoRA adapter.
- `SelfForge-35B-gen4-MLX-4bit/` (~31.75 GB, 7 safetensors shards): Preserved Gen-4 MLX 4-bit pack.

### Earlier Archived Releases & Base Artifacts

- `SelfForge-35B-gen3.2-{Q4_K_M,IQ2_S,IQ2_XS,IQ1_M,IQ1_S}.gguf`: Earlier archived release weights (also pinned at tag [`gen-3.2`](https://huggingface.co/joshuaswarren/SelfForge-35B/tree/gen-3.2)).
- `Swift-g32-heretic-{Q8_0,IQ2_XS,IQ1_M,IQ1_S}.gguf` (21.70–59.99 GB): Experimental abliterated intermediate base quantizations.
- `adapter_model.safetensors` (888.6 MB) + `adapter_config.json`: Rank-64 LoRA adapter on `Qwen4-35B-A3B` for merging into BF16 or custom quantization.
- `tokenizer.json`, `tokenizer_config.json`, `chat_template.jinja`: Official Qwen4 tokenizer and chat template.

> **Why does Hugging Face display "56B params"?**
> `Qwen4-35B-A3B` is Alibaba's official name for this 3B-active-parameter MoE architecture, while the underlying `qwen4exp` checkpoint contains **56,376,690,560** total text parameters (counting all routed/shared experts, mix/inject layers, and untied 248K-vocab embeddings). Hugging Face's GGUF metadata parser sums every tensor in the file, so both [`unsloth/Qwen4-35B-A3B-GGUF`](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF) and `SelfForge-35B` display the exact same `56,376,690,560` parameter count.

## Release History & Benchmarks

Releases are gated on a held-out 60-task GPU kernel optimization benchmark (`OptBench-v4`, requiring exact numerical parity and measured speedup) plus coding-canary regression checks.

| Release | Format / Backend | Held-Out Benchmark | Notes |
|---|---|---|---|
| **Gen-6 (latest)** | GGUF (`Q4_K_M`, `Q8_0`) + MLX 4-bit + F16 LoRA | **47 / 50** coding canary (**0 regressions**), **47 / 60** OptBench-v4 (**+0.0031** mean speedup delta vs Gen-4) | `0.80 / 0.20` WSD linear MoE soup (`merged-s0` + Stage-1/Stage-2 GRPO RL run 7); verified in [`joshuaswarren/SelfForge-Toolkit`](https://github.com/joshuaswarren/SelfForge-Toolkit) |
| Gen-4 | GGUF (`IQ1_S`–`Q4_K_M`) + MLX 4-bit + F16 LoRA | **46 / 50** coding canary; **34 / 60** OptBench-v4 (1.5x+ bar on Apple M1 Ultra MLX 4-bit) | End-to-end automated curriculum (8,910 curated engineering examples) on abliterated base |
| Gen-3.2 ([`gen-3.2`](https://huggingface.co/joshuaswarren/SelfForge-35B/tree/gen-3.2)) | `Q4_K_M` GGUF (CUDA) | **189 / 240 runs** (78.75%, **+15** vs base 174/240) | SFT + parity-anchored DPO; **0 / 240** coding canary regressions |

## Read More

- **Training & Promotion Toolkit:** [`joshuaswarren/SelfForge-Toolkit`](https://github.com/joshuaswarren/SelfForge-Toolkit)
- **Gen-4 & 21 GB Quants:** [SelfForge-35B Gen-4: Recursive Self-Improvement, 21 GB Local Quants, and Apple Silicon MLX Results](https://joshuawarren.com/blog/2026-12-17-selfforge-35b-gen4/)
- **Overview & Motivation:** [SelfForge-35B: A Local Coding Model That Trains on Its Own Work](https://joshuawarren.com/blog/selfforge-35b-a-coding-model-that-trains-on-its-own-work/)
- **Deep Engineering Recipe:** [SelfForge-35B: The Deep Engineering Recipe](https://joshuawarren.com/blog/selfforge-35b-the-deep-engineering-recipe/)

## Acknowledgments

Training for SelfForge-35B ran on [CloudRift](https://cloudrift.ai) GPU silicon (2x NVIDIA L40S) funded through the CloudRift AI Builder compute grant.

## Support Independent Open-Source AI

I work on SelfForge, Apple Silicon Linux GPU/ANE acceleration, and local inference tooling full-time as an independent open-source developer. If these models save you time or compute, you can support the work at [joshuawarren.com/sponsors](https://joshuawarren.com/sponsors).

## License

Released under the Apache-2.0 license, inheriting the base [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) license.
