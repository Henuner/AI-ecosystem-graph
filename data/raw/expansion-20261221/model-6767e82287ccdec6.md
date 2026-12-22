---
license: apache-2.0
library_name: alkove
pipeline_tag: audio-classification
language:
  - fr
  - en
  - es
  - pt
  - it
  - ca
  - ro
  - de
  - nl
  - pl
  - sv
tags:
  - keyword-spotting
  - wake-word
  - open-vocabulary
  - phoneme-recognition
  - voice-activity-detection
  - real-time
  - webassembly
  - microcontroller
  - alkove
model-index:
  - name: alkove-spot-1
    results:
      - task:
          type: audio-classification
          name: Open-vocabulary keyword spotting
        dataset:
          type: mocks_common_voice
          name: MOCKS (fr, en, es, it) and Common Voice (ca, pt, de, nl, pl), about 40 typed words per language
        metrics:
          - type: recall
            name: Recall at 1 false alarm per hour, mean (%)
            value: 84.7
          - type: recall
            name: Recall at 0.5 false alarm per hour, mean (%)
            value: 79.0
          - type: recall
            name: Recall at 1 false alarm per hour, only after a pause, mean (%)
            value: 89.5
---

# alkove-spot-1

Open-vocabulary keyword spotting in 11 languages (French, English, Spanish, Portuguese, Italian, Catalan, Romanian, German, Dutch, Polish, Swedish). Spot detects any word you type (a wake word, a command, a word in the middle of a sentence) without training a model for it, in real time, from 16 kHz audio. It also says when someone is speaking.

