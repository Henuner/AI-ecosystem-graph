---
license: apache-2.0
base_model:
- tencent/Hy-MT3-7B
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
<h1>Hy-MT3-7B GGUF</h1>
</div>

[Model Zoo run guide](https://modelzoo.xylolabs.com/m/hy-mt3-7b-gguf/) and [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)

GGUF quants of [tencent/Hy-MT3-7B](https://huggingface.co/tencent/Hy-MT3-7B) for llama.cpp on CUDA, Metal or CPU.

## How to run

EOS is token 127960 (end-of-turn).

```sh
llama-server -m Hy-MT3-7B-Q4_K_M.gguf --jinja -ngl 99 -c 8192
```

Sidecars: `Hy-MT3-7B.imatrix` (10.07 MB).

## Accuracy

BF16 reference KL on WikiText-2, chat, and held-out text; chrF++ on 200 WMT24++ segments per direction. Full splits and rivals: [BENCHMARKS.md](BENCHMARKS.md) · [accuracy-by-size.csv](accuracy-by-size.csv).

![Mean KL](https://huggingface.co/Xylolabs/Hy-MT3-7B-GGUF/resolve/main/accuracy-mean-kl-dark.png)

![Top-1](https://huggingface.co/Xylolabs/Hy-MT3-7B-GGUF/resolve/main/accuracy-top1-dark.png)

![chrF++ by quant file size](https://huggingface.co/Xylolabs/Hy-MT3-7B-GGUF/resolve/main/accuracy-chrf-dark.png)

| Quant | Size | Wiki KL | Chat KL | Held KL | chrF++ |
|---|---:|---:|---:|---:|---:|
| `Q8_0` | 7.98 GB | 0.0038 | 0.0029 | 0.0063 | 43.69 |
| `Q6_K` | 6.16 GB | 0.0086 | 0.0050 | 0.0117 | 43.74 |
| `Q5_K_M` | 5.37 GB | 0.0170 | 0.0095 | 0.0238 | 43.79 |
| `Q4_K_M` | 4.62 GB | 0.0420 | 0.0337 | 0.0589 | 43.83 |
| `Q4_K_S` | 4.40 GB | 0.0440 | 0.0372 | 0.0623 | 43.77 |
| `IQ4_NL` | 4.38 GB | 0.0755 | 0.0530 | 0.1164 | - |
| `IQ4_XS` | 4.17 GB | 0.0791 | 0.0512 | 0.1161 | 43.73 |
| `Q3_K_M` | 3.79 GB | 0.1847 | 0.1125 | 0.2345 | 43.81 |
| `IQ3_M` | 3.56 GB | 0.2041 | 0.1263 | 0.2563 | - |
| `IQ3_S` | 3.46 GB | 0.2213 | 0.1347 | 0.2717 | - |
| `IQ3_XXS` | 3.05 GB | 0.3480 | 0.2131 | 0.4119 | - |
| `Q2_K` | 3.01 GB | 0.5510 | 0.2967 | 0.5647 | 43.42 |
| `IQ2_M` | 2.72 GB | 0.4831 | 0.3268 | 0.6151 | - |
| `IQ2_S` | 2.53 GB | 0.6146 | 0.4031 | 0.7840 | - |
| `IQ2_XS` | 2.43 GB | 0.6973 | 0.4531 | 0.8205 | - |
| `IQ2_XXS` | 2.23 GB | 0.8900 | 0.5556 | 0.9683 | - |
| `IQ1_M` | 1.99 GB | 1.3377 | 0.9020 | 1.4929 | - |
| `IQ1_S` | 1.85 GB | 1.6111 | 1.0598 | 1.6886 | - |

## License

Apache License 2.0. See `LICENSE.txt` and `NOTICE`.

Copyright (c) 2026 Jiyong Youn (hletrd), Xylolabs Inc.
