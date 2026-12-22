---
license: other
license_name: qwen-research
license_link: https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo/blob/main/LICENSE
tags:
- atomic-chat
- gguf
- quantization
- text-to-image
- stable-diffusion.cpp
- metrics
pretty_name: Qwen-Image-2.1-Turbo GGUF metrics
---

# Qwen-Image-2.1-Turbo GGUF metrics

Everything behind the numbers in [AtomicChat/Qwen-Image-2.1-Turbo-GGUF](https://huggingface.co/AtomicChat/Qwen-Image-2.1-Turbo-GGUF),
including the ones about other publishers' files. Every render in the tables is
here, so any number can be recomputed, and any quant, ours or not, can be
measured against exactly the reference we used.

| path | what |
| --- | --- |
| `images/ref/` | the reference: the bf16 denoiser, 1024x1024 steps=8 cfg=1.0 euler sigmas=[1.0,0.978453,0.95418,0.926626,0.89508,0.845148,0.704534,0.414568,0.0] rng=cpu seeds=[42 43] n=48 offload=0 te=bf16 vae=bf16 sd=36f1b1ad |
| `images/<build>/` | the same prompts and seeds rendered with one GGUF, everything else unchanged |
| `corpora/` | the prompt files, `id|category|prompt`; calibration and evaluation share no prompt |
| `imatrix/` | the importance matrix, sd.cpp's own format, and one checkpoint per calibration prompt |
| `layouts/` | the per-tensor type map of every GGUF measured, ours and theirs |
| `logs/metrics-<build>.json` | LPIPS, SSIM and PSNR per image, per prompt, per category, with bootstrap intervals over prompts |
| `logs/gen-<build>.jsonl` | one line per render: wall time, sampling time |
| `logs/convert-<build>.log` | the exact sd-cli command that made each file |
| `logs/scan.json` | the sensitivity scan that placed the bits, a ranking at 512x512 |
| `results.json`, `results.md` | the table |

Tool: [stable-diffusion.cpp](https://github.com/AtomicBot-ai/stable-diffusion.cpp) at
`36f1b1adce7929ea2d028074ea05a9f9248eda8f`. Text encoder and VAE held at bf16 for every render:
`text_encoders/qwen3vl_8b_bf16.safetensors` and `vae/qwen_image_2.1_vae_bf16.safetensors` from [Comfy-Org/Qwen-Image-2.1](https://huggingface.co/Comfy-Org/Qwen-Image-2.1).
The renders are outputs of Qwen-Image-2.1-Turbo and fall under its license.

The bf16 denoiser is [Qwen/Qwen-Image-2.1-Turbo](https://huggingface.co/Qwen/Qwen-Image-2.1-Turbo) at `d65dbc9a7e8f6b5479e33dee6030eaab2a906509`,
its diffusers shards written as one file in Comfy-Org's layout (`logs/repack.txt`:
`img_mlp.gate_up = cat(gate_layer, proj)`, every other tensor byte for byte).
