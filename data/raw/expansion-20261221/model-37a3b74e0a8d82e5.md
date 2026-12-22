---
license: apache-2.0
library_name: basalt
language:
  - en
  - de
  - zh
  - multilingual
pipeline_tag: image-text-to-text
base_model: Qwen/Qwen4-35B-A3B
base_model_relation: quantized
tags:
  - basalt
  - qwen4
  - qwen4exp
  - stq
  - trellis
  - pair1
  - moe
  - quantized
  - 24gb-vram
  - 16gb-vram
  - 12gb-vram
  - 8gb-vram
  - 6gb-vram
  - dflash2
---

<div align="center">

# ⚡ Qwen4-35B-A3B — High-Speed STQ (`PAIR1` v8) Packs for Basalt
### `≥ 16–24 GB+` · `16 GB` · `12 GB` · `8 GB` · `6–8 GB` Single-GPU Editions (`v3`)

<p align="center">
  <a href="https://github.com/jesdga95/basalt"><img src="https://img.shields.io/badge/Basalt-v0.7.3%2B_Official-10b981?style=flat-square&labelColor=1e293b" height="22" alt="Basalt v0.7.3+ Official"/></a>
  <a href="https://huggingface.co/florian862-art"><img src="https://img.shields.io/badge/STQ_Series-1M%2B_Downloads-6366f1?style=flat-square&labelColor=1e293b" height="22" alt="1M+ Downloads"/></a>
  <a href="https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-475569?style=flat-square&labelColor=1e293b" height="22" alt="Apache 2.0"/></a>
  <a href="https://ko-fi.com/florian862art"><img src="https://img.shields.io/badge/Buy_me_a_Coffee-Ko--fi-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white&labelColor=1e293b" height="22" alt="Buy me a Coffee on Ko-fi"/></a>
</p>

</div>

> [!IMPORTANT]
> ### 🎉 `v3` Full Community Rebuild (Dec 2026) — Up to `−22%` Lower BF16 KLD at the Same Size!
> Because so many of you are using these **Qwen4-35B-A3B** packs every day, I went back and **re-quantized the entire lineup from scratch** with an upgraded next-generation STQ calibration and quantization pipeline — plus added **two brand-new tiers**:
> - 🏆 **New `4.000bpw-24GB` flagship:** **`0.0628` BF16 KLD / `94.03%` Top-1** — beats the official `NVFP4` pack (`0.0721` / `93.71%`) by **`−13.0%` lower KLD** while using **`1.7 GiB` less memory** (`100%` All-VRAM on `24 GB+` GPUs, and runs cleanly on **`≥ 16 GB` GPUs + `≥ 32 GB` RAM** with zero NVMe expert spill!).
> - ⚡ **`3.000bpw-16GB` (`v2 → v3`):** **`−16.0%` lower KLD** (`0.1330 → 0.1117`), **`+0.73 pp` Top-1** (`91.22% → 91.95%`), and tightened VRAM slot packing for **`100%` All-VRAM fit on `16 GB` GPUs** (up from `97.8%`).
> - 🚀 **`2.750bpw-12GB` & `2.500bpw-8GB` (`v2 → v3`):** **`−21.8%` lower KLD** each — `2.750bpw-12GB` now matches the old `3.000bpw v2`, and `2.500bpw-8GB` now **beats** the old `2.750bpw v2` on both KLD and Top-1!
> - 🌱 **New `2.000bpw-6GB-8GB` entry tier:** Only `7.65 GiB` of routed experts (`0.2624` KLD, `87.32%` Top-1, Vision & Parallel Tools verified).
>
> **Already downloaded `v2` before Dec 18?** Simply re-download the same filename to get the `v3` upgrade (check `.sha256` below). All original `v2` packs remain archived under Git tag [`v2`](https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt/tree/v2) (`--revision v2`).

