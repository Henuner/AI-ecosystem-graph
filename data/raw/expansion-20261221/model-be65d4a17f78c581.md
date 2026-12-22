---
license: mit
language:
- ru
library_name: audio.cpp
pipeline_tag: text-to-speech
base_model: ai-sage/GigaEdge-Models
tags:
- gguf
- tts
- vits
- cpu
---

# GigaEdge TTS — GGUF for audio.cpp

GGUF conversions of the speech synthesis part of [ai-sage/GigaEdge-Models](https://huggingface.co/ai-sage/GigaEdge-Models) (`tts/model`, revision `d73a095e`): a compact Russian VITS-family voice with BERT prosody features, two built-in voices (`voice_1` female, `voice_2` male) and its own Russian text preparation (numbers, dates, units, abbreviations, Latin words, stress, homographs, pauses). For the `gigaedge_tts` family of audio.cpp (docs: `docs/models/gigaedge_tts.md`): part of upstream [0xShug0/audio.cpp](https://github.com/0xShug0/audio.cpp) since [#1488](https://github.com/0xShug0/audio.cpp/pull/1488) (merged 2 December 2026); bounded graph caches and the package download from this repo followed in [#1514](https://github.com/0xShug0/audio.cpp/pull/1514) (merged the same day). Also in [amx-community/audio.cpp](https://github.com/amx-community/audio.cpp) (branch `amx`).

| File | Precision | Size | SHA-256 |
|---|---|---|---|
| `gigaedge-tts-f32.gguf` | F32 (the checkpoint's precision; default) | 306 MB | `ff250ee4c1ab6f22404e5d7ad2edf949c991bb1819bca7f1adef4bdf7e911ab1` |
| `gigaedge-tts-f16.gguf` | F16 matrices, F32 vectors | 208 MB | `0017363fcf5738574f1f7e65e96d599868820d344387a235f60c58184181d770` |

F16 differs from F32 by 2–3 % relative L2 in the audio (same durations, correlation ≥ 0.9994) and is not faster on a CPU; F32 is recommended.

## Use

```bash
hf download ai-sage/GigaEdge-Models --revision d73a095e41605a0c943b3058d37b63e62c77fb5f --include "tts/model/text/*" \
  --local-dir GigaEdge-Models   # only for the two CC BY-SA dictionaries, see below
audiocpp_cli --task tts --family gigaedge_tts --model gigaedge-tts-f32.gguf --backend cpu --threads 4 \
  --text "Встреча назначена на 25 ноября в 14:30." --request-option voice_id=voice_2 \
  --session-option gigaedge_tts.text_data_path=GigaEdge-Models/tts/model/text/ru --out out.wav
```

Output: 24 kHz mono. Request options: `voice_id`, `speed`, `gain_db`, `noise_scale`, `noise_scale_w`, `seed`, `sentence_pause_ms`; `+` before a vowel in the text forces the stress.

## What is not inside: the CC BY-SA dictionaries

The original part has two dictionaries under CC BY-SA 4.0: `text/ru/yo.dict` (words with 'ё') and `text/ru/morph.dict` (morphology for agreeing numbers with nouns), built from OpenCorpora (CC BY-SA 3.0), Wiktionary through Kaikki, the Russian Hunspell dictionary of A. I. Lebedev and FrequencyWords. **These GGUFs do not carry them**: a file that did would be an adapted database under a share-alike license, while everything else here is under permissive licenses. audio.cpp reads them only from the original download (`gigaedge_tts.text_data_path`, see above). Without them the text stage runs in a soft mode: on 462 sentences of mixed Russian text 4 came out differently (no 'ё' in two words, weaker numeral agreement in two).

## Licenses of the contents

- The voice models, the pause model, the voice config, the question rules and the text tables of the backend: MIT, as `ai-sage/GigaEdge-Models`.
- The BERT part (the first layer of `ai-forever/ruBert-base`) and its vocabulary: Apache-2.0.
- Stress and homograph data and models of RUAccent (Denis Petrov): MIT; the homograph model of Silero Stress (Silero Team): MIT.
- `english.dict`: rules learned from the CMU Pronouncing Dictionary (BSD-style), names from Wikidata (CC0 1.0).

The original `NOTICE` (per-file sources, authors and changes) and the license texts are embedded in each GGUF (sidecars `NOTICE` and `licenses/`) and published next to them here. The `NOTICE` also describes the two CC BY-SA dictionaries, which these files do not contain. No author of the sources endorses this conversion.

## How it was converted and checked

`tools/gguf/gigaedge_tts_convert.py` of audio.cpp: ONNX initializers read without running model code, anonymous weights named by their layer, the int8 weights of the text models dequantized, the text data as sidecars.

Against the vendor SDK (`salute-developers/giga-edge-sdk` `2b6ffad3`, ONNX Runtime), both noise scales at 0: durations equal on 2228 of 2228 per voice, audio relative L2 ≤ 4e-5 stage by stage; end to end 12 phrases × 2 voices, same length, correlation ≥ 0.999998. Speed on a CPU without a GPU, 71.5 s of audio: real-time factor 0.080 / 0.031 on 1 / 4 threads of a Xeon Gold 5412U (the SDK: 0.128 / 0.090) and 0.108 / 0.039 on a Ryzen 9 5950X (the SDK: 0.147 / 0.097); peak RSS 0.50 GB.
