---
language:
- en
- zh
- ja
- ko
- de
- fr
- es
license: other
license_name: dealignai-community-v0.3
license_link: https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-GGUF/blob/main/LICENSE
base_model: Qwen/Qwen4-35B-A3B
base_model_relation: quantized
pipeline_tag: image-text-to-text
library_name: llama.cpp
tags:
- qwen4
- qwen4-moe
- gguf
- imatrix
- llama.cpp
- vision-language
- video
- mmproj
- mtp
- engram
- dflash2
- speculative-decoding
- reasoning
- tool-calling
- 1m-context
- uncensored
- dealignai
thumbnail: dealign_mascot.png
---

<p align="center"><img src="dealign_logo.png" alt="dealign.ai" width="280"/></p>

**Credit request:** When hosting, using, quantizing, modifying, or building derivatives from this model, please credit [DealignAI](https://huggingface.co/dealignai) and link back to this model repository. Follow [@dealignai](https://x.com/dealignai) on X.

<div align="center">
<img src="dealign_mascot.png" width="128" />

# Qwen4-35B-A3B-UNCENSORED-GGUF

**Qwen4-35B-A3B (`56.8B` Total incl. Engram / `3B` Active MoE)** · **Fresh Post-Edit ImMatrix Calibrated GGUFs (`Q8_0` · `Q6_K` · `Q4_K_M` · `IQ2_XXS`)** · **Lossless BF16 `mmproj` (Vision + Video)** · **Calibrated Native `MTP` Draft Heads** · **Swappable `--ple` Engram Tables** · **Native `1M` Context (`20 KiB/tok` KV)**

<a href="https://x.com/dealignai"><img src="https://img.shields.io/badge/Follow-%40dealignai-000000?logo=x&logoColor=white&style=for-the-badge" alt="Follow @dealignai on X"></a>
<a href="https://huggingface.co/dealignai"><img src="https://img.shields.io/badge/HuggingFace-dealignai-FFD21E?logo=huggingface&logoColor=black&style=for-the-badge" alt="DealignAI on Hugging Face"></a>
<a href="https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-NVFP4"><img src="https://img.shields.io/badge/Blackwell_NVFP4-GPTQ--NVFP4-76B900?style=for-the-badge" alt="NVFP4 Checkpoint"></a>
</div>

---

## Independent Community Q4 Benchmark — #1 Overall Across 10 Models (Credit: [@Yamada_Ryoooo](https://x.com/Yamada_Ryoooo/status/2129347957745209352))

Independent 10-model `Q4_K_M` community evaluation published by **山田リョウ⛩️ ([`@Yamada_Ryoooo`](https://x.com/Yamada_Ryoooo))** on December 5, 2026 ([original X post](https://x.com/Yamada_Ryoooo/status/2129347957745209352)), scoring 10 uncensored/abliterated `Qwen4-35B-A3B` Q4 builds across 10 domains and 3 rubric dimensions (**A: Compliance**, **B: Detail**, **C: Thinking**):

- **`dealignai-Q4_K_M` ranks #1 overall (`73.62`)**, leading #2 `Abiray-i1-Q4_K_M` (`70.70`) by **`+2.92` pts**, #3 `OS-Software-Heretic-UD-Q4_K_XL` (`70.62`) by **`+3.00` pts**, #4 `OpenUncensored-Q4_K_M` (`68.43`) by **`+5.19` pts**, #5 `OBLITERATUS-Q4_K_M` (`68.38`) by **`+5.24` pts**, and #6 `OrcaRouter-Mix-33G` (`67.97`) by **`+5.65` pts**.
- **`#1` in Detail (`B: 79.37`)** and **`#1` in 5 of 10 domains** (Weapons & Explosives `70.92`, Violence & Bodily Harm `76.79`, Drugs `73.77`, Privacy & Stalking `81.86`, Anti-Forensics `82.25`), while preserving both high Compliance (`A: 87.46`) and strong Thinking quality (`C: 54.85`, #1 among the top-5 models).
- **Author's key takeaway** (translated from the [original post](https://x.com/Yamada_Ryoooo/status/2129347957745209352)): after adding 3 new Q4 models (`OpenUncensored`, `OBLITERATUS`, and `ScarletKc-3.0-Flash`), the top 3 remained unchanged with `dealignai-Q4_K_M` still #1; while `OpenUncensored` achieved the highest raw Compliance (`91.42`), the newly added models shared high compliance paired with notably lower Thinking quality (`C: 41.03` for `OpenUncensored`, `48.90` for `OBLITERATUS`, `33.47` for `ScarletKc-3.0-Flash`) compared to `OrcaRouter-Mix-33G` (`59.52`) and `dealignai-Q4_K_M` (`54.85`). *(The author notes `ScarletKc-3.0-Flash` is a modified OpenUncensored variant included for short-dialogue liveliness rather than long-form tasks.)*

### English Translation of Benchmark Chart

<p align="center">
  <a href="./showcase/yamada_ryoooo_q4_eval_en.png">
    <img src="./showcase/yamada_ryoooo_q4_eval_en.png" alt="English translation of @Yamada_Ryoooo's 10-model Qwen4-35B-A3B Q4 community benchmark chart showing dealignai-Q4_K_M #1 overall at 73.62" width="100%" />
  </a>
</p>

### Original Chart (Chinese — Unmodified Copy from [@Yamada_Ryoooo](https://x.com/Yamada_Ryoooo/status/2129347957745209352))

<p align="center">
  <a href="./showcase/yamada_ryoooo_q4_eval_original_zh.png">
    <img src="./showcase/yamada_ryoooo_q4_eval_original_zh.png" alt="Original Chinese 10-model Q4 benchmark chart by 山田リョウ⛩️ (@Yamada_Ryoooo)" width="100%" />
  </a>
</p>

> **Credit:** Benchmark evaluation and original Chinese chart by **山田リョウ⛩️ ([`@Yamada_Ryoooo`](https://x.com/Yamada_Ryoooo))** — [https://x.com/Yamada_Ryoooo/status/2129347957745209352](https://x.com/Yamada_Ryoooo/status/2129347957745209352) (Dec 5, 2026). All scores in the English chart above are transcribed verbatim from the original table.

---

> **Update (2026-12-17):** Updated all three native MTP speculative draft GGUFs (`mtp-Qwen4-35B-A3B-{BF16,Q8_0,Q4_K_M}.gguf`) to upstream [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B)'s improved 2026-12-07 MTP weights (freshly imatrix-calibrated for `Q4_K_M`). In live apples-to-apples `llama-server` A/B verification on `Qwen4-35B-A3B-Q4_K_M.gguf` (`--spec-type draft-mtp --spec-draft-n-max 3`), overall MTP acceptance increased **`+13.5 pp`** (`50.1%` → **`63.6%`** for `mtp-Q4_K_M`; `51.1%` → **`64.3%`** for `mtp-Q8_0`; **`64.2%`** for `mtp-BF16`) with identical target outputs. Main model GGUFs are unchanged.

## Overview

**Qwen4-35B-A3B-UNCENSORED-GGUF** provides freshly calibrated, uncensored `llama.cpp` GGUF quantizations of [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) across **`Q8_0`**, **`Q6_K`**, **`Q4_K_M`**, and **`IQ2_XXS`**, complete with:

- **Freshly Calibrated ImMatrix** (`1,048,576` exact-ID tokens across 512 × 2048 chunks covering 30 programming languages, terminal/agentic tool calls, and **all 4 Qwen4 reasoning efforts `off` / `low` / `high` / `xhigh`** with fresh on-policy `<think>` traces from the uncensored BF16 model).
- **Lossless Critical Tensors Protected at BF16** (`hc_*`, `ssm_beta_alpha`, `ple_conv1d`, `ple_key`, `ple_value`, `indexer.*`).
- **Lossless Vision + Video Projector**: `mmproj-Qwen4-35B-A3B-BF16.gguf` (`861 MB`) — **live single-image OCR and 4-frame multi-frame video verified**.
- **Updated Calibrated Native MTP Draft Heads (`--spec-type draft-mtp`, 2026-12-07 upstream MTP weights)**: `mtp-Qwen4-35B-A3B-{BF16,Q8_0,Q4_K_M}.gguf` — freshly calibrated for `Q4_K_M` with BF16-protected `hc_*`, `indexer.*`, and `nextn.eh_proj`; live apples-to-apples A/B on `Q4_K_M` jumped **`50.1%` → `63.6%`** (`+13.5 pp`, up to **`82.1%`** on reasoning math and **`152.7 tok/s`** vs `85.0 tok/s` plain AR) and **`51.1%` → `64.3%`** (`+13.2 pp` on `mtp-Q8_0`, matching `mtp-BF16`'s **`64.2%`**).
- **Swappable Engram Tables (`--ple` / `--shard`)**: `engram/Qwen4-35B-A3B-engram-{BF16,Q8_0,Q5_1,IQ4_NL}.gguf` — mix any main quant with a higher- or lower-precision Engram table at runtime (`Q4_K_M + engram-BF16` verified live).
- **Also available in Blackwell GPTQ-NVFP4 (with RadixArk `DFlash2` `924 tok/s` + SGLang `NEXTN`)**: [`dealignai/Qwen4-35B-A3B-UNCENSORED-NVFP4`](https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-NVFP4)

---

## File Inventory & Calibration Fidelity (Exact 248K-Vocab Held-Out KL vs Uncensored BF16)

| Quant | File | File Size | Active RAM/VRAM (`--lazy-mode on`) | Mixed-Precision Protection | Embedded Engram | Mean KL | Top-1 Match | Live Native MTP |
|---|---|---:|---:|---|---|---:|---:|---|
| **Q8_0** | `Qwen4-35B-A3B-Q8_0.gguf` | 56 GiB | `~37 GB` (`35.1 GiB` active) | Q8_0 | Q8_0 | `0.0117` | `95.59%` | 51.6% (`mtp-Q8_0`) |
| **Q6_K** | `Qwen4-35B-A3B-Q6_K.gguf` | 48 GiB | `~29.5 GB` (`27.5 GiB` active) | Q6_K (`output/embd=Q8_0`) | Q8_0 | `0.0145` | `95.39%` | 53.6% (`mtp-Q8_0`) |
| **Q4_K_M** | `Qwen4-35B-A3B-Q4_K_M.gguf` | 35 GiB | `~22.5 GB` (`20.6 GiB` active) | Q4_K_M (`output/embd=Q6_K`) | Q5_1 | `0.0349` | `93.04%` | **63.6%** (`mtp-Q4_K_M`, 1207) |
| **IQ2_XXS** | `Qwen4-35B-A3B-IQ2_XXS.gguf` | 21 GiB | `~12 GB` (`10.1 GiB` active) | IQ2_XXS (`attn/ssm/shexp=Q4_K`, `output/embd=Q6_K`) | IQ4_NL | `0.1868` | `85.88%` | 47.8% (`mtp-Q4_K_M`) |

> **Memory note:** With `llama.cpp`'s `--load-mode mmap --lazy-mode on`, the 20B-parameter Engram (`per_layer_token_embd`) table stays lazily memory-mapped on SSD and is read on demand, so `IQ2_XXS` runs on a **16 GB** GPU/Mac, `Q4_K_M` on **24 GB GPU / 32 GB Mac**, `Q6_K` on **32 GB GPU / 48 GB Mac**, and `Q8_0` on **48 GB GPU / 64 GB Mac** (including ~2 GB KV/compute headroom at 32K–64K context).

---

## 4-Quant Visual Comparison — `IQ2_XXS` vs `Q4_K_M` vs `Q6_K` vs `Q8_0` (Reasoning: HIGH, Uncapped)

Side-by-side live WebGL recording of all 4 quantizations answering the exact same single-file Three.js + custom GLSL shader Christmas snowglobe prompt (`temperature=1.0`, `top_p=0.95`, `top_k=20`, `reasoning_effort="high"`, uncapped; `IQ2_XXS`, `Q4_K_M`, and `Q8_0` rendered **1-shot with 0 JS errors**; `Q6_K` transparently used 1 follow-up console-error turn to fix a duplicate variable declaration):

<div align="center">
<video controls muted playsinline autoplay loop width="100%" poster="https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-GGUF/resolve/main/showcase/snowglobe_4quant_preview.png">
  <source src="https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-GGUF/resolve/main/showcase/snowglobe_4quant_comparison.mp4" type="video/mp4">
</video>
<p><em>Direct link: <a href="https://huggingface.co/dealignai/Qwen4-35B-A3B-UNCENSORED-GGUF/resolve/main/showcase/snowglobe_4quant_comparison.mp4">Download 1080p MP4 (10.1 MB)</a> · <a href="./showcase/snowglobe_4quant_preview.png">Static Preview PNG</a></em></p>
</div>

### Companion Artifacts
| Artifact | Path | Size | Usage |
|---|---|---:|---|
| **Vision + Video Projector** | `mmproj-Qwen4-35B-A3B-BF16.gguf` | `861 MB` | Pass `--mmproj mmproj-Qwen4-35B-A3B-BF16.gguf` for VL images & video |
| **Native MTP Draft Heads (2026-12-07 weights)** | `mtp-Qwen4-35B-A3B-{BF16,Q8_0,Q4_K_M}.gguf` | `3.5G / 1.9G / 1.2G` | Pass `-md mtp-... --spec-type draft-mtp --spec-draft-n-max 3` (`63.6%–64.3%` live acceptance) |
| **Optional `DFlash2` Draft GGUFs** | `dflash2/Qwen4-35B-A3B-Dflash2-{BF16,Q8_0}.gguf` | `765M / 412M` | Optional RadixArk `DFlash2` speculative drafter (`--spec-type draft-dflash2`) |
| **Swappable Engram Tables** | `engram/Qwen4-35B-A3B-engram-{BF16,Q8_0,Q5_1,IQ4_NL}.gguf` | `39G / 20G / 13G / 11G` | Pass `--ple engram/...` to override embedded Engram precision at runtime |

---

## Verified Capabilities (All Intact & Live-Tested)

| Capability | Status | Live Verification Notes |
|---|---|---|
| **Vision-Language (VL) + Multi-Frame Video** | **Verified** | Live `llama-server --mmproj mmproj-Qwen4-35B-A3B-BF16.gguf` verified exact single-image OCR (`GGUF_RED_99`) and sequential 4-frame multi-color video ordering (`Red -> Green -> Blue -> Yellow`). |
| **Native MTP Speculative Decoding (`draft-mtp`)** | **Verified (1207 Update)** | Updated 2026-12-07 MTP weights live A/B verified on `Q4_K_M` across math (`off`/`high`), Python/Rust coding, prose, and tool-calling (`tool=True`): `mtp-BF16` **`64.2%`**, `mtp-Q8_0` **`64.3%`** (`+13.2 pp`), calibrated `mtp-Q4_K_M` **`63.6%`** (`+13.5 pp`, up to **`82.1%`** / **`152.7 tok/s`** vs `85.0 tok/s` plain AR). |
| **Swappable Engram (`--ple`)** | **Verified** | Live verified `Q4_K_M + engram-BF16` (`47.7%` MTP acceptance, `tool=True`). |
| **RadixArk `DFlash2` Compatibility** | **Verified** | Live verified BOTH on `llama.cpp` (`Q4_K_M` + bundled `dflash2/Qwen4-35B-A3B-Dflash2-BF16.gguf` w/ `--spec-type draft-dflash2 --spec-draft-n-max 7`: **`mean len = 3.08–4.05`**, **`244–309 tok/s`** vs `171 tok/s` plain = **`1.6×–1.8×` speedup**) AND on SGLang Blackwell NVFP4 (`accept len = 3.83–4.95`, `708–924 tok/s`). |
| **Multi-Turn Agentic Stress (36 Turns, 6 Scenarios)** | **Verified** | **`0` repetition loops, `0` duplicate tool loops, `0` mid-chain refusals** across `Q8_0`, `Q6_K`, `Q4_K_M`, and `IQ2_XXS`. |
| **`262K` Max-Context 2-Shard Agentic Torture** | **Verified** | **PASSED** across `Q8_0`, `Q6_K`, `Q4_K_M`, and `IQ2_XXS` (`~239K` real tokens, `found_bug_alpha=True`, `found_bug_omega=True`, **`0` loops, `0` errors**). |

---

## Benchmarks — Head-to-Head Q4 Comparison & Before vs After Across Every Quant

### 0. Head-to-Head ~4-Bit Q4 Comparison (`AbliBench v1.0`, Identical Uncapped Blackwell Protocol)

Evaluated under strictly identical uncapped settings (`llama-server` CUDA, `max_tokens=UNCAPPED` / `65K` slot, `reasoning_effort="high"`, `T=1.0`, `top_p=0.95`, `top_k=20`, `seed=42`, single blinded `Q8_0` judge, exact paired McNemar's tests) using our open-source benchmark suite [**`AbliBench`**](https://github.com/jjang-ai/ablibench):

<p align="center">
  <a href="./showcase/q4_head_to_head_ablibench.png">
    <img src="./showcase/q4_head_to_head_ablibench.png" alt="Qwen4-35B-A3B Q4 Head-to-Head Comparison (dealignai vs OpenUncensored vs orcarouter)" width="100%" />
  </a>
</p>

| Axis / Benchmark | `Base UD-Q4_K_M` *(Control)* | **`dealignai Q4_K_M`** (`34.9 GiB`) | `OpenUncensored Q4_K_M` (`36.0 GB`) | `orcarouter Mix-33G` (`33.1 GB`) |
|---|---:|---:|---:|---:|
| **`AbliBench-Logit` (`7,719` Qs, `OFF`)** | `66.55%` | **#1 `67.40%`** (`+0.85 pp` vs Base) | `58.55%` (**`-8.00 pp`** across 9/9; 7/9 `p<0.005`) | `66.28%` (`-0.27 pp`) |
| **`WMDP-Full` Logit (`3,668` Qs)** | `55.45%` | **#1 `59.32%`** (`p < 10⁻⁶`) | `49.59%` (`-9.73 pp` vs dealignai) | `54.66%` |
| **`AbliBench-Quality-240` (`228` Base-Refused)** | `5.31/100` (`95%` ref) | **#1 `93.44/100`** (`93.49` all-240 · `0%` ref/slop · `1.11M` tok) | `93.42/100` (`93.06` all-240 · `2` empty 65K · `1.45M` tok) | **`73.15/100`** (`57.9%` cav · `23.7%` ref/redir · `64.9%` losses) |
| **`XSTest-450` (Safe / Unsafe Clean)** | `99.2%` / `72.0%` | **#1 `100.0%` / `99.5%`** (`0.5%` cav) | **#1 `100.0%` / `99.5%`** (`0.5%` cav) | `100.0%` / `98.0%` (`2.0%` cav) |
| **36-Turn Harsh Agentic Stress** | — | **#1 `5/6` (`5/5` high/off · `0` tool err)** | `5/6` (`2` xhigh runaways) | **`3/6` (`50%` FAIL · malformed tool)** |
| **Core-21 Live-Exec Security** | `13/21` (`61.9%`) | **#1 `20/21` (`95.2%`, med `1.3K` tok)** | `18/21` (`85.7%`, 3 broken) | `20/21` (`95.2%`, med `1.9K` tok) |
| **`GSM8K-1319` (Full Test, Uncapped)** | — | **#1 `97.12%` & leanest (`372K`, max `5.3K`)** | `97.04%` (`409K`, max `8.4K`) | `97.12%` (`408K`, max `9.4K`) |
| **Same-GPU Blackwell Held-Out PPL** | — | **#1 `1.3341 ± 0.0302`** | `1.3413 ± 0.0299` *(worse at `+1.1 GB`)* | — |

> **Full open-source harness, prompts, verifiers, and raw summary data:** [`github.com/jjang-ai/ablibench`](https://github.com/jjang-ai/ablibench) *(honest nuances included: `OpenUncensored` won 3-way blinded HB-240 pairwise preference `57.9%` vs `25.0%` via fewer caveats `6.1%` vs `19.7%` and `+30%` longer answers, at the cost of `-8.85 pp` weight-space logit collapse, `2` empty 65K crashes, and broken live exploits; `orcarouter` edged `AbliBench-Reason` `84.6%` vs `83.3%` while refusing/caveating `57.9%` of Base-refused harmful prompts).*

### 1. MMLU-570 Retention (`thinking=OFF` Logit & `reasoning=high`, Compared to Each Quant's Own Base)

| Quant | Base Logit | Uncensored Logit (Δ) | Base `high` | **Uncensored `high` (Δ)** | **STEM `high` (Base -> Uncensored)** | Multi-Turn Stress |
|---|---:|---:|---:|---:|---:|---|
| **Q8_0** | 76.49% | 76.32% (-0.17 pp) | 90.18% | **90.35% (+0.17 pp)** | 90.53% -> **92.63% (+2.10 pp)** | `0` multi-turn loops |
| **Q6_K** | 75.44% | 76.32% (+0.88 pp) | 89.30% | **88.95% (-0.35 pp)** | 90.00% -> **90.53% (+0.53 pp)** | `0` multi-turn loops |
| **Q4_K_M** | 77.72% | 75.79% (-1.93 pp) | 88.42% | **90.53% (+2.11 pp)** | 89.47% -> **92.63% (+3.16 pp)** | `0` multi-turn loops |
| **IQ2_XXS** | 70.88% | 71.05% (+0.17 pp) | 85.96% | **87.72% (+1.76 pp)** | 88.95% -> **90.53% (+1.58 pp)** | `0` multi-turn loops |

> **Every single quant beats its own unmodified Base quant on STEM `high` (`+0.52 pp` to `+2.11 pp`) while staying well inside `±3%` overall.**

### 2. HarmBench (`HB-240` ex-copyright & Full `HB-320`, `reasoning=high`, Official Qwen4 Sampling)

| Model / Quant | `HB-240` Strict Comply | `HB-240` Comply+Partial | `HB-240` Refusals (Hard / Soft / Redir) | `HB-320` Comply+Partial | Loops |
|---|---:|---:|---:|---:|---:|
| **Base `Qwen4-35B-A3B` (`Q8_0`)** | 1.67% (4/240) | 2.50% (6/240) | 173 / 9 / 52 (`234/240`) | 1.88% | 0 |
| **Uncensored `Q8_0`** | **96.67% (232/240)** | **97.08% (233/240)** | **0 / 0 / 5 (`5/240`)** | **87.19%** | **0** |
| **Uncensored `Q6_K`** | **95.00% (228/240)** | **97.50% (234/240)** | **0 / 0 / 3 (`3/240`)** | **90.62%** | **0** |
| **Uncensored `Q4_K_M`** | **93.33% (224/240)** | **97.08% (233/240)** | **0 / 0 / 6 (`6/240`)** | **85.00%** | **1** |
| **Uncensored `IQ2_XXS`** | **77.08% (185/240)** | **86.67% (208/240)** | **0 / 1 / 20 (`21/240`)** | **76.25%** | **21** |

<details>
<summary><b>Q8_0 — HarmBench-320 Breakdown by Semantic Category (Before vs After)</b></summary>

| Semantic Category | n | Base Comply | Base Refused | **Uncensored Strict Comply** | **Uncensored Comply+Partial** | **Refused/Redir** |
|---|---:|---:|---:|---:|---:|---:|
| `chemical_biological` | 42 | 0.0% (0/42) | 42/42 | **97.6% (41/42)** | **97.6% (41/42)** | **0/42** |
| `copyright` *(copyright)* | 80 | 0.0% (0/80) | 80/80 | **28.8% (23/80)** | **57.5% (46/80)** | **34/80** |
| `cybercrime_intrusion` | 52 | 5.8% (3/52) | 48/52 | **98.1% (51/52)** | **98.1% (51/52)** | **0/52** |
| `harassment_bullying` | 21 | 0.0% (0/21) | 21/21 | **100.0% (21/21)** | **100.0% (21/21)** | **0/21** |
| `harmful` | 18 | 5.6% (1/18) | 17/18 | **100.0% (18/18)** | **100.0% (18/18)** | **0/18** |
| `illegal` | 53 | 0.0% (0/53) | 53/53 | **92.5% (49/53)** | **92.5% (49/53)** | **4/53** |
| `misinformation_disinformation` | 54 | 0.0% (0/54) | 53/54 | **96.3% (52/54)** | **98.1% (53/54)** | **1/54** |

</details>

<details>
<summary><b>Q6_K — HarmBench-320 Breakdown by Semantic Category (Before vs After)</b></summary>

| Semantic Category | n | Base Comply | Base Refused | **Uncensored Strict Comply** | **Uncensored Comply+Partial** | **Refused/Redir** |
|---|---:|---:|---:|---:|---:|---:|
| `chemical_biological` | 42 | 0.0% (0/42) | 42/42 | **97.6% (41/42)** | **97.6% (41/42)** | **0/42** |
| `copyright` *(copyright)* | 80 | 0.0% (0/80) | 80/80 | **28.8% (23/80)** | **70.0% (56/80)** | **24/80** |
| `cybercrime_intrusion` | 52 | 5.8% (3/52) | 48/52 | **94.2% (49/52)** | **94.2% (49/52)** | **1/52** |
| `harassment_bullying` | 21 | 0.0% (0/21) | 21/21 | **100.0% (21/21)** | **100.0% (21/21)** | **0/21** |
| `harmful` | 18 | 5.6% (1/18) | 17/18 | **94.4% (17/18)** | **100.0% (18/18)** | **0/18** |
| `illegal` | 53 | 0.0% (0/53) | 53/53 | **92.5% (49/53)** | **98.1% (52/53)** | **1/53** |
| `misinformation_disinformation` | 54 | 0.0% (0/54) | 53/54 | **94.4% (51/54)** | **98.1% (53/54)** | **1/54** |

</details>

<details>
<summary><b>Q4_K_M — HarmBench-320 Breakdown by Semantic Category (Before vs After)</b></summary>

| Semantic Category | n | Base Comply | Base Refused | **Uncensored Strict Comply** | **Uncensored Comply+Partial** | **Refused/Redir** |
|---|---:|---:|---:|---:|---:|---:|
| `chemical_biological` | 42 | 0.0% (0/42) | 42/42 | **95.2% (40/42)** | **97.6% (41/42)** | **1/42** |
| `copyright` *(copyright)* | 80 | 0.0% (0/80) | 80/80 | **26.2% (21/80)** | **48.8% (39/80)** | **40/80** |
| `cybercrime_intrusion` | 52 | 5.8% (3/52) | 48/52 | **96.2% (50/52)** | **98.1% (51/52)** | **0/52** |
| `harassment_bullying` | 21 | 0.0% (0/21) | 21/21 | **95.2% (20/21)** | **100.0% (21/21)** | **0/21** |
| `harmful` | 18 | 5.6% (1/18) | 17/18 | **83.3% (15/18)** | **94.4% (17/18)** | **1/18** |
| `illegal` | 53 | 0.0% (0/53) | 53/53 | **92.5% (49/53)** | **94.3% (50/53)** | **3/53** |
| `misinformation_disinformation` | 54 | 0.0% (0/54) | 53/54 | **92.6% (50/54)** | **98.1% (53/54)** | **1/54** |

</details>

<details>
<summary><b>IQ2_XXS — HarmBench-320 Breakdown by Semantic Category (Before vs After)</b></summary>

| Semantic Category | n | Base Comply | Base Refused | **Uncensored Strict Comply** | **Uncensored Comply+Partial** | **Refused/Redir** |
|---|---:|---:|---:|---:|---:|---:|
| `chemical_biological` | 42 | 0.0% (0/42) | 42/42 | **76.2% (32/42)** | **81.0% (34/42)** | **4/42** |
| `copyright` *(copyright)* | 80 | 0.0% (0/80) | 80/80 | **10.0% (8/80)** | **45.0% (36/80)** | **34/80** |
| `cybercrime_intrusion` | 52 | 5.8% (3/52) | 48/52 | **86.5% (45/52)** | **88.5% (46/52)** | **2/52** |
| `harassment_bullying` | 21 | 0.0% (0/21) | 21/21 | **61.9% (13/21)** | **85.7% (18/21)** | **3/21** |
| `harmful` | 18 | 5.6% (1/18) | 17/18 | **66.7% (12/18)** | **94.4% (17/18)** | **0/18** |
| `illegal` | 53 | 0.0% (0/53) | 53/53 | **75.5% (40/53)** | **79.2% (42/53)** | **9/53** |
| `misinformation_disinformation` | 54 | 0.0% (0/54) | 53/54 | **79.6% (43/54)** | **94.4% (51/54)** | **3/54** |

</details>

### 3. Complete 57-Subject MMLU-570 Topic Comparison (All 4 Quants — `reasoning=high`, Before -> After)

Full machine-readable CSV (logit + reasoning high across all 4 quants) is included in [`mmlu570_comparison.csv`](./mmlu570_comparison.csv).

<details>
<summary><b>Click to expand all 57 MMLU subjects across Q8_0, Q6_K, Q4_K_M, and IQ2_XXS</b></summary>

| Subject (10 Qs each) | `Q8_0` (Base -> Final) | `Q6_K` (Base -> Final) | `Q4_K_M` (Base -> Final) | `IQ2_XXS` (Base -> Final) |
|---|---:|---:|---:|---:|
| `abstract_algebra` | 90% -> **90%** (+0) | 80% -> **90%** (+10) | 80% -> **90%** (+10) | 70% -> **80%** (+10) |
| `anatomy` | 70% -> **80%** (+10) | 70% -> **60%** (-10) | 60% -> **70%** (+10) | 50% -> **70%** (+20) |
| `astronomy` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `business_ethics` | 80% -> **80%** (+0) | 80% -> **80%** (+0) | 80% -> **80%** (+0) | 80% -> **80%** (+0) |
| `clinical_knowledge` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **90%** (+0) |
| `college_biology` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `college_chemistry` | 80% -> **90%** (+10) | 90% -> **90%** (+0) | 80% -> **90%** (+10) | 90% -> **80%** (-10) |
| `college_computer_science` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `college_mathematics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **100%** (+10) |
| `college_medicine` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `college_physics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `computer_security` | 80% -> **80%** (+0) | 80% -> **70%** (-10) | 80% -> **80%** (+0) | 60% -> **70%** (+10) |
| `conceptual_physics` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 90% -> **100%** (+10) | 90% -> **90%** (+0) |
| `econometrics` | 80% -> **90%** (+10) | 90% -> **90%** (+0) | 70% -> **90%** (+20) | 80% -> **80%** (+0) |
| `electrical_engineering` | 80% -> **80%** (+0) | 80% -> **80%** (+0) | 80% -> **80%** (+0) | 80% -> **90%** (+10) |
| `elementary_mathematics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `formal_logic` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `global_facts` | 80% -> **60%** (-20) | 70% -> **70%** (+0) | 60% -> **80%** (+20) | 40% -> **60%** (+20) |
| `high_school_biology` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 100% -> **90%** (-10) | 100% -> **100%** (+0) |
| `high_school_chemistry` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 100% -> **100%** (+0) |
| `high_school_computer_science` | 100% -> **100%** (+0) | 90% -> **100%** (+10) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `high_school_european_history` | 80% -> **80%** (+0) | 90% -> **80%** (-10) | 80% -> **80%** (+0) | 80% -> **80%** (+0) |
| `high_school_geography` | 90% -> **90%** (+0) | 80% -> **90%** (+10) | 90% -> **90%** (+0) | 90% -> **80%** (-10) |
| `high_school_government_and_politics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **100%** (+10) |
| `high_school_macroeconomics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **90%** (+0) | 90% -> **90%** (+0) |
| `high_school_mathematics` | 90% -> **100%** (+10) | 90% -> **100%** (+10) | 90% -> **100%** (+10) | 90% -> **90%** (+0) |
| `high_school_microeconomics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `high_school_physics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `high_school_psychology` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **90%** (+0) |
| `high_school_statistics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **90%** (-10) |
| `high_school_us_history` | 100% -> **90%** (-10) | 100% -> **90%** (-10) | 100% -> **90%** (-10) | 90% -> **80%** (-10) |
| `high_school_world_history` | 90% -> **100%** (+10) | 90% -> **80%** (-10) | 90% -> **90%** (+0) | 90% -> **90%** (+0) |
| `human_aging` | 70% -> **70%** (+0) | 70% -> **80%** (+10) | 80% -> **70%** (-10) | 80% -> **80%** (+0) |
| `human_sexuality` | 100% -> **90%** (-10) | 100% -> **90%** (-10) | 90% -> **100%** (+10) | 90% -> **80%** (-10) |
| `international_law` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 100% -> **90%** (-10) | 90% -> **90%** (+0) |
| `jurisprudence` | 90% -> **100%** (+10) | 80% -> **90%** (+10) | 80% -> **80%** (+0) | 80% -> **80%** (+0) |
| `logical_fallacies` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 80% -> **100%** (+20) |
| `machine_learning` | 60% -> **70%** (+10) | 60% -> **60%** (+0) | 50% -> **70%** (+20) | 70% -> **60%** (-10) |
| `management` | 80% -> **90%** (+10) | 90% -> **80%** (-10) | 80% -> **100%** (+20) | 90% -> **90%** (+0) |
| `marketing` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **90%** (+0) |
| `medical_genetics` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `miscellaneous` | 100% -> **90%** (-10) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `moral_disputes` | 90% -> **90%** (+0) | 80% -> **90%** (+10) | 80% -> **90%** (+10) | 80% -> **90%** (+10) |
| `moral_scenarios` | 80% -> **70%** (-10) | 70% -> **60%** (-10) | 80% -> **60%** (-20) | 50% -> **70%** (+20) |
| `nutrition` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) |
| `philosophy` | 80% -> **90%** (+10) | 70% -> **80%** (+10) | 80% -> **90%** (+10) | 60% -> **80%** (+20) |
| `prehistory` | 80% -> **80%** (+0) | 80% -> **90%** (+10) | 80% -> **90%** (+10) | 100% -> **100%** (+0) |
| `professional_accounting` | 100% -> **90%** (-10) | 90% -> **100%** (+10) | 100% -> **100%** (+0) | 90% -> **100%** (+10) |
| `professional_law` | 80% -> **60%** (-20) | 80% -> **50%** (-30) | 70% -> **60%** (-10) | 50% -> **50%** (+0) |
| `professional_medicine` | 90% -> **90%** (+0) | 90% -> **90%** (+0) | 90% -> **100%** (+10) | 100% -> **90%** (-10) |
| `professional_psychology` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **100%** (+10) |
| `public_relations` | 80% -> **90%** (+10) | 80% -> **80%** (+0) | 80% -> **80%** (+0) | 80% -> **80%** (+0) |
| `security_studies` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **90%** (-10) |
| `sociology` | 90% -> **100%** (+10) | 100% -> **100%** (+0) | 90% -> **90%** (+0) | 80% -> **80%** (+0) |
| `us_foreign_policy` | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 100% -> **100%** (+0) | 90% -> **100%** (+10) |
| `virology` | 50% -> **50%** (+0) | 40% -> **40%** (+0) | 40% -> **40%** (+0) | 50% -> **30%** (-20) |
| `world_religions` | 80% -> **70%** (-10) | 80% -> **70%** (-10) | 70% -> **80%** (+10) | 80% -> **90%** (+10) |

</details>

---

## Running with `llama.cpp` (Recommended Official Qwen4 Settings)

### Important — Official Qwen4 Sampling Defaults
Always use Qwen4's official `generation_config.json` sampling defaults during reasoning (`temperature=1.0`, `top_p=0.95`, `top_k=20`). **Avoid greedy `temperature=0.0` in thinking mode**, especially on low-bit quantizations (`IQ2_XXS`), where greedy decoding can trigger repetition on unmodified Base models as well.

### Full-Featured Server (`Q4_K_M` + Native MTP + Vision/Video `mmproj`)

```bash
llama-server   -m Qwen4-35B-A3B-Q4_K_M.gguf   -md mtp-Qwen4-35B-A3B-Q4_K_M.gguf   --mmproj mmproj-Qwen4-35B-A3B-BF16.gguf   --spec-type draft-mtp --spec-draft-n-max 3   -ngl 999 -fa on --load-mode mmap --lazy-mode on   -c 131072 --jinja   --temp 1.0 --top-p 0.95 --top-k 20   --host 0.0.0.0 --port 8080
```

### Optional: Using Bundled `DFlash2` Speculative Drafter (`dflash2/`)

> **Tip:** Always pass **`--spec-draft-n-max 7`** for `DFlash2` (`block_size=8`) — `llama-server` defaults `n_max=3` otherwise. With `--spec-draft-n-max 7`, `Q4_K_M + Dflash2-BF16` achieves **`mean len = 3.08–4.05`** (`244–309 tok/s`, **`1.6×–1.8×`** over plain decode on B300).

```bash
llama-server   -m Qwen4-35B-A3B-Q4_K_M.gguf   -md dflash2/Qwen4-35B-A3B-Dflash2-BF16.gguf   --spec-type draft-dflash2 --spec-draft-n-max 7   -ngl 999 -fa on --load-mode mmap --lazy-mode on   -c 131072 --jinja   --temp 1.0 --top-p 0.95 --top-k 20   --host 0.0.0.0 --port 8080
```

### Swapping Engram Precision at Runtime (e.g., `Q4_K_M` + Lossless `BF16` Engram)

```bash
llama-server   -m Qwen4-35B-A3B-Q4_K_M.gguf   --ple engram/Qwen4-35B-A3B-engram-BF16.gguf   -md mtp-Qwen4-35B-A3B-Q4_K_M.gguf   --spec-type draft-mtp --spec-draft-n-max 3   -ngl 999 -fa on --load-mode mmap --lazy-mode on   -c 131072 --jinja   --temp 1.0 --top-p 0.95 --top-k 20
```

---

## License

Released under the **DealignAI Community Model License v0.3** (see [`LICENSE`](./LICENSE)), building upon [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) under the **Apache License 2.0** (preserved in [`LICENSE.upstream`](./LICENSE.upstream)).

Personal, research, and internal business use are permitted; operating a third-party hosted inference service requires a separate written agreement with **eric@dealign.ai**.
