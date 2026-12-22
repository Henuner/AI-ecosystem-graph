---
license: apache-2.0
base_model: tencent/Hy-MT1.5-1.8B
pipeline_tag: translation
tags:
- hunyuan
- gguf
- quantized
- q4_k_m
- voco
- translation
---

# HY-MT1.5-1.8B-Q4_K_M-GGUF

Q4_K_M quantized GGUF of Tencent's Hy-MT1.5 1.8B translation model for on-device inference.

## Base Model
- **Model**: Hy-MT1.5 1.8B (33-language translation, high quality)
- **Provider**: Tencent
- **Source**: https://huggingface.co/tencent/Hy-MT1.5-1.8B
- **License**: Apache 2.0
- **Parameters**: 1.8B

## Quantization Details
- **Format**: Q4_K_M (4-bit, k-quant medium)
- **GGUF Size**: ~1.06 GB
- **Original source**: tencent/HY-MT1.5-1.8B-GGUF
- **Hosted by**: Zanish Labs / Voco

## Runtime
- Compatible with llama.cpp (CPU/NEON)
- Uses raw SentencePiece prompt format
- Tested on Voco iOS app (llama.cpp PR #22836)

## Attribution
This is a converted/quantized derivative. The original model was created by Tencent. See LICENSE for full license text.

## Links
- Original model: https://huggingface.co/tencent/Hy-MT1.5-1.8B
- Voco app: https://github.com/Zane-dev16/Voco
- llama.cpp: https://github.com/Zane-dev16/llama.cpp-voco
