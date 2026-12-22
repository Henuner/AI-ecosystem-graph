---
license: other
license_name: fish-audio-community-license-1.0
license_link: LICENSE
base_model:
  - fishaudio/drama-3
base_model_relation: quantized
pipeline_tag: text-to-speech
language:
  - af
  - am
  - ar
  - as
  - az
  - be
  - bg
  - bn
  - bo
  - br
  - bs
  - ca
  - cs
  - cy
  - da
  - de
  - el
  - en
  - es
  - et
  - eu
  - fa
  - fi
  - fo
  - fr
  - gl
  - gu
  - he
  - hi
  - hr
  - ht
  - hu
  - hy
  - id
  - is
  - it
  - ja
  - jv
  - ka
  - kk
  - km
  - kn
  - ko
  - la
  - lt
  - lv
  - mi
  - ml
  - mn
  - mr
  - ms
  - my
  - ne
  - nl
  - nn
  - 'no'
  - pa
  - pl
  - ps
  - pt
  - ro
  - ru
  - sa
  - sd
  - si
  - sk
  - sl
  - sn
  - sq
  - sr
  - sv
  - sw
  - ta
  - te
  - th
  - tl
  - tr
  - uk
  - ur
  - vi
  - yi
  - yo
  - zh
tags:
  - gguf
  - ggml
  - speech.cpp
  - drama3
---

# Fish Audio Drama 3 GGUF for speech.cpp

**Built with Fish Audio.**

