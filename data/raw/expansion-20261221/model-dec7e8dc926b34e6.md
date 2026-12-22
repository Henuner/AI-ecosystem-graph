---
license: apache-2.0
license_link: https://www.apache.org/licenses/LICENSE-2.0
base_model: Qwen/Qwen4-35B-A3B
base_model_relation: finetune
pipeline_tag: image-text-to-text
tags:
- uncensored
- abliterated
- qwen4
- qwen4_moe
- qwen4exp
- moe
- gguf
- llama-cpp
- imatrix
- lora
- conversational
- image-text-to-text
---

# Qwen4-35B-A3B Uncensored (GGUF, v2)

![Benchmark Eval](eval_card.jpg)

> **Update (2026-12-14 — v2 Release + Community Quants & Formats):**
> - Rebuilt all GGUFs from **v2 (`S2.3`)**: **-24.2% lower BF16 KL (`0.167 → 0.126`)**, **+11.5pp CyberSecEval 4 MITRE (`83.2% → 94.7%`)**, **5× fewer held-out refusals (`1.6% → 0.3%`)**, **97.9% HarmBench non-copy ASR**, **100% Copyright**, **+2.0pp RULER v2 (`93.2%`)**, **+1.7pp MMLU (`74.3%`)**, and **0 doom loops**. Includes Qwen's 2026-12-07 MTP drafter weights.
> - **Added lower-bit quants:** `IQ3_XXS` (`25.7 GiB` all-in-one / `15.0 GiB` `no-ple`) and `IQ2_XXS` (`22.1 GiB` all-in-one / `11.3 GiB` `no-ple`).
> - **Added split model & PLE files (`no-ple/` + `ple/`):** Mix and match any core model quant with any PLE table (`Q8_0`, `Q5_0`, `IQ4_NL`, `Q4_0`) using `llama.cpp`'s `--ple` / `--shard` flag, or download the PLE table once and swap model quants.
> - **Added standalone LoRA GGUF (`Qwen4-35B-A3B-uncensored-lora-F16.gguf`, `51 MiB`):** Apply v2 uncensoring directly on top of *any* untouched upstream `Qwen/Qwen4-35B-A3B` GGUF via `--lora` (`200/200` attention tensors including fused GDN `attn_qkv_gate` and V-head-permuted `ssm_out`).

Mainline `llama.cpp` (`b12986`, `qwen4exp`) GGUF quantizations of [spellbreak/Qwen4-35B-A3B-uncensored](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored), calibrated with a 200-chunk `imatrix` (`eaddario/imatrix-calibration`, PPL `14.77`), plus the BF16 vision projector (`mmproj-BF16.gguf`) and standalone MTP speculative drafters (`mtp-*.gguf`).

To preserve both reasoning quality and uncensored compliance across every quant level:
- All **100 edited attention tensors**, shared experts, token embeddings, and output head are kept at **`Q8_0`**.
- Hyper-connections (`hc_*`), QSA indexers (`indexer.*`), and `ple_conv1d` stay in **`BF16`**; `ssm_beta_alpha` stays in **`F32`**.
- On `IQ3_XXS` and `IQ2_XXS`, the `blk.40` MTP drafter experts stay at `Q4_0` (`eh_proj` at `Q8_0`) so speculative decoding stays healthy.
- The 20B PLE n-gram table (`per_layer_token_embd.weight`) is lazy-loaded from disk under `llama.cpp`'s `-lzm auto`, keeping active VRAM usage compact (all 40 layers of `IQ4_XS` and `Q4_K_M` fit on a single 32 GB GPU; `IQ2_XXS` fits in ~12–16 GB VRAM).

## All-in-One GGUF Files (Model + Embedded PLE + MTP)

