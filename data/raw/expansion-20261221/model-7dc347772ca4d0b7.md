---
license: mit
base_model:
  - dena-ai/Irodori-TTS-v5-Small-PDD-4step
  - dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder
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

# Irodori-TTS-v5-Small-PDD-4step GGUF for speech.cpp

These files run only in [speech.cpp](https://github.com/nyosegawa/speech.cpp) 0.19.0 or later. Their layout is speech.cpp's own, so llama.cpp, LM Studio, Ollama and other programs that read GGUF cannot run them.

Each file holds DeNA's [Irodori-TTS-v5-Small-PDD-4step](https://huggingface.co/dena-ai/Irodori-TTS-v5-Small-PDD-4step), Aratako's
[Irodori-TTS](https://github.com/Aratako/Irodori-TTS) v5-Small distilled with Parallel Decoding Distillation into 4
sampling steps, with its codec, Semantic-DACVAE-Japanese-32dim, and DeNA's two decoders distilled from the codec's. It
speaks Japanese in 4 steps with the guidance learned into the model and reads as accurately as v5-Small; it is the one to take. Like v5-Small, it speaks in the voice
of a reference recording, in a voice described in words, or in a voice the model chooses; tags written in the text
direct how each part is spoken, a description in words gives the way of speaking, a paragraph of up to a minute is one
request, and a request can continue a recording in its voice.

## Use

Install speech.cpp ([install](https://github.com/nyosegawa/speech.cpp#install)), then:

```sh
# A voice described in words, decoded by the faster of the distilled decoders
speech tts irodori-tts-v5-pdd4 --voice none --voice-caption "明るく元気な若い女性" --codec-decoder w384-48k -o out.wav \
    "[cheerful, animated]おはようございます！今日も一日、よろしくお願いします。"

# A voice file from a reference recording, then a sentence in that voice
speech voice irodori-tts-v5-pdd4 me.wav me.voice.gguf
speech tts irodori-tts-v5-pdd4 --add-voice me=me.voice.gguf --voice me --instructions "落ち着いた話し方" -o next.wav "まずは天気から見ていきましょう。"

# A page on which to try it, and OpenAI's speech API
speech serve irodori-tts-v5-pdd4 --open
```

`irodori-tts-v5-pdd4` is the name speech.cpp gives this model; `speech` fetches the Q8_0 file from this repository the first time, and `irodori-tts-v5-pdd4:f16` or another type of the table below fetches that type instead. A path to the
downloaded file works as well. The tags, the voices, the options, the worker and the HTTP API are in speech.cpp's documentation:
[Irodori-TTS](https://github.com/nyosegawa/speech.cpp/blob/main/docs/models/irodori-tts.md#irodori-tts-v5), [command line](https://github.com/nyosegawa/speech.cpp/blob/main/docs/cli.md) and [server](https://github.com/nyosegawa/speech.cpp/blob/main/docs/server.md).

## Files

| File | Contents | Size | speech.cpp from | SHA-256 |
|---|---|---|---|---|
| `Irodori-TTS-1.3B-PDD-4step-v5-Q8_0.gguf` (the file the name fetches) | the model in Q8_0, 4 steps, the 48 kHz codec and its two distilled decoders in F32 | 1.76 GB (1,759,757,216 bytes) | 0.19.0 | `33b87bec3b9bcc7d777b7ecdaebd2b987584883098e119949f9aaf40cb3ad25d` |
| `Irodori-TTS-1.3B-PDD-4step-v5-F16.gguf` | the model in F16, 4 steps, the 48 kHz codec and its two distilled decoders in F32 | 2.85 GB (2,849,323,584 bytes) | 0.19.0 | `bc472289b8f8222ed54980c2b4852696bf4addb71b70df8f77adfabf707f0b8a` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q6_K.gguf` | the model in Q6_K, 4 steps, the 48 kHz codec and its two distilled decoders in F32 | 1.50 GB (1,496,309,344 bytes) | 0.19.0 | `a5b950134805be4752911970ce8ae6a786783456181cea3bf28bcbf1db3e77dc` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q5_K.gguf` | the model in Q5_K, 4 steps, the 48 kHz codec and its two distilled decoders in F32 | 1.35 GB (1,351,836,704 bytes) | 0.19.0 | `471d753d9e657c7c18b84cf1d1660baf68b4e885e15998788554bfc55f8dc137` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q4_K.gguf` | the model in Q4_K, 4 steps, the 48 kHz codec and its two distilled decoders in F32 | 1.22 GB (1,215,863,200 bytes) | 0.19.0 | `dbd1248acc1fc572f4e1a7bfb4fe420e442d92b5580d2a4829a7555204791abf` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q8_0.gguf.json` | the output of `speech info --json` for the Q8_0 file | 2,245 bytes | | `5c0d9a9b2567cfdf98e1c3a079fa9c884f7a38e13993592230874f44b5d85fda` |
| `Irodori-TTS-1.3B-PDD-4step-v5-F16.gguf.json` | the output of `speech info --json` for the F16 file | 2,244 bytes | | `f93aed7d1e62044b5371d8a3a72edc755457b5e94258b75bb888b93a2fa9a9db` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q6_K.gguf.json` | the output of `speech info --json` for the Q6_K file | 2,245 bytes | | `224b8c07f7f623b302d6930780c02b3a1d868328f3c09a917baa9b446dcab11d` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q5_K.gguf.json` | the output of `speech info --json` for the Q5_K file | 2,245 bytes | | `7a41f997f0d0e91447b530423f96a28c6771e5474f169a09e0b472125e491b73` |
| `Irodori-TTS-1.3B-PDD-4step-v5-Q4_K.gguf.json` | the output of `speech info --json` for the Q4_K file | 2,245 bytes | | `71105f8a053a6c2031fef387960da99a42fc4f213dd1e3255c76a1494a53e436` |
| `LICENSE-MIT` | the MIT License of the model, the codec and the distilled decoders | | | |
| `LICENSE-APACHE-2.0` | the Apache License 2.0 of the codec's base model | | | |

In the Q6_K, Q5_K and Q4_K files the matrices whose rows are not whole blocks of 256 values are Q8_0, and the FFN down
projections of the speaker and prefix encoders, whose rows are not whole blocks of 32 either, are F16.

## Decoders

Each file holds the codec's own decoder and the two that DeNA distilled from it in
[dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder),
which turn the same latent into 48 kHz audio with fewer channels. The decoder takes most of a synthesis's time on a GPU,
so a faster one raises the RTFx most. The request option `codec_decoder` (`--codec-decoder` on the command line)
chooses one; the default is the codec's own, `original`. With the Q8_0 file, on the 20 sentences below with seeds 1 and 2
on an Apple M5 with Metal:

| `codec_decoder` | Channels | Time to first audio, p50 | Time to first audio, p90 | RTFx | CER as heard |
|---|---|---|---|---|---|
| `original` (the default) | 1536 | 0.122 s | 0.225 s | 8.9 | 1.33% |
| `w768-48k` | 768 | 0.090 s | 0.191 s | 16 | 1.16% |
| `w384-48k` | 384 | 0.083 s | 0.185 s | 22 | 1.99% |

The same 40 latents of v5-Small at 40 steps (these sentences in a reference's voice and in the voice none), decoded by
each decoder in DeNA's official PyTorch code, are rated 2.607, 2.610 and 2.569 by UTMOS22 strong: `w768-48k` sounds as
the codec's own does, and `w384-48k` slightly less natural.

## Voices

- **A reference WAVE file** of at most 120 s, encoded each time it is added.
- **A voice file**, which `speech voice` writes once from one or more references. It carries the codec's hash
  (`67cb1a241c3b75d7…`), so a voice file made for Irodori-TTS v4.1, v5-Small or v5-Small-MF works with this model too,
  and one made here works with them, with every decoder.
- **`none`**: the model chooses the voice, or `voice_caption` describes it in words, such as 「落ち着いた低い声の中年男性」.

`instructions` describes the way of speaking with any of them.

## Accuracy

Every stage is checked against the official implementation's tensors, dumped on the CPU in float32 from the model
card's code: the text and caption encoders, the speaker and prefix encoders, each sampling step, the codec with each
decoder and the whole synthesis.

| Check | CPU, F32 | Metal, F32 | RTX 2080, Vulkan |
|---|---|---|---|
| Text and captions | 109 dB SNR or more | 61 dB or more | 61 dB or more in F32 |
| Speaker and prefix encoders | 91 dB or more | 31 dB or more | 32 dB or more |
| Each sampling step | 94 dB or more | 43 dB or more | 51 dB or more |
| Whole synthesis from the official noise | 58 to 96 dB, the official length | 7.8 to 47 dB, the same length | 22 to 35 dB, the same length |
| The codec and each distilled decoder | 114 to 119 dB | 59 to 62 dB | 59 to 63 dB |

On a GPU the audio is the same speech rather than the same waveform, since the GPU's matrix kernels round differently.

Each type, measured by speech-bench on an Apple M5 with Metal, on the 20 sentences of speech-bench's
`prompts/speak-ja-JP.json` spoken with seed 1 in a voice file of one reference, and heard by Qwen3-ASR 1.7B. The memory
is the peak memory footprint of `speech`. The CER of one type moves by a point or two from seed to seed, so only a
larger difference tells two types apart.

| Type | Size | Memory | CER as heard |
|---|---|---|---|
| F16 | 2.85 GB | 2.80 GiB | 2.16% |
| Q8_0 | 1.76 GB | 1.78 GiB | 1.16% |
| Q6_K | 1.50 GB | 1.53 GiB | 1.99% |
| Q5_K | 1.35 GB | 1.40 GiB | 1.00% |
| Q4_K | 1.22 GB | 1.27 GiB | 1.33% |

## Speed

The 20 sentences of speech-bench's `prompts/speak-ja-JP.json` through `speech worker`, in a voice file, one request at a time, with the Q8_0 file and the codec's own decoder, seeds 1 and 2:

| Device | Time to first audio, p50 | Time to first audio, p90 | RTFx |
|---|---|---|---|
| Apple M5, Metal | 0.122 s | 0.225 s | 8.9 |
| RTX 2080, Vulkan | 0.120 s | 0.187 s | 15 |

RTFx is the seconds of audio over the seconds they took, so larger is faster. A paragraph's first audio waits only for
its first sentence.

## Source

Converted by speech.cpp's `reference/irodori-tts-v5/convert.py small-pdd4`, whose environment pins the official runtime at
[Aratako/Irodori-TTS@2cb61fb](https://github.com/Aratako/Irodori-TTS/tree/2cb61fbec0594815809cb59ed01487b1c7157060)
and runs the sampler of the model card's code, from [dena-ai/Irodori-TTS-v5-Small-PDD-4step](https://huggingface.co/dena-ai/Irodori-TTS-v5-Small-PDD-4step) at `a18e2a2f21398e3b870af86110804d551a6d216c`,
[Aratako/Semantic-DACVAE-Japanese-32dim](https://huggingface.co/Aratako/Semantic-DACVAE-Japanese-32dim) at
`47376ee24834d7a05a48ebabfe3cde29b3c5e214` and
[dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder)
at `6f0939ff6f9b87319d0d813390e1b08f8cdf64b1` (its 48 kHz decoders), to F32, from which `speech quantize --type <type>`
wrote each file. The codec and the decoders stay F32 in every type.

The 2-step distillation is in [sakasegawa/Irodori-TTS-v5-Small-PDD-2step-GGUF](https://huggingface.co/sakasegawa/Irodori-TTS-v5-Small-PDD-2step-GGUF),
and the model both were distilled from, which samples in 40 steps with the guidance's settings, in
[sakasegawa/Irodori-TTS-v5-Small-GGUF](https://huggingface.co/sakasegawa/Irodori-TTS-v5-Small-GGUF).

## License and ethical restrictions

Irodori-TTS-v5-Small-PDD-4step is DeNA's distillation of Aratako's Irodori-TTS v5-Small, and the distilled decoders
are DeNA's distillation of Aratako's codec decoder, all released under the MIT License ([LICENSE-MIT](LICENSE-MIT)).
DeNA's cards ask not to use them in ways that violate laws or the rights of others, and carry on the ethical
restrictions of the original model's card:

1. **No Impersonation:** Do not use this model to clone or impersonate the voice of any individual (e.g., voice actors,
   celebrities, public figures) without their explicit consent.
2. **No Misinformation:** Do not use this model to generate deepfakes or synthetic speech intended to mislead others or
   spread misinformation.
3. **Voice Generation Disclaimer:** When generating speech without using reference audio, it is possible that the
   generated voice may coincidentally resemble that of a real person. This is strictly a probabilistic artifact within
   the latent space. The model was not trained with the intent of reproducing specific individuals.
4. **Liability Disclaimer:** The developers assume no liability for any misuse of this model. Users are solely
   responsible for ensuring their use of the generated content complies with applicable laws and regulations in their
   jurisdiction.

Semantic-DACVAE-Japanese-32dim is Aratako's, MIT on its model card. It is fine-tuned from Meta's
[facebook/dacvae-watermarked](https://huggingface.co/facebook/dacvae-watermarked), which is under the Apache
License 2.0 ([LICENSE-APACHE-2.0](LICENSE-APACHE-2.0)). The SAM License that a sentence of that card's text names was
corrected to Apache-2.0 in [facebookresearch/dacvae](https://github.com/facebookresearch/dacvae) on 2025-12-19.