These files run only in [speech.cpp](https://github.com/nyosegawa/speech.cpp) 0.8.8 or later. Their layout is speech.cpp's
own, so llama.cpp, LM Studio, Ollama and other programs that read GGUF cannot run them. They are not made, sponsored or
endorsed by Fish Audio.

Each file holds Fish Audio's [Drama 3](https://huggingface.co/fishaudio/drama-3), a speech model of 35B parameters with
3B active, and its 44.1 kHz codec, converted to GGUF from the official checkpoint. It speaks a text in any of
83 languages as one speaker or as a scene of up to 16, with cues such as `[laughs]` or `[whispers]` written
in the text, in voices cloned from recordings and their words or in voices the model chooses, and passes the audio as it
makes it.

## Use

Install speech.cpp ([install](https://github.com/nyosegawa/speech.cpp#install)), then:

```sh
# A sentence in a voice of the model's choosing
speech tts drama-3 --voice none -o out.wav "こんにちは、今日はいい天気ですね。"

# Voice files from recordings and their words, put together into a scene of two speakers
speech voice drama-3 woman.wav --transcript "今日はいい天気ですね。" woman.voice.gguf
speech voice drama-3 man.wav --transcript "明日は雨の予報です。" man.voice.gguf
speech voice drama-3 woman.voice.gguf man.voice.gguf --speaker 0 --speaker 1 cast.voice.gguf
speech tts drama-3 --add-voice cast=cast.voice.gguf --voice cast -o scene.wav \
    "<|speaker:0|> 晴れたね。<|speaker:1|> [laughs] 明日は雨だって。"

# A page on which to try it, and OpenAI's speech API
speech serve drama-3 --open
```

`drama-3` is the name speech.cpp gives this model; `speech` fetches the Q4_K file from this repository the first time,
and `drama-3:q8_0` or another type of the table below fetches that type instead. A path to the downloaded file works as
well. The voices, the options, the devices, the worker and the HTTP API are in speech.cpp's documentation:
[Drama 3](https://github.com/nyosegawa/speech.cpp/blob/main/docs/models/drama3.md),
[command line](https://github.com/nyosegawa/speech.cpp/blob/main/docs/cli.md) and
[server](https://github.com/nyosegawa/speech.cpp/blob/main/docs/server.md).

## Files

| File | Contents | Size | speech.cpp from | SHA-256 |
|---|---|---|---|---|
| `Drama-35B-A3B-v3-F16.gguf` | the model in F16 and the 44.1 kHz codec in F16 | 71.61 GB (71,612,483,232 bytes) | 0.8.8 | `99f63d2f1d5c6af1b113518f74bab17fdcbcf306c6c4bed40669f665092d3491` |
| `Drama-35B-A3B-v3-Q8_0.gguf` | the model in Q8_0 and the 44.1 kHz codec in F16 | 38.47 GB (38,465,601,376 bytes) | 0.8.8 | `db0b1f195b4e49183ef5aa84de8af78bb8f873bcdab73ef60931598bc7b95da8` |
| `Drama-35B-A3B-v3-Q6_K.gguf` | the model in Q6_K and the 44.1 kHz codec in F16 | 29.90 GB (29,902,656,896 bytes) | 0.8.8 | `bb232b7ac08cffc5cd5f21a69e37bdbf198351c45433fd57e156992da934f9fe` |
| `Drama-35B-A3B-v3-Q5_K.gguf` | the model in Q5_K and the 44.1 kHz codec in F16 | 25.21 GB (25,206,848,608 bytes) | 0.8.8 | `3a26462bf34e504df5026193563910338be3140e243a516e1b8661e18037c21a` |
| `Drama-35B-A3B-v3-Q4_K.gguf` (the file the name fetches) | the model in Q4_K and the 44.1 kHz codec in F16 | 20.79 GB (20,787,264,352 bytes) | 0.8.8 | `2a57b14c9b208a2ff833ab7305b920ca8f154ad807004a52d96a86a90a55523e` |
| `Drama-35B-A3B-v3-F16.gguf.json` | the output of `speech info --json` for the F16 file | 2,412 bytes | | `7789744cfbc85b6728b8e04018176b2f344eec99e990d34a9d61826e5aacfecd` |
| `Drama-35B-A3B-v3-Q8_0.gguf.json` | the output of `speech info --json` for the Q8_0 file | 2,413 bytes | | `3601b879a129fcfbe48f4e709588986333d8d25359a3d17b8d2e050e43875b44` |
| `Drama-35B-A3B-v3-Q6_K.gguf.json` | the output of `speech info --json` for the Q6_K file | 2,413 bytes | | `ae815531e2ebd418923e77fe33434a2333e2827c1bfc9e005c0478529e63068a` |
| `Drama-35B-A3B-v3-Q5_K.gguf.json` | the output of `speech info --json` for the Q5_K file | 2,413 bytes | | `0b4b783372b838817b302ac6cb6da85aafd96ecff0135413187c5809d7212685` |
| `Drama-35B-A3B-v3-Q4_K.gguf.json` | the output of `speech info --json` for the Q4_K file | 2,413 bytes | | `b26907ededde102e6c99901a0a17331fcf567516228b519fbb2beb075cc0fa75` |
| `LICENSE` | the Fish Audio Community License 1.0, under which these files are distributed | | | |
| `NOTICE` | the attribution the license asks for, and how these files were changed from the official checkpoint | | | |

In every type the codec is F16, and the norms, the biases, the codec's codebooks, the router, the shared expert's gate,
and the Gated DeltaNet's convolution and the projections of its decay and write strength are F32; every other matrix and
embedding takes the file's type. The model needs its whole file in memory: a GPU that holds it computes it all, as an
Apple M5 with 32 GB does with the Q4_K file, and a GPU that does not keeps the experts of as many layers as its free
memory holds while the CPU computes the others, more slowly.

## Voices

- **A voice file**, which `speech voice` writes from recordings with the words each one says (`--transcript`), of one
  speaker or of several (`--speaker`), or from voice files made before. It holds the codec's codes and its hash
  (`2cf2ec268a087bd2…`), so it works with every file of this repository.
- **`none`**: the model chooses each speaker's voice; a cue at the start of a speaker's text, such as
  `[deep, low male voice]`, steers it.
- A WAVE file alone is refused, since the model needs its words.

## Accuracy

Every stage is checked against the official implementation's tensors, on the CPU with the F32 file, on an Apple M5:

| Check | Result |
|---|---|
| Codec encoder and decoder | 96.9 dB SNR or more at every stage; the official codes of a 12.8 s reference |
| Text model, 40 layers from each one's own input | 120.2 dB or more at every stage; the official head's logits at 132.9 dB |
| Audio decoder | 107.7 dB or more in every layer and head |
| Sampler | the official probabilities within 3.2e-6 |
| Tokenizer, prompt, chunks | the official tokens, prompts and chunks of every case |

Each type, measured by speech-bench on 2026-10-16 on an H100 with Vulkan, on the 20 sentences of speech-bench's
`prompts/speak-ja-JP.json` spoken with seeds 1, 2 and 3 in a voice file of one reference of 12.8 s, two takes and their
words, and heard by Qwen3-ASR 1.7B in Q8_0: the CER over the 60 takes, and the GPU's memory the model held. The CER of
one type moves by a point or so from seed to seed, so the types are heard alike. The Q4_K file gives 1.82% on an Apple
M5, 2.38% on an RTX 2080 that computes most experts on the CPU and 1.22% on an RTX 5090; the official implementation,
fish-speech in BF16 with FP8 experts on an H100, gives 2.16% with seed 1 on the same sentences and reference.

| Type | Size | CER as heard, H100 | The GPU's memory, H100 |
|---|---|---|---|
| F16 | 71.61 GB | 1.11% | 69.1 GiB |
| Q8_0 | 38.47 GB | 1.33% | 38.2 GiB |
| Q6_K | 29.90 GB | 1.33% | 30.2 GiB |
| Q5_K | 25.21 GB | 0.94% | 25.8 GiB |
| Q4_K | 20.79 GB | 1.49% | 21.7 GiB |

## Speed

The 20 sentences of speech-bench's `prompts/speak-ja-JP.json` through `speech worker`, in a voice file of one reference,
seeds 1 to 3, one request at a time, on 2026-10-16, with speech.cpp's main branch at 818e324, built on the M5 and the
rented Linux machines and by CI for Windows; the medians of the three seeds. The voice's recordings run once, with the
first request, and every later request starts from them. The RTFx is the seconds of audio over the seconds they took, so
larger is faster. On the same H100, fish-speech gives RTFx 1.88 with 44.2 GiB of its memory, and its first audio after
2.10 s, since it returns each sentence whole; SGLang Omni, the server of Fish Audio's own measurements, gives RTFx 6.9
with CUDA and its first audio after 0.12 s, with 63 GiB of the GPU's memory taken at its start.

| Device | Type | Experts on the CPU | Median first audio | p90 first audio | RTFx | Memory or VRAM |
|---|---|---|---|---|---|---|
| Apple M5 (32 GB), Metal | Q4_K | none | 0.28 s | 0.32 s | 1.14 | 19.6 GiB |
| RTX 2080 (8 GB), Vulkan, i9-9900K | Q4_K | 35 of 40 layers | 0.58 s | 0.76 s | 0.57 | 6.9 GiB |
| RTX 5090 (32 GB), Vulkan | Q4_K | none | 0.14 s | 0.16 s | 2.59 | 21.6 GiB |
| H100 (80 GB), Vulkan | Q4_K | none | 0.12 s | 0.14 s | 2.60 | 21.7 GiB |
| H100 (80 GB), Vulkan | Q8_0 | none | 0.13 s | 0.14 s | 2.48 | 38.2 GiB |
| H100 (80 GB), Vulkan | F16 | none | 0.16 s | 0.21 s | 1.91 | 69.1 GiB |

## Source

Converted by speech.cpp's `reference/drama3/convert.py`, whose environment pins the official code at
[fishaudio/fish-speech@5415669](https://github.com/fishaudio/fish-speech/tree/541566932abbaebcb0a40e562a1f846738383f38), from
[fishaudio/drama-3](https://huggingface.co/fishaudio/drama-3) at `e0a9218aa48888270f06ef1ed9ea67622c0e17d2`, to F32, from which
`speech quantize --type <type>` wrote each file. The experts, released in FP8 with a scale for each block of 128 x 128,
are multiplied out to F32 first; [NOTICE](NOTICE) lists every change.

## License

Drama 3 and its codec are Fish Audio's (39 AI, Inc.), under the Fish Audio Community License 1.0 ([LICENSE](LICENSE)),
and these files, converted and quantized from them, are distributed under it with the attribution in [NOTICE](NOTICE).
In short, and the license itself governs:

- Research and non-commercial use is free, and commercial use is allowed while the annual revenue of you and your
  affiliates is under USD 500,000.
- A hosted service through which others generate speech or clone voices from text or samples they supply needs a
  separate license from Fish Audio, whatever your revenue.
- Among the license's other restrictions, the model and its outputs may not imitate an identifiable person's voice
  without their consent, impersonate anyone to deceive, defraud or harass, or train or improve another speech or
  generative model.
- Anyone who distributes these files passes on the license and the NOTICE, and shows "Built with Fish Audio".