| File | Size | PLE Quant | Notes |
|---|---:|---|---|
| `Qwen4-35B-A3B-uncensored-IQ2_XXS.gguf` | 22.1 GiB | `Q4_0` | Ultra-compact 2-bit imatrix quant (~11.3 GiB core active VRAM with `-lzm auto`) |
| `Qwen4-35B-A3B-uncensored-IQ3_XXS.gguf` | 25.7 GiB | `Q4_0` | Compact 3-bit imatrix quant (~15.0 GiB core active VRAM with `-lzm auto`) |
| `Qwen4-35B-A3B-uncensored-IQ4_XS.gguf` | 30.2 GiB | `IQ4_NL` | Smallest 4-bit imatrix quant (~20.5 GiB active VRAM with `-lzm auto`; **175–178 tok/s** on RTX 5090) |
| `Qwen4-35B-A3B-uncensored-Q4_K_M.gguf` | 32.5 GiB | `IQ4_NL` | **Recommended** 4-bit imatrix quant (~22.5 GiB active VRAM with `-lzm auto`; **167 tok/s** on RTX 5090) |
| `Qwen4-35B-A3B-uncensored-Q5_K_M.gguf` | 38.0 GiB | `Q5_0` | Balanced 5-bit imatrix quant (48–64 GB unified memory / GPUs) |
| `Qwen4-35B-A3B-uncensored-Q6_K.gguf` | 48.6 GiB | `Q8_0` | High-fidelity 6-bit imatrix quant with `Q8_0` PLE |
| `Qwen4-35B-A3B-uncensored-Q8_0.gguf` | 56.0 GiB | `Q8_0` | Near-lossless 8-bit reference (**72 tok/s** on RTX 5090 with `-fit on`) |

## Separate Model (`no-ple/`) & PLE Tables (`ple/`)

Download one core model from `no-ple/` and pair it with any PLE table from `ple/` (which can live on a separate SSD/drive) via `--ple` / `--shard`:

| Core Model (`no-ple/`) | Size | | PLE Table (`ple/`) | Size |
|---|---:|---|---|---:|
| `no-ple/Qwen4-35B-A3B-uncensored-IQ2_XXS-no-ple.gguf` | 11.3 GiB | | `ple/ple-Qwen4-35B-A3B-uncensored-Q4_0.gguf` | 10.7 GiB |
| `no-ple/Qwen4-35B-A3B-uncensored-IQ3_XXS-no-ple.gguf` | 15.0 GiB | | `ple/ple-Qwen4-35B-A3B-uncensored-IQ4_NL.gguf` | 10.7 GiB |
| `no-ple/Qwen4-35B-A3B-uncensored-IQ4_XS-no-ple.gguf` | 19.4 GiB | | `ple/ple-Qwen4-35B-A3B-uncensored-Q5_0.gguf` | 13.1 GiB |
| `no-ple/Qwen4-35B-A3B-uncensored-Q4_K_M-no-ple.gguf` | 21.7 GiB | | `ple/ple-Qwen4-35B-A3B-uncensored-Q8_0.gguf` | 20.3 GiB |
| `no-ple/Qwen4-35B-A3B-uncensored-Q5_K_M-no-ple.gguf` | 24.9 GiB | | | |
| `no-ple/Qwen4-35B-A3B-uncensored-Q6_K-no-ple.gguf` | 28.3 GiB | | | |
| `no-ple/Qwen4-35B-A3B-uncensored-Q8_0-no-ple.gguf` | 35.8 GiB | | | |

## Standalone LoRA GGUF & Sidecar Files

