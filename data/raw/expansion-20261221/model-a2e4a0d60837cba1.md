---
license: apache-2.0
base_model: Suraj527/srota-turn
base_model_relation: quantized
pipeline_tag: audio-classification
library_name: gguf
tags:
  - gguf
  - turn-detection
  - full-duplex
  - srota-turn
  - end-of-turn
  - llama-voice.cpp
---

![Srota-Turn (GGUF) Hero Banner](assets/hero-banner.png)

# Srota-Turn (GGUF) for `llama-voice.cpp`

**Original model:** [Suraj527/srota-turn](https://huggingface.co/Suraj527/srota-turn) (`Apache-2.0`), the `#1` open-weight stereo full-duplex turn-taking model on Sesame `TurnBench v2` (`0.894` AUC) modeling both user mic and AI playback channels jointly.

**What we built:** Pure C++20 `Q4_K` (`123.3 MiB`), `Q5_0` (`146.9 MiB`), and `F16` (`477 MiB`) GGUFs with cached causal streaming (`8.35 ms / 80 ms` tick on Vulkan, or `0 MiB` VRAM on CPU via `--aux-cpu`) wired into `/v1/realtime` and Wyoming EOS.

![Before vs After Engineering Story](assets/before-after-story.png)

## Files in This Repository

| File | Size | Role / Recommended Use |
| :--- | :---: | :--- |
| **`srota-turn-f16.gguf`** | `381.7 MiB` | Full FP16 unquantized reference (`477.0 MiB`) |
| **`srota-turn-q4_k.gguf`** | `123.3 MiB` | **Recommended default** (`123.3 MiB`, `8.35 ms` / 80 ms tick Vulkan, `0 MiB` VRAM w/ `--aux-cpu`) |
| **`srota-turn-q5_0.gguf`** | `137.4 MiB` | Higher-precision `Q5_0` quantization (`146.9 MiB`) |

## 2-Command Quickstart (Zero Python)

```bash
# 1. Download verified Srota-Turn Q4_K GGUF (zero Python)
llama-voice-cli --download srota-turn --models-dir models

# 2. Enable stereo neural turn-taking on /v1/realtime & Wyoming (0 MiB VRAM with --aux-cpu)
llama-voice-server --srota-turn models/srota-turn-q4_k.gguf --aux-cpu --stt models/cohere-transcribe-2.0-nano-q5_0.gguf
```

## Honest Boundaries & Sibling Models

- **Pick `Srota-Turn-GGUF`** when you have both user mic and assistant playback audio (WebSocket `/v1/realtime`, phone/voice-chat barge-in vs backchannel).
- **Pick `SAVA-GGUF`** for single-channel mic VAD + fast EOT in one `26.4 MiB` CPU model.

<details>
<summary>SHA-256 Checksums (<code>SHA256SUMS.txt</code>)</summary>

```text
4ddcce6ac9d47dffe208bd53ef8f1ecbd2acc3814861382ad246729d39d7445b  srota-turn-f16.gguf
a1c837a83c575f7b60c6f3286dfc36b3a238f049e503fe0bb4c42a65ddba6b93  srota-turn-q4_k.gguf
a062a48749ca2c181c956d6a4259286f0b76745e107083aa8a384917701a5cde  srota-turn-q5_0.gguf
```

</details>

## Attribution & Links

- **Original Upstream:** [Suraj527/srota-turn](https://huggingface.co/Suraj527/srota-turn)
- **License:** Apache-2.0
- **Native C++20 Runtime:** [ArifiLabs/llama-voice.cpp](https://github.com/ArifiLabs/llama-voice.cpp) (`tools/convert_srota_turn_to_gguf.py, src/models/srota_turn.cpp`)
- **All 26 Voice GGUFs:** [ArifiLabs Local Voice AI (GGUF) Collection](https://huggingface.co/collections/ArifiLabs/local-voice-ai-gguf-6b1a2267c1ca6f3c94fb4723)
- **Product Hub:** [arifilabs.com/llama-voice-cpp](https://arifilabs.com/llama-voice-cpp/)

## Arifi Labs Engine & Conversion License (MITNC-1.0)

- **Upstream model weights:** Retain their original upstream license as declared in the YAML header above.
- **Arifi Labs runtime, converters & docs:** [`ArifiLabs/llama-voice.cpp`](https://github.com/ArifiLabs/llama-voice.cpp/blob/main/LICENSE) (the C++20/ggml runtime, GGUF converter scripts, quantization recipes, and documentation) is licensed under the **MITNC-1.0 License** (`SPDX: LicenseRef-MITNC-1.0`, MIT + No Claude).
- **Plain English:** Standard MIT for everyone else (free to use, modify, and ship commercially), with a single exclusion preventing Anthropic / Claude from scraping, training on, or using Arifi Labs work. Corporate or enterprise teams whose compliance scanners flag `LicenseRef-MITNC-1.0` are welcome to email `angelo.arifi@arifilabs.com` for written confirmation or permission.
