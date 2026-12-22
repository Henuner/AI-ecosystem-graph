---
base_model: deepseek-ai/DeepSeek-V4.1-Flash-1214
base_model_relation: quantized
license: mit
library_name: basalt
pipeline_tag: image-text-to-text
language:
- en
- zh
tags:
- basalt
- deepseek_v41
- moe
- multimodal
- quantized
- stq
- pair1
- trellis
---

<div align="center">

# ⚡ DeepSeek-V4.1-Flash-1214 — High-Speed STQ (`PAIR1` v8) Packs for Basalt
### Only `122–217 GiB` Active RAM+VRAM Needed *(Bundled `150 GiB` Engram Streams Directly from NVMe — `0 GiB` RAM!)*

<p align="center">
  <a href="https://github.com/jesdga95/basalt"><img src="https://img.shields.io/badge/Basalt-v0.8.0%2B_Official-10b981?style=flat-square&labelColor=1e293b" height="22" alt="Basalt v0.8.0+ Official"/></a>
  <a href="https://huggingface.co/florian862-art"><img src="https://img.shields.io/badge/STQ_Series-1M%2B_Downloads-6366f1?style=flat-square&labelColor=1e293b" height="22" alt="1M+ Downloads"/></a>
  <a href="https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-475569?style=flat-square&labelColor=1e293b" height="22" alt="MIT License"/></a>
  <a href="https://ko-fi.com/florian862art"><img src="https://img.shields.io/badge/Buy_me_a_Coffee-Ko--fi-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white&labelColor=1e293b" height="22" alt="Buy me a Coffee on Ko-fi"/></a>
</p>

</div>