Part of **[Alkove](https://alkove.ai)**, an on-device voice SDK: isolation, wake word, voiceprint, voice activity and pronunciation, in the browser, on the phone or on a microcontroller, nothing sent to a server.

**[Try it in your browser](https://huggingface.co/spaces/alkove-ai/voice-isolation-wake-word)**: type a word and let Spot find it, on a sample or on your microphone. [Another demo](https://huggingface.co/spaces/alkove-ai/text-alignment-whisper-detection) follows a text as you read it aloud.

## Files

Spot starts from the first layers of [alkove-cue-1](https://huggingface.co/alkove-ai/alkove-cue-1), its `speech` plan; then comes a bottom shared by every language, and a small top per language. Load Cue, the bottom and the tops of the languages your words are in.

| File | |
|---|---|
| `alkove-spot-1.alk` | the shared bottom, on alkove-cue-1's frame, int8 and 4-bit weights, 0.55 MB |
| `alkove-spot-1-<lang>.alk` | a language's top (`fr`, `en`, `es`, `pt`, `it`, `ca`, `ro`, `de`, `nl`, `pl`, `sv`), 4-bit weights, 0.34 MB each |
| `alkove-spot-1-lang.alk` | the language head: which of the loaded languages each utterance is in, int8 weights, 264 KB; loaded only with two languages or more |
| `alkove-spot-1.json`, `alkove-spot-1-<lang>.json`, `alkove-spot-1-lang.json` | manifests: sha256, sizes, inputs and outputs |
| `phonemes.json` | the 65 phonemes of the `logp` output (index 0 is the CTC blank) |
| `LICENSE` | Apache-2.0 |
| `NOTICE` | copyright |

## Inputs and outputs

Per 480 samples (30 ms): one call of alkove-cue-1's `speech` plan, one of the bottom on its frame, then one of each top on the bottom's frame.

| alkove-cue-1's `speech` plan | Type | |
|---|---|---|
| `audio` (in) | float32 `[1, 480]` | 16 kHz mono, -1..1 |
| `frame` (out) | float32 `[1, 1, 192]` | for the bottom |
| `speech` (out) | float32 `[1, 1]` | probability that someone is speaking, 1 step (30 ms) late |

| Bottom | Type | |
|---|---|---|
| `frame` (in) | float32 `[1, 1, 192]` | Cue's frame |
| `h` (out) | float32 `[1, 1, 192]` | the frame the tops read, 2 steps (60 ms) after the audio |

| Top | Type | |
|---|---|---|
| `h` (in) | float32 `[1, 1, 192]` | the bottom's frame |
| `logp` (out) | float32 `[1, 1, 66]` | log-probabilities of the blank and the 65 phonemes, 1 step after its frame (3 steps, 90 ms, after the audio) |

To detect a word, turn it into phonemes with [alkove-lex-1](https://huggingface.co/alkove-ai/alkove-lex-1) (or write them by hand), then search that sequence in the stream of `logp` of the word's language. The Alkove SDK does the search, runs only the tops your words need, and sets a threshold per word for a chosen false-alarm rate. Its option *only after a pause* uses `speech` to accept a word only when nobody was speaking just before it, which removes most false alarms in the middle of sentences.

The engine keeps each session's state from one call to the next (zeros at the start).

```rust
// alkove-engine = { git = "https://github.com/alkove-ai/alkove" }
use std::sync::Arc;
use alkove_engine::{Model, Session};

let load = |f| Model::load(&std::fs::read(f)?).map(Arc::new);
let (cue, bottom, top) = (load("alkove-cue-1.alk")?, load("alkove-spot-1.alk")?, load("alkove-spot-1-fr.alk")?);
let speech_plan = cue.plans().iter().position(|p| p.name == "speech").unwrap();
let (mut c, mut b, mut t) = (Session::of(cue, speech_plan)?, Session::new(bottom)?, Session::new(top)?);
for chunk in audio.chunks_exact(480) {
    c.input_mut("audio").unwrap().copy_from_slice(chunk);
    c.run();
    b.input_mut("frame").unwrap().copy_from_slice(c.output("frame").unwrap());
    b.run();
    t.input_mut("h").unwrap().copy_from_slice(b.output("h").unwrap());
    t.run();
    let (logp, speech) = (t.output("logp").unwrap(), c.output("speech").unwrap()[0]);
}
```

Runs on the [Alkove engine](https://github.com/alkove-ai/alkove/tree/main/crates/engine) (Rust, Apache-2.0), natively or in WebAssembly, on one thread; the [Alkove SDK](https://www.npmjs.com/package/alkove) runs it and searches the words for you in the browser, the [`alkove` Python package](https://pypi.org/project/alkove/) natively, the [Android SDK](https://github.com/alkove-ai/alkove/tree/main/android) and the [Swift package](https://github.com/alkove-ai/alkove/tree/main/ios) on the phone. The [`.alk` format](https://github.com/alkove-ai/alkove/blob/main/crates/engine/FORMAT.md) is documented. On an ESP32-S3, one language at a time runs from a single file through the [ESPHome component](https://github.com/alkove-ai/alkove/tree/main/integrations/esphome).

## Performance

| | |
|---|---|
| Size | 0.55 MB, on alkove-cue-1's 1.3 MB, plus 0.34 MB per language |
| CPU, native, 1 thread, Galaxy Z Fold8 (Android 17), Cue's `speech` plan, bottom and one top | 4.1 ms per second of audio (4.6 ms with the top never cut) |
| CPU, native, 1 thread, Apple M1 Max (macOS), Cue's `speech` plan, bottom and one top | 5.9 ms per second of audio (7.0 ms with the top never cut) |
| ESP32-S3 (240 MHz, octal PSRAM), one language | 16.3 ms per 30 ms step: 0.54x real time (its own single-file build, 2.05 MB, the same weights) |
| Recall on the ESP32-S3, 9 languages | 84.3 % at 1 false alarm per hour on average, against 84.7 % in the SDK (from 1.9 points under to 1.1 above depending on the language; [results](https://github.com/alkove-ai/alkove/blob/main/bench/results/spot.json), `typed-words-esp32`) |

## Benchmarks

Recall of typed words at 1 and 0.5 false alarm per hour. 37 to 43 words per language (the preview's 40 where it had them), each phonetized by alkove-lex-1 alone (its first pronunciation, plus the variants it gives at least 15 %) and searched in its language's top. For each word, the threshold is set for the target false-alarm rate on half of the speakers, and recall is measured on the other half. False alarms are counted on all the speech that does not contain the word.

| Recall | fr | en | es | it | ca | pt | de | nl | pl | mean |
|---|---|---|---|---|---|---|---|---|---|---|
| at 1 false alarm / hour | 91.1 | 75.7 | 73.7 | 87.6 | 93.8 | 86.6 | 79.3 | 81.6 | 92.9 | **84.7 %** |
| at 0.5 false alarm / hour | 88.2 | 70.8 | 66.3 | 84.8 | 91.2 | 75.3 | 74.5 | 70.3 | 90.1 | **79.0 %** |
| [alkove-spot-1-preview](https://huggingface.co/alkove-ai/alkove-spot-1-preview), at 1 / hour | 89.9 | 66.9 | 69.9 | 78.8 | 91.3 | 85.3 | | | | |
| alkove-spot-1-preview, at 0.5 / hour | 85.3 | 62.2 | 61.9 | 74.0 | 86.8 | 72.2 | | | | |

On the 6 languages the preview was benched in, the mean goes from 80.4 to 84.8 % at 1 false alarm per hour, and from 73.7 to 79.4 % at 0.5.

*Only after a pause* (the word said after 300 ms without speech), at 1 false alarm per hour: **89.5 %**, at 0.5: 86.2 % (mean of the 9 languages). The preview through the same bench, on the same words, pronunciations and clips of its 6 languages: 83.7 and 79.2 %, against 88.3 and 84.9 % for alkove-spot-1.

French, English, Spanish and Italian on MOCKS (CC BY 4.0 / MPL 2.0); Catalan, Portuguese, German, Dutch and Polish on the Common Voice test sets (CC0). Romanian and Swedish are supported, but their Common Voice test sets are too short to set a threshold at these false-alarm rates, so they are left out of the table.

## Voice commands and languages

The same `logp` frames decode voice commands: the phrases an app lists (with `{number}` from 1 to 99 and lists of its own), read by alkove-lex-1, against a whole utterance once it ends, 0.8 s after the last speech. Nothing is trained for the commands. A command is given when it leads the best phrase of another command by 0.25 per frame; otherwise nothing is given.

With two languages or more loaded, the language head (`alkove-spot-1-lang.alk`, 264 KB) reads the bottom's frame and the speech head over each utterance and tells its language among the loaded ones only. With one language it is not loaded, and it runs no top of its own: the commands of the language heard are decoded in that language's top.

## Intended use

Listening on the device for words typed by the developer or the user: wake words, voice commands, product or contact names, or a word in the middle of a sentence, in the 11 languages above. Pair it with alkove-lex to phonetize any word, and with alkove-focus to ignore other voices.

It also follows a text the app gives, as it is read: alkove-lex-1 reads the text, Spot hears its sounds, and the SDK (0.6.2 and later) says which word is being read, then when each one was said, live or over a whole recording. On ten readers per language, with the text they read, 99.9 % of the words are given live in English and 98.4 % in French, a quarter of a second after the word ends (median); the nine other languages run the same way and are not measured ([the guide](https://alkove.ai/docs/guides/alignment/), [results](https://github.com/alkove-ai/alkove/blob/main/bench/results/spot.json), `text-alignment`).

Out of scope:

- transcription: Spot finds the words or follows the text it is given, it does not write down what was said;
- languages outside the 11 above;
- triggering anything safety-critical or irreversible on a single detection: false alarms happen, at the rate you choose.

## Limitations

- 16 kHz only; the 11 languages above.
- As with any keyword spotter, short words false-alarm more than long ones.
- A word is searched in its language's top: a word typed in one language and said with another language's sounds is found less well.
- Commands: only the phrases listed are understood, and numbers go from 1 to 99.
- The language head chooses among the loaded languages only: a language that is not loaded is told as the closest loaded one.

## License

Copyright 2026 Eddy Bordi, under the Apache License 2.0, for the weights and this card.
