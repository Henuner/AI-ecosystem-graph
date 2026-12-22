---
license: mit
base_model:
  - Aratako/Irodori-TTS-v5-Small
  - Aratako/Semantic-DACVAE-Japanese-32dim
base_model_relation: quantized
pipeline_tag: text-to-speech
language:
  - ja
tags:
  - gguf
  - ggml
  - speech.cpp
  - irodori-tts
---

# Irodori-TTS-v5-Small GGUF for speech.cpp

These files run only in [speech.cpp](https://github.com/nyosegawa/speech.cpp) 0.15.0 or later. Their layout is speech.cpp's own, so llama.cpp, LM Studio, Ollama and other programs that read GGUF cannot run them.

Each file holds Aratako's [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) v5-Small and its codec,
Semantic-DACVAE-Japanese-32dim. It speaks Japanese in the voice of a reference recording, in a voice described in words,
or in a voice the model chooses. Tags written in the text direct how each part is spoken, a second description in words
gives the way of speaking, a paragraph of up to a minute is one request, and a request can continue a recording in its
voice. It samples in 40 Euler steps with the official runtime's guidance unless a request gives `steps`.

## Use

Install speech.cpp ([install](https://github.com/nyosegawa/speech.cpp#install)), then:

```sh
# A paragraph with tags, in a voice and a way of speaking described in words
speech tts irodori-tts-v5 --voice none --voice-caption "落ち着いた低い声の中年男性" --instructions "穏やかに、ゆっくりと" -o out.wav \
    "[calm, measured narration]明日の東京は晴れです。<whisper>ここだけの話ですが、</whisper>午後は少し暑くなりそうです。"

# Speech that continues out.wav, in its voice
speech tts irodori-tts-v5 --voice none --original-audio out.wav --original-text "明日の東京は晴れです。" -o next.wav "夜には雨が降るでしょう。"

# A voice file from a reference recording, then a sentence in that voice
speech voice irodori-tts-v5 me.wav me.voice.gguf
speech tts irodori-tts-v5 --add-voice me=me.voice.gguf --voice me -o me.wav "[cheerful, animated]明日の東京は晴れです。"

# A page on which to try it, and OpenAI's speech API
speech serve irodori-tts-v5 --open
```

`irodori-tts-v5` is the name speech.cpp gives this model; `speech` fetches the Q8_0 file from this repository the first time, and `irodori-tts-v5:f16` or another type of the table below fetches that type instead. A path to the
downloaded file works as well. The tags, the voices, the options, the worker and the HTTP API are in speech.cpp's documentation:
[Irodori-TTS](https://github.com/nyosegawa/speech.cpp/blob/main/docs/models/irodori-tts.md#irodori-tts-v5), [command line](https://github.com/nyosegawa/speech.cpp/blob/main/docs/cli.md) and [server](https://github.com/nyosegawa/speech.cpp/blob/main/docs/server.md).

## Files

| File | Contents | Size | speech.cpp from | SHA-256 |
|---|---|---|---|---|
| `Irodori-TTS-1.3B-v5-Q8_0.gguf` (the file the name fetches) | the model in Q8_0, 40 Euler steps by default, and the 48 kHz codec in F32 | 1.66 GB (1,658,369,632 bytes) | 0.15.0 | `b7e32a22df96c0de6c720b8f1fefcb44e4f4f2660e8e55d1ca310e703ac6cda7` |
| `Irodori-TTS-1.3B-v5-F16.gguf` | the model in F16, 40 Euler steps by default, and the 48 kHz codec in F32 | 2.75 GB (2,747,820,800 bytes) | 0.15.0 | `b24bd6f61a26f4e85e75b03581974c50c7fb933fd5397a311ffc23f3c4eada75` |
| `Irodori-TTS-1.3B-v5-Q6_K.gguf` | the model in Q6_K, 40 Euler steps by default, and the 48 kHz codec in F32 | 1.39 GB (1,394,951,520 bytes) | 0.15.0 | `5136a9b51c62b455e46510eac08bd2678dd7d859d690c94a816e461a95482a74` |
| `Irodori-TTS-1.3B-v5-Q5_K.gguf` | the model in Q5_K, 40 Euler steps by default, and the 48 kHz codec in F32 | 1.25 GB (1,250,495,200 bytes) | 0.15.0 | `69bda22a917dad8bae66084643f444329b1d4d67e5c28e3069efaf2f0cf407aa` |
| `Irodori-TTS-1.3B-v5-Q4_K.gguf` | the model in Q4_K, 40 Euler steps by default, and the 48 kHz codec in F32 | 1.11 GB (1,114,537,056 bytes) | 0.15.0 | `aa211fe4f6da4f21fedf19099e4b468c06401aedf633d9c382dc88933c45e0f3` |
| `Irodori-TTS-1.3B-v5-Q8_0.gguf.json` | the output of `speech info --json` for the Q8_0 file | 4,588 bytes | | `0616eda2a430e1d6aeca42f4d357c1c29332bf53f646435c1425e5ee18bfdeb7` |
| `Irodori-TTS-1.3B-v5-F16.gguf.json` | the output of `speech info --json` for the F16 file | 4,587 bytes | | `4d8bced34e432ed04e0260af02f92ecf64413ba315091dfe233675695239d3dc` |
| `Irodori-TTS-1.3B-v5-Q6_K.gguf.json` | the output of `speech info --json` for the Q6_K file | 4,588 bytes | | `264e7e325ee9a9413b10487ee6a64ddc69c2f60ada21f06ac8913470048a32b7` |
| `Irodori-TTS-1.3B-v5-Q5_K.gguf.json` | the output of `speech info --json` for the Q5_K file | 4,588 bytes | | `5cd00ebc3cb39539e9bbf80c408109bb22b02f65e9ae5539703b27a3dca8ddcb` |
| `Irodori-TTS-1.3B-v5-Q4_K.gguf.json` | the output of `speech info --json` for the Q4_K file | 4,588 bytes | | `61c93f1946710672bf884ca74c78522e32b4bdfc913813296b9ed5207bf83265` |
| `LICENSE-MIT` | the MIT License of the model and the codec | | | |
| `LICENSE-APACHE-2.0` | the Apache License 2.0 of the codec's base model | | | |

In the Q6_K, Q5_K and Q4_K files the matrices whose rows are not whole blocks of 256 values are Q8_0, and the FFN down
projections of the speaker and prefix encoders, whose rows are not whole blocks of 32 either, are F16.

## Voices

- **A reference WAVE file** of at most 120 s, encoded each time it is added.
- **A voice file**, which `speech voice` writes once from one or more references. It carries the codec's hash
  (`67cb1a241c3b75d7…`), so a voice file made for Irodori-TTS v4.1 works with this model too, and one made here works
  with v4.1.
- **`none`**: the model chooses the voice, or `voice_caption` describes it.

`instructions` describes the way of speaking with any of them.

## Accuracy

Every stage is checked against the official implementation's tensors, dumped on the CPU in float32: the text, caption
and style encoders, the speaker and prefix encoders, each sampling step with each guidance branch, the codec and the
whole synthesis.

| Check | CPU, F32 | Metal, F32 | RTX 2080, Vulkan |
|---|---|---|---|
| Text and captions | 110 dB SNR | 63 dB | 62 dB in F32 and with F16 |
| Each sampling step | 86 dB or more | 30 dB or more | 30 dB or more in F32 |
| Whole synthesis from the official noise | 38 to 102 dB, the official length | 19 to 53 dB, the same length; 3 to 10 dB with strong guidance, the same speech | 13 to 49 dB with F16, the same length; 4 to 22 dB with strong guidance |

On a GPU the audio is the same speech rather than the same waveform, since the GPU's matrix kernels round differently
and strong guidance amplifies the difference over the steps.

Each type, measured by speech-bench on an Apple M5 with Metal, on the 20 sentences of speech-bench's
`prompts/speak-ja-JP.json` spoken with seeds 1 and 2 in a voice file of one reference, and heard by Qwen3-ASR 1.7B: the
CER over the 40 takes. The memory is the peak memory footprint of `speech`. The CER of one type moves by a point or two
from seed to seed, so only a larger difference tells two types apart.

| Type | Size | Memory | CER as heard |
|---|---|---|---|
| F16 | 2.75 GB | 2.71 GiB | 2.24% |
| Q8_0 | 1.66 GB | 1.69 GiB | 2.24% |
| Q6_K | 1.39 GB | 1.44 GiB | 1.66% |
| Q5_K | 1.25 GB | 1.31 GiB | 0.92% |
| Q4_K | 1.11 GB | 1.18 GiB | 1.66% |

## Speed

The 20 sentences of speech-bench's `prompts/speak-ja-JP.json` through `speech worker`, in a voice file, one request at a time, with the Q8_0 file at 40 steps and seeds 1 and 2:

| Device | Time to first audio, p50 | Time to first audio, p90 | RTFx |
|---|---|---|---|
| Apple M5, Metal | 1.22 s | 2.48 s | 2.5 |
| RTX 2080, Vulkan | 1.08 s | 2.13 s | 3.3 |

RTFx is the seconds of audio over the seconds they took, so larger is faster. A paragraph's first audio waits only for
its first sentence.

## Source

Converted by speech.cpp's `reference/irodori-tts-v5/convert.py`, whose environment pins the official runtime at
[Aratako/Irodori-TTS@2cb61fb](https://github.com/Aratako/Irodori-TTS/tree/2cb61fbec0594815809cb59ed01487b1c7157060),
from [Aratako/Irodori-TTS-v5-Small](https://huggingface.co/Aratako/Irodori-TTS-v5-Small) at `c3d7e80b0a139367c55c366b1b66106fed10ba06` and
[Aratako/Semantic-DACVAE-Japanese-32dim](https://huggingface.co/Aratako/Semantic-DACVAE-Japanese-32dim) at
`47376ee24834d7a05a48ebabfe3cde29b3c5e214`, to F32, from which `speech quantize --type <type>` wrote each file. The codec stays F32 in every type.

The v4.1 models are `irodori-tts` in [sakasegawa/Irodori-TTS-v4.1-Small-GGUF](https://huggingface.co/sakasegawa/Irodori-TTS-v4.1-Small-GGUF)
and `irodori-tts-mf`, which samples in 4 MeanFlow steps, in
[sakasegawa/Irodori-TTS-v4.1-Small-MF-GGUF](https://huggingface.co/sakasegawa/Irodori-TTS-v4.1-Small-MF-GGUF).

## License and ethical restrictions

Irodori-TTS v5-Small is Aratako's, released under the MIT License ([LICENSE-MIT](LICENSE-MIT)), with these
ethical restrictions from its model card:

1. **No Impersonation:** Do not use this model to clone or impersonate the voice of any individual (e.g.,
   voice actors, celebrities, public figures) without their explicit consent.
2. **No Misinformation:** Do not use this model to generate deepfakes or synthetic speech intended to
   mislead others or spread misinformation.
3. **Voice Generation Disclaimer:** When generating speech purely from text or captions without using
   reference audio, it is possible that the generated voice may coincidentally resemble that of a real
   person. This is strictly a probabilistic artifact within the latent space. The model was not trained
   with the intent of reproducing specific individuals.
4. **Liability Disclaimer:** The developers assume no liability for any misuse of this model. Users are
   solely responsible for ensuring their use of the generated content complies with applicable laws and
   regulations in their jurisdiction.

Semantic-DACVAE-Japanese-32dim is Aratako's, MIT on its model card. It is fine-tuned from Meta's
[facebook/dacvae-watermarked](https://huggingface.co/facebook/dacvae-watermarked), which is under the Apache
License 2.0 ([LICENSE-APACHE-2.0](LICENSE-APACHE-2.0)). The SAM License that a sentence of that card's text names was
corrected to Apache-2.0 in [facebookresearch/dacvae](https://github.com/facebookresearch/dacvae) on 2025-12-19.
