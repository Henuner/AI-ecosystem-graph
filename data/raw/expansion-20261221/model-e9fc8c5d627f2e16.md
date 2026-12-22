---
license: other
license_name: minimax-h3-and-h3-image-community-licenses
license_link: LICENSE
base_model:
  - MiniMaxAI/MiniMax-H3
  - MiniMaxAI/MiniMax-H3-Image
base_model_relation: quantized
pipeline_tag: image-to-video
tags:
  - minimax-h3
  - minimax-h3-image
  - video-generation
  - audio-video-generation
  - text-to-image
  - nvfp4
  - fp4
  - svdquant
  - gptq
  - four-over-six
  - smoothquant
  - awq
  - blackwell
  - sm120
  - sm121
  - tela
  - sfumato
---

# MiniMax-H3-NVFP4

Pre-calibrated `12.83 GB` native Blackwell **NVFP4** DiT weights for official [MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) `Ref2VA`, `FL2VA`, and [MiniMax-H3-Image](https://huggingface.co/Comfy-Org/MiniMax-H3-Image), built by [Sfumato](https://huggingface.co/sfumato-ai) for [`tela`](https://github.com/sfumato-ai/tela). Uses `E2M1` + `UE4M3` block-16 quantization, a rank-32 BF16 SVDQuant branch, and Full-Hessian Schur-Replay GPTQ.

**Blackwell-only: `sm_120` RTX 5090 / RTX PRO 6000 and `sm_121` DGX Spark GB10.** On RTX 30/40 GPUs, use [`sfumato-ai/MiniMax-H3-INT4`](https://huggingface.co/sfumato-ai/MiniMax-H3-INT4).

## Community Fine-tunes

Official base `MiniMaxAI/MiniMax-H3` weights live in this repository. Pre-calibrated `NVFP4` and `W4A8` builds for the community fine-tune **Singularity v1.3** live in [`sfumato-ai/MiniMax-H3-Singularity`](https://huggingface.co/sfumato-ai/MiniMax-H3-Singularity).

## Quickstart

```bash
# 1. Download into ~/.tela/models/diffusion_models/
huggingface-cli download sfumato-ai/MiniMax-H3-NVFP4 \
  dit/minimax-h3-ref2va-nvfp4.safetensors \
  dit/minimax-h3-fl2va-nvfp4.safetensors \
  dit/minimax-h3-image-nvfp4.safetensors \
  --local-dir /tmp/h3-nvfp4
mv /tmp/h3-nvfp4/dit/minimax-h3-*.safetensors "$HOME/.tela/models/diffusion_models/"

# 2. Run a 16.82 MP still on Blackwell (7.3-8.2 s DiT, 14.3 GiB VRAM)
tela render \
  --checkpoint minimax-h3-image-nvfp4.safetensors --quant dit=nvfp4 --lora none --image-vae auto \
  --ref face.png:640x768 --size 3552x4736 --seed 303 \
  --prompt "Candid 35mm portrait of the woman from <Picture 1> in a golden-hour marble hallway." \
  -o portrait_16mp.png

# 3. Higher-fidelity 8-bit MXFP8 activations (dit=nvfp4a8) on the exact same checkpoint
tela render \
  --checkpoint minimax-h3-ref2va-nvfp4.safetensors --quant dit=nvfp4a8 --quant vae-video-dec=int8 \
  --lora none --lora pika_h3_flex_ref2va_v1_bf16.safetensors:1.0:branch \
  --ref sheet.png:0.92mp --ref guide.mp4 --audio forced --seed 1489 \
  --prompt "Replace the person in <Video 1> with the woman from <Picture 1>." \
  -o swap_nvfp4a8.mp4
```

## How These Weights Were Quantized

All NVFP4 calibration runs natively in C++ and CUDA inside [`tela`](https://github.com/sfumato-ai/tela) with zero Python dependencies.

1. **Native Blackwell dual-level FP4 layout:** Each DiT weight matrix uses Blackwell `E2M1` values scaled per 16-element block by an unsigned 8-bit `UE4M3` `weight_scale` plus one per-tensor FP32 `weight_scale_2`.
2. **Scale-invariant SmoothQuant + AWQ search:** Every layer normalizes empirical activation RMS and weight RMS by their geometric means and searches [SmoothQuant](https://arxiv.org/abs/2211.10438) and [AWQ](https://arxiv.org/abs/2306.00978) candidates to minimize joint FP4 error. Per-channel `smooth_scale` fuses directly into `tela`'s norm and quantizer kernels with zero extra launches.
3. **Rank-32 BF16 SVDQuant branch:** Following [SVDQuant](https://arxiv.org/abs/2411.05007) and [HSVDQuant](https://arxiv.org/abs/2610.11315), each layer absorbs its top 32 Hessian-weighted singular directions into a BF16 low-rank branch before 4-bit rounding.
4. **Native v2 `hessian_nvfp4_schur_r32_v2` GPTQ + Four-Over-Six:** For `Ref2VA` v2, we capture native `[K x K]` Hessians across all 64 stratified clips in [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite) totaling `5.13M` video tokens and `122.6k` audio tokens per layer, trace-blended at `--av-lambda 0.35` with `K=0`. For `FL2VA` v2, we capture native Hessians on the official base `minimax_h3_fl2va_pruned_int8_convrot.safetensors` checkpoint across all 64 stratified clips totaling `4,694,193` video tokens and `122,604` audio tokens per layer across all 200 linear layers, trace-blended at `--av-lambda 0.35` with `K=0`. For `H3-Image` v2, we capture native Hessians across all 32 stills in `v2/h3_image_manifest.jsonl` totaling `483,804` tokens per layer with `--av-lambda 0` and `K=0`. Each 16-element block is solved with [Four Over Six](https://arxiv.org/abs/2512.02010) and [GPTQ](https://arxiv.org/abs/2210.17323) Cholesky error feedback.

### Reproduce `Ref2VA` NVFP4 v2 Calibration

Download [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite), capture native 64-clip Hessians on the official base `INT8` checkpoint, and export `hessian_nvfp4_schur_r32_v2` with `K=0` and `--av-lambda 0.35`:

```bash
# 1. Capture native 64-clip A/V Hessians (5.13M video + 122.6k audio tokens/layer)
# Run once per clip in sfumato-ai/tela-calibration-suite v2/manifest.jsonl:
tela render \
  --checkpoint minimax_h3_ref2va_pruned_int8_convrot.safetensors \
  --quant dit=int8 --quant text=int8 \
  --spark on --preview off \
  --lora pika_h3_flex_ref2va_v1_bf16.safetensors:1.0:branch \
  --knots 1.0,0.8,0.333333,0.0 \
  --qkv-chunk <off|6144_for_guides> \
  --size <544x960|960x544|736x736> \
  --frames <141|158|175> --seed <seed> \
  --capture-hessians work/S1-04/hess_base_ref2va_64 \
  --prompt @<clip.txt> \
  [refs/fl2va/audio] \
  -o _tmp_latent.safetensors

# 2. Quantize Official Base Ref2VA to NVFP4 (hessian_nvfp4_schur_r32_v2, K=0, --av-lambda 0.35)
tela quantize \
  --in minimax_h3_ref2va_pruned_int8_convrot.safetensors \
  -o minimax-h3-ref2va-nvfp4-v2.safetensors \
  --format nvfp4 \
  --hessians work/S1-04/hess_base_ref2va_64 \
  --av-lambda 0.35 \
  --preview off
```

### Reproduce `FL2VA` NVFP4 v2 Calibration

Download [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite), capture native 64-clip Hessians on the official base `INT8` FL2VA checkpoint across all 200 linear layers, and export `hessian_nvfp4_schur_r32_v2` with `K=0` and `--av-lambda 0.35`:

```bash
# 1. Capture native 64-clip A/V Hessians (4,694,193 video + 122,604 audio tokens/layer)
# Run once per clip in sfumato-ai/tela-calibration-suite v2/manifest.jsonl (example: clip_31):
tela render \
  --checkpoint minimax_h3_fl2va_pruned_int8_convrot.safetensors \
  --quant dit=int8 --quant text=int8 \
  --spark on --preview off --qkv-chunk off \
  --capture-hessians ./hess_fl2va_64 \
  --size 736x736 --frames 158 --seed 2031 \
  --prompt @clip_31.txt \
  -o ./hess_fl2va_64/_tmp_latent.safetensors \
  --lora pika_h3_flex_fl2va_v1_bf16.safetensors:1.0:branch \
  --knots 1.0,0.8,0.333333,0.0 \
  --first-frame fl_01_first.png --last-frame fl_01_last.png \
  --audio generate

# 2. Quantize Official Base FL2VA to NVFP4 (hessian_nvfp4_schur_r32_v2, K=0, --av-lambda 0.35)
tela quantize \
  --in minimax_h3_fl2va_pruned_int8_convrot.safetensors \
  -o minimax-h3-fl2va-nvfp4-v2.safetensors \
  --format nvfp4 \
  --hessians ./hess_fl2va_64 \
  --av-lambda 0.35 \
  --preview off
```

### Reproduce `H3-Image` NVFP4 v2 Calibration

Capture native 32-still Hessians over [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite) `v2/h3_image_manifest.jsonl` and export `NVFP4` with `--av-lambda 0`:

```bash
# 1. Capture native 32-still Hessians (483,804 tokens/layer, 33.75x mlp.fc2 rank)
# Run once per still in sfumato-ai/tela-calibration-suite v2/h3_image_manifest.jsonl:
tela render \
  --checkpoint minimax_h3_image_pruned_int8_convrot.safetensors \
  --quant dit=int8 --quant text=int8 \
  --lora none --image-vae auto \
  --spark on --preview off \
  --frames 1 --audio none \
  --size <WxH> --seed <seed> \
  --capture-hessians ./hess_h3_image_32 \
  --prompt @<still_prompt.txt> \
  [--ref <ref.png> --ref-tokens full] \
  -o _tmp_latent.safetensors

# 2. Quantize Official Base H3-Image to NVFP4 (K=0, --av-lambda 0)
tela quantize \
  --in minimax_h3_image_pruned_int8_convrot.safetensors \
  -o minimax-h3-image-nvfp4-v2.safetensors \
  --format nvfp4 \
  --hessians ./hess_h3_image_32 \
  --av-lambda 0 \
  --preview off
```

See [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite) for the full capture loops and [`docs/calibration.md`](https://github.com/sfumato-ai/tela/blob/main/docs/calibration.md) for methodology details.

## Quality Results

All comparisons below use identical prompts, seeds, inputs, and audio against the **21 GB INT8 Oracle on the same GPU**, with full per-scene JSON in [`metrics/metrics_r18_nvfp4_v2.json`](https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/metrics/metrics_r18_nvfp4_v2.json) and [`metrics/quant_eval_summary.json`](https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/metrics/quant_eval_summary.json).

### Perceptual Fidelity & VRAM Summary

| Task & Format | Hardware | Eval PSNR | Eval SSIM | Peak VRAM |
|---|---|---:|---:|---:|
| **`Ref2VA` Swaps · NVFP4** · `n=4` mean | RTX PRO 6000 `sm_120` | **`24.67 dB`** | **`0.8152`** | **`16.2–16.4 GiB`** |
| **`Ref2VA` Swaps · NVFP4A8** · `n=4` mean | RTX PRO 6000 `sm_120` | **`25.43 dB`** | **`0.8387`** | **`16.2–16.4 GiB`** |
| **`Ref2VA` Swaps · W4A8** · `n=4` mean | RTX 4090 `sm_89` | `21.13 dB` | `0.7214` | `15.3–17.1 GiB` |
| **`H3-Image` 16.82 MP · NVFP4** · `n=5` mean | RTX PRO 6000 `sm_120` | `15.55 dB` | `0.7351` | **`14.1–14.3 GiB`** |
| **`H3-Image` 16.82 MP · NVFP4A8** · `n=5` mean | RTX PRO 6000 `sm_120` | `16.21 dB` | `0.7605` | **`14.1–14.3 GiB`** |
| **`H3-Image` 16.82 MP · W4A8** · `n=5` mean | RTX 4090 `sm_89` | **`16.62 dB`** | **`0.8116`** | **`13.3 GiB`** |

*On Blackwell `sm_120`, `dit=nvfp4` runs faster than the 21 GB INT8 Oracle at `17.5–18.2 s` vs `20.6 s` DiT on 3 s Ref2VA swaps while cutting VRAM by `7.7–7.9 GiB`. `dit=nvfp4a8` runs the exact same `12.83 GB` checkpoint with 8-bit MXFP8 activations.*

### `FL2VA` NVFP4 v2 Calibration Specifications

`dit/minimax-h3-fl2va-nvfp4.safetensors` is built directly from the native 64-clip Official Base FL2VA Hessian set using `hessian_nvfp4_schur_r32_v2` with zero mixed-precision INT8 fallback blocks.

| Property | Value |
|---|---|
| Checkpoint file | `dit/minimax-h3-fl2va-nvfp4.safetensors` |
| Exact size | `12,827,373,904` bytes · `12.83 GB` · `11.95 GiB` |
| Tensor count | `1,532` self-contained tensors |
| Calibration set | 64 native FL2VA clips · `4,694,193` video tokens and `122,604` audio tokens per layer |
| Quantizer | `hessian_nvfp4_schur_r32_v2` · `block_size=16` · `F8_E4M3` scales · `awq_4over6` · `svd_rank=32` |
| Mixed-precision blocks | `K=0` pure NVFP4 |
| Audio-video Hessian weight | `--av-lambda 0.35` |
| LFS SHA-256 prefix | `42e5bb5318110444` |

### 1 · `Ref2VA` Character Swaps

`INT8`, `W4A8`, and `6 GB Stream` were rendered on RTX 4090. `NVFP4` was rendered on RTX PRO 6000 `sm_120` and scored against the same-GPU INT8 Oracle. Click any GIF to open the full HD MP4 with audio.

<table>
  <thead>
    <tr>
      <th align="center" width="20%">Motion Guide</th>
      <th align="center" width="20%">INT8 Oracle · 21 GB</th>
      <th align="center" width="20%">W4A8 · 11.8 GB</th>
      <th align="center" width="20%">6 GB Stream</th>
      <th align="center" width="20%">NVFP4 · 12.8 GB</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/guide-steps-5s.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/guide-steps-5s.gif" width="100%" alt="1 · Full-Body Steps"></a><br><strong>1 · Full-Body Steps</strong><br>5.17 s · 124 f · 736×1312</td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_steps5s_int8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_steps5s_int8.gif" width="100%" alt="1 · Full-Body Steps INT8"></a><br>4090 · Oracle<br>DiT <code>55.9 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_steps5s_w4a8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_steps5s_w4a8.gif" width="100%" alt="1 · Full-Body Steps W4A8"></a><br>4090 · <strong>21.46 dB</strong> · LPIPS <code>0.141</code><br>DiT <code>73.8 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_steps5s_6gb.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_steps5s_6gb.gif" width="100%" alt="1 · Full-Body Steps 6 GB"></a><br>4090 · <strong>21.50 dB</strong> · 0 OOM<br>Peak <code>6.0 GiB</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_steps5s_nvfp4_sm120.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_steps5s_nvfp4_sm120.gif" width="100%" alt="1 · Full-Body Steps NVFP4"></a><br>PRO 6000 · <strong>22.23 dB</strong> · SSIM <code>0.695</code><br>DiT <code>36.6 s</code></td>
    </tr>
    <tr>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/guide-crush-3s.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/guide-crush-3s.gif" width="100%" alt="2 · crush"></a><br><strong>2 · crush</strong><br>3.0 s · 73 f · 736×1312</td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_crush_int8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_crush_int8.gif" width="100%" alt="2 · crush INT8"></a><br>4090 · Oracle<br>DiT <code>27.5 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_crush_w4a8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_crush_w4a8.gif" width="100%" alt="2 · crush W4A8"></a><br>4090 · <strong>17.87 dB</strong> · LPIPS <code>0.232</code><br>DiT <code>33.6 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_crush_6gb.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_crush_6gb.gif" width="100%" alt="2 · crush 6 GB"></a><br>4090 · <strong>20.56 dB</strong> · 0 OOM<br>Peak <code>5.4 GiB</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_crush_nvfp4_sm120.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_crush_nvfp4_sm120.gif" width="100%" alt="2 · crush NVFP4"></a><br>PRO 6000 · <strong>21.58 dB</strong> · SSIM <code>0.853</code><br>DiT <code>17.8 s</code></td>
    </tr>
    <tr>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/drive-car-night-3s.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/drive-car-night-3s.gif" width="100%" alt="3 · Night Car"></a><br><strong>3 · Night Car</strong><br>3.0 s · 73 f · 1120×864</td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_car_int8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_car_int8.gif" width="100%" alt="3 · Night Car INT8"></a><br>4090 · Oracle<br>DiT <code>28.0 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_car_w4a8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_car_w4a8.gif" width="100%" alt="3 · Night Car W4A8"></a><br>4090 · <strong>24.24 dB</strong> · LPIPS <code>0.137</code><br>DiT <code>34.4 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_car_6gb.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_car_6gb.gif" width="100%" alt="3 · Night Car 6 GB"></a><br>4090 · <strong>26.15 dB</strong> · 0 OOM<br>Peak <code>6.0 GiB</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_car_nvfp4_sm120.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_car_nvfp4_sm120.gif" width="100%" alt="3 · Night Car NVFP4"></a><br>PRO 6000 · <strong>30.06 dB</strong> · SSIM <code>0.951</code><br>DiT <code>18.2 s</code></td>
    </tr>
    <tr>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/guide-mountain-3s.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/guide-mountain-3s.gif" width="100%" alt="4 · Alpine Ridge"></a><br><strong>4 · Alpine Ridge</strong><br>3.0 s · 73 f · 1280×736</td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_mountain_int8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_mountain_int8.gif" width="100%" alt="4 · Alpine Ridge INT8"></a><br>4090 · Oracle<br>DiT <code>27.0 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_mountain_w4a8.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_mountain_w4a8.gif" width="100%" alt="4 · Alpine Ridge W4A8"></a><br>4090 · <strong>20.95 dB</strong> · LPIPS <code>0.193</code><br>DiT <code>41.7 s</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_mountain_6gb.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_mountain_6gb.gif" width="100%" alt="4 · Alpine Ridge 6 GB"></a><br>4090 · <strong>23.60 dB</strong> · 0 OOM<br>Peak <code>6.0 GiB</code></td>
      <td align="center" width="20%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/videos/dama_mountain_nvfp4_sm120.mp4"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/gifs/dama_mountain_nvfp4_sm120.gif" width="100%" alt="4 · Alpine Ridge NVFP4"></a><br>PRO 6000 · <strong>24.80 dB</strong> · SSIM <code>0.763</code><br>DiT <code>17.5 s</code></td>
    </tr>
  </tbody>
</table>

### 2 · `H3-Image` Native 16.82 MP Stills

All 16.82 MP stills are decoded at native `3552×4736` with [Ostris 2D Image VAE](https://huggingface.co/ostris/ostris_h3_image_vae) in `0.74 s` on RTX PRO 6000. Click any preview for the lossless PNG.

<table>
  <thead>
    <tr>
      <th align="center" width="25%">Ref2VA 4 MP · W4A8</th>
      <th align="center" width="25%">H3-Image 16.82 MP · INT8</th>
      <th align="center" width="25%">H3-Image 16.82 MP · W4A8</th>
      <th align="center" width="25%">H3-Image 16.82 MP · NVFP4</th>
    </tr>
  </thead>
  <tbody>
    <tr><td colspan="4" align="left"><strong>1 · Retro Diner</strong> · Cara face ref · 3552×4736</td></tr>
    <tr>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_01_diner_cara_ref2va_w4a8_4mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_01_diner_cara_ref2va_w4a8_4mp.jpg" width="100%" alt="1 · Retro Diner 4 MP W4A8"></a><br>4090 · 4.09 MP</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_01_diner_cara_h3image_int8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_01_diner_cara_h3image_int8_16mp.jpg" width="100%" alt="1 · Retro Diner 16.82 MP INT8"></a><br>4090 · 16.82 MP Oracle</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_01_diner_cara_h3image_w4a8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_01_diner_cara_h3image_w4a8_16mp.jpg" width="100%" alt="1 · Retro Diner 16.82 MP W4A8"></a><br>4090 · <strong>15.10 dB</strong> · LPIPS <code>0.272</code></td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_01_diner_cara_h3image_nvfp4_16mp_sm120.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_01_diner_cara_h3image_nvfp4_16mp_sm120.jpg" width="100%" alt="1 · Retro Diner 16.82 MP NVFP4"></a><br>PRO 6000 · <strong>14.46 dB</strong> · SSIM <code>0.737</code> · DiT <code>8.2 s</code></td>
    </tr>
    <tr><td colspan="4" align="left"><strong>2 · Matcha Café</strong> · Cara face ref · 3552×4736</td></tr>
    <tr>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_02_matcha_cafe_cara_ref2va_w4a8_4mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_02_matcha_cafe_cara_ref2va_w4a8_4mp.jpg" width="100%" alt="2 · Matcha Café 4 MP W4A8"></a><br>4090 · 4.09 MP</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_02_matcha_cafe_cara_h3image_int8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_02_matcha_cafe_cara_h3image_int8_16mp.jpg" width="100%" alt="2 · Matcha Café 16.82 MP INT8"></a><br>4090 · 16.82 MP Oracle</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_02_matcha_cafe_cara_h3image_w4a8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_02_matcha_cafe_cara_h3image_w4a8_16mp.jpg" width="100%" alt="2 · Matcha Café 16.82 MP W4A8"></a><br>4090 · <strong>18.09 dB</strong> · LPIPS <code>0.193</code></td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_02_matcha_cafe_cara_h3image_nvfp4_16mp_sm120.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_02_matcha_cafe_cara_h3image_nvfp4_16mp_sm120.jpg" width="100%" alt="2 · Matcha Café 16.82 MP NVFP4"></a><br>PRO 6000 · <strong>17.68 dB</strong> · SSIM <code>0.831</code> · DiT <code>8.2 s</code></td>
    </tr>
    <tr><td colspan="4" align="left"><strong>3 · Golden Hallway</strong> · Cara face ref · 3552×4736</td></tr>
    <tr>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_cara_ref2va_w4a8_4mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_cara_ref2va_w4a8_4mp.jpg" width="100%" alt="3 · Golden Hallway 4 MP W4A8"></a><br>4090 · 4.09 MP</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_cara_h3image_int8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_cara_h3image_int8_16mp.jpg" width="100%" alt="3 · Golden Hallway 16.82 MP INT8"></a><br>4090 · 16.82 MP Oracle</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_cara_h3image_w4a8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_cara_h3image_w4a8_16mp.jpg" width="100%" alt="3 · Golden Hallway 16.82 MP W4A8"></a><br>4090 · <strong>15.80 dB</strong> · LPIPS <code>0.367</code></td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_cara_h3image_nvfp4_16mp_sm120.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_cara_h3image_nvfp4_16mp_sm120.jpg" width="100%" alt="3 · Golden Hallway 16.82 MP NVFP4"></a><br>PRO 6000 · <strong>15.21 dB</strong> · SSIM <code>0.686</code> · DiT <code>8.1 s</code></td>
    </tr>
    <tr><td colspan="4" align="left"><strong>4 · Boutique Flash</strong> · Cara face ref · 3552×4736</td></tr>
    <tr>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_04_boutique_flash_cara_ref2va_w4a8_4mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_04_boutique_flash_cara_ref2va_w4a8_4mp.jpg" width="100%" alt="4 · Boutique Flash 4 MP W4A8"></a><br>4090 · 4.09 MP</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_04_boutique_flash_cara_h3image_int8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_04_boutique_flash_cara_h3image_int8_16mp.jpg" width="100%" alt="4 · Boutique Flash 16.82 MP INT8"></a><br>4090 · 16.82 MP Oracle</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_04_boutique_flash_cara_h3image_w4a8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_04_boutique_flash_cara_h3image_w4a8_16mp.jpg" width="100%" alt="4 · Boutique Flash 16.82 MP W4A8"></a><br>4090 · <strong>14.26 dB</strong> · LPIPS <code>0.349</code></td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_04_boutique_flash_cara_h3image_nvfp4_16mp_sm120.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_04_boutique_flash_cara_h3image_nvfp4_16mp_sm120.jpg" width="100%" alt="4 · Boutique Flash 16.82 MP NVFP4"></a><br>PRO 6000 · <strong>11.81 dB</strong> · SSIM <code>0.598</code> · DiT <code>8.2 s</code></td>
    </tr>
    <tr><td colspan="4" align="left"><strong>5 · Golden Hallway</strong> · Pure T2I · 3552×4736</td></tr>
    <tr>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_t2i_ref2va_w4a8_4mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_t2i_ref2va_w4a8_4mp.jpg" width="100%" alt="5 · Golden Hallway 4 MP W4A8"></a><br>4090 · 4.09 MP</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_t2i_h3image_int8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_t2i_h3image_int8_16mp.jpg" width="100%" alt="5 · Golden Hallway 16.82 MP INT8"></a><br>4090 · 16.82 MP Oracle</td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_t2i_h3image_w4a8_16mp.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_t2i_h3image_w4a8_16mp.jpg" width="100%" alt="5 · Golden Hallway 16.82 MP W4A8"></a><br>4090 · <strong>19.84 dB</strong> · LPIPS <code>0.195</code></td>
      <td align="center" width="25%"><a href="https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/stills/ig_03_golden_hallway_t2i_h3image_nvfp4_16mp_sm120.png"><img src="https://huggingface.co/datasets/sfumato-ai/tela-showcase/resolve/main/previews/ig_03_golden_hallway_t2i_h3image_nvfp4_16mp_sm120.jpg" width="100%" alt="5 · Golden Hallway 16.82 MP NVFP4"></a><br>PRO 6000 · <strong>18.58 dB</strong> · SSIM <code>0.824</code> · DiT <code>7.3 s</code></td>
    </tr>
  </tbody>
</table>

## Checkpoints in This Repository

| File | Size | Exact Bytes | LFS SHA-256 | Precision | Role |
|---|---:|---:|---|---|---|
| `dit/minimax-h3-ref2va-nvfp4.safetensors` | `12.83 GB` | `12,827,373,912` | `db35cdde470697d0` | `dit=nvfp4` | Official Base Blackwell Ref2VA, 64-clip native v2, `K=0, λ=0.35` |
| `dit/minimax-h3-fl2va-nvfp4.safetensors` | `12.83 GB` | `12,827,373,904` | `42e5bb5318110444` | `dit=nvfp4` | Official Base Blackwell FL2VA, I2VA, T2VA, and synchronized speech, 64-clip native v2, `K=0, λ=0.35` |
| `dit/minimax-h3-image-nvfp4.safetensors` | `12.83 GB` | `12,831,826,776` | `091d6fd4eaf8eb0b` | `dit=nvfp4` | Official Base Blackwell H3-Image 16.82 MP, 32-still native v2, `K=0, λ=0` |

## License, Modifications & Territorial Notice

This repository distributes quantized Blackwell NVFP4 DiT checkpoints derived from MiniMax-H3 and MiniMax-H3-Image under their respective licenses. See root [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for full terms.

- **Video DiT weights:** `dit/minimax-h3-ref2va-nvfp4.safetensors` and `dit/minimax-h3-fl2va-nvfp4.safetensors` are Model Derivatives of [`MiniMaxAI/MiniMax-H3`](https://huggingface.co/MiniMaxAI/MiniMax-H3), governed by the [MiniMax H3 Community License Agreement](licenses/MiniMax-H3-LICENSE.txt).
- **Image DiT weights:** `dit/minimax-h3-image-nvfp4.safetensors` is a Model Derivative of [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image), governed by the [MiniMax-H3-Image Community License Agreement](licenses/MiniMax-H3-Image-LICENSE.txt). Under Section IV.1, providing Hosted Services to third parties or exceeding US$1M in annualized revenue requires prior written authorization from MiniMax at `https://platform.minimax.io/console/license`.
- **Modifications:** All checkpoints in `dit/` were quantized and calibrated to Blackwell NVFP4 by Sfumato AI for [`tela`](https://github.com/sfumato-ai/tela). Full modification details and mandatory MiniMax notices appear in [`NOTICE`](NOTICE).
- **Excluded Territories & Acceptable Use:** Both MiniMax Community License Agreements apply only within the Applicable Territory and **exclude the European Union, the United Kingdom, the Republic of Korea, and the United States of America** unless separately licensed by MiniMax. All use and redistribution must comply with Section V and Exhibit A.
- **AI-Generated Content Disclosure:** All visual outputs shown on this model card are machine-generated. Public outputs generated with these weights must clearly and prominently disclose that they are machine-generated.