> [!NOTE]
> **Official Upstream Basalt `v0.7.3+` Support:** Native `qwen4exp` STQ-Trellis (`# experts v8`) support is officially included in **[Basalt `v0.7.3+`](https://github.com/jesdga95/basalt/releases/tag/v0.7.3)** (merged via [PR #1887](https://github.com/jesdga95/basalt/pull/1887)). Older Basalt releases (`<= v0.7.2`) cannot load these files. All `v3` packs run comfortably in **`32 GB` system RAM** using Basalt's default `--ple-io direct`.

---

## ⚡ Why These STQ Packs Are Faster & Higher-Quality Than Standard Quants

- **Near-Shannon-Limit Compression:** Unlike conventional scalar/block quantizers (`IQ` / `Q_K` / `NVFP4`) that round weights independently, STQ `PAIR1` uses **structured trellis coding over Hadamard-rotated weight tiles**, **per-expert mixed-bitrate allocation** (giving high-impact experts higher precision while keeping cold experts compact), and **activation-aware error compensation** — operating close to the theoretical Shannon compression limit.
- **Smaller file does *not* mean worse quality:** Think of modern video codecs (**AV1 vs. old MPEG-2**) — a smarter codec delivers a **sharper picture in far less space** by preserving detail where it matters instead of cutting corners everywhere. That is why **`4.000bpw-24GB`** is **`1.7 GiB` smaller** than official `NVFP4` while achieving **`−13.0%` lower BF16 KLD** (`0.0628` vs. `0.0721`) and higher Top-1 (`94.03%` vs. `93.71%`).
- **Stronger compression does *not* mean slower decode:** For MoE models, **memory bandwidth (VRAM / PCIe) — not compute — is the bottleneck**. Shrinking experts lets **`100%`** of experts stay resident in `16 GB` VRAM (`3.000bpw-16GB`) and cuts PCIe traffic on `8–12 GB` GPUs, while hand-optimized **CUDA & AVX2 wide-decode kernels** unpack weights on-the-fly in nanoseconds.
- **Same `bpw` does *not* guarantee the same quality:** With MoE trellis quantization, calibration depth and per-expert bitrate allocation make a massive difference — our `v3` rebuild cuts BF16 KLD by up to **`−21.8%` at the exact same file size** as `v2`. Always compare **measured end-to-end 417-conversation BF16 KLD, Top-1 accuracy, and 16k loop stability**, not just the raw `bpw` label.

---

## 🛠️ Engineered for PC & NVIDIA Workstations by [`florian862-art`](https://huggingface.co/florian862-art)

From custom GPU quantization to hand-tuned PC decode kernels, these packs run on the native STQ-Trellis stack I engineered and merged directly into upstream [Basalt](https://github.com/jesdga95/basalt):

- **Hand-Optimized PC Decoder & Engine Optimizations (CUDA & AVX2):** Native **STQ `PAIR1` / `# experts v8` engine integration** ([#1793](https://github.com/jesdga95/basalt/pull/1793), [#1887](https://github.com/jesdga95/basalt/pull/1887)), **multi-GPU `--gpu-mode peer` & compact peer slots** ([#2215](https://github.com/jesdga95/basalt/pull/2215)), and **hand-optimized AVX2 wide-decode kernels, adaptive bus control & VRAM tier sizing/routing** ([#2422](https://github.com/jesdga95/basalt/pull/2422)) *(see [all merged Basalt contributions](https://github.com/jesdga95/basalt/pulls?q=is%3Apr+is%3Amerged+author%3Aflorian862-art))*.
- **100% Direct Clean-Room Quantization from Official Pure BF16 `Qwen/Qwen4-35B-A3B`:** All 40 MoE layers (`10,240` routed experts) are quantized directly from official [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) pure **BF16** weights using our upgraded `v3` calibration and per-expert mixed-bitrate allocation pipeline — with **zero third-party GGUF or repacked expert weights**.
- **Native Backbone, Vision & Speculative Drafters Preserved Bit-for-Bit:** Keeps the official Basalt backbone (`dense_i8`, `head_i8`, `hc_fp8`), **`IQ4_NL` PLE table** (`0 GiB` RAM/VRAM via `--ple-io direct`), **`BF16` Vision projector** (`--vision dynamic`), and both **`DFlash 2`** & **`MTP`** speculative drafters untouched.

---

## 📦 Available Packs (`v3` 5-Tier Lineup — Official `basalt-quality-v2` 417-Conv BF16 Reference)

> [!TIP]
> **💡 Why is the `.basalt` file `22.8–30.3 GiB` if it runs on `6–16 GB` GPUs?**
> Every single-file pack bundles the **`10.73 GiB` PLE embedding table**, which Basalt streams directly from your NVMe SSD with **`0 GiB` RAM/VRAM usage** (`--ple-io direct`). Only the **Experts** + compact backbone + KV cache need to fit in your GPU VRAM (and system RAM if spilling on smaller GPUs) — all `v3` packs run comfortably on **`32 GB` system RAM**!

| Pack File (`.basalt`) | Target GPU | Experts / File | **BF16 KLD ↓** *(med)* | **BF16 Top-1 ↑** | **Vision / Tools / 16k-Loops** |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 🏆 **`Qwen4-35B-A3B-STQ-4.000bpw-24GB.basalt`** | **≥ 16 GB** *(24 GB+ All-VRAM / 16 GB + ≥ 32 GB RAM)* | `15.15 / 30.30 GiB` | **`0.0628`** *(`0.0004`)* | **`94.03%`** | ✅ / ✅ / `0` loops |
| ⚡ **`Qwen4-35B-A3B-STQ-3.000bpw-16GB.basalt`** | **16 GB** `100%` | `11.40 / 26.55 GiB` | **`0.1117`** *(`0.0007`)* | **`91.95%`** | ✅ / ✅ / `0` loops |
| 🚀 **`Qwen4-35B-A3B-STQ-2.750bpw-12GB.basalt`** | **12 GB** | `10.46 / 25.62 GiB` | **`0.1334`** *(`0.0009`)* | **`91.14%`** | ✅ / ✅ / `0` loops |
| 🪶 **`Qwen4-35B-A3B-STQ-2.500bpw-8GB.basalt`** | **8 GB** | `9.52 / 24.68 GiB` | **`0.1656`** *(`0.0012`)* | **`90.15%`** | ✅ / ✅ / `0` loops |
| 🌱 **`Qwen4-35B-A3B-STQ-2.000bpw-6GB-8GB.basalt`** | **6–8 GB** | `7.65 / 22.80 GiB` | **`0.2624`** *(`0.0027`)* | **`87.32%`** | ✅ / ✅ / `0` loops |
| *Ref: `Qwen4-35B-A3B-NVFP4.basalt`* *(official)* | *≥ 16 GB (24 GB+ All-VRAM / 16 GB + ≥ 32 GB RAM)* | *`16.88 / 32.0 GiB`* | *`0.0721`* | *`93.71%`* | *baseline* |

> [!TIP]
> ### ☕ Help Keep Future Community Releases & Updates Coming
> I build and verify these packs to support the local AI community — all **1M+ downloads** across my Basalt STQ & hybrid releases are 100% free and open. However, quantizing and end-to-end verifying giant MoE models and multiple quality variants across tiers (like `DeepSeek-V4.1-Flash`, `Qwen4`, and upcoming releases) requires **renting multiple RTX 6000-class cloud GPUs out of my own pocket**, on top of hours of local benchmarking and tuning.
>
> If these packs save you RAM/VRAM or speed up your setup, any donation — even a single coffee — directly helps cover cloud GPU costs for **future model releases, new checkpoints, and quality updates** — and a **♥ Like** at the top always helps too:
>
> <a href="https://ko-fi.com/florian862art"><img src="https://img.shields.io/badge/Support_Compute_on_Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" height="30" alt="Support Compute on Ko-fi"/></a>
>
> - **☕ Community Compute Fund:** 100% goes toward renting multi-GPU cloud servers (`RTX 6000` class) & electricity for upcoming flagship quantizations, checkpoint updates, and PC decoder optimizations.
> - **🛠️ Custom Packs & Consulting:** Need a tailored bitrate/VRAM fit or a high-speed STQ pack for your own model or fine-tune? Contact me at **`florian862@gmx.com`**.

---

## 📈 `v2 → v3` Quality Improvement (Official `basalt-bench --quality`, 417 BF16 Conversations)

| Tier | `v2` KLD ↓ | **`v3` KLD ↓** | **KLD Gain** | `v2` Top-1 ↑ | **`v3` Top-1 ↑** | **Top-1 Gain** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **`4.000bpw-24GB`** *(vs. official NVFP4)* | *`0.0721`* | **`0.0628`** | **`−13.0%`** | *`93.71%`* | **`94.03%`** | **`+0.32 pp`** |
| **`3.000bpw-16GB`** | `0.1330` | **`0.1117`** | **`−16.0%`** | `91.22%` | **`91.95%`** | **`+0.73 pp`** |
| **`2.750bpw-12GB`** | `0.1707` | **`0.1334`** | **`−21.8%`** | `90.00%` | **`91.14%`** | **`+1.14 pp`** |
| **`2.500bpw-8GB`** | `0.2118` | **`0.1656`** | **`−21.8%`** | `88.78%` | **`90.15%`** | **`+1.37 pp`** |
| **`2.000bpw-6GB-8GB`** *(new)* | — | **`0.2624`** | *new 6–8 GB tier* | — | **`87.32%`** | — |

### 🎯 Which Pack Should I Pick?
- **≥ 16–24 GB+ VRAM** *(24 GB+ All-VRAM, or 16 GB GPU + ≥ 32 GB RAM with zero NVMe expert spill)* → **`4.000bpw-24GB`** for near-lossless BF16 fidelity (`94.03%` Top-1, beats official `NVFP4` with `1.7 GiB` more headroom).
- **16 GB VRAM (`100%` All-VRAM)** *(mainstream high-end GPU)* → **`3.000bpw-16GB`** (`91.95%` Top-1, **`100%` All-VRAM** on Linux with tightened VRAM slot packing — zero RAM spill!), or **`4.000bpw-24GB`** if you prefer maximum quality with small RAM cache overflow, or **`2.750bpw-12GB`** for extra Windows WDDM headroom.
- **12 GB VRAM** *(mid-range GPU)* → **`2.750bpw-12GB`** (`91.14%` Top-1 — matches the previous `3.000bpw v2` quality at `12 GB`!).
- **8 GB VRAM** *(compact desktop & laptop GPUs)* → **`2.500bpw-8GB`** (`90.15%` Top-1 — beats the previous `2.750bpw v2`!) with `--drafter mtp` and `--ple-io direct`.
- **6–8 GB VRAM** *(entry-level GPUs)* → **`2.000bpw-6GB-8GB`** (`7.65 GiB` routed experts, `87.32%` Top-1, full Vision + Parallel Tools support).

---

<details>
<summary><b>🔍 Full Verification Details, RAM vs. PLE Notes & SHA-256 Checksums</b></summary>

- **BF16 Quality Suite v2:** All 5 `v3` packs were scored via `basalt-bench --quality` against [`jesdga/basalt-quality-v2`](https://huggingface.co/datasets/jesdga/basalt-quality-v2) (`qwen4-35b-a3b/ref_qwen4_35b_assistant.safetensors`, `417/417` conversations, `205,459` assistant rows, `--quality-max-context 36864 --quality-role assistant --quality-boot 2000`, `--kv fp16 --ple-io ram`):
  - `4.000bpw-24GB`: `KLD = 0.06276 ± 0.00312` (`med 0.00036`), `Top-1 = 94.03%`, `PPL ratio = 1.0384`
  - `3.000bpw-16GB`: `KLD = 0.11166 ± 0.00548` (`med 0.00074`), `Top-1 = 91.95%`, `PPL ratio = 1.0928`
  - `2.750bpw-12GB`: `KLD = 0.13343 ± 0.00643` (`med 0.00089`), `Top-1 = 91.14%`, `PPL ratio = 1.1199`
  - `2.500bpw-8GB`: `KLD = 0.16562 ± 0.00802` (`med 0.00124`), `Top-1 = 90.15%`, `PPL ratio = 1.1584`
  - `2.000bpw-6GB-8GB`: `KLD = 0.26238 ± 0.01199` (`med 0.00267`), `Top-1 = 87.32%`, `PPL ratio = 1.2834`
- **Live Functional Verification (all 5 packs):** Live `--vision dynamic` image counting PASS, live parallel tool-calling (`2` simultaneous tool calls) PASS, and `16k`-token multi-turn coding / reasoning / refactoring loop-stability suite with **`0` severe degeneration loops** (`--thinking-loop-tokens 0 --answer-room 0`).
- **RAM vs. PLE Placement (`--ple-io direct` vs. `--ple-io ram`):**
  - With Basalt's default **`--ple-io direct`** (NVMe streaming), the `10.73 GiB` PLE embedding table stays on SSD → **`0 GiB` extra RAM/VRAM** (safe on **`32 GB` system RAM**, Linux & Windows).
  - Adding **`--ple-io ram`** page-locks the `10.73 GiB` PLE table in host RAM (`0` NVMe reads during decode; recommended for **`>= 48–64 GB` RAM**).
- **SHA-256 Checksums (also shipped as `.sha256` companion files):**
  - `Qwen4-35B-A3B-STQ-4.000bpw-24GB.basalt`: `c9ae003c1aac2af2afe771a63830e9cc8651805addd3cf2baf85a521e4a517cd`
  - `Qwen4-35B-A3B-STQ-3.000bpw-16GB.basalt`: `14b16ffb561d76d23ea2adb5700294f5392e88f6ac3ac967667fb97207a6457b`
  - `Qwen4-35B-A3B-STQ-2.750bpw-12GB.basalt`: `59da9b6fe58703615bb3c912536e3465d3b95000a357cabf30a267a2c9f8cfbf`
  - `Qwen4-35B-A3B-STQ-2.500bpw-8GB.basalt`: `2b43b76944a5e5f2f2403db5a8868b5981d1a39c7733f8aa27f47525dae49d87`
  - `Qwen4-35B-A3B-STQ-2.000bpw-6GB-8GB.basalt`: `41ad456ae5041dcb445e7176f10ad5f04c5b05e569d8eaa1a2ee0eee07662985`
- **Previous `v2` Archive:** Available via `hf download florian862-art/Qwen4-35B-A3B-STQ-Basalt --revision v2`.

</details>

---

## 🚀 Quick Start (Basalt `v0.7.3+`)

```bash
# ≥ 16–24 GB+ VRAM — Flagship (4.000 bpw, 256K Context, INT8 KV; 100% VRAM on 24 GB+, zero NVMe spill on 16 GB + ≥ 32 GB RAM)
basalt serve Qwen4-35B-A3B-STQ-4.000bpw-24GB.basalt \
  --gpu 0 --kv int8 --max-context 262144 --ple-io direct --vision dynamic

# 16 GB VRAM — Maximum Quality (3.000 bpw, 100% All-VRAM, 256K Context)
basalt serve Qwen4-35B-A3B-STQ-3.000bpw-16GB.basalt \
  --gpu 0 --kv int8 --max-context 262144 --ple-io direct --vision dynamic

# 12 GB VRAM — Target Tier (2.750 bpw, 128K Context)
basalt serve Qwen4-35B-A3B-STQ-2.750bpw-12GB.basalt \
  --gpu 0 --kv int8 --max-context 131072 --ple-io direct --vision dynamic

# 8 GB VRAM — Compact Tier (2.500 bpw, 32K Context)
basalt serve Qwen4-35B-A3B-STQ-2.500bpw-8GB.basalt \
  --gpu 0 --kv int8 --max-context 32768 --drafter mtp --ple-io direct --vision dynamic

# 6–8 GB VRAM — Entry Tier (2.000 bpw, 32K Context)
basalt serve Qwen4-35B-A3B-STQ-2.000bpw-6GB-8GB.basalt \
  --gpu 0 --kv int8 --max-context 32768 --drafter mtp --ple-io direct --vision dynamic
```

> [!WARNING]
> **KV Cache Recommendation (`--kv int8` default — even on Blackwell / RTX 50):** Always prefer **`--kv int8`** (or `--kv fp16` when you have spare VRAM) across all GPUs, including Blackwell. We **advise against `--kv nvfp4`** because 4-bit KV quantization noticeably degrades output quality and reasoning accuracy — which would give away a big part of the `v3` quality gain.

---

## 🔗 More Basalt Packs by [`florian862-art`](https://huggingface.co/florian862-art)

| Model | Highlights | Repository |
| :--- | :--- | :--- |
| **DeepSeek-V4.1-Flash-1214 (STQ)** | `1.75–3.25 bpw` workstation packs (`192–512 GB` RAM, `Q6_K` Engram, `0` loops, Basalt `v0.8.0+`) | [`DeepSeek-V4.1-Flash-1214-STQ-Basalt`](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt) |
| **DeepSeek-V4.1-Flash-1017 (STQ)** | `1.75–2.75 bpw` workstation packs (`128–256 GB` RAM, `0%` spill, Basalt `v0.7.2+`) | [`DeepSeek-V4.1-Flash-1017-STQ-Basalt`](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1017-STQ-Basalt) |
| **Hy4-flash (Hybrid)** | Upstream-ready Basalt hybrid packs (`Q4_K/Q3_K`, `Q6_K/NVFP4`) with Vision | [`Hy4-flash-Hybrid-Q4_K-Q3_K-Basalt`](https://huggingface.co/florian862-art/Hy4-flash-Hybrid-Q4_K-Q3_K-Basalt) · [`Hy4-flash-Hybrid-Q6_K-NVFP4-Basalt`](https://huggingface.co/florian862-art/Hy4-flash-Hybrid-Q6_K-NVFP4-Basalt) |
| **ERNIE-5.5-Flash-Preview** | Upstream-ready Basalt single-file pack (`MXFP4` + `Q8_0` trunk + DSpark) | [`ERNIE-5.5-Flash-Preview-Basalt`](https://huggingface.co/florian862-art/ERNIE-5.5-Flash-Preview-Basalt) |

---

## 📜 Changes, Credits & License (Apache-2.0 § 4 & § 6)

- **Summary of Modifications (§ 4(b)):** Replaces routed MoE experts (`experts` + `experts.layout`) with freshly quantized per-expert mixed-rate STQ `PAIR1` (`v8`) experts derived directly from pure BF16 `Qwen/Qwen4-35B-A3B` and updates `meta`; all other container sections are preserved bit-for-bit from `jesdga/Qwen4-35B-A3B-Basalt`.
- **PC/CUDA/AVX2 STQ Decoder, Basalt Integration & Quantization Pipeline:** [`florian862-art`](https://huggingface.co/florian862-art) ([merged Basalt PRs](https://github.com/jesdga95/basalt/pulls?q=is%3Apr+is%3Amerged+author%3Aflorian862-art)).
- **Base Model:** [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) — *Copyright 2026 Alibaba Cloud* (**Apache-2.0**).
- **Basalt Engine & Base Pack:** [`jesdga95/basalt`](https://github.com/jesdga95/basalt) (**MIT**) & [`jesdga/Qwen4-35B-A3B-Basalt`](https://huggingface.co/jesdga/Qwen4-35B-A3B-Basalt) (**Apache-2.0**).
- **DFlash 2 Drafter:** [`RadixArk/Qwen4-35B-A3B-Dflash2`](https://huggingface.co/RadixArk/Qwen4-35B-A3B-Dflash2) (**Apache-2.0**).
- **STQ `PAIR1` Format Specification:** Originally invented by Theinruj Toranavikrai & David Dalcu ([`beamivalice/sushi`](https://github.com/beamivalice/sushi) / [`beamster`](https://huggingface.co/beamster), **MIT**), building on [`turboderp-org/exllamav3`](https://github.com/turboderp-org/exllamav3) (**MIT**).

Distributed under the **[Apache License, Version 2.0](https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt/blob/main/LICENSE)** (see [`LICENSE`](https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt/blob/main/LICENSE) and [`NOTICE`](https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt/blob/main/NOTICE)). Independent community release — not affiliated with, sponsored by, or endorsed by Alibaba Cloud / Qwen, RadixArk, Basalt, or beamivalice / Sushi.
