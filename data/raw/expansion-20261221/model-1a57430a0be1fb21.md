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
  - int4
  - w4a8
  - svdquant
  - hsvdquant
  - gptq
  - qwen3-vl
  - tela
  - sfumato
---

# MiniMax-H3-INT4

Pre-calibrated 4-bit `W4A8` weights for official [MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3), built by [Sfumato](https://huggingface.co/sfumato-ai) for [`tela`](https://github.com/sfumato-ai/tela). Includes `11.8 GB` DiT checkpoints for `Ref2VA`, `FL2VA`, and [MiniMax-H3-Image](https://huggingface.co/Comfy-Org/MiniMax-H3-Image), plus the `14.73 GB` [Qwen3-VL 32B](https://huggingface.co/Qwen/Qwen3-VL-32B-Instruct) text encoder.

Runs on every CUDA GPU from **RTX 30-series `sm_86` and RTX 40-series `sm_89` to Blackwell `sm_120` / `sm_121`**. For native Blackwell FP4, see [`sfumato-ai/MiniMax-H3-NVFP4`](https://huggingface.co/sfumato-ai/MiniMax-H3-NVFP4).

## Community Fine-tunes

Official base `MiniMaxAI/MiniMax-H3` weights live in this repository. Pre-calibrated `W4A8` and `NVFP4` builds for the community fine-tune **Singularity v1.3** live in [`sfumato-ai/MiniMax-H3-Singularity`](https://huggingface.co/sfumato-ai/MiniMax-H3-Singularity).

## Quickstart

```bash
# 1. Download into ~/.tela/models/diffusion_models/
huggingface-cli download sfumato-ai/MiniMax-H3-INT4 \
  dit/minimax-h3-ref2va-int4.safetensors \
  dit/minimax-h3-fl2va-int4.safetensors \
  dit/minimax-h3-image-int4.safetensors \
  --local-dir /tmp/h3-int4
mv /tmp/h3-int4/dit/minimax-h3-*.safetensors "$HOME/.tela/models/diffusion_models/"

# 2. Run a 16.82 MP still (Ostris 2D VAE, 13.0 GiB peak VRAM on RTX 4090)
tela render \
  --checkpoint minimax-h3-image-int4.safetensors --quant dit=w4a8 --lora none --image-vae auto \
  --ref face.png:640x768 --size 3552x4736 --seed 303 \
  --prompt "Candid 35mm portrait of the woman from <Picture 1> in a golden-hour marble hallway." \
  -o portrait_16mp.png

# 3. Run a Ref2VA character swap with audio
tela render \
  --checkpoint minimax-h3-ref2va-int4.safetensors --quant dit=w4a8 --quant vae-video-dec=int8 \
  --lora none --lora pika_h3_flex_ref2va_v1_bf16.safetensors:1.0:branch \
  --ref sheet.png:0.92mp --ref guide.mp4 --audio forced --seed 1489 \
  --prompt "Replace the person in <Video 1> with the woman from <Picture 1>." \
  -o swap.mp4
```

## Qwen3-VL 32B INT4 W4A8 Text Encoder

`text_encoders/qwen3vl_32b_minimax_h3_int4.safetensors` compresses the 50-layer MiniMax-H3 [Qwen3-VL 32B](https://huggingface.co/Qwen/Qwen3-VL-32B-Instruct) text encoder from `27.14 GB` INT8 down to `14.73 GB` W4A8. It uses native Full-Hessian GPTQ with Walsh-Hadamard rotation at `group_size=256`, a rank-32 BF16 SVDQuant branch, INT8 `embed_tokens`, and BF16 vision blocks.

```bash
# Download into ~/.tela/models/text_encoders/
huggingface-cli download sfumato-ai/MiniMax-H3-INT4 \
  text_encoders/qwen3vl_32b_minimax_h3_int4.safetensors \
  --local-dir /tmp/h3-int4
mkdir -p "$HOME/.tela/models/text_encoders"
mv /tmp/h3-int4/text_encoders/qwen3vl_32b_minimax_h3_int4.safetensors \
  "$HOME/.tela/models/text_encoders/"
```

Once placed in `~/.tela/models/text_encoders/`, `tela render` picks it up automatically. Pass `--quant text=w4a8` to require it explicitly, or `--quant text=int8` to fall back to the `27.14 GB` INT8 encoder.

| Metric | Measured | Baseline / Meaning |
|---|---:|---|
| Checkpoint size | **`14.73 GB`** | Down from `27.14 GB` INT8, `45.7%` smaller on disk and in host RAM |
| 50-layer text cosine | **`0.999951`** | Hidden-state match vs `27.14 GB` INT8 |
| Vision conditioning cosine | **`0.997494`** | Multimodal image-reference match vs `27.14 GB` INT8 |
| T2V end-to-end PSNR | **`31.88 dB`** | Output video closeness to INT8 text encoding, `0` NaNs |
| Pinned encode on RTX 3090 | **`0.50 s`** | Full 50-layer encode streamed from pinned host RAM |
| Pinned encode on RTX 4090 | **`0.48 s`** | Full 50-layer encode streamed from pinned host RAM |

## How These Weights Were Quantized

Every checkpoint in this repo is calibrated natively in C++ inside [`tela`](https://github.com/sfumato-ai/tela) from real MiniMax-H3 denoising trajectories with zero Python dependencies.

1. **Native v2 Hessian capture:** For `Ref2VA` v2, we capture native Hessians on the official base `MiniMaxAI/MiniMax-H3` checkpoint across all 64 stratified clips in [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite), collecting `5.13M` video tokens and `122.6k` audio tokens per layer and trace-blending at `--av-lambda 0.13` with pure 4-bit `K=0`. For `FL2VA` v2, we capture native Hessians on the official base `minimax_h3_fl2va_pruned_int8_convrot.safetensors` checkpoint across all 64 stratified clips, collecting `4,694,193` video tokens and `122,604` audio tokens per layer across all 200 linear layers and trace-blending at `--av-lambda 0.16` with pure 4-bit `K=0`. For `H3-Image` v2, we capture native Hessians across all 32 stills in `v2/h3_image_manifest.jsonl`, collecting `483,804` spatial tokens per layer across all 200 linear layers with `--av-lambda 0`.
2. **SmoothQuant channel migration:** Per-channel `smooth_scale` migrates activation outliers into the weights so runtime INT8 activations stay bounded across all 200 DiT linear layers.
3. **Rank-32 BF16 SVDQuant branch:** Following [SVDQuant](https://arxiv.org/abs/2411.05007) and [HSVDQuant](https://arxiv.org/abs/2610.11315), the top 32 Hessian-weighted singular directions per layer stay in a compact BF16 low-rank branch before 4-bit rounding.
4. **Hadamard-rotated Group-ActOrder GPTQ:** The residual is rotated with a 256-wide Walsh-Hadamard transform and quantized to signed 4-bit at `group_size=256` with [GPTQ](https://arxiv.org/abs/2210.17323) Cholesky error feedback and a 10-point clip search.

### Reproduce `Ref2VA` v2 Calibration

Download the 64-clip calibration suite from [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite), capture native Hessians on the official base `INT8` checkpoint, and export `W4A8` with `K=0` and `--av-lambda 0.13`:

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

# 2. Quantize Official Base Ref2VA to W4A8 INT4 (K=0, --av-lambda 0.13)
tela quantize \
  --in minimax_h3_ref2va_pruned_int8_convrot.safetensors \
  -o minimax-h3-ref2va-int4-v2.safetensors \
  --format int4 \
  --hessians work/S1-04/hess_base_ref2va_64 \
  --av-lambda 0.13 \
  --preview off
```

### Reproduce `FL2VA` v2 Calibration

Download the 64-clip calibration suite from [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite), capture native Hessians on the official base `INT8` FL2VA checkpoint across all 200 linear layers, and export `W4A8` with `K=0` and `--av-lambda 0.16`:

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

# 2. Quantize Official Base FL2VA to W4A8 INT4 (K=0, --av-lambda 0.16)
tela quantize \
  --in minimax_h3_fl2va_pruned_int8_convrot.safetensors \
  -o minimax-h3-fl2va-int4-v2.safetensors \
  --format int4 \
  --hessians ./hess_fl2va_64 \
  --av-lambda 0.16 \
  --preview off
```

### Reproduce `H3-Image` v2 Calibration

Capture native 32-still Hessians over [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite) `v2/h3_image_manifest.jsonl`, then export `W4A8` with `--av-lambda 0`:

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

# 2. Quantize Official Base H3-Image to W4A8 INT4 (K=0, --av-lambda 0)
tela quantize \
  --in minimax_h3_image_pruned_int8_convrot.safetensors \
  -o minimax-h3-image-int4-v2.safetensors \
  --format int4 \
  --hessians ./hess_h3_image_32 \
  --av-lambda 0 \
  --preview off
```

See [`sfumato-ai/tela-calibration-suite`](https://huggingface.co/datasets/sfumato-ai/tela-calibration-suite) for the full capture loops and [`docs/calibration.md`](https://github.com/sfumato-ai/tela/blob/main/docs/calibration.md) for methodology details.

## Quality Results

### `Ref2VA` v2 Calibration Upgrade — Official Base W4A8 vs Official Base INT8 Oracle

Measured on RTX 4090 at `736×1312` with 6-step Pika branch LoRA, `17.02 GiB` peak VRAM, and `11.77 GB` checkpoint size. Native 64-clip Hessians eliminate both the audio loudness drift from old v1 and the `+2.5` to `+3.0 dB` residual drift from cross-checkpoint Hessian transfer.

| Probe | Variant | Audio ΔdBFS | Centroid Δ | MR-STFT L1 ↓ | Env r ↑ | Video PSNR ↑ | Video SSIM ↑ |
|---|---|---:|---:|---:|---:|---:|---:|
| **`Cara` 3s** · gen audio | Old v1 INT4 | `+6.62 dB` | `-8.21%` | `0.793` | `0.648` | `15.63 dB` | `0.694` |
| **`Cara` 3s** · gen audio | Cross-ckpt transfer · `λ=0.25` | `+2.98 dB` | `+0.20%` | `0.483` | `0.547` | `22.52 dB` | `0.797` |
| **`Cara` 3s** · gen audio | **Native 64-clip v2 · `K=0, λ=0.13`** | **`+0.17 dB`** | **`+1.35%`** | **`0.375`** | `0.580` | `22.30 dB` | `0.786` |
| **`Cara` 5s** · gen audio | Old v1 INT4 | `+2.49 dB` | `+27.97%` | `1.166` | `0.451` | `13.49 dB` | `0.667` |
| **`Cara` 5s** · gen audio | Cross-ckpt transfer · `λ=0.25` | `+2.53 dB` | `-2.72%` | `0.455` | `0.956` | `19.03 dB` | `0.752` |
| **`Cara` 5s** · gen audio | **Native 64-clip v2 · `K=0, λ=0.13`** | **`+0.55 dB`** | **`+0.43%`** | `0.496` | **`0.908`** | **`19.78 dB`** | **`0.760`** |
| **`2 · crush` 3s** · forced | Old v1 INT4 | `0.00 dB` | `0.00%` | `0.000` | `1.000` | `15.25 dB` | `0.740` |
| **`2 · crush` 3s** · forced | Cross-ckpt transfer · `λ=0.25` | `0.00 dB` | `0.00%` | `0.000` | `1.000` | `19.42 dB` | `0.806` |
| **`2 · crush` 3s** · forced | **Native 64-clip v2 · `K=0, λ=0.13`** | `0.00 dB` | `0.00%` | `0.000` | `1.000` | **`22.80 dB`** | **`0.854`** |
| **`2 · crush` 3s** · gen audio | Old v1 INT4 | `-3.82 dB` | `+27.34%` | `1.584` | `0.127` | `14.92 dB` | `0.725` |
| **`2 · crush` 3s** · gen audio | Cross-ckpt transfer · `λ=0.25` | `+0.55 dB` | `+5.94%` | `0.733` | `0.681` | `20.53 dB` | `0.811` |
| **`2 · crush` 3s** · gen audio | **Native 64-clip v2 · `K=0, λ=0.13`** | **`-0.69 dB`** | **`-5.53%`** | `0.775` | `0.639` | **`22.07 dB`** | **`0.842`** |

### `FL2VA` v2 Calibration Upgrade — Official Base W4A8 vs Official Base INT8 Oracle

Measured on RTX 4090 with 6-step Pika FL2VA branch LoRA, `16.77–17.02 GiB` peak VRAM, and `11.77 GB` checkpoint size. Native 64-clip Hessians cut 4-probe mean absolute audio loudness drift from `2.35 dB` to `0.90 dB`, cut mean absolute spectral centroid drift from `12.59%` to `5.11%`, cut mean MR-STFT L1 from `0.575` to `0.360`, raise mean envelope correlation from `0.755` to `0.926`, eliminate audio clipping across all 4 probes, and raise mean video fidelity from `22.22 dB` PSNR and `0.7805` SSIM to `22.70 dB` PSNR and `0.8088` SSIM.

| Probe | Variant | Audio ΔdBFS | Centroid Δ | MR-STFT L1 ↓ | Env r ↑ | Clipping | Video PSNR ↑ | Video SSIM ↑ |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| **`Cara` 3s** · T2VA · 73 f | Old v1 INT4 | `+6.52 dB` | `+4.74%` | `0.567` | `0.529` | `0` | `20.18 dB` | `0.7148` |
| **`Cara` 3s** · T2VA · 73 f | **Native 64-clip v2 · `K=0, λ=0.16`** | **`-1.71 dB`** | `-6.03%` | **`0.306`** | **`0.875`** | `0` | `18.89 dB` | **`0.7207`** |
| **`Cara` 5s** · T2VA · 121 f | Old v1 INT4 | `+1.79 dB` | `+14.99%` | `0.781` | `0.884` | `0` | `19.52 dB` | `0.7499` |
| **`Cara` 5s** · T2VA · 121 f | **Native 64-clip v2 · `K=0, λ=0.16`** | **`-0.15 dB`** | **`-5.57%`** | **`0.447`** | **`0.968`** | `0` | **`19.78 dB`** | **`0.7659`** |
| **`La Dama Espresso` 3s** · I2VA Speech · 73 f | Old v1 INT4 | `+0.74 dB` | `+10.96%` | `0.574` | `0.878` | `1` | `22.09 dB` | `0.7394` |
| **`La Dama Espresso` 3s** · I2VA Speech · 73 f | **Native 64-clip v2 · `K=0, λ=0.16`** | **`-0.14 dB`** | **`-2.82%`** | **`0.464`** | **`0.927`** | **`0`** | **`24.00 dB`** | **`0.8193`** |
| **`La Dama Café` 3s** · FL2VA · 73 f | Old v1 INT4 | `+0.34 dB` | `-19.68%` | `0.377` | `0.727` | `0` | `27.09 dB` | `0.9178` |
| **`La Dama Café` 3s** · FL2VA · 73 f | **Native 64-clip v2 · `K=0, λ=0.16`** | `-1.61 dB` | **`+6.02%`** | **`0.223`** | **`0.934`** | `0` | **`28.14 dB`** | **`0.9293`** |
| **4-Probe Mean** · abs Δ for dBFS & Centroid | Old v1 INT4 | `2.35 dB` | `12.59%` | `0.575` | `0.755` | `1` | `22.22 dB` | `0.7805` |
| **4-Probe Mean** · abs Δ for dBFS & Centroid | **Native 64-clip v2 · `K=0, λ=0.16`** | **`0.90 dB`** | **`5.11%`** | **`0.360`** | **`0.926`** | **`0`** | **`22.70 dB`** | **`0.8088`** |

![FL2VA v2 La Dama Milan Cafe 1:1 crop comparison](assets/fl2va/fl_dama_cafe_fl2va_v2_int4_l016_3way_crop_f36.png)

![FL2VA v2 La Dama Milan Cafe audio waveform and spectrogram comparison](assets/fl2va/fl_dama_cafe_fl2va_v2_int4_l016_3way_spec.png)

![FL2VA v2 La Dama Milan Espresso I2VA Speech 1:1 crop comparison](assets/fl2va/fl_dama_espresso_i2va_v2_int4_l016_3way_crop_f36.png)

![FL2VA v2 La Dama Milan Espresso I2VA Speech audio waveform and spectrogram comparison](assets/fl2va/fl_dama_espresso_i2va_v2_int4_l016_3way_spec.png)

![FL2VA v2 Cara 5s T2VA audio waveform and spectrogram comparison](assets/fl2va/fl_cara_5s_v2_int4_l016_3way_spec.png)

### `H3-Image` v2 Calibration Upgrade — 16.82 MP Stills vs Official INT8 Oracle

Measured on RTX 4090 at native `3552×4736` with Ostris 2D VAE, `13.0 GiB` peak VRAM, and `11.78 GB` checkpoint size. Native 32-still Hessians raise 3-probe mean PSNR from `17.23 dB` to `17.52 dB`, remove the hallucinated 3rd soda cup in Retro Diner for a `+1.96 dB` win, and eliminate the warm skin-tone cast on 1:1 face crops.

| Probe · `3552×4736` | Variant | PSNR ↑ | SSIM ↑ | RGB MAE ↓ | Peak VRAM |
|---|---|---:|---:|---:|---:|
| **`1 · Retro Diner`** · Cara Ref2I | Old v1 INT4 | `14.59 dB` | `0.7937` | `24.94` | `13.04 GiB` |
| **`1 · Retro Diner`** · Cara Ref2I | **Native 32-still v2** | **`16.55 dB`** | **`0.8303`** | **`19.13`** | `13.04 GiB` |
| **`5 · Golden Hallway`** · Pure T2I | Old v1 INT4 | `19.63 dB` | `0.8589` | `14.78` | `12.95 GiB` |
| **`5 · Golden Hallway`** · Pure T2I | **Native 32-still v2** | `19.27 dB` | `0.8531` | `15.71` | `12.95 GiB` |
| **`6 · La Dama Milan Café`** · Ref2I | Old v1 INT4 | `17.48 dB` | `0.8271` | `20.58` | `13.06 GiB` |
| **`6 · La Dama Milan Café`** · Ref2I | **Native 32-still v2** | `16.73 dB` | `0.8134` | `22.51` | `13.06 GiB` |
| **3-Probe Mean** | Old v1 INT4 | `17.23 dB` | `0.8266` | `20.10` | `13.02 GiB` |
| **3-Probe Mean** | **Native 32-still v2** | **`17.52 dB`** | **`0.8323`** | **`19.12`** | `13.02 GiB` |

![H3-Image v2 Retro Diner full-frame comparison](assets/h3_image_v2_diner_overview.png)

![H3-Image v2 La Dama Milan Cafe 1:1 face crop comparison](assets/h3_image_v2_dama_crop_512.png)

### Perceptual Fidelity & VRAM Summary

All comparisons below use identical prompts, seeds, inputs, and audio against the **21 GB INT8 Oracle on the same GPU**, with full per-scene JSON in [`metrics/quant_eval_summary.json`](https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/metrics/quant_eval_summary.json) and [`metrics/metrics_r18_nvfp4_v2.json`](https://huggingface.co/datasets/sfumato-ai/tela-showcase/blob/main/metrics/metrics_r18_nvfp4_v2.json).

| Task & Format | Hardware | Eval PSNR | Eval SSIM | Peak VRAM |
|---|---|---:|---:|---:|
| **`Ref2VA` Swaps · W4A8** · `n=4` mean | RTX 4090 `sm_89` | **`21.13 dB`** | `0.7214` | `15.3–17.1 GiB` |
| **`Ref2VA` Swaps · NVFP4** · `n=4` mean | RTX PRO 6000 `sm_120` | **`24.67 dB`** | **`0.8152`** | **`16.2–16.4 GiB`** |
| **`Ref2VA` Swaps · NVFP4A8** · `n=4` mean | RTX PRO 6000 `sm_120` | **`25.43 dB`** | **`0.8387`** | **`16.2–16.4 GiB`** |
| **`H3-Image` 16.82 MP · W4A8** · `n=5` mean | RTX 4090 `sm_89` | **`16.62 dB`** | **`0.8116`** | **`13.3 GiB`** |
| **`H3-Image` 16.82 MP · NVFP4** · `n=5` mean | RTX PRO 6000 `sm_120` | `15.55 dB` | `0.7351` | **`14.1–14.3 GiB`** |
| **`H3-Image` 16.82 MP · NVFP4A8** · `n=5` mean | RTX PRO 6000 `sm_120` | `16.21 dB` | `0.7605` | **`14.1–14.3 GiB`** |

*On RTX 4090, `dit=w4a8` cuts DiT weights from `21.0 GB` to `11.8 GB` and runs 16.82 MP stills in `13.0 GiB` VRAM, or `6 GB` streaming mode with zero OOM via `--vram-budget 6gb`.*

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

All 16.82 MP stills are decoded at native `3552×4736` with [Ostris 2D Image VAE](https://huggingface.co/ostris/ostris_h3_image_vae) in `0.74–0.80 s`. Click any preview for the lossless PNG.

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

| File | Size | LFS SHA-256 | Precision | Role |
|---|---:|---|---|---|
| `dit/minimax-h3-ref2va-int4.safetensors` | `11.77 GB` | `f058e417066074ff` | `dit=w4a8` | Official Base Ref2VA character swap and I2V, 64-clip native v2 |
| `dit/minimax-h3-fl2va-int4.safetensors` | `11.77 GB` | `6ec95525090051ba` | `dit=w4a8` | Official Base FL2VA, I2VA, T2VA, and synchronized speech, 64-clip native v2 |
| `dit/minimax-h3-image-int4.safetensors` | `11.78 GB` | `6ae05bbf938790fc` | `dit=w4a8` | Official Base H3-Image 16.82 MP stills, 32-still native v2 |
| `text_encoders/qwen3vl_32b_minimax_h3_int4.safetensors` | `14.73 GB` | `55aa13b2a012ca32` | `text=w4a8` | Qwen3-VL 32B 50-layer text encoder, INT8 embeddings, BF16 vision |
| `calibration/h3-act-scales.safetensors` | `3.2 MB` | `7a5c9f12f3e95421` | `BF16` | Native 64-clip Official Base Ref2VA channel RMS scales |
| `calibration/h3-fl2va-act-scales.safetensors` | `3.2 MB` | `3707fa4b381f1405` | `BF16` | Native 64-clip Official Base FL2VA channel RMS scales |
| `calibration/h3-image-act-scales.safetensors` | `3.2 MB` | `4bca761d0c2d25b5` | `BF16` | Native 32-still Official Base H3-Image channel RMS scales |
| `calibration/qwen3vl-act-scales.safetensors` | `4.4 MB` | — | `BF16` | Empirical Qwen3-VL 32B channel RMS activation scales |

## License, Modifications & Territorial Notice

This repository distributes quantized derivatives of multiple upstream models under their respective licenses. See root [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE) for full terms.

- **Video DiT weights:** `dit/minimax-h3-ref2va-int4.safetensors` and `dit/minimax-h3-fl2va-int4.safetensors` are Model Derivatives of [`MiniMaxAI/MiniMax-H3`](https://huggingface.co/MiniMaxAI/MiniMax-H3), governed by the [MiniMax H3 Community License Agreement](licenses/MiniMax-H3-LICENSE.txt).
- **Image DiT weights:** `dit/minimax-h3-image-int4.safetensors` is a Model Derivative of [`MiniMaxAI/MiniMax-H3-Image`](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image), governed by the [MiniMax-H3-Image Community License Agreement](licenses/MiniMax-H3-Image-LICENSE.txt). Under Section IV.1, providing Hosted Services to third parties or exceeding US$1M in annualized revenue requires prior written authorization from MiniMax at `https://platform.minimax.io/console/license`.
- **Text encoder:** `text_encoders/qwen3vl_32b_minimax_h3_int4.safetensors` is a quantized derivative of [`Qwen/Qwen3-VL-32B-Instruct`](https://huggingface.co/Qwen/Qwen3-VL-32B-Instruct), licensed under the [Apache License 2.0](licenses/Qwen3-VL-Apache-2.0.txt).
- **Modifications:** All checkpoints in `dit/` and `text_encoders/` were quantized and calibrated by Sfumato AI for [`tela`](https://github.com/sfumato-ai/tela). Full modification details and mandatory MiniMax notices appear in [`NOTICE`](NOTICE).
- **Excluded Territories & Acceptable Use:** Both MiniMax Community License Agreements apply only within the Applicable Territory and **exclude the European Union, the United Kingdom, the Republic of Korea, and the United States of America** unless separately licensed by MiniMax. All use and redistribution must comply with Section V and Exhibit A.
- **AI-Generated Content Disclosure:** All visual outputs shown on this model card are machine-generated. Public outputs generated with these weights must clearly and prominently disclose that they are machine-generated.
