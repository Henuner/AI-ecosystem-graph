---
license: apache-2.0
base_model:
- tencent/Hy-MT3-30B-A3B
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
- moe
---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup.svg">
  <img class="mx-auto" alt="Xylolabs" src="https://raw.githubusercontent.com/XylolabsInc/tensix-bfp-gptq/main/assets/xylolabs-lockup.svg" width="256" height="40">
</picture>

<h1>Hy-MT3-30B-A3B GGUF</h1>

</div>

[Model Zoo run guide](https://modelzoo.xylolabs.com/m/hy-mt3-30b-a3b-gguf/) and [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)

GGUF quants of [tencent/Hy-MT3-30B-A3B](https://huggingface.co/tencent/Hy-MT3-30B-A3B) for llama.cpp on CUDA, Metal or CPU.

## How to run

Use llama.cpp `5a09582d80600fb5b0a8966e870061bddc8a3732` or newer.

```sh
hf download Xylolabs/Hy-MT3-30B-A3B-GGUF Hy-MT3-30B-A3B-Q4_K_M.gguf --local-dir .
```

The end-of-turn EOS token is 120025.

```sh
llama-server -m Hy-MT3-30B-A3B-Q4_K_M.gguf --jinja -ngl 99 -c 8192
```

```sh
./build/bin/llama-completion -m Hy-MT3-30B-A3B-Q4_K_M.gguf --jinja -ngl 99 -st --temp 0 -n 512 \
  -p "Translate the following text into Korean. Note that you should only output the translated result without any additional explanation:

It's on the house."
```

Sidecars: `Hy-MT3-30B-A3B.imatrix` (240.99 MB).

## Accuracy

| Quant | Size | WikiText-2 KL | Chat KL | Held-out KL | chrF++ |
|---|---:|---:|---:|---:|---:|
| **Xylolabs Q8_0** | 29.50 GB | 0.042717 | 0.030018 | 0.066924 | 43.83 |
| **Xylolabs Q6_K** | 25.11 GB | 0.043942 | 0.032400 | 0.068222 | 44.00 |
| **Xylolabs Q5_K_M** | 21.96 GB | 0.048884 | 0.035770 | 0.099190 | 43.71 |
| **Xylolabs Q4_K_M** | 18.98 GB | 0.064053 | 0.044697 | 0.105201 | 43.81 |
| **Xylolabs Q4_K_S** | 17.25 GB | 0.074510 | 0.045868 | 0.111486 | 43.77 |
| **Xylolabs IQ4_XS** | 16.91 GB | 0.081084 | 0.048743 | 0.122981 | 43.80 |
| **Xylolabs Q3_K_M** | 15.33 GB | 0.130692 | 0.076324 | 0.168438 | 43.83 |
| **Xylolabs Q2_K** | 12.10 GB | 0.302520 | 0.177591 | 0.344441 | 43.33 |

All files and rivals: [BENCHMARKS.md](./BENCHMARKS.md)

![Mean KL](accuracy-mean-kl-dark.png)
![Top-1](accuracy-top1-dark.png)

![chrF++ by quant file size](accuracy-chrf-dark.png)

## Changelog

- 2026-12-08. Replaced Q4_K_S, Q4_K_M and Q8_0. The new files are 17.25, 18.98 and 29.50 GB, respectively.

## License

Apache License 2.0. See `LICENSE.txt` and `NOTICE`.
