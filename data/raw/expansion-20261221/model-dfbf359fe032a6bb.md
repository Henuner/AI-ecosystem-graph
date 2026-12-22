---
license: apache-2.0
base_model:
- tencent/Hy-MT3-1.8B
base_model_relation: quantized
library_name: gguf
pipeline_tag: translation
language:
- zh
- it
- km
- en
- de
- my
- fr
- vi
- fa
- pt
- ms
- gu
- es
- id
- ur
- ja
- tl
- te
- tr
- hi
- mr
- ru
- he
- ar
- pl
- bn
- ko
- cs
- ta
- th
- nl
- uk
- bo
- mn
- yue
- kk
- ug
- el
- cy
- si
- ro
- ca
- pa
- hu
- gl
- sd
- bg
- eu
- as
- sr
- af
- or
- hr
- lb
- kn
- sk
- mt
- ml
- sl
- eo
- sa
- sq
- yi
- lo
- mk
- hy
- jv
- be
- ka
- su
- lt
- az
- ceb
- lv
- uz
- war
- et
- ky
- sw
- fi
- tk
- am
- sv
- tg
- so
- da
- tt
- mg
- nb
- ba
- ht
- nn
- ku
- is
- ckb
- ga
- ps
- gd
- ne
tags:
- gguf
- llama-cpp
- quantized
- translation
---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup.svg">
  <img class="mx-auto" alt="Xylolabs" src="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup.svg" width="256" height="40">
</picture>

<h1>Hy-MT3-1.8B GGUF</h1>

</div>

[Model Zoo run guide](https://modelzoo.xylolabs.com/m/hy-mt3-1.8b-gguf/) and [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)

GGUF quants of [tencent/Hy-MT3-1.8B](https://huggingface.co/tencent/Hy-MT3-1.8B) for llama.cpp on CUDA, Metal or CPU.

## How to run

Use llama.cpp `5a09582d80600fb5b0a8966e870061bddc8a3732` or newer.

EOS is token 120020 (end-of-turn).

```sh
llama-server -m Hy-MT3-1.8B-Q4_K_M.gguf --jinja -ngl 99 -c 8192
```

```sh
./build/bin/llama-completion -m Hy-MT3-1.8B-Q4_K_M.gguf --jinja -ngl 99 -st --temp 0 -n 512 \
  -p "Translate the following text into Korean. Note that you should only output the translated result without any additional explanation:

It's on the house."
```

Sidecars: `Hy-MT3-1.8B.imatrix` (4.81 MB).

## Accuracy

KL against BF16 on WikiText-2, chat and held-out text (40/20/20 chunks of 512); chrF++ on 200 WMT24++ segments per direction.

| Quant | Size | WikiText-2 KL | Chat KL | Held-out KL | chrF++ |
|---|---:|---:|---:|---:|---:|
| **Xylolabs Q8_0** | 1.91 GB | 0.001531 | 0.001249 | 0.001884 | 41.80 |
| **Xylolabs Q6_K** | 1.47 GB | 0.005641 | 0.004730 | 0.006545 | 41.73 |
| **Xylolabs Q5_K_M** | 1.30 GB | 0.015369 | 0.012669 | 0.021031 | 41.76 |
| **Xylolabs Q4_K_M** | 1.13 GB | 0.032111 | 0.031628 | 0.042670 | 41.58 |
| **Xylolabs Q4_K_S** | 1.08 GB | 0.037508 | 0.036105 | 0.047985 | 41.59 |
| **Xylolabs IQ4_NL** | 1.08 GB | 0.069767 | 0.054280 | 0.089145 | - |
| **Xylolabs IQ4_XS** | 1.03 GB | 0.052421 | 0.045714 | 0.061127 | 41.35 |
| **Xylolabs Q3_K_M** | 0.95 GB | 0.171603 | 0.149093 | 0.250698 | 40.27 |
| **Xylolabs IQ3_M** | 0.90 GB | 0.191423 | 0.171274 | 0.257685 | - |
| **Xylolabs IQ3_S** | 0.88 GB | 0.222353 | 0.193314 | 0.321920 | - |
| **Xylolabs Q2_K** | 0.78 GB | 0.616055 | 0.629628 | 0.968391 | - |
| **Xylolabs IQ3_XXS** | 0.77 GB | 0.369566 | 0.364140 | 0.579573 | - |
| **Xylolabs IQ2_M** | 0.70 GB | 0.666131 | 0.636185 | 0.961079 | - |
| **Xylolabs IQ2_S** | 0.66 GB | 0.973146 | 0.958109 | 1.444103 | - |
| **Xylolabs IQ2_XS** | 0.63 GB | 1.230754 | 1.227353 | 1.791000 | - |
| **Xylolabs IQ2_XXS** | 0.59 GB | 1.847222 | 1.676846 | 2.288720 | - |
| **Xylolabs IQ1_M** | 0.54 GB | 3.300310 | 3.158844 | 3.571260 | - |
| **Xylolabs IQ1_S** | 0.50 GB | 4.677690 | 4.163671 | 4.673470 | - |

All files and rivals: [BENCHMARKS.md](./BENCHMARKS.md)

![Mean KL](accuracy-mean-kl-dark.png)
![Top-1](accuracy-top1-dark.png)

![chrF++ by quant file size](accuracy-chrf-dark.png)

## Changelog

- 2026-12-07. Rebuilt Q4_K_S and Q4_K_M with OBS/GPTQ.
- 2026-12-06. Rebuilt Q6_K and IQ4_XS with OBS/GPTQ.

## License

Apache License 2.0. See `LICENSE.txt` and `NOTICE`.
