---
license: mit
language:
- en
- zh
pipeline_tag: text-to-speech
base_model: meituan-longcat/LongCat-AudioDiT2-NAR-3.5B
library_name: audio.cpp
---

# LongCat-AudioDiT2 NAR 3.5B DMDR GGUF

> [!NOTE]
> This model was added primarily for its architecture and reusable building blocks. Please listen to the [demos](#demos) before deciding whether it suits your needs.
>
> Based on our testing, we may not add support for other variants or pursue further performance optimizations. PRs are always welcome if you’re interested in this model.

Chinese and English speech synthesis and zero-shot voice cloning from Meituan LongCat. These packages contain the merged NAR 3.5B DMDR checkpoint, UMT5 text encoder, tokenizer and waveform VAE. Generation uses its trained two-pass schedule and produces mono 24 kHz audio. The AR and NFT checkpoints are separate models and are not included.

## Packages

GGUF packages for [audio.cpp](https://github.com/0xShug0/audio.cpp), hosted in
[audio-cpp/LongCat-AudioDiT2-GGUF](https://huggingface.co/audio-cpp/LongCat-AudioDiT2-GGUF).

| File | Size | Precision |
|---|---|---|
| [longcat-audiodit2-nar-3.5b-dmdr-f16.gguf](https://huggingface.co/audio-cpp/LongCat-AudioDiT2-GGUF/resolve/main/longcat-audiodit2-nar-3.5b-dmdr-f16.gguf) | 7.55 GiB | F16 projections; F32 VAE and numerical conditioning |
| [longcat-audiodit2-nar-3.5b-dmdr-q8_0.gguf](https://huggingface.co/audio-cpp/LongCat-AudioDiT2-GGUF/resolve/main/longcat-audiodit2-nar-3.5b-dmdr-q8_0.gguf) | 4.43 GiB | Q8_0 projections; F32 VAE and numerical conditioning |

Each GGUF is self-contained. No Python runtime, ONNX runtime or separate tokenizer download is needed for C++ inference.

## Run

```bash
audiocpp_cli --family longcat_audiodit2 --task tts \
  --model longcat-audiodit2-nar-3.5b-dmdr-f16.gguf \
  --backend cuda --threads 8 --seed 1024 \
  --text "The station is just across the bridge." --out speech.wav --log
```

For cloning, use `--task clon --voice-ref reference.wav --reference-text "Transcript of the reference recording"`. Text is automatically split into chunks for long-form synthesis; `text_chunk_size` defaults to 200 Unicode code points. The reference is encoded once per request. Output is offline, not streaming.

## Demos

| Package | English synthesis | Chinese voice cloning |
|---|---|---|
| F16 | [Listen](demos/english-f16.wav) | [Listen](demos/clone-f16.wav) |
| Q8_0 | [Listen](demos/english-q8_0.wav) | [Listen](demos/clone-q8_0.wav) |

English: “The morning light filled the room as we prepared for a walk through the park. We stopped beside the river and watched the birds settle quietly along the bank.”

Chinese: “雨停以后，我们沿着河边散步。微风吹过树梢，远处传来孩子们的笑声，我们决定明天再来这里。” Cloning uses upstream's bundled prompt.wav and matching transcript.

## Validation

Measured December 10, 2026 on an RTX 5090, Linux, eight CPU threads, CUDA Debug build. Warm requests exclude loading; models ran sequentially. Python uses the official synthesis API with its documented F32 encoder/DiT and FP16 VAE. Both implementations use seed 1024. English audio is 10.581 seconds; Chinese cloning audio is 11.520 seconds.

| Implementation | English RTF / RTFx | Cloning RTF / RTFx | Peak VRAM | Retained VRAM |
|---|---|---|---|---|
| Official Python | 0.01026 / 97.47× | 0.01309 / 76.39× | 16,140 MiB | 16,140 MiB |
| audio.cpp F16 | 0.00722 / 138.50× | 0.00999 / 100.10× | 9,966 MiB | 9,966 MiB |
| audio.cpp Q8_0 | 0.00828 / 120.77× | 0.01040 / 96.15× | 6,774 MiB | 6,774 MiB |

F16 and Q8_0 English and Chinese outputs transcribe to the complete input text with Qwen3-ASR 1.7B Q8_0; Chinese punctuation differs. Repeating requests after switching text/context shapes produces identical WAVs. CPU and Vulkan synthesis and cloning checks finish and recover the supplied text through ASR. A seven-chunk run produces 74.07 seconds of audio.

## License

Meituan's checkpoint is MIT licensed. The included Google UMT5 encoder/tokenizer are Apache-2.0. Retain [LICENSE](LICENSE), [LICENSE-APACHE-2.0](LICENSE-APACHE-2.0) and [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).

[Upstream source](https://github.com/meituan-longcat/LongCat-AudioDiT2) · [Original checkpoint](https://huggingface.co/meituan-longcat/LongCat-AudioDiT2-NAR-3.5B/tree/main/dmdr)
