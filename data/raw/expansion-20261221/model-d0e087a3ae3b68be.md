---
library_name: transformers
base_model:
- ostris/caption_grounding_2B
pipeline_tag: image-text-to-text
license: apache-2.0
language:
- en
tags:
- mtp
- text-generation-inference
- imatrix
- importance-matrix
- imatrix-calibration
- multi-token-prediction
- local-inference
- grounding
- object-detection
- captioning
- llama-cpp
- llama-cli
- i-quants
---

![1](https://cdn-uploads.huggingface.co/production/uploads/65bb837dbfb878f46c77de4c/iOGRWK5uJHTdQaee_a0n9.png)

> The cat image and its caption are provided as input to detect all the cats in the image using Q8_0 quantization.

# **caption_grounding_2B-GGUF**

> **Ostris Caption Grounding 2B**, released on December 9, 2026 by Ostris AI, is a 2B-parameter vision-language grounding model fine-tuned from **Qwen/Qwen3.5-2B** to localize every tangible object and entity mentioned in an image's caption. Operating without a system prompt or thinking trace, it accepts an image (resized up to 1024×1024 pixels in area) paired with a whitespace-tokenized, zero-indexed caption (`0:word1 1:word2 ...`) and outputs numeric lines mapping inclusive start-and-end word indices (`first last`) to one or more `[x1, y1, x2, y2]` bounding boxes normalized on a `0–1000` scale, while ignoring non-visual descriptors like style, mood, or lighting. Built for automated dataset annotation inside **AI Toolkit** (writing `.boxes.txt` sidecar files alongside `.txt` captions at 3–6 images/sec with 8.7 GB VRAM at batch size 16 on an RTX 5090), it ships as a single bfloat16 Safetensors checkpoint (`ostris_caption_grounding_2B.safetensors`) under an **Apache 2.0** license for use with `Transformers`, `SGLang`, and `Docker Model Runner`.

> [!NOTE]
> MTP — Speculative Decoding: Yes

> [!NOTE]
> Multi-Token Prediction (MTP) GGUF is a specialized GGUF model file format extension that integrates speculative decoding directly into the model weights to significantly accelerate local inference.  Unlike traditional speculative decoding which requires a separate, smaller "draft" model, MTP GGUF files include additional output heads within the main model architecture that predict multiple future tokens in a single forward pass.

## Model Files

| File Name | Quant Type | File Size | File Link | Description |
|-----------|------------|-----------|-----------|-------------|
| ostris-caption-grounding-2B.BF16.gguf | BF16 | 3.9 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.BF16.gguf) | Full BF16 weights. Highest quality, largest file size. |
| ostris-caption-grounding-2B.IQ4_NL.gguf | IQ4_NL | 1.36 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.IQ4_NL.gguf) | 4-bit Importance Quant (Non-Linear). High quality, often outperforming standard Q4_K_M at similar sizes, *recommended*. |
| ostris-caption-grounding-2B.IQ4_XS.gguf | IQ4_XS | 1.33 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.IQ4_XS.gguf) | 4-bit Importance Quant (Extra Small). Excellent balance of compression and retained quality, *recommended*. |
| ostris-caption-grounding-2B.Q4_0.gguf | Q4_0 | 1.24 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q4_0.gguf) | Standard 4-bit quantization. |
| ostris-caption-grounding-2B.Q4_1.gguf | Q4_1 | 1.33 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q4_1.gguf) | Standard 4-bit quantization with additive scale; slightly higher quality than Q4_0 at a larger size. |
| ostris-caption-grounding-2B.Q4_K_M.gguf | Q4_K_M | 1.32 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q4_K_M.gguf) | Good quality, default size for most use cases, *recommended*. |
| ostris-caption-grounding-2B.Q4_K_S.gguf | Q4_K_S | 1.25 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q4_K_S.gguf) | Slightly lower quality with more space savings, *recommended*. |
| ostris-caption-grounding-2B.Q5_0.gguf | Q5_0 | 1.42 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q5_0.gguf) | Standard 5-bit quantization. |
| ostris-caption-grounding-2B.Q5_1.gguf | Q5_1 | 1.51 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q5_1.gguf) | Standard 5-bit quantization with additive scale; slightly higher quality than Q5_0 at a larger size. |
| ostris-caption-grounding-2B.Q5_K_M.gguf | Q5_K_M | 1.46 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q5_K_M.gguf) | High quality, *recommended*. |
| ostris-caption-grounding-2B.Q5_K_S.gguf | Q5_K_S | 1.42 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q5_K_S.gguf) | High quality with slight space savings, *recommended*. |
| ostris-caption-grounding-2B.Q6_K.gguf | Q6_K | 1.61 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q6_K.gguf) | Very high quality, near perfect, *recommended*. |
| ostris-caption-grounding-2B.Q8_0.gguf | Q8_0 | 2.08 GB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.Q8_0.gguf) | Extremely high quality, generally unneeded but max available standard quant. |
| ostris-caption-grounding-2B.imatrix.gguf | imatrix | 3.3 MB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.imatrix.gguf) | Importance matrix file. Used as a reference to generate high-quality, low-perplexity quantizations (like the IQ quants above). |
| ostris-caption-grounding-2B.mmproj-bf16.gguf | mmproj-bf16 | 671 MB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.mmproj-bf16.gguf) | Multimodal projection file in BF16 format. Used for vision/image capabilities. |
| ostris-caption-grounding-2B.mmproj-q8_0.gguf | mmproj-q8_0 | 365 MB | [Link](https://huggingface.co/prithivMLmods/caption_grounding_2B-GGUF/blob/main/ostris-caption-grounding-2B.mmproj-q8_0.gguf) | Multimodal projection file in Q8_0 format. High precision with space savings for vision/image capabilities. |

## llama.cpp

LLM inference in C/C++ — https://github.com/ggml-org/llama.cpp

Quantized using llama.cpp by [prithivMLmods](https://huggingface.co/prithivMLmods).