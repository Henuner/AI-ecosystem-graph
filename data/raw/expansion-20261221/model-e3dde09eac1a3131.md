---
license: apache-2.0
library_name: alkove
pipeline_tag: audio-classification
tags:
  - speaker-verification
  - speaker-embedding
  - voiceprint
  - webassembly
  - int8
  - alkove
model-index:
  - name: alkove-timbre-1-preview
    results:
      - task:
          type: feature-extraction
          name: Speaker verification
        dataset:
          type: common_voice
          name: Common Voice test sets, 7 languages, 2,029 speakers
        metrics:
          - type: eer
            name: EER, print of about 12 s against a 1.5 s window (%)
            value: 2.95
          - type: eer
            name: EER, clip against clip, whole clips (%)
            value: 4.42
---

# alkove-timbre-1-preview

Replaced by **[alkove-timbre-1](https://huggingface.co/alkove-ai/alkove-timbre-1)** from Alkove 0.5, whose prints do not compare with this version's. This version stays here for Alkove 0.4 and earlier, which download it at a fixed revision.

Voiceprints from 16 kHz speech. Timbre turns a window of speech into two unit vectors:

- `embedding`: the print [alkove-focus-1-preview](https://huggingface.co/alkove-ai/alkove-focus-1-preview) takes to follow one person;
- `id`: to tell whether two windows are the same voice, by their dot product.

Part of **[Alkove](https://alkove.ai)**, an on-device voice SDK: isolation, wake word, voiceprint, voice activity and pronunciation, all in the browser or on the phone, nothing sent to a server. This is a preview: the weights and the interface may still change before version 1.

## Files

| File | |
|---|---|
| `alkove-timbre-1-preview.alk` | the model, int8 weights, for the Alkove engine, 0.74 MB |
| `alkove-timbre-1-preview.json` | manifest: sha256, sizes, inputs and outputs |
| `LICENSE` | Apache-2.0 |
| `NOTICE` | copyright |

## Inputs and outputs

| Name | Type | |
|---|---|---|
| `audio` (in) | float32 `[1, samples]` | 16 kHz mono, -1..1, one window of 280 to 24 000 samples; 1.5 s (24 000 samples) advised |
| `embedding` (out) | float32 `[1, 192]` | unit norm: the print for Focus |
| `id` (out) | float32 `[1, 192]` | unit norm: compare two voices by the dot product |

To enroll someone, average the `embedding` (or `id`) of several windows of their voice and normalize the result again.

```rust
// alkove-engine = { git = "https://github.com/alkove-ai/alkove" }
use std::sync::Arc;
use alkove_engine::{Model, Session};

let timbre = Arc::new(Model::load(&std::fs::read("alkove-timbre-1-preview.alk")?)?);
let mut s = Session::new(timbre)?;
s.set_len(window.len())?; // 280 to 24000 samples
s.input_mut("audio").unwrap()[..window.len()].copy_from_slice(&window);
s.run();
let (embedding, id) = (s.output("embedding").unwrap(), s.output("id").unwrap());
```

Runs on the [Alkove engine](https://github.com/alkove-ai/alkove/tree/main/crates/engine) (Rust, Apache-2.0), natively or in WebAssembly, on one thread; the [Alkove SDK](https://www.npmjs.com/package/alkove) runs it for you in the browser, the [`alkove` Python package](https://pypi.org/project/alkove/) natively, the [Android SDK](https://github.com/alkove-ai/alkove/tree/main/android) and the [Swift package](https://github.com/alkove-ai/alkove/tree/main/ios) on the phone. The [`.alk` format](https://github.com/alkove-ai/alkove/blob/main/crates/engine/FORMAT.md) is documented.

## Performance

| | |
|---|---|
| Size | 0.74 MB |
| CPU, native, 1 thread, Galaxy Z Fold8 (Android 17) | 2.0 ms per 1.5 s window |
| CPU, native, 1 thread, Apple M1 Max (macOS) | 2.9 ms per 1.5 s window |

## Benchmarks

Equal error rate (same voice or not, lower is better) on the Common Voice test sets of 7 languages (CC0): 2,029 speakers never heard in training, 4 clips each (8,057 clips). For reference, the open 3D-Speaker CAM++ (`speech_campplus_sv_zh_en_16k-common_advanced`, Apache-2.0, 28 MB) on the same trials.

| EER | alkove-timbre `id` (0.74 MB) | CAM++ (28 MB) |
|---|---|---|
| A print of about 12 s (3 clips) against a 1.5 s window | **2.95 %** | 1.72 % |
| the same, impostors only with a close pitch (±2 semitones) | 4.11 % | 2.32 % |
| Clip against clip, whole clips (about 4 s) | 4.42 % | 2.61 % |
| Clip against clip, 3 s | 4.90 % | 3.02 % |
| Clip against clip, 1.5 s | 7.14 % | 4.75 % |

Mean of the 7 languages. Print against a 1.5 s window, per language: French 2.68 %, English 3.20, Spanish 2.79, Italian 2.57, Portuguese 4.28, Catalan 2.83, Romanian 2.30 (30 speakers only). The published file takes windows of up to 1.5 s; the whole-clip and 3 s rows ran the same weights on longer windows.

Harder, and closer to a live call: 1,424 windows taken from scenes with noise, music or another voice, in three conditions (the raw microphone, after alkove-focus with a print, after alkove-focus without one).

| EER | raw mic | after Focus, with print | after Focus, without print |
|---|---|---|---|
| `id`, 1.5 s windows | 11.9 % | 10.1 % | 11.6 % |
| `id`, 1 s windows | 14.4 % | 14.2 % | 13.4 % |
| `embedding`, 1.5 s windows | 15.7 % | 18.6 % | 19.1 % |

About ±1 point on this smaller protocol. Speech from Common Voice French dev (CC0), Multilingual LibriSpeech French dev (CC BY 4.0) and LibriTTS-R dev-clean (CC BY 4.0). Noise and music from MUSAN (CC BY 4.0), the DNS Challenge (CC BY 4.0) and RIRS_NOISES (Apache-2.0).

## Intended use

Giving alkove-focus the print of the person to keep, answering "is this my user?" on the device, for example to let only the owner's voice wake or interrupt an assistant, and telling which of the voices known to the app is speaking. The print can be learned while the user talks, without an enrolment screen.

Out of scope:

- authentication or access control: at about 3 % equal error rate it is a convenience filter, not a security check;
- forensic speaker comparison;
- comparing voices across very short windows (under 1 s).

## Limitations

- 16 kHz only; short windows (under 1 s) are less reliable.
- `embedding` is made for Focus; use `id` to compare voices.

## License

Copyright 2026 Eddy Bordi, under the Apache License 2.0, for the weights and this card.
