---
license: apache-2.0
task_categories:
  - audio-classification
language:
  - en
tags:
  - audio-deepfake-detection
  - anti-spoofing
  - voice-security
  - agent-forensics
  - telephony-codecs
  - voice-cloning
pretty_name: Tamarillo Voice Deepfake & Telephony Codecs 2026
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/train-*.parquet
      - split: ood_kokoro_test
        path: data/ood_kokoro_test-*.parquet
---

# Tamarillo Voice Deepfake & Telephony Codecs 2026 (`Tamarillo/voice-deepfake-codecs-2026`)

An **Apache-2.0**, commercially permissive 16 kHz audio forensics dataset pairing modern 2025–2026 open-weights zero-shot voice cloning & speech-to-speech voice conversion (`Qwen3-TTS-0.6B-Base`, `Chatterbox-Turbo`, `ChatterboxVC`) with matched commercial-license human speech (`LibriSpeech`, `AMI-IHM`, `MINDS14`), transcoded **100% symmetrically** across **8 real `ffmpeg` PSTN telephony & VoIP codecs**, plus a **strictly held-out cross-generator `ood_kokoro_test` split** (`hexgrad/Kokoro-82M` vs. disjoint `LibriSpeech` validation speakers).

Built and open-sourced by **Tamarillo** to accompany [`Tamarillo/voice-deepfake-guard-base`](https://huggingface.co/Tamarillo/voice-deepfake-guard-base), [`Tamarillo/voice-deepfake-guard-small-en`](https://huggingface.co/Tamarillo/voice-deepfake-guard-small-en), and [`Tamarillo/voice-deepfake-guard-tiny-en`](https://huggingface.co/Tamarillo/voice-deepfake-guard-tiny-en) (plus our in-browser WASM demo [`Tamarillo/voice-deepfake-guard-demo`](https://huggingface.co/spaces/Tamarillo/voice-deepfake-guard-demo)).

## Dataset Summary

| Split | Rows | Fake (`0`) | Real (`1`) | Generators / Real Sources | Codecs Included |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `train` | **3,770** | 1,701 | 2,069 | `ChatterboxVC` (1,034), `Chatterbox-Turbo` (480), `Qwen3-TTS-0.6B-Base` (187) vs. `LibriSpeech` (748), `AMI-IHM` (714), `MINDS14` (607) | `clean` (2,170) + `200` each of `mulaw_8k`, `alaw_8k`, `opus_8k`, `opus_12k`, `opus_16k`, `g722`, `mp3_32k`, `aac_32k` |
| `ood_kokoro_test` | **800** | 400 | 400 | Held-out cross-generator `hexgrad/Kokoro-82M` (400) vs. disjoint `LibriSpeech validation` (400) | `clean` (16 kHz FLAC, untrimmed) |

## Quickstart

```python
from datasets import load_dataset

ds = load_dataset("Tamarillo/voice-deepfake-codecs-2026")
print(ds)
row = ds["ood_kokoro_test"][0]
print(row["label_text"], row["generator"], row["codec"], row["duration_s"])
```

## Schema

- `id` (`string`): Unique clip identifier.
- `audio` (`Audio`, 16 kHz mono FLAC bytes): Decoded waveform array & sampling rate.
- `label` (`int64`): `0 = fake` (synthetic / cloned / voice-converted), `1 = real` (authentic human speech) — matches Tamarillo & Hugging Face `audio-classification` drop-in convention.
- `label_text` (`string`): `"fake"` or `"real"`.
- `generator` (`string`): Synthesis engine or real corpus source (`chatterbox_vc`, `chatterbox_turbo`, `qwen3_tts_0.6b_base`, `kokoro_82m`, `human_librispeech`, `human_ami_ihm`, `human_minds14_8k`, `human_librispeech_val`).
- `codec` (`string`): `"clean"` or exact `ffmpeg` codec pipeline (`mulaw_8k` / `alaw_8k` with 300–3400 Hz PSTN bandpass, `opus_8k`, `opus_12k`, `opus_16k`, `g722`, `mp3_32k`, `aac_32k`).
- `language` (`string`): ISO-639-1 language code (`"en"`).
- `duration_s` (`float32`): Clip duration in seconds.
- `source_license` (`string`): Upstream permissive license (`apache-2.0`, `mit`, `cc-by-4.0`).

## Licensing & Provenance

Released under **Apache-2.0** by **Tamarillo**. All upstream synthesis weights and human reference speech sources carry commercially permissive licenses:
- `Qwen/Qwen3-TTS-12Hz-0.6B-Base` (`Apache-2.0`), `hexgrad/Kokoro-82M` (`Apache-2.0`), `ResembleAI/chatterbox` (`MIT`)
- `openslr/librispeech_asr` (`CC-BY-4.0`), `edinburghcstr/ami` (`CC-BY-4.0`), `PolyAI/minds14` (`CC-BY-4.0`)

## Citation

```bibtex
@misc{tamarillo_voice_deepfake_codecs_2026,
  title        = {Tamarillo Voice Deepfake and Telephony Codecs 2026},
  author       = {Tamarillo Open-Model Lab},
  year         = {2026},
  howpublished = {\url{https://huggingface.co/datasets/Tamarillo/voice-deepfake-codecs-2026}},
  license      = {Apache-2.0}
}
```

## Companion Open Models & Interactive Demo

- **Apache-2.0 Models (PyTorch & ONNX):** [`Tamarillo/voice-deepfake-guard-tiny-en`](https://huggingface.co/Tamarillo/voice-deepfake-guard-tiny-en) · [`Tamarillo/voice-deepfake-guard-small-en`](https://huggingface.co/Tamarillo/voice-deepfake-guard-small-en) · [`Tamarillo/voice-deepfake-guard-base`](https://huggingface.co/Tamarillo/voice-deepfake-guard-base)
- **Live In-Browser WASM Demo:** [`Tamarillo/voice-deepfake-guard-demo`](https://huggingface.co/spaces/Tamarillo/voice-deepfake-guard-demo)
- **Python ONNX SDK & Reproducible Training/Eval Scripts:** [`duoi-bt/tamarillo-guardrails`](https://github.com/duoi-bt/tamarillo-guardrails)