> [!IMPORTANT]
> **Official Upstream Basalt `v0.8.0+` Support:** Built as a single self-contained `.basalt` v2 file preserving the official **`1214` Native `MXFP8/BF16` backbone**, **`BF16` vision projector**, **`Q8_0` DSpark speculative drafter**, and **`Q6_K` Engram** (`0 GiB` RAM footprint via `--ple-io direct`). Requires **[Basalt `v0.8.0+`](https://github.com/jesdga95/basalt)** (native `DeepSeek-V4.1-Flash-1214` support via PR `#2694` + STQ `PAIR1` v8 merged via [#1793](https://github.com/jesdga95/basalt/pull/1793), [#2215](https://github.com/jesdga95/basalt/pull/2215), and [#2422](https://github.com/jesdga95/basalt/pull/2422)).

---

## 🛠️ Engineered for PC & NVIDIA Workstations by [`florian862-art`](https://huggingface.co/florian862-art)

From custom GPU quantization to hand-tuned PC decode kernels, these packs run on the native STQ-Trellis stack I engineered and merged directly into upstream [Basalt](https://github.com/jesdga95/basalt):

- **Hand-Optimized PC Decoder & Engine Optimizations (CUDA & AVX2):** Native **STQ `PAIR1` / `# experts v8` engine integration** ([#1793](https://github.com/jesdga95/basalt/pull/1793), [#1887](https://github.com/jesdga95/basalt/pull/1887)), **multi-GPU `--gpu-mode peer` & compact peer slots** ([#2215](https://github.com/jesdga95/basalt/pull/2215)), and **hand-optimized AVX2 wide-decode kernels, adaptive bus control & VRAM tier sizing/routing** ([#2422](https://github.com/jesdga95/basalt/pull/2422)) *(see [all merged Basalt contributions](https://github.com/jesdga95/basalt/pulls?q=is%3Apr+is%3Amerged+author%3Aflorian862-art))*.
- **100% Direct Clean-Room Quantization from Official `DeepSeek-V4.1-Flash-1214`:** All 40 MoE layers (`15,360` routed experts) are directly quantized from official [`deepseek-ai/DeepSeek-V4.1-Flash-1214`](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) weights using our custom STQ calibration and mixed-bitrate per-expert allocation pipeline — with **zero third-party GGUF or repacked expert weights**.
- **Native Backbone, Vision & Speculative Drafter Preserved:** Keeps the official `1214` native `MXFP8/BF16` attention, shared experts, embeddings, and `lm_head`, paired with the official `BF16` vision projector (`--vision dynamic`), `Q8_0` DSpark speculative drafter, and a clean-room `Q6_K`-converted Engram table (`cos > 0.9997` vs. `MXFP8`, saving `38.6 GiB` on disk while remaining `0 GiB` in RAM via `--ple-io direct`).

---

## ⚡ Why These STQ Packs Are Faster & Higher-Quality Than Standard Quants

- **Near-Shannon-Limit Compression:** Unlike conventional scalar/block quantizers that round weights independently, STQ `PAIR1` uses **structured trellis coding over Hadamard-rotated weight tiles**, **per-expert mixed-bitrate allocation** (giving high-impact experts higher precision while keeping cold experts compact), and **activation-aware error compensation** — operating close to the theoretical Shannon compression limit.
- **Smaller file does *not* mean worse quality:** Think of modern video codecs (**AV1 vs. old MPEG-2**) — a smarter codec delivers a **sharper picture in far less space** by preserving detail where it matters instead of cutting corners everywhere.
- **Stronger compression does *not* mean slower decode:** For giant MoE models, **memory bandwidth (DDR5 / PCIe) — not compute — is the bottleneck**. Shrinking experts lets far more experts stay resident in GPU VRAM and eliminates SSD spill (`0.0%` spill on `192 GiB` RAM), while hand-optimized **CUDA & AVX2 wide-decode kernels** unpack weights on-the-fly in nanoseconds.
- **Same `bpw` does *not* guarantee the same quality:** With MoE trellis quantization, calibration depth and per-expert mixed-bitrate allocation make a huge difference — always compare **measured end-to-end multi-domain KLD, coding Top-1, and loop stability**, not just the raw `bpw` label.

---

## 📦 Pack Overview, Hardware Fit & Measured Benchmarks

> [!TIP]
> **💡 Why is the `.basalt` file `279–374 GiB` if it only needs `122–217 GiB` of RAM+VRAM?**
> Every single-file pack bundles the full **`150.2 GiB` `Q6_K` Engram table**, which Basalt streams directly from your NVMe SSD with **`0 GiB` RAM usage** (`--ple-io direct`).
> **You do NOT need `300–400 GiB` of RAM** — only the **Active RAM+VRAM** column below counts toward your system RAM + GPU VRAM budget!

*(Complete 4-tier `1214` STQ production lineup — all verified zero-spill across WikiText-2 `KLD-100`, 10-domain `--quality`, `16k` loop stability, live `--vision dynamic`, and parallel tool-calling.)*

| Pack (`.basalt`) | **Recommended Hardware** *(Zero-Spill)* | **Active RAM+VRAM** *(Loaded)* | File Size *(incl. `150 GiB` 0-RAM Engram)* | **KLD-100 ↓** | **p99 ↓** | **PPL ↓** *(Base `2.800`)* | **Wiki Top-1 ↑** | **Multi-Domain Top-1 ↑** | **Speed (`pp16k` / `struct · conv · prose`)** |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 💎 **`STQ-3.250bpw`** | **`256+ GiB` RAM + `32 GB+` GPU** *(or `≥ 256 GB` unified / multi-GPU)* | **`~217 GiB`** *(`0%` spill)* | `374.4 GiB` *(`150.2 GiB` on NVMe)* | **`0.03076`** | **`0.3304`** | **`2.8472`** | **`94.25%`**\* | **`97.44%`** *(`0.012` KLD)* | *`81–110 t/s` live (cloud verify)* |
| 🚀 **`STQ-2.750bpw`** | **`256 GiB` RAM + `16–32 GB+` GPU** *(or `192 GiB` RAM + `32 GB+` GPU)* | **`~185 GiB`** *(`0%` spill)* | `342.8 GiB` *(`150.2 GiB` on NVMe)* | **`0.05189`** | **`0.5464`** | **`2.9255`** | **`92.76%`**\* | **`96.71%`** *(`0.018` KLD)* | *`79–111 t/s` live (cloud verify)* |
| 🏆 **`STQ-2.250bpw`** | **`192 GiB` RAM + `16–32 GB+` GPU** *(or `≥ 192 GB` unified / multi-GPU)* | **`~154 GiB`** *(`0%` spill)* | `311.1 GiB` *(`150.2 GiB` on NVMe)* | **`0.09122`** | **`1.0153`** | **`2.9730`** | **`90.55%`**\* | **`95.35%`** *(`0.036` KLD)* | *`98–118 t/s` live (cloud; PC bench pending)* |
| ⚡ **`STQ-1.750bpw`** | **`128 GiB` RAM + `16–32 GB+` GPU** *(or `192 GiB` RAM + huge KV)* | **`122.1 GiB`** *(`0%` spill)* | `279.5 GiB` *(`150.2 GiB` on NVMe)* | **`0.18746`** | **`1.9684`** | `3.1752` | `85.92%`\* | **`93.06%`** *(`0.077` KLD)* | **`1,732 t/s`** / **`101 · 48 · 44 t/s`** |

<sub>*Additional KLD-100 stats — **`STQ-3.250bpw`**: `avg 3.2500 bpw`, `median = 0.00535`, `max = 2.2027`, `mean |dlogp| = 0.07791`, `PPL = 2.8472 ± 0.0362` (`base PPL = 2.8008`); **`STQ-2.750bpw`**: `avg 2.7500 bpw`, `median = 0.00922`, `max = 7.6292`, `mean |dlogp| = 0.10741`, `PPL = 2.9255 ± 0.0376` (`base PPL = 2.8008`); **`STQ-2.250bpw`**: `avg 2.2500 bpw`, `median = 0.01636`, `max = 4.7608`, `mean |dlogp| = 0.15229`, `PPL = 2.9730 ± 0.0384` (`base PPL = 2.8008`); **`STQ-1.750bpw`**: `avg 1.7500 bpw`, `median = 0.03977`, `max = 10.97`, `mean |dlogp| = 0.26524` (`base PPL = 2.7997`). DSpark acceptance on `1.750bpw` (`split`): `struct 98.9%` (`5.31` avg draft len), `conv 69.0%`, `prose 60.7%`; `--gpu-mode peer` verified: `pp16384 = 1,346 t/s`, `tg = 60 / 42 / 38 t/s`. Desktop `basalt-bench` numbers for `2.250bpw` will follow once verified locally.*<br>*\*Cross-version comparability note (`1214` vs. `1017`): `DeepSeek-V4.1-Flash-1214` exhibits higher base WikiText-2 entropy than `1017` (`base PPL ~2.800` vs. `2.7314`, with `47.2%` vs. `50.3%` ultra-high-confidence `base_nll < 0.05` tokens), shifting raw Top-1 down by `~0.8 pp` purely from the base distribution. Reweighted to `1017`'s `base_nll` difficulty buckets, `1.750bpw` corresponds to `86.74%` Top-1 (`+0.51 pp` vs. `1017 STQ-1.75bpw`) and `0.1789` KLD.*</sub>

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

### 🎯 Which Pack Fits My Hardware?
- **🟢 `128 GiB RAM` + `16 GB` or `32 GB+` GPU:**
  Choose **`STQ-1.750bpw`** (**`122.1 GiB` active**, `0.0%` SSD spill, `1,732 t/s` prefill, `101 t/s` struct). Also great on `192 GiB RAM` if you want maximum speed or massive context windows.
- **🔵 `192 GiB RAM` + `16 GB` or `32 GB+` GPU** *(or `≥ 192 GB` unified / multi-GPU)*:
  Choose **`STQ-2.250bpw`** (**`~154 GiB` active**, `0.0%` SSD spill, **`KLD-100 = 0.0912`** / `max 4.76` — **−51% lower KLD** than `1.750bpw`, **`95.35%`** multi-domain Top-1, `97–98.5%` coding Top-1).
- **🟠 `192 GiB RAM + 32 GB+ GPU` or `256 GiB RAM` + `16–32 GB+` GPU:**
  Choose **`STQ-2.750bpw`** (**`~185 GiB` active**, **`KLD-100 = 0.05189`**, **`96.71%`** multi-domain Top-1, `97.7–98.7%` coding & long-doc Top-1).
- **🟣 `256+ GiB RAM` + `32 GB+` / Multi-GPU** *(or `≥ 256 GB` unified)*:
  Choose **`STQ-3.250bpw`** (**`~217 GiB` active**, **`KLD-100 = 0.03076`**, **`97.44%`** multi-domain Top-1, `98.4–98.9%` coding & long-doc Top-1 — virtually indistinguishable from native weights!).
- **💾 NVMe Storage Note:** Make sure you have `~280–375 GiB` of free **NVMe SSD space** for the `.basalt` file. The bundled `150.2 GiB` Engram stays on NVMe (`0 GiB` RAM via `--ple-io direct`), so **only the Active RAM+VRAM number needs to fit in your RAM + GPU VRAM**.

---

## 🚀 Download & Quick Start

```bash
# Download your preferred single-file .basalt pack (2.250bpw sweet-spot or 1.750bpw daily driver):
hf download florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt \
  DeepSeek-V4.1-Flash-1214-STQ-2.250bpw.basalt --local-dir models
# (or DeepSeek-V4.1-Flash-1214-STQ-1.750bpw.basalt for 122 GiB active footprint)

# Serve on dual-GPU split mode (Basalt v0.8.0+, Zero-Spill on 192 GiB RAM):
bin/basalt serve \
  --model models/DeepSeek-V4.1-Flash-1214-STQ-2.250bpw.basalt \
  --gpu 0,1 --gpu-mode split --kv fp16 --ple-io direct --vision dynamic

# Tip: Use `--kv fp8` for even larger context windows or tighter VRAM budgets.
```

---

## 📊 Multi-Domain Quality & Stability Summary

> **Why 10 domains instead of WikiText-2 alone?** WikiText-2 only exercises a narrow English-prose slice of a 384-expert MoE and can easily miss regressions in coding, tool syntax, long-context retrieval, or greedy repetition loops. Every pack in this repo is therefore verified end-to-end across 10 real-world domains, `16k` loop stability (loop-breaker OFF), live Vision, and parallel Tool Calling.

Verified zero-spill (`--kv fp16 --ple-io direct`) against on-policy references from native `DeepSeek-V4.1-Flash-1214` across 10 domains (`36` convs / `14,147` tok for `3.250` / `2.750` / `2.250bpw`; `96` convs / `36,032` tok for `1.750bpw`), plus `16k` loop-stability (loop-breaker **OFF**, incl. greedy `T=0`), live `--vision dynamic` (`BF16`), and parallel multi-tool calling:

| Domain Group | **`STQ-3.250bpw`** *(KLD ↓ / Top-1 ↑)* | **`STQ-2.750bpw`** *(KLD ↓ / Top-1 ↑)* | **`STQ-2.250bpw`** *(KLD ↓ / Top-1 ↑)* | **`STQ-1.750bpw`** *(KLD ↓ / Top-1 ↑)* |
| :--- | :---: | :---: | :---: | :---: |
| **Overall (10 Domains)** | **`0.01166`** · **`97.44%`** *(×1.009)* | **`0.01846`** · **`96.71%`** *(×1.012)* | **`0.03557`** · **`95.35%`** *(×1.032)* | **`0.07652`** · **`93.06%`** *(×1.077)* |
| **Coding** *(Py/C++/Rust/TS/SQL/Go)* | **`0.004–0.005`** · **`98.4–98.6%`** | **`0.006–0.008`** · **`97.7–98.2%`** | `0.009–0.014` · `97.1–98.5%` | `0.025–0.035` · `95.3–96.9%` |
| **Tool-Calling** *(Single & Parallel)* | **`0.005–0.006`** · **`97.6–98.3%`** | **`0.007–0.010`** · **`97.9–98.3%`** | `0.012–0.015` · `96.4–97.3%` | `0.034–0.036` · `95.8–96.5%` |
| **Long-Context** *(Docs & Code)* | **`0.007`** · **`97.2–98.9%`** | **`0.009–0.010`** · **`96.5–98.7%`** | `0.017–0.019` · `95.4–97.8%` | `0.029–0.046` · `93.6–97.0%` |
| **Reasoning** *(`<think>` Math & Logic)* | **`0.007`** · **`97.2%`** | **`0.013`** · **`96.5%`** | `0.023` · `94.8%` | `0.069` · `92.0%` |
| **Multilingual & Chat** *(6 langs + Prose)* | **`0.023–0.033`** · **`95.6–96.2%`** | **`0.043–0.047`** · **`94.5–94.6%`** | `0.091–0.093` · `92.1–92.5%` | `0.156–0.161` · `89.6–89.9%` |
| **`16k` Loops (Guard OFF) · Vision · Tools** | **✅ `0` loops · Vision · Tools** | **✅ `0` loops · Vision · Tools** | **✅ `0` loops · Vision · Tools** | **✅ `0` loops · Vision · Tools** |

<details>
<summary><b>🧪 Full 10-Domain Breakdown & Exact Benchmark Test Setup</b></summary>

#### `STQ-3.250bpw` (`36` Conversations / `14,147` Assistant Tokens — `KLD = 0.01166 ± 0.00211`, `p99 = 0.1954`, `Top-1 = 97.44%`)
| Domain | Convs | Tokens | Mean KLD ± SE ↓ | p99 ↓ | Top-1 ↑ | PPL Ratio ↓ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `code_py` | 5 | 1,800 | `0.00414 ± 0.00074` | `0.0533` | `98.61%` | `1.0054` |
| `tools_parallel` | 4 | 1,158 | `0.00475 ± 0.00106` | `0.0639` | `98.27%` | `1.0014` |
| `code_other` | 2 | 680 | `0.00482 ± 0.00132` | `0.0573` | `98.38%` | `1.0080` |
| `code_cpp` | 5 | 1,800 | `0.00496 ± 0.00038` | `0.0758` | `98.39%` | `1.0056` |
| `tools_single` | 2 | 335 | `0.00621 ± 0.00045` | `0.0994` | `97.61%` | `1.0080` |
| `long_doc` | 2 | 756 | `0.00669 ± 0.00008` | `0.1615` | `98.94%` | `1.0032` |
| `long_code` | 2 | 760 | `0.00710 ± 0.00013` | `0.0739` | `97.24%` | `1.0010` |
| `reason` | 6 | 3,377 | `0.00732 ± 0.00154` | `0.0763` | `97.22%` | `1.0039` |
| `multi` | 4 | 1,157 | `0.02322 ± 0.00348` | `0.2942` | `96.20%` | `1.0219` |
| `chat` | 4 | 2,324 | `0.03259 ± 0.00483` | `0.4946` | `95.61%` | `1.0264` |

#### `STQ-2.750bpw` (`36` Conversations / `14,147` Assistant Tokens — `KLD = 0.01846 ± 0.00305`, `p99 = 0.3361`, `Top-1 = 96.71%`)
| Domain | Convs | Tokens | Mean KLD ± SE ↓ | p99 ↓ | Top-1 ↑ | PPL Ratio ↓ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `code_other` | 2 | 680 | `0.00642 ± 0.00147` | `0.0834` | `98.24%` | `1.0057` |
| `code_py` | 5 | 1,800 | `0.00674 ± 0.00101` | `0.0895` | `97.83%` | `1.0040` |
| `tools_single` | 2 | 335 | `0.00734 ± 0.00022` | `0.1058` | `97.91%` | `1.0049` |
| `code_cpp` | 5 | 1,800 | `0.00789 ± 0.00073` | `0.1121` | `97.72%` | `1.0046` |
| `long_doc` | 2 | 756 | `0.00943 ± 0.00115` | `0.1878` | `98.68%` | `1.0021` |
| `tools_parallel` | 4 | 1,158 | `0.01014 ± 0.00178` | `0.1806` | `98.27%` | `1.0050` |
| `long_code` | 2 | 760 | `0.01027 ± 0.00024` | `0.1078` | `96.45%` | `1.0045` |
| `reason` | 6 | 3,377 | `0.01261 ± 0.00214` | `0.1358` | `96.48%` | `0.9981` |
| `multi` | 4 | 1,157 | `0.04271 ± 0.00446` | `0.7156` | `94.55%` | `1.0408` |
| `chat` | 4 | 2,324 | `0.04703 ± 0.00647` | `0.6395` | `94.54%` | `1.0414` |

#### `STQ-2.250bpw` (`36` Conversations / `14,147` Assistant Tokens — `KLD = 0.03557 ± 0.00624`, `p99 = 0.6478`, `Top-1 = 95.35%`)
| Domain | Convs | Tokens | Mean KLD ± SE ↓ | p99 ↓ | Top-1 ↑ | PPL Ratio ↓ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `code_other` | 2 | 680 | `0.00903 ± 0.00182` | `0.1285` | `98.53%` | `1.0091` |
| `tools_single` | 2 | 335 | `0.01228 ± 0.00293` | `0.2260` | `96.42%` | `1.0138` |
| `code_cpp` | 5 | 1,800 | `0.01334 ± 0.00126` | `0.1686` | `97.06%` | `1.0150` |
| `code_py` | 5 | 1,800 | `0.01376 ± 0.00139` | `0.1780` | `97.06%` | `1.0117` |
| `tools_parallel` | 4 | 1,158 | `0.01519 ± 0.00236` | `0.2514` | `97.32%` | `1.0067` |
| `long_doc` | 2 | 756 | `0.01703 ± 0.00376` | `0.2997` | `97.75%` | `1.0164` |
| `long_code` | 2 | 760 | `0.01910 ± 0.00110` | `0.2142` | `95.39%` | `1.0156` |
| `reason` | 6 | 3,377 | `0.02336 ± 0.00385` | `0.2279` | `94.79%` | `1.0102` |
| `multi` | 4 | 1,157 | `0.09095 ± 0.00790` | `1.4895` | `92.48%` | `1.1027` |
| `chat` | 4 | 2,324 | `0.09256 ± 0.01368` | `1.4676` | `92.08%` | `1.0911` |

#### `STQ-1.750bpw` (`96` Conversations / `36,032` Assistant Tokens — `KLD = 0.07652 ± 0.00643`, `p99 = 1.1896`, `Top-1 = 93.06%`)
| Domain | Convs | Tokens | Mean KLD ± SE ↓ | p99 ↓ | Top-1 ↑ | PPL Ratio ↓ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `code_other` | 6 | 2,040 | `0.02543 ± 0.00143` | `0.3996` | `96.86%` | `1.0329` |
| `long_doc` | 4 | 1,343 | `0.02917 ± 0.00415` | `0.6975` | `96.95%` | `1.0300` |
| `code_py` | 12 | 4,320 | `0.02929 ± 0.00271` | `0.4187` | `95.39%` | `1.0319` |
| `tools_single` | 6 | 970 | `0.03377 ± 0.00955` | `0.5936` | `96.49%` | `1.0283` |
| `code_cpp` | 12 | 4,320 | `0.03482 ± 0.00306` | `0.4331` | `95.32%` | `1.0361` |
| `tools_parallel` | 8 | 2,233 | `0.03598 ± 0.00595` | `0.5635` | `95.79%` | `1.0296` |
| `long_code` | 4 | 1,520 | `0.04614 ± 0.00252` | `0.4665` | `93.55%` | `1.0487` |
| `reason` | 18 | 9,520 | `0.06862 ± 0.00615` | `0.7026` | `91.97%` | `1.0452` |
| `multi` | 12 | 3,714 | `0.15556 ± 0.00966` | `2.2911` | `89.88%` | `1.1879` |
| `chat` | 14 | 6,052 | `0.16106 ± 0.01439` | `2.2496` | `89.61%` | `1.1900` |

#### Exact Benchmark & Verification Setup
- **Desktop Workstation (`1.750bpw`):** `Intel Core Ultra 7 270K Plus` · `192 GiB DDR5` · `2× 16 GiB NVIDIA GPUs` (`250 W` PL each) · NVMe SSD · Linux x64 / CUDA 13.1.
- **Engine:** `Basalt v0.8.0` (`main @ a51126722`, PR `#2694` + `#2698` + STQ `PAIR1` v8, `Q8_0` DSpark enabled, `0.0%` SSD spill).
- **Commands:** Throughput `basalt-bench -p 16384 -t conv,struct,prose --kv fp16 --gpu 0,1 --gpu-mode split --ple-io direct`; WikiText-2 `basalt-bench --kld 100 --kv fp16` (`T=1`, `25,500` tokens vs. native `1214`, Self-KLD `0.00000`); Loop suite `basalt serve --max-context 32768 --thinking-loop-tokens 0 --answer-room 0 --vision dynamic` (`repeat_penalty=1.0`, `max_tokens=16384`, incl. greedy `temp=0.0`).

</details>

---

<details>
<summary><b>🔍 Detailed Specifications, Component Provenance & SHA-256 Checksum</b></summary>

### SHA-256 Integrity
| File | Exact Size (Bytes) | Size (GiB) | SHA-256 |
|---|---:|---:|---|
| `DeepSeek-V4.1-Flash-1214-STQ-3.250bpw.basalt` | `402,015,327,451` | `374.406 GiB` | `a4d62f7811690372c55cef18b524b68af78152bb74c4d13abf5f9eea0667ec8f` |
| `DeepSeek-V4.1-Flash-1214-STQ-2.750bpw.basalt` | `368,041,465,051` | `342.765 GiB` | `34611108bd304d9b98d406dd4febd5a0b6afc6dc90cbed9bea1a6946aeb20e38` |
| `DeepSeek-V4.1-Flash-1214-STQ-2.250bpw.basalt` | `334,067,602,651` | `311.125 GiB` | `970aba8080fb9cc0414af9ea0dc1790bdf2a9537a33a903c547645d4f7e95fb0` |
| `DeepSeek-V4.1-Flash-1214-STQ-1.750bpw.basalt` | `300,093,740,251` | `279.484 GiB` | `1f3103d0a61dd94743a032e35348b21b2c9d8806f5f91932804e9c94520ca008` |

### Component Provenance
| Component | Format / Bitrate | Size | Upstream Source |
|---|---|---:|---|
| Routed experts (`L00–L39`, `15,360` experts) | STQ `PAIR1` (`v8`, `3.2500` / `2.7500` / `2.2500` / `1.7500 bpw` avg, canonical router order `0..383`) | `206.30` / `174.66` / `143.02` / `111.38 GiB` | Directly quantized from [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) (MIT) |
| Engram table (`768,022,850` rows) | Basalt `Q6_K` (`--ple-io direct`, `0 GiB` RAM) | `150.21 GiB` | Converted from official `1214` native `MXFP8` Engram (MIT) |
| Non-expert backbone, DSpark, Vision, Tokenizer | Native `MXFP8/BF16` trunk, `Q8_0` DSpark (`7.43 GiB`), `BF16` Vision (`0.91 GiB`) | `17.89 GiB` | [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) via [jesdga/DeepSeek-V4.1-Flash-1214-Basalt](https://huggingface.co/jesdga/DeepSeek-V4.1-Flash-1214-Basalt) (MIT) |

</details>

---

## 🔗 More Production Basalt Packs by [`florian862-art`](https://huggingface.co/florian862-art)

| Model | Highlights | Repository |
| :--- | :--- | :--- |
| **DeepSeek-V4.1-Flash-1017 (STQ)** | `1.75bpw`, `FullLoopCoda` (`2.14bpw`) & `2.750bpw` PC workstation packs | [`DeepSeek-V4.1-Flash-1017-STQ-Basalt`](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1017-STQ-Basalt) |
| **Qwen4-35B-A3B (STQ)** | `6–24 GB+` `v3` 5-tier single-GPU packs (`4.000bpw` beats NVFP4, `100%` VRAM on `16 GB`, Basalt `v0.7.3+`) | [`Qwen4-35B-A3B-STQ-Basalt`](https://huggingface.co/florian862-art/Qwen4-35B-A3B-STQ-Basalt) |
| **Hy4-flash (Hybrid)** | Upstream-ready Basalt hybrid packs (`Q4_K/Q3_K`, `Q5_K/Q4_K`, `Q6_K/NVFP4`) with Vision | [`Hy4-flash-Hybrid-Q4_K-Q3_K-Basalt`](https://huggingface.co/florian862-art/Hy4-flash-Hybrid-Q4_K-Q3_K-Basalt) · [`Hy4-flash-Hybrid-Q5_K-Q4_K-Basalt`](https://huggingface.co/florian862-art/Hy4-flash-Hybrid-Q5_K-Q4_K-Basalt) · [`Hy4-flash-Hybrid-Q6_K-NVFP4-Basalt`](https://huggingface.co/florian862-art/Hy4-flash-Hybrid-Q6_K-NVFP4-Basalt) |
| **ERNIE-5.5-Flash-Preview** | Upstream-ready Basalt single-file pack (`MXFP4` + `Q8_0` trunk + DSpark) | [`ERNIE-5.5-Flash-Preview-Basalt`](https://huggingface.co/florian862-art/ERNIE-5.5-Flash-Preview-Basalt) |

---

## 📜 Credits & License

- **PC/CUDA/AVX2 STQ Decoder, Basalt Integration & Direct Quantization Pipeline:** [`florian862-art`](https://huggingface.co/florian862-art) ([merged Basalt PRs](https://github.com/jesdga95/basalt/pulls?q=is%3Apr+is%3Amerged+author%3Aflorian862-art)).
- **DeepSeek-AI:** Original base model and weights — [deepseek-ai/DeepSeek-V4.1-Flash-1214](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214) (**MIT License**, `Copyright (c) 2023 DeepSeek`).
- **Theinruj Toranavikrai ([beamivalice](https://github.com/beamivalice) / [beamster](https://huggingface.co/beamster)) & David Dalcu:** Inventors of the STQ (`PAIR1`) trellis quantization format in [beamivalice/sushi](https://github.com/beamivalice/sushi) (**MIT License**), building on [turboderp-org/exllamav3](https://github.com/turboderp-org/exllamav3) (MIT).
- **jesdga / Basalt:** [jesdga95/basalt](https://github.com/jesdga95/basalt) (fork of [Niko1221/Strata](https://github.com/Niko1221/Strata), **MIT License**) and [jesdga/DeepSeek-V4.1-Flash-1214-Basalt](https://huggingface.co/jesdga/DeepSeek-V4.1-Flash-1214-Basalt) (**MIT License**).

Distributed under the **[MIT License](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt/blob/main/LICENSE)** (see [`LICENSE`](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt/blob/main/LICENSE) and [`NOTICE`](https://huggingface.co/florian862-art/DeepSeek-V4.1-Flash-1214-STQ-Basalt/blob/main/NOTICE)). Unofficial community quantization — not affiliated with or endorsed by DeepSeek, beamster / Sushi, or Basalt.
