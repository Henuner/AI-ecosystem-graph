---
language:
- en
- zh
- multilingual
base_model:
- PaddlePaddle/PaddleOCR-VL-1.8
library_name: transformers
tags:
- text-generation-inference
- llama-cpp
- llama-cli
- ERNIE4.5
- PaddleOCR
- PaddlePaddle
- image-to-text
- ocr
- document-parse
- layout
- table
- formula
- chart
- seal
- spotting
license: apache-2.0
pipeline_tag: image-text-to-text
---

# **PaddleOCR-VL-1.8-GGUF**

> **PaddleOCR-VL-1.8**, released on December 3, 2026 by PaddlePaddle, is an open-weight two-stage document parsing system combining the new PP-DocLayoutV4 layout analyzer with the updated PaddleOCR-VL-1.8-0.9B vision-language recognition model (derived from ERNIE4.5 / PaddleOCR-VL-1.6) plus a lightweight rule-and-tree post-processing module for cross-page table merging and heading hierarchy reconstruction. Engineered to eliminate layout errors on photographed or deformed pages and handle long-tail scripts, PP-DocLayoutV4 predicts quadrilateral boundaries, estimates roll, shear, and perspective via a deformation head for page rectification, and resolves reading order with D²RO, while the 0.9B recognizer handles OCR, tables, formulas, charts, seals, and text spotting across 17+ languages—boosting rare Chinese character accuracy (1−CER) from 47.92 to 98.91 and reaching 0.868 macro-average across eight Chinese ethnic-minority languages on CMLOCRBench. Achieving state-of-the-art scores on OmniDocBench v1.6 (97.44), Real5-OmniDocBench (94.67), MDPBench (91.02), and Wild-OmniDocBench (91.18) alongside a throughput of 4.34 pages/sec on a single A100 GPU, it is distributed under an Apache 2.0 license for deployment via `PaddleOCR`, `vLLM`, and `Transformers`.

> [!NOTE]
> Not sure which quantization to choose? Go with Q6_K or higher-precision quants for the best performance. If you're using lower-precision GGUF quants, keep the context length as low as possible to avoid hallucinations.

## Model Files

| File Name | Quant Type | File Size | File Link | Description |
|-----------|------------|-----------|-----------|-------------|
| PaddleOCR-VL-1.8.BF16.gguf | BF16 | 936 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.BF16.gguf) | Full BF16 weights. Highest quality among the main-model quants. |
| PaddleOCR-VL-1.8.IQ3_M.gguf | IQ3_M | 251 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ3_M.gguf) | 3-bit Importance Quant (Medium). Good quality at low size, often outperforming Q3_K_M. |
| PaddleOCR-VL-1.8.IQ3_S.gguf | IQ3_S | 245 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ3_S.gguf) | 3-bit Importance Quant (Small). Good quality at low size. |
| PaddleOCR-VL-1.8.IQ3_XS.gguf | IQ3_XS | 239 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ3_XS.gguf) | 3-bit Importance Quant (Extra Small). Lower quality but usable, good for low RAM availability. |
| PaddleOCR-VL-1.8.IQ3_XXS.gguf | IQ3_XXS | 218 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ3_XXS.gguf) | 3-bit Importance Quant (Extra Extra Small). Lowest quality, smallest footprint. |
| PaddleOCR-VL-1.8.IQ4_NL.gguf | IQ4_NL | 293 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ4_NL.gguf) | 4-bit Importance Quant (Non-Linear). High quality, often outperforming standard Q4_K_M at similar sizes, *recommended*. |
| PaddleOCR-VL-1.8.IQ4_XS.gguf | IQ4_XS | 282 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.IQ4_XS.gguf) | 4-bit Importance Quant (Extra Small). Excellent balance of compression and retained quality, *recommended*. |
| PaddleOCR-VL-1.8.Q3_K_L.gguf | Q3_K_L | 270 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q3_K_L.gguf) | Lower quality but usable, good for low RAM availability. |
| PaddleOCR-VL-1.8.Q3_K_M.gguf | Q3_K_M | 258 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q3_K_M.gguf) | Low quality, smaller footprint. |
| PaddleOCR-VL-1.8.Q3_K_S.gguf | Q3_K_S | 244 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q3_K_S.gguf) | Low quality, smallest standard K-quant footprint. |
| PaddleOCR-VL-1.8.Q4_0.gguf | Q4_0 | 292 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q4_0.gguf) | Standard 4-bit quantization. |
| PaddleOCR-VL-1.8.Q4_K_M.gguf | Q4_K_M | 300 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q4_K_M.gguf) | Good quality, default size for most use cases, *recommended*. |
| PaddleOCR-VL-1.8.Q4_K_S.gguf | Q4_K_S | 293 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q4_K_S.gguf) | Slightly lower quality with more space savings, *recommended*. |
| PaddleOCR-VL-1.8.Q5_0.gguf | Q5_0 | 337 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q5_0.gguf) | Standard 5-bit quantization. |
| PaddleOCR-VL-1.8.Q5_K_M.gguf | Q5_K_M | 341 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q5_K_M.gguf) | High quality, *recommended*. |
| PaddleOCR-VL-1.8.Q5_K_S.gguf | Q5_K_S | 337 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q5_K_S.gguf) | High quality with slight space savings, *recommended*. |
| PaddleOCR-VL-1.8.Q6_K.gguf | Q6_K | 385 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q6_K.gguf) | Very high quality, near perfect, *recommended*. |
| PaddleOCR-VL-1.8.Q8_0.gguf | Q8_0 | 498 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.Q8_0.gguf) | Extremely high quality, generally unneeded but max available standard quant. |
| PaddleOCR-VL-1.8.imatrix.gguf | imatrix | 1.52 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.imatrix.gguf) | Importance matrix file. Used as a reference to generate high-quality, low-perplexity quantizations (like the IQ quants above). |
| PaddleOCR-VL-1.8.mmproj-bf16.gguf | mmproj-bf16 | 882 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.mmproj-bf16.gguf) | Multimodal projection file in BF16 format. Used for vision/OCR capabilities. |
| PaddleOCR-VL-1.8.mmproj-f16.gguf | mmproj-f16 | 880 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.mmproj-f16.gguf) | Multimodal projection file in F16 format. Used for vision/OCR capabilities. |
| PaddleOCR-VL-1.8.mmproj-f32.gguf | mmproj-f32 | 1.76 GB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.mmproj-f32.gguf) | Multimodal projection file in F32 format. Maximum precision for vision/OCR capabilities. |
| PaddleOCR-VL-1.8.mmproj-q8_0.gguf | mmproj-q8_0 | 598 MB | [Link](https://huggingface.co/prithivMLmods/PaddleOCR-VL-1.8-GGUF/blob/main/PaddleOCR-VL-1.8.mmproj-q8_0.gguf) | Multimodal projection file in Q8_0 format. High precision with space savings for vision/OCR capabilities. |

## llama.cpp

LLM inference in C/C++ — https://github.com/ggml-org/llama.cpp

Quantized using llama.cpp by [prithivMLmods](https://huggingface.co/prithivMLmods).