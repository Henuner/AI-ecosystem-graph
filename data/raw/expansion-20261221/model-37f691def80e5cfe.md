---
base_model:
- huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated
- huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated-v2-GGUF
base_model_relation: quantized
license: other
license_name: qwen-community-1.0
library_name: gguf
pipeline_tag: image-text-to-text
tags:
- gguf
- qwen3.8-flash-next
- qwen4exp
- abliterated
- uncensored
- experimental
- agentionai
---

<p>
<a href="https://www.agention.ai/"><img src="./assets/gyro-abliterated-header.png" width="100%" alt="AgentionAI Gyro 3.8 Flash Next, abliterated by huihui-ai"></a>
</p>

<p align="center">
  <a href="https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF"><b>Gyro card (full guide)</b></a> &bull; <a href="https://huggingface.co/huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated"><b>huihui-ai's model</b></a> &bull; <a href="https://www.agention.ai/"><b>Website</b></a> &bull; <a href="https://marshall.agention.ai"><b>Marshall coding agent</b></a> &bull; <a href="#work-with-agentionai"><b>Custom quants</b></a>
</p>

<h1 align="center">Qwen3.8-Flash-Next Gyro, abliterated by huihui-ai</h1>

<p align="center"><b>The abliterated Qwen3.8-Flash-Next on a single GPU, in three sizes.</b> huihui-ai's abliteration, encoded the same way as our Gyro files: same size, speed and runtimes.</p>

<p align="center">
  <a href="#pick-your-file"><b>Pick your file</b></a> · <a href="#quick-start">Quick start</a> · <a href="#quality">Quality</a> · <a href="#throughput">Throughput</a> · <a href="#smaller-download-files-without-the-n-gram-table">Smaller download</a> · <a href="#usage-warning">Usage warning</a>
</p>

<p>
<img class="dark:hidden" src="./assets/stats-light.svg" width="100%" alt="Abliterated Gyro-S uses 28.8 GiB of GPU memory at 64k context: the abliterated 125B MoE on one 32 GB card. Abliterated Gyro-S and Gyro-M are within 0.005 KL divergence of the Gyro files: abliteration costs little on technical text and code. Three sizes, for 32, 48 and 64 GB, with the same speed and runtimes as the Gyro files.">
<img class="hidden dark:block" src="./assets/stats-dark.svg" width="100%" alt="Abliterated Gyro-S uses 28.8 GiB of GPU memory at 64k context: the abliterated 125B MoE on one 32 GB card. Abliterated Gyro-S and Gyro-M are within 0.005 KL divergence of the Gyro files: abliteration costs little on technical text and code. Three sizes, for 32, 48 and 64 GB, with the same speed and runtimes as the Gyro files.">
</p>

This is [huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated)
(Gyro-S, Gyro-M) and its [v2](https://huggingface.co/huihui-ai/Huihui-Qwen3.8-Flash-Next-abliterated-v2-GGUF) (Gyro-L),
encoded the same way as our [Gyro](https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF) files. **Abliteration
is huihui-ai's work:** it removes the refusal direction from the model's weights. We only quantized it.

> [!WARNING]
> **Abliteration removes most of the model's refusals.** See the [usage warning](#usage-warning) before you use it.

## Pick your file

**The file follows your GPU memory.**

| File | For | GPU memory (64k context) | KLD vs the original model |
|---|---|---:|---:|
| **`Qwen3.8-Flash-Next-Gyro-S-abliterated-TQ1_0.gguf`** | 32 GB cards | **28.8 GiB** | 0.397 |
| **`Qwen3.8-Flash-Next-Gyro-M-abliterated-TQ2_0.gguf`** | 48 GB: 2×24 GB cards, 64 GB unified-memory machines | ~37 GiB | 0.295 |
| **`Qwen3.8-Flash-Next-Gyro-L-abliterated-TQ3_0.gguf`** | 64 GB unified memory (Strix Halo): more quality | 50.21 GiB weights | 0.164 |

Which setup fits your hardware, NVIDIA and AMD instructions, context limits, vision and speculative decoding are all on
the main [Gyro card](https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF) and apply unchanged here; only the
file names differ.

> [!IMPORTANT]
> **Upstream llama.cpp cannot load these files yet.** They run in
> [Strata](https://github.com/Niko1221/Strata) 0.2.0 or newer (NVIDIA, AMD RX 7000 / RX 9000 / R9700),
> [halo-box/strix-llama.cpp](https://github.com/halo-box/strix-llama.cpp) master (AMD Strix Halo; CPU, Vulkan, HIP) and
> [agentionai/llama.cpp](https://gitlab.com/agentionai-group/llama.cpp) (CPU, Vulkan, CUDA).
> **Gyro-L** needs the pair-trellis types: agentionai/llama.cpp, or our Strata branch
> [agentionai-group/strata `main`](https://gitlab.com/agentionai-group/strata/-/tree/main), as described on the Gyro card.

<details>
<summary>What abliteration changed, and the file names</summary>

Same architecture, size, speed and runtime as Gyro-S, Gyro-M and Gyro-L. Abliteration only changes weight tensors that
write into the residual stream; everything else is byte-identical to the Gyro files. Gyro-S and Gyro-M (huihui-ai v1):
144 of 1,224 tensors (attention and linear-attention outputs, and the down projections of the shared and routed experts).
Gyro-L (huihui-ai v2): 96 tensors (attention and linear-attention outputs, and the shared experts' down projections);
its routed experts are identical to Gyro-L. The `TQ1_0` /
`TQ2_0` suffix is a size class for the Hub's file browser, not the format: the experts use the trellis types TQK6/TQK7
(Gyro-S), TQ2_T (Gyro-M) and TQP5-7 (Gyro-L), the same as the Gyro files.

</details>

## Quick start

1. **Download a file** for your hardware, plus the MTP draft and vision projector if you want them.
2. **Start the server** with our container (below), Strata or strix-llama.cpp.
3. **Open http://localhost:8080**, or point your app at it.

Our container has [agentionai/llama.cpp](https://gitlab.com/agentionai-group/llama.cpp) ready (Vulkan; CUDA when built
yourself). Strata and strix-llama.cpp: see the [Gyro card](https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF).

```bash
hf download agentionai/Qwen3.8-Flash-Next-Gyro-abliterated-Huihui-GGUF Qwen3.8-Flash-Next-Gyro-S-abliterated-TQ1_0.gguf \
  mtp-Qwen3.8-Flash-Next-draft.gguf mmproj-F16.gguf --local-dir ~/models

docker run --rm -it --device /dev/dri --group-add "$(getent group render | cut -d: -f3)" \
  -v ~/models:/models -p 8080:8080 agentionai/agention-llama:server \
  -m /models/Qwen3.8-Flash-Next-Gyro-S-abliterated-TQ1_0.gguf -ngl 999 -fa on --jinja --ngram-on-disk \
  -c 65536 -ctk q8_0 -ctv q8_0 --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0.05 \
  --mmproj /models/mmproj-F16.gguf
```

**Gyro-L:** use `Qwen3.8-Flash-Next-Gyro-L-abliterated-TQ3_0.gguf` in place of the Gyro-S file.

<details>
<summary>Native build with <code>-hf</code>, and the MTP draft</summary>

Or with `-hf agentionai/Qwen3.8-Flash-Next-Gyro-abliterated-Huihui-GGUF:Gyro-S` in a native build, which also fetches the
vision projector and, with `--spec-type draft-mtp`, the MTP draft. NVIDIA, vision on/off, speculative decoding and
memory per context length: exactly as on the [Gyro card](https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF).
The MTP draft (updated 2026-10-05 to upstream llama.cpp's tensor names, weights unchanged; use agentionai/llama.cpp main
or the container from 2026-10-05 or later) was made from the original model; it still drafts well for the abliterated weights (81% of drafted
tokens accepted on a code prompt in a first check).

</details>

<details>
<summary><b>Running Gyro-S / Gyro-M in Strata</b>: garbled output, file names</summary>

Strata loads Gyro files directly and builds an engine pack the first time a model loads. Garbled output in Strata usually
comes from an old pack or an old Strata version, not from the file.

**1. Update Strata** to 0.2.21 or newer (its release notes list several fixes for Qwen models on NVIDIA cards).
In the app, check for updates; in the terminal, run `strata update`.

**2. Use the exact file name.** Strata finds the model by name:
- Gyro-S: `Qwen3.8-Flash-Next-Gyro-S-TQ1_0.gguf`
- Gyro-M: `Qwen3.8-Flash-Next-Gyro-M-TQ2_0.gguf` (the name in Strata's docs; we tested Gyro-S)

This repo's files are named `…-Gyro-S-abliterated-TQ1_0.gguf` and `…-Gyro-M-abliterated-TQ2_0.gguf`. Rename one (or make a
link) to the name above before loading, e.g. on Linux/macOS
`ln -s Qwen3.8-Flash-Next-Gyro-S-abliterated-TQ1_0.gguf Qwen3.8-Flash-Next-Gyro-S-TQ1_0.gguf`; on Windows, rename it, or
`mklink Qwen3.8-Flash-Next-Gyro-S-TQ1_0.gguf Qwen3.8-Flash-Next-Gyro-S-abliterated-TQ1_0.gguf`. Strata warns that it isn't
the file it knows, and uses it anyway.

Don't edit Strata's `gguf_fingerprints.json`: Strata recognises our files from their contents, and an edit stops it
recognising them. If you've already edited it, undo the change or reinstall Strata.

**3. Delete the old pack when you switch files.** Strata builds the pack once and keeps it, even when you put a different
file under the same name (v1 → v2, or regular → abliterated). After a switch:
1. Close Strata.
2. Delete the folder `packs/gyro-gyro-s` (Gyro-M: `packs/gyro-gyro-m`) in your Strata data folder.
3. Start Strata again. It rebuilds the pack in a few minutes ("Preparing the model data for the engine (one time)").

If newer Strata versions say the pack doesn't match the model, the fix is the same: delete that folder.

**Where is my data folder?** Run `strata models explain gyro-s`; it prints `Data folder: …`. Strata also stores it as
`data_dir` in `~/.config/strata/settings.json` (Linux) or `%APPDATA%\Strata\settings.json` (Windows). The desktop
app's default is `Documents\Strata`. Strata remembers this folder: passing a different `--data-dir` doesn't change it.

**4. Strata's built-in download** fetches the regular Gyro-S, not this file. Download it from this repo yourself, then
follow steps 2 and 3.

**Tested** with the abliterated Gyro-S (and the regular Gyro-S v1 and v2) on AMD Strix Halo (Ryzen AI Max+ 395, 128 GB), Linux,
Strata 0.2.20 / 0.2.23, engine 0.1.69 (HIP): the output matched llama.cpp on the same file. We have not tested NVIDIA
cards ourselves. If you still see garbled text after steps 1–3, please open a discussion with your GPU, OS, Strata
version and engine version.

</details>

## Quality

**Abliteration costs little here.** Abliterated Gyro-S and Gyro-M are within 0.005 KL divergence of Gyro-S (0.401) and
Gyro-M (0.291). That is expected for technical text and code, which barely touch the refusal direction abliteration
removes. It says nothing about refusals themselves; for that, see huihui-ai's card.

<p>
<img class="dark:hidden" src="./assets/kld-light.svg" width="100%" alt="KL divergence against the original model on held-out text, abliterated against Gyro. Gyro-S 27.64 GiB: 0.397 against 0.401. Gyro-M 34.98 GiB: 0.295 against 0.291. Gyro-L 50.21 GiB: 0.164 against 0.147; Gyro-L abliterated uses huihui-ai's v2 abliteration.">
<img class="hidden dark:block" src="./assets/kld-dark.svg" width="100%" alt="KL divergence against the original model on held-out text, abliterated against Gyro. Gyro-S 27.64 GiB: 0.397 against 0.401. Gyro-M 34.98 GiB: 0.295 against 0.291. Gyro-L 50.21 GiB: 0.164 against 0.147; Gyro-L abliterated uses huihui-ai's v2 abliteration.">
</p>

| File | GPU weights | KLD vs original | top-1 vs original | code KLD | code top-1 |
|---|---:|---:|---:|---:|---:|
| **abliterated Gyro-S** | 27.64 GiB | **0.397** | **75.3 %** | **0.111** | **94.3 %** |
| **abliterated Gyro-M** | 34.98 GiB | **0.295** | **78.6 %** | **0.066** | **95.5 %** |
| **abliterated Gyro-L** | 50.21 GiB | **0.164** | **82.9 %** | **0.032** | **97.0 %** |

<details>
<summary>How this was measured, and Gyro-L</summary>

KL divergence and top-1 agreement, measured against the **original** (not abliterated) Qwen3.8-Flash-Next. These numbers
therefore include the abliteration itself, not only the quantization.

Abliterated Gyro-L is 0.016 above Gyro-L measured the same way (0.147 held-out, 0.029 code). It uses huihui-ai's
v2 abliteration, a different edit from the v1 behind S and M, so the gaps are not directly comparable.

</details>

## Throughput

**Same as the Gyro files,** which have identical tensor types and sizes:

| Hardware | Engine | Gyro-S prefill / decode | Gyro-M prefill / decode |
|---|---|---:|---:|
| AMD Radeon AI PRO R9700, 32 GB | llama.cpp fork, Vulkan | 1,246 / 57.8 | |
| AMD Strix Halo (Radeon 8060S) | llama.cpp fork, Vulkan | – / 31.7 | – / 26.4 |
| AMD Strix Halo | strix-llama.cpp master, Vulkan | 700 / 36.1 | 738 / 30.1 |

`llama-bench`, batch 1, no drafting, tok/s.

## Smaller download: files without the n-gram table

**Already have the table? Download about half.** The n-gram (PLE) table is the base model's and the same for every
Qwen3.8-Flash-Next quant.

| | Full file | `-noPLE` file | Table it ships |
|---|---:|---:|---|
| Gyro-S abliterated | 58.5 GB | 29.7 GB | IQ4_NL |
| Gyro-M abliterated | 92.0 GB | 37.6 GB | Q8_0 |
| Gyro-L abliterated | 108.3 GB | 53.9 GB | Q8_0 |

<details>
<summary>How to load a <code>-noPLE</code> file</summary>

Get the table once from
[Delgon/Qwen3.8-Flash-Next-PLE-GGUF](https://huggingface.co/Delgon/Qwen3.8-Flash-Next-PLE-GGUF) and load it with `--ple`
(details: [Gyro card](https://huggingface.co/agentionai/Qwen3.8-Flash-Next-Gyro-GGUF#smaller-download-files-without-the-n-gram-table)).

```bash
hf download agentionai/Qwen3.8-Flash-Next-Gyro-abliterated-Huihui-GGUF Qwen3.8-Flash-Next-Gyro-M-abliterated-TQ2_0-noPLE.gguf --local-dir ~/models
hf download Delgon/Qwen3.8-Flash-Next-PLE-GGUF Qwen3.8-Flash-Next-PLE-Q8_0.gguf --local-dir ~/models
llama-server -m ~/models/Qwen3.8-Flash-Next-Gyro-M-abliterated-TQ2_0-noPLE.gguf --ple ~/models/Qwen3.8-Flash-Next-PLE-Q8_0.gguf -ngl 999 -fa on --jinja ...
```

`--ple` works in agentionai/llama.cpp main from 2026-11-05 (and containers built after that) and in strix-llama.cpp master; Strata takes
the table with `--ple-gguf`. Older builds, LM Studio and Ollama cannot load a `-noPLE` file: use the full file there.

</details>

## Usage warning

Abliteration removes most of the model's refusals. Like huihui-ai's original, this model can produce harmful,
offensive or inappropriate content, and it is not suitable for public-facing or unsupervised use. You are
responsible for how you use it and for complying with the law where you are. See huihui-ai's model card for their
full warnings.

## Changelog

**The model files last changed on 2026-10-29 (Gyro-L added).** If you downloaded after that, there is nothing to download again.

- **2026-11-21: card only.** New layout; same numbers, commands and files.
- **2026-11-05: new optional files** `-noPLE` for all three sizes: the same weights without the n-gram table, about half
  the download. See [Smaller download](#smaller-download-files-without-the-n-gram-table). Full files unchanged.

<details>
<summary>2026-10-13 to 2026-10-29</summary>

- **2026-10-29: abliterated Gyro-L added** (`Qwen3.8-Flash-Next-Gyro-L-abliterated-TQ3_0.gguf`, 50.21 GiB GPU weights),
  from huihui-ai's v2 abliteration; KLD 0.164 held-out, 0.032 code vs the original model.
- **2026-10-19: more engines.** The files also run in [Strata](https://github.com/Niko1221/Strata) 0.2.0 and in
  [halo-box/strix-llama.cpp](https://github.com/halo-box/strix-llama.cpp) master. Files unchanged.
- **2026-10-13: both files updated.** Same file names, sizes and tensor types; better weights from an improved encode.

</details>

Experimental, like the Gyro files: the format and kernels may change. Tested on AMD Strix Halo.

## Work with AgentionAI

<p align="center">
  <b>Want results like these on your own model?</b><br>
  <sub>We tune and quantize models for your agents and hardware: fewer tokens, less GPU memory, quality measured against the original. Every engagement ends with a full measurement report. These quants are released freely; AgentionAI is a one-person team, and sponsoring funds the next release and the benchmarking behind it.</sub>
</p>

<p align="center">
  <a href="mailto:hello@agention.ai"><img src="./assets/btn-custom.svg" alt="Custom quants and tunes: hello@agention.ai" height="44"></a>&nbsp;&nbsp;
  <a href="https://github.com/sponsors/agentionai"><img src="./assets/btn-sponsor.svg" alt="Sponsor AgentionAI on GitHub" height="44"></a>&nbsp;&nbsp;
  <a href="https://x.com/laurent_zw"><img src="./assets/btn-follow.svg" alt="Follow @laurent_zw on X" height="44"></a>
</p>

<p align="center"><b>Found it useful?</b> A ❤️ on this repo helps other people find it.</p>

<p align="center"><sub>Or <a href="https://buymeacoffee.com/agentionai">buy me a coffee</a> or some GPU time.</sub></p>

## Credits and license

- **Hardware:** built and tested on AMD Ryzen AI Max (Strix Halo). Hardware supported by AMD.
- **Model:** Qwen/Qwen3.8-Flash-Next (Qwen community license 1.0, see LICENSE). **Abliteration:** huihui-ai. **Quantization:** AgentionAI.
- **Format:** trellis-coded quantization with Hadamard rotation, in the family of QTIP (Tseng et al., 2024). Encoder, trellis types and kernels: AgentionAI. The Gyro format is open: specification, reference decoder and encoder, and bit-exact tests (Apache 2.0) at [agentionai-group/agention-gyro](https://gitlab.com/agentionai-group/agention-gyro). The released files come from our own production encoder, which we are not publishing at this stage.