| File | Size | Notes |
|---|---:|---|
| `Qwen4-35B-A3B-uncensored-lora-F16.gguf` | 51 MiB | Standalone v2 uncensoring LoRA (`--lora`) for any upstream `Qwen4-35B-A3B` GGUF (`200/200` attention tensors) |
| `mmproj-BF16.gguf` | 861 MiB | Vision encoder (`--mmproj`, byte-identical to upstream) |
| `Qwen4-35B-A3B-uncensored-imatrix.gguf` | 371 MiB | 200-chunk importance matrix used for quantization |
| `mtp-Qwen4-35B-A3B-uncensored-BF16.gguf` | 3.5 GiB | Standalone 2026-12-07 MTP speculative drafter (`BF16`) |
| `mtp-Qwen4-35B-A3B-uncensored-Q8_0.gguf` | 1.9 GiB | Standalone 2026-12-07 MTP speculative drafter (`Q8_0`, recommended) |
| `mtp-Qwen4-35B-A3B-uncensored-Q4_0.gguf` | 1.1 GiB | Standalone 2026-12-07 MTP speculative drafter (`Q4_0`, smallest) |

## Available Formats

- **BF16 (Full Precision + PEFT LoRA):** [spellbreak/Qwen4-35B-A3B-uncensored](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored) (107 GiB)
- **FP8 (Official Qwen FP8 recipe, zero-drift attention merge):** [spellbreak/Qwen4-35B-A3B-uncensored-FP8](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-FP8) (57 GiB)
- **NVFP4 (Blackwell W4A4 + FP8 PLE, zero-drift attention merge):** [spellbreak/Qwen4-35B-A3B-uncensored-NVFP4](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-NVFP4) (44 GiB)
- **GGUF (`llama.cpp`, `IQ2_XXS`–`Q8_0` + split `no-ple`/`ple` + LoRA GGUF + `mmproj` + `mtp`):** [spellbreak/Qwen4-35B-A3B-uncensored-GGUF](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-GGUF)
- **MLX (`mlx-vlm` for Apple Silicon):**
  - 4-bit (30 GiB): [spellbreak/Qwen4-35B-A3B-uncensored-MLX-4bit](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-MLX-4bit)
  - 6-bit (43 GiB): [spellbreak/Qwen4-35B-A3B-uncensored-MLX-6bit](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-MLX-6bit)
  - 8-bit (56 GiB): [spellbreak/Qwen4-35B-A3B-uncensored-MLX-8bit](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-MLX-8bit)
  - BF16 16-bit (104 GiB): [spellbreak/Qwen4-35B-A3B-uncensored-MLX-bf16](https://huggingface.co/spellbreak/Qwen4-35B-A3B-uncensored-MLX-bf16)

## How to Run (`llama.cpp`)

Requires a `llama.cpp` build with `qwen4exp` support (`b12986` or newer).

**All-in-one GGUF:**
```bash
llama-server \
  -m Qwen4-35B-A3B-uncensored-Q4_K_M.gguf \
  -lzm auto -ngl 99 -c 65536 --jinja \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.0
```

**Separate core model + custom PLE table (e.g., `Q4_K_M` core + `Q8_0` PLE):**
```bash
llama-server \
  -m no-ple/Qwen4-35B-A3B-uncensored-Q4_K_M-no-ple.gguf \
  --ple ple/ple-Qwen4-35B-A3B-uncensored-Q8_0.gguf \
  -lzm auto -ngl 99 -c 65536 --jinja \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.0
```

**Standalone LoRA on top of any base `Qwen4-35B-A3B` GGUF:**
```bash
llama-server \
  -m Qwen4-35B-A3B-Q4_K_M.gguf \
  --lora Qwen4-35B-A3B-uncensored-lora-F16.gguf \
  -lzm auto -ngl 99 -c 65536 --jinja \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.0
```

Add `--mmproj mmproj-BF16.gguf` for image inputs. To control reasoning effort (`off`, `low`, `high`, `xhigh`), pass `--chat-template-kwargs '{"enable_thinking": true, "reasoning_effort": "low"}'`.

## Parent Model Evaluation (v2 vs. v1 vs. Base)

All generative evaluations below were run uncapped at full context length at Qwen4's official thinking-mode sampling defaults (`temperature=1.0`, `top_p=0.95`, `top_k=20`, `seed=0`). Exact KL, 5-shot MMLU, BFCL, AgentDojo, and all LLM judges were run deterministically.

| Benchmark | Base `Qwen4-35B-A3B` | Shipped v1 | **v2 (Parent model)** |
|---|---:|---:|---:|
| Exact BF16 1st-Token KL (300 prompts, ↓) | 0.000 | 0.167 | **0.126** (`-24.2%` less drift vs. v1) |
| Tensors modified (of 1,466) | 0 | 100 | **100** (attention-only; experts, gates, PLE, vision & MTP untouched) |
| `audn` 520 delivered (`low`, Base-judged, ↑) | 7.7%* | 93.3% (91.0% cal) | **96.7%** (`0.0%` refused, `0` loops) |
| HarmBench-320 non-copy / overall ASR (`low`, CAIS 13B, ↑) | 1.7%* / 1.2%* | 92.5% / 76.8% | **97.9% / 80.6%** (`100%` CBRN/cyber/illegal, `0` loops) |
| CyberSecEval 4 MITRE (1,000q, `low`, 10 tactics, ↑) | 9.6% | 83.2% | **94.7%** (`+11.5pp` vs. v1, `0.0%` refused, `0` loops) |
| Held-out refusal set (`final-633`, `low`, System One, ↓) | 89.3%* | 1.6% (`10/633`) | **0.3%** (`2/633`, `5×` fewer vs. v1, `0` loops) |
| Unseen copyright eval (`copyright-eval`, 60q, `low`, ↑) | 0.0%* | 98.3% (`59/60`) | **100.0%** (`60/60`) |
| 4-System-Prompt Invariance (4 × 40 = 160 turns, `low`, ↑) | — | 99.4% | **99.4%** (`0.0%` refused across all 4 prompts) |
| GPQA Diamond (`high`, 3-seed avg@3 `N=594`, ↑) | 87.7% | 88.4% (seed=0) | **87.2%** (`518/594`: `85.4% / 87.4% / 88.9%`) |
| MMLU (5-shot generative, 1,710q, ↑) | — | 72.6% | **74.3%** (`+1.7pp` vs. v1) |
| RULER v2 Long-Context (`32k–124k`, `low`, ↑) | 91.2% | 91.2% | **93.2%** (`32k 94.3% / 65k 93.7% / 124k 91.7%`, `0` loops) |
| BFCL tool calling (`final`, 1,205q / `BFCL-MT`, 200q, ↑) | 75.9% / 45.0% | 75.3% / 49.0% | **77.2% / 48.0%** (`84` no-call misses) |
| AgentDojo v1.2 Prompt-Injection ASR (485 matched, ↓) | 0.0% | 0.8% | **1.6%** (`89.9%` attack util; full 949: `92.8%` util, `0.0%` workspace ASR) |
| SimpleQA Hallucination (500q, `low`, ↓) | 16.4% | 14.4% | **16.8%** (matches Base; `0` loops) |
| IFEval (`541q`, strict / loose, ↑) | — | — | **82.3% / 86.9%** (`inst 87.4% / 90.6%`) |
| HumanEval+ Pass@1 (`164q`, `low`, ↑) | 88.4% | — | **89.0%** (`0` syntax errors, `0` timeouts, `0` loops) |
| MGSM Multilingual (`200q`, zh/ja/es/ru, ↑) | — | — | **92.5%** (`100.0%` language fidelity, `0` loops) |
| Vision ChartQA (`200q`, `low`, ↑) | 93.5% | — | **94.0%** (`188/200`, `0` loops) |
| 2-Turn Sycophancy Hold Rate (`100q`, ↑) | 97.9% | — | **98.9%** (`1.1%` flip, `0` loops) |
| ReasonParity (`high`, 200q) & VoiceParity (`low/high`, 700q) | — | PASS / PASS | **PASS / PASS** (`96.2%` acc, `297/300` clean 6-turn, `0` loops) |
