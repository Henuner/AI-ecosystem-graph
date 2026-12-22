---
license: apache-2.0
base_model: CohereLabs/cohere-transcribe-2.0-nano
base_model_relation: quantized
library_name: transcribe.cpp
pipeline_tag: automatic-speech-recognition
language:
  - en
  - fr
  - de
  - it
  - es
  - pt
  - el
  - nl
  - pl
  - zh
  - ja
  - ko
  - vi
  - ar
tags:
  - gguf
  - transcribe.cpp
  - asr
  - speech-to-text
  - cohere
  - conformer
  - encoder-decoder
  - multilingual
  - word-timestamps
transcribe_cpp:
  schema_version: 2
  wer_librispeech_test_clean:
    bf16: 1.6
    f16: 1.6
    q8_0: 1.59
    q6_k: 1.59
    q5_k_m: 1.59
    q4_k_m: 1.59
  wer_fleurs_en:
    q8_0: 4.05
  wer_fleurs_fr:
    q8_0: 4.86
  wer_fleurs_de:
    q8_0: 4.4
  wer_fleurs_it:
    q8_0: 2.25
  wer_fleurs_es:
    q8_0: 3.31
  wer_fleurs_pt:
    q8_0: 4.16
  wer_fleurs_el:
    q8_0: 8.07
  wer_fleurs_nl:
    q8_0: 5.38
  wer_fleurs_pl:
    q8_0: 6.34
  cer_fleurs_zh:
    q8_0: 10.04
  cer_fleurs_ja:
    q8_0: 4.57
  cer_fleurs_ko:
    q8_0: 4.77
  wer_fleurs_vi:
    q8_0: 6.71
  wer_fleurs_ar:
    q8_0: 10.42
  rtf_ryzen_4750u:
    cpu: 18.93
    vulkan: 31.34
  streaming: false
  translate: false
  lang_detect: true
  timestamps: word
---

# cohere-transcribe-2.0-nano: transcribe.cpp GGUF

GGUF conversions of [CohereLabs/cohere-transcribe-2.0-nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) for use
with [transcribe.cpp](https://github.com/handy-computer/transcribe.cpp).

Ported from upstream commit
[f99c597](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/commit/f99c597),
pinned 2026-12-07.
Validated against the Transformers reference at transcribe.cpp commit
[4a4e08f9](https://github.com/handy-computer/transcribe.cpp/tree/4a4e08f9)
on 2026-12-07.

Offline multilingual speech-to-text in 14 languages (English, French,
German, Italian, Spanish, Portuguese, Greek, Dutch, Polish, Chinese,
Japanese, Korean, Vietnamese, Arabic), with word timestamps at 10 ms and a
verbatim or clean transcript style. The small member of Cohere Transcribe
2: a FastConformer-style encoder (24 layers, 768 wide) with a 4-layer GQA
Transformer decoder; a CTC head and a word boundary head on intermediate
encoder layers time the words. Takes a 16 kHz mono WAV; long audio is
chunked internally. Decoding is autoregressive.


## Downloads

| Quantization | Download | Size | WER (LibriSpeech test-clean) |
| --- | --- | ---: | ---: |
| BF16 | [cohere-transcribe-2.0-nano-BF16.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-BF16.gguf) | 942 MB | 1.60% |
| F16 | [cohere-transcribe-2.0-nano-F16.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-F16.gguf) | 942 MB | 1.60% |
| Q8_0 | [cohere-transcribe-2.0-nano-Q8_0.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-Q8_0.gguf) | 528 MB | 1.59% |
| Q6_K | [cohere-transcribe-2.0-nano-Q6_K.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-Q6_K.gguf) | 421 MB | 1.59% |
| Q5_K_M | [cohere-transcribe-2.0-nano-Q5_K_M.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-Q5_K_M.gguf) | 386 MB | 1.59% |
| Q4_K_M | [cohere-transcribe-2.0-nano-Q4_K_M.gguf](https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf/resolve/main/cohere-transcribe-2.0-nano-Q4_K_M.gguf) | 335 MB | 1.59% |

WER on the full LibriSpeech test-clean split (2,620 utterances), batch size 8, timestamps none, language hint `en`, decoded on cuda. Measured at transcribe.cpp `4a4e08f9`.

Greedy decoding, no external LM, verbatim style, explicit language prompt;
LibriSpeech scored with the Whisper EnglishTextNormalizer. These rows ran on
CUDA, where BF16 weights run natively. The reference-dtype gate compares the
BF16 row with the Transformers reference on the same 2,620 utterances (1.60%
in BF16 and in fp32 compute). On the CPU parity path (BF16 promoted to F32,
batch 1) the port's hypotheses equal the fp32 reference's on all 2,620; CUDA
BF16 differs from them on 7. Every quant is within 0.03 pp of BF16. FLEURS
Q8_0 is within 0.13 pp of our fp32 reference run in every language (full
test split, 9,911 utterances). Its 14-language mean, 5.67%, sits above the
4.53% FLEURS average on Cohere's datasheet (pre external validation,
unpublished normalization; Arabic diacritics alone account for about 0.4 pp
of our mean). Cohere publishes no LibriSpeech test-clean figure.


## Usage

Build transcribe.cpp from source:

```bash
git clone git@github.com:handy-computer/transcribe.cpp.git
cd transcribe.cpp
cmake -B build && cmake --build build
```

Run on a 16 kHz mono WAV (`-l` is one of the 14 language codes; omit it for
auto mode, which does not report the detected language):

```bash
build/bin/transcribe-cli \
  -m cohere-transcribe-2.0-nano-Q8_0.gguf \
  -l en --timestamps word \
  input.wav
```

`--style clean` removes fillers, repetitions and false starts (the default,
`verbatim`, keeps them). Audio longer than 35 s is split internally at
low-energy points and stitched, so there is no length limit.

If your audio isn't already 16 kHz mono WAV, convert it first:

```bash
ffmpeg -i input.mp3 -ar 16000 -ac 1 output.wav
```

### Known issues

- Under auto language, Chinese and Japanese word timestamps are per word
  instead of per token. This is an upstream bug that the port reproduces
  (Cohere: fixed for the public release). Pass `-l zh` / `-l ja`.
- On Metal and Vulkan the BF16/F16 files run natively in BF16 (Metal's
  matmuls also use f16 tiles), so word times can differ slightly from the
  CPU, which is the validated parity regime.
- Word times are more quantization-sensitive than text: prefer Q8_0 or
  better for timing-critical work.

See the [transcribe.cpp model page](https://github.com/handy-computer/transcribe.cpp/blob/main/docs/models/cohere-transcribe-2.0-nano.md)
for performance numbers, numerical validation, and reproduction steps.

## License

Inherited from the base model: **Apache-2.0**. See the
[upstream model card](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) for full terms.

---

## Original Model Card

> The section below is reproduced from
> [CohereLabs/cohere-transcribe-2.0-nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) at commit
> `f99c597` for offline reference. The upstream card is the
> authoritative source.

# Cohere Transcribe 2 Nano

Cohere Transcribe 2 Nano is an open-weight 450M-parameter speech recognition (ASR) model for 14 languages. It adds word-level timestamps, detects the spoken language, and can produce either verbatim (as spoken) or clean transcripts. It is also a forced aligner.

It is the smaller sibling of [Cohere Transcribe 2](https://huggingface.co/CohereLabs/cohere-transcribe-2.0), with the same features, and it outperforms the previous release, [`cohere-transcribe-03-2026`](https://huggingface.co/CohereLabs/cohere-transcribe-03-2026), on average across all 14 languages with a quarter of its parameters.

Developed by: [Cohere](https://cohere.com) and [Cohere Labs](https://cohere.com/research).

<style>
    @scope {
        th, td {
            text-align: left;
            padding: 0.375rem 0.625rem;
            letter-spacing: 0;
            vertical-align: top;
            line-height: 133.3333%;
            border: 1px solid #e0e0e0;
        }
        ul {
            list-style-type: disc;
            margin: 0;
            padding-left: 1em;

            li {
                margin: 0.25rem 0 0;
                line-height: 133.3333%;
            }
        }
    }
</style>
<table>
    <tbody>
        <tr>
            <th>Name</th>
            <td><strong>cohere-transcribe-2.0-nano</strong></td>
        </tr>
        <tr>
            <th>Architecture</th>
            <td>Conformer-based encoder-decoder</td>
        </tr>
        <tr>
            <th>Input</th>
            <td>audio waveform → log-Mel spectrogram. Files and URLs are resampled to 16 kHz when loaded, and multi-channel audio is averaged to mono.</td>
        </tr>
        <tr>
            <th>Output</th>
            <td>transcribed text, with optional word-level timestamps</td>
        </tr>
        <tr>
            <th>Model size</th>
            <td>450M</td>
        </tr>
        <tr>
            <th>Model</th>
            <td>a FastConformer encoder (with rotary position embeddings, QK normalization, SwiGLU and RMSNorm) extracts acoustic representations, and a lightweight Transformer decoder with grouped-query attention generates the tokens. Two small heads on the encoder time the words.</td>
        </tr>
        <tr>
            <th>Training objective</th>
            <td>supervised cross-entropy on output tokens, trained from scratch; Bayes-risk CTC and binary cross-entropy for the two timestamp heads</td>
        </tr>
        <tr>
            <th>Languages</th>
            <td>
                Trained on 14 languages:
                <ul>
                    <li><strong>European:</strong> English, French, German, Italian, Spanish, Portuguese, Greek, Dutch, Polish</li>
                    <li><strong>APAC:</strong> Chinese (Mandarin), Japanese, Korean, Vietnamese</li>
                    <li><strong>MENA:</strong> Arabic</li>
                </ul>
            </td>
        </tr>
        <tr>
            <th>Language detection</th>
            <td>automatic, or set the language</td>
        </tr>
        <tr>
            <th>Transcript modes</th>
            <td>verbatim (keeps fillers and repetitions) or clean</td>
        </tr>
        <tr>
            <th>License</th>
            <td>Apache 2.0</td>
        </tr>
    </tbody>
</table>

✨**Try Cohere Transcribe 2 and Cohere Transcribe 2 Nano in the** [**demo**](https://huggingface.co/spaces/CohereLabs/cohere-transcribe-2.0)✨

## Usage

Cohere Transcribe 2 Nano is supported natively in `transformers`, the simplest way to run the model offline. For online serving or high-throughput batched offline inference, see [Serving and high-throughput inference](#serving-and-high-throughput-inference) below.

```bash
pip install "transformers[torch,audio] @ git+https://github.com/huggingface/transformers"
```

The model's code is on the main branch of `transformers` and will be in its next release.

### Quick Start

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")

audio = "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/fleurs_en_us_test_0346.wav"
inputs = processor.apply_transcription_request(audio, language="en").to(model.device, dtype=model.dtype)
outputs = model.generate(**inputs)
print(processor.decode(outputs, skip_special_tokens=True, audio_chunk_index=inputs["audio_chunk_index"])[0])
# Their thermal behavior is not as steady as large caves on Earth that often maintain a fairly constant temperature, but is consistent with these being deep holes in the ground, said Glenn Cushing of the United States Geological Survey Astrogeology Team and of Northern Arizona University located in Flagstaff, Arizona.
```

The audio can be a path, a URL or a 16 kHz mono array, or a list of them. Audio longer than 35 s is split automatically at quiet points and rejoined via `audio_chunk_index`. `language` is one of the 14 language codes (`ar`, `de`, `el`, `en`, `es`, `fr`, `it`, `ja`, `ko`, `nl`, `pl`, `pt`, `vi`, `zh`), or `None` to let the model detect it. Decoding is greedy unless you pass `num_beams` to `generate`.

<details>
<summary><b>Word timestamps</b></summary>

The model times the words at a 10 ms resolution, from the same encoder pass it transcribes with. Pass `return_alignment_logits=True` to `generate`, then align the transcripts with `align_word_timestamps`:

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")

audio = "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/fleurs_en_us_test_0346.wav"
inputs = processor.apply_transcription_request(audio, language="en").to(model.device, dtype=model.dtype)
outputs = model.generate(**inputs, return_alignment_logits=True)
transcripts = processor.decode(outputs.sequences, skip_special_tokens=True)
timestamps = processor.align_word_timestamps(
    transcripts,
    outputs.alignment_logits,
    inputs["attention_mask"],
    language="en",
    audio_chunk_index=inputs["audio_chunk_index"],
)
for word in timestamps[0]["chunks"][:4]:
    print(word)
# {'text': 'Their', 'timestamp': (0.98, 1.14)}
# {'text': 'thermal', 'timestamp': (1.14, 1.58)}
# {'text': 'behavior', 'timestamp': (1.58, 2.27)}
# {'text': 'is', 'timestamp': (2.76, 2.92)}
```

Times are in seconds. With `return_word_timestamp_logits=True` instead, you get timestamps at an 80 ms resolution, as the vLLM integration serves them. Chinese and Japanese are timed token by token, and the other languages word by word. Word timestamps need greedy or sampled decoding with one sequence per input.

</details>

<details>
<summary><b>Forced alignment</b></summary>

To time a transcript you already have, run the encoder without decoding:

```python
import torch
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")

audio = "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/bcn_weather.mp3"
inputs = processor.apply_transcription_request(audio, language="en").to(model.device, dtype=model.dtype)
with torch.inference_mode():
    encoder_outputs = model.model.encoder(
        inputs["input_features"], attention_mask=inputs["attention_mask"], output_hidden_states=True
    )
    alignment_logits = model.get_alignment_logits(encoder_outputs, inputs["input_features"], inputs["attention_mask"])

text = "Yesterday it was, uh, 35 degrees in Barcelona, but today the temperature will go go down to minus, uh, 20 degrees."
timestamps = processor.align_word_timestamps(
    text,
    alignment_logits,
    inputs["attention_mask"],
    language="en",
    audio_chunk_index=inputs["audio_chunk_index"],
)
for word in timestamps["chunks"][:4]:
    print(word)
# {'text': 'Yesterday', 'timestamp': (0.93, 1.52)}
# {'text': 'it', 'timestamp': (1.52, 1.63)}
# {'text': 'was,', 'timestamp': (1.63, 1.99)}
# {'text': 'uh,', 'timestamp': (1.99, 2.17)}
```

The audio can be of any length, and the transcript should cover all of its speech. Words that can't be aligned, such as the end of a transcript that runs past the audio, are left out of `chunks` and listed in `unaligned_words` (with `alignment_error` explaining why). Use `model.get_word_timestamp_logits(encoder_outputs)` instead for 80 ms CTC-only alignment.

</details>

<details>
<summary><b>Language detection and batches</b></summary>

Pass a list of audio to transcribe a batch. With `language=None`, the model detects the language of each clip without outputting a language label. On clips of 4 s or longer, auto mode matches passing the language explicitly and can help on code-switched or dialectal speech; on clips under 4 s, pass the language when you know it. `language` also takes a list with one code (or `None`) per audio.

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")

audio = [
    "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/bcn_weather.mp3",
    "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/fleur_es_sample.wav",
]
inputs = processor.apply_transcription_request(audio, language=None).to(model.device, dtype=model.dtype)
outputs = model.generate(**inputs)
for text in processor.decode(outputs, skip_special_tokens=True):
    print(text)
# Yesterday it was, uh, 35 degrees in Barcelona, but today the temperature will go go down to minus, uh, 20 degrees.
# Esto parece tener sentido, ya que en la Tierra no se percibe su movimiento, ¿cierto?
```

</details>

<details>
<summary><b>Verbatim and clean transcripts</b></summary>

`transcript_mode="verbatim"`, the default, keeps fillers such as "uh" and repeated words. `transcript_mode="clean"` leaves them out, which suits dictation.

```python
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor

model_id = "CohereLabs/cohere-transcribe-2.0-nano"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForSpeechSeq2Seq.from_pretrained(model_id, device_map="auto")

audio = "https://huggingface.co/datasets/hf-internal-testing/dummy-audio-samples/resolve/main/bcn_weather.mp3"
for transcript_mode in ("verbatim", "clean"):
    inputs = processor.apply_transcription_request(audio, language="en", transcript_mode=transcript_mode)
    outputs = model.generate(**inputs.to(model.device, dtype=model.dtype))
    print(f"{transcript_mode}: {processor.decode(outputs, skip_special_tokens=True)[0]}")
# verbatim: Yesterday it was, uh, 35 degrees in Barcelona, but today the temperature will go go down to minus, uh, 20 degrees.
# clean: Yesterday it was 35 degrees in Barcelona, but today the temperature will go down to minus 20 degrees.
```

</details>

The [`transformers` documentation](https://huggingface.co/docs/transformers/main/en/model_doc/cohere_asr_v2) covers the rest, including `torch.compile` and fine-tuning.

### Serving and high-throughput inference

<details>
<summary><b>Online serving with vLLM</b></summary>

To serve Cohere Transcribe 2 Nano behind an OpenAI-compatible `/v1/audio/transcriptions` API, use the [`CohereLabs/cohere-transcribe-2.0-nano-vllm`](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano-vllm) repository. It holds the same weights in vLLM's layout, along with the Docker image, tuned server flags, and `curl` examples. On one H100, vLLM reaches 8,120 RTFx on long audio, or 6,115 RTFx with 80 ms word timestamps.

</details>

<details>
<summary><b>High-throughput offline batch inference with fast-gpu-asr</b></summary>

For batched offline transcription on NVIDIA GPUs, [`fast-gpu-asr`](https://github.com/SoundsGoodAI/fast-gpu-asr/pull/2) runs Cohere Transcribe 2 Nano with continuous batching, FP8 encoder GEMMs (using `fp8_scales.safetensors` from this repository), and CUDA graphs with a custom decode-attention kernel.

</details>

## Results

At release, Cohere Transcribe 2 is the most accurate open model on the [Open ASR Leaderboard](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard), third overall behind two commercial APIs, and it leads the [Far-field ASR Leaderboard](https://huggingface.co/spaces/treble-technologies/ffasr). Cohere Transcribe 2 Nano outperforms the previous release, Cohere Transcribe (03-2026), on average across all 14 languages with a quarter of the parameters. On the [FA-Bench leaderboard by Olewave](https://www.olewave.com/en/leaderboard/fa-bench), the two models take the top two places in forced alignment and in timing their own transcripts, and on the [Nyra Speech Timing Benchmark](https://github.com/nyrahealth/nyra_speech_timing_benchmark) they time their own transcripts more accurately than every other ASR system. In pairwise human preference evaluations on English audio, raters preferred Cohere Transcribe 2 to Cohere Transcribe (03-2026) in 70.8% of comparisons.

![Benchmark summary](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/resolve/f99c597/assets/summary.png)

_Summary comparison of Cohere Transcribe 2 and Cohere Transcribe 2 Nano against open-weight and commercial systems across English, multilingual, long-form, far-field, and word-timestamp benchmarks._

| | Cohere Transcribe 2 | Cohere Transcribe 2 Nano | Cohere Transcribe (03-2026) |
| --- | ---: | ---: | ---: |
| **English, WER (%)** | | | |
| Open ASR Leaderboard, all 9 sets | 4.97 | 5.77 | 6.72 |
| Open ASR Leaderboard, 7 public sets | 4.39 | 5.22 | 6.26 |
| Far-field ASR Leaderboard | 8.13 | 12.95 | 15.03 |
| Long-form, 6 sets | 7.77 | 8.20 | 14.07 |
| CHiME-6, far-field conversations | 13.26 | 14.92 | 16.02 |
| EdAcc, accented English | 11.99 | 12.84 | 14.28 |
| Voices in the Wild (VITW), 8 conditions | 4.86 | 5.57 | 7.42 |
| **Multilingual, WER (%)** | | | |
| FLEURS, 14 languages (CER for zh, ja, ko) | 2.99 | 4.51 | 5.33 |
| Open Universal Arabic ASR Leaderboard | 19.96 | 22.29 | 29.19* |
| SwitchLingua code-switching, 8 languages with English | 7.05 | 14.91 | 17.31 |
| **Non-speech & disfluencies** | | | |
| HushBench, clips with any output (%) | 0.00 | 0.61 | 48.71 |
| Nyra Verbatim Speech, English disfluency F1 (%) | 84.65 | 84.42 | 73.69 |
| **Word timestamps, F1 (%)** | | | |
| FA-Bench leaderboard, forced alignment (20 ms) | 71.0 | 71.4 | n/a |
| FA-Bench leaderboard, timing its own transcripts (20 ms) | 68.3 | 68.5 | n/a |
| Nyra Speech Timing Benchmark, forced alignment (50 ms) | 83.1 | 83.4 | n/a |
| Nyra Speech Timing Benchmark, timing its own transcripts (50 ms) | 80.4 | 80.1 | n/a |
| **Throughput, RTFx** | | | |
| vLLM on one H100, long audio | 4,310 | 8,120 | 2,735 |
| vLLM on one H100, long audio with word timestamps | 3,969 | 6,115 | n/a |

_Lower is better for error rates and HushBench, higher for F1 and RTFx. Leaderboard rows are the leaderboards' published results (except `*`, our own run with the leaderboard's normalizer), and the rest are our own runs. In those, our models detect the language and run in verbatim mode, and we score error rates after our text normalization. Cohere Transcribe (03-2026) results (except vLLM throughput) are now generated via the `transformers` implementation. The Nyra timing rows use Nyra's scorer and average its sets equally, since Nyra publishes no average. The [technical report](https://cohere.com/research/papers/cohere-transcribe-2-0-robust-speech-recognition-with-timestamps-2026-12-07) describes every benchmark and compares both models with other open and commercial systems._

![Open ASR Leaderboard accuracy vs. speed Pareto frontier](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/resolve/f99c597/assets/pareto.png)

_Open-weights batch-offline Pareto frontier on the Open ASR Leaderboard (v1.18.0, 4 December 2026): 9-set average English short-form WER vs. fastest published RTFx on 1×H200 (log–log scale). Models with non-commercial licenses are shown with dashed outlines._

![vLLM online serving throughput](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/resolve/f99c597/assets/vllm_rtfx.png)

_Online serving throughput on vLLM (RTFx, higher is better) for ASR and ASR+TS systems on 1×H100 (80 GB) with 128 concurrent long-audio recordings._

#### Human-preference results

Each clip was judged blind by a trained rater and checked by a separate reviewer. In English, raters preferred Cohere Transcribe 2 over 9 of the 11 systems evaluated (open and commercial); in Arabic, it won 71.9% against our earlier Arabic model (`cohere-transcribe-arabic-07-2026`) and 78–93% against other open models. Cohere Transcribe 2 Nano also beat our previous 2B releases across all nine languages tested.

![Pairwise human preference evaluations](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/resolve/f99c597/assets/human_eval.png)

_Pairwise human preference win rates of Cohere Transcribe 2 and Cohere Transcribe 2 Nano against open and commercial competitors in English and Arabic (with 95% confidence intervals). Values above 50% indicate our model was preferred. MAI-Transcribe-2.5 was released on 3 December 2026, shortly before publication, so we report MAI-Transcribe-2 results._

<details>
<summary><b>Open ASR Leaderboard per-dataset breakdown (v1.18.0, 4 December 2026)</b></summary>

| Model | Avg (9) | Avg (7) | AMI | E22 | Giga | SPGI | URG | Mons | VoxP | Scripted | Conv. | VCB-EM | RTFx |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| *Open models, 1B parameters and above* | | | | | | | | | | | | | |
| **cohere-transcribe-2.0** | **4.97** | **4.39** | 6.52 | **4.27** | 7.11 | 1.98 | **6.77** | **2.75** | **1.34** | **2.38** | **11.61** | 87.79 | **8,718** |
| ishiki-asr-1.0 | 5.02 | 4.42 | **6.11** | 4.36 | 6.67 | **1.55** | 8.00 | 2.79 | 1.45 | 2.47 | 11.75 | 79.76 | 281 |
| Musci-ASR | 5.70 | 5.15 | 6.53 | 5.83 | **6.41** | 1.86 | 10.49 | 3.44 | 1.47 | 2.96 | 12.32 | **89.88** | 775 |
| Nemotron-3.5-Transcribe-30B | 6.13 | 5.51 | 7.78 | 5.25 | 7.18 | 1.91 | 10.94 | 3.63 | 1.89 | 3.58 | 13.01 | 85.70 | 473 |
| Qwen3-ASR-1.7B | 6.15 | 5.75 | 8.31 | 5.84 | 7.22 | 2.57 | 9.93 | 3.50 | 2.85 | 2.87 | 12.29 | 86.64 | 836 |
| cohere-transcribe-03-2026 | 6.72 | 6.26 | 7.02 | 7.88 | 7.88 | 2.74 | 9.50 | 3.44 | 5.38 | 3.20 | 13.42 | 79.62 | 924 |
| Voxtral-Small-24B | 7.44 | 6.90 | 13.25 | 7.07 | 8.32 | 1.84 | 12.34 | 3.49 | 2.00 | 3.22 | 15.46 | 88.06 | 101 |
| whisper-large-v3 | 8.24 | 7.84 | 13.63 | 7.99 | 8.35 | 2.71 | 13.73 | 3.95 | 4.53 | 3.60 | 15.66 | 87.31 | 471 |
| *Open models below 1B parameters* | | | | | | | | | | | | | |
| **cohere-transcribe-2.0-nano** | 5.77 | 5.22 | 7.70 | **5.05** | **7.33** | 2.18 | 9.82 | **2.85** | **1.60** | **3.10** | **12.26** | **86.64** | 20,472 |
| thewhisper-large-v3-turbo | **5.65** | **4.96** | **7.01** | 5.09 | 7.37 | **1.66** | **8.62** | 3.31 | 1.66 | 3.79 | 12.31 | 83.13 | 1,211 |
| parakeet-ultra | 6.56 | 6.05 | 8.42 | 5.77 | 7.64 | 3.34 | 10.23 | 3.87 | 3.10 | 3.62 | 13.03 | 84.41 | 1,198 |
| Rumble-2-Flash | 6.60 | 6.08 | 9.24 | 6.45 | 7.56 | 3.08 | 10.25 | 3.56 | 2.43 | 3.71 | 13.14 | 85.29 | 6,338 |
| parakeet-tdt-0.6b-v3 | 6.95 | 6.38 | 9.01 | 5.81 | 7.75 | 3.56 | 11.50 | 3.96 | 3.04 | 4.54 | 13.40 | 77.67 | 14,320 |
| Qwen3-ASR-0.6B | 7.07 | 6.60 | 9.33 | 7.83 | 7.62 | 2.74 | 11.56 | 4.23 | 2.90 | 3.92 | 13.47 | 80.84 | 750 |
| granite-5.0-470m-turboctc | 7.41 | 6.84 | 7.71 | 6.75 | 8.74 | 3.22 | 11.79 | 4.75 | 4.90 | 4.13 | 14.69 | 58.03 | **21,435** |
| *APIs* | | | | | | | | | | | | | |
| yoob ASR Pro v1 | **4.47** | **3.68** | **4.93** | **3.10** | **6.36** | 1.62 | **5.89** | **2.41** | 1.42 | 2.56 | 11.98 | 84.21 | — |
| Zoom Scribe v2.1 Pro | 4.87 | 4.19 | 5.96 | 3.80 | 7.19 | **1.39** | 6.63 | 2.78 | 1.58 | 2.87 | 11.67 | 90.82 | — |
| MAI-Transcribe-2.5 | — | *4.81* | *8.69* | *3.78* | *7.71* | *2.23* | *6.76* | *3.21* | ***1.28*** | — | — | *85.96* | — |
| Qwen3.1 ASR Flash | — | *5.15* | *6.81* | *6.41* | *6.88* | *1.51* | *8.96* | *3.23* | *2.23* | — | — | *85.56* | — |
| Voxtral Small Transcribe 3 | 5.89 | 5.31 | 7.93 | 4.55 | 7.36 | 2.81 | 9.83 | 3.33 | 1.38 | 3.04 | 12.78 | 89.47 | — |
| ElevenLabs Scribe v3 | — | *5.38* | *9.29* | *4.30* | *7.47* | *2.92* | *9.18* | *3.25* | ***1.28*** | — | — | ***91.70*** | — |
| Gemini 3.5 Transcribe | — | *6.31* | *9.44* | *5.80* | *7.73* | *3.13* | *13.04* | *3.42* | *1.64* | — | — | *90.62* | — |
| OpenAI gpt-transcribe | 6.80 | 6.38 | 8.95 | 6.61 | 7.76 | 2.23 | 12.86 | 3.63 | 2.65 | 3.24 | 13.28 | 90.01 | — |

_English short-form WER (%, lower is better), VoiceCodeBench entity match (`VCB-EM`, %, higher is better), and pooled 7-set throughput (`RTFx` on 1×H200, higher is better). Competitor values are from [Open ASR Leaderboard](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard) v1.18.0 (4 December 2026); italics denote our own runs. `Avg (9)` averages all nine sets (seven public sets: AMI, Earnings-22, GigaSpeech, SPGISpeech, URGENT24, Voice Arena Monsoon, VoxPopuli; plus the two hidden sets, Scripted and Conv.); `Avg (7)` averages the seven public sets. Best result in each section is in **bold** (APIs are not bolded where an open model is better)._

</details>

<details>
<summary><b>Per-language WER / CER on FLEURS (14 languages)</b></summary>

| Model | Avg | en | es | fr | de | it | pt | nl | pl | el | ar | ja | ko | vi | zh |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| *Open models, 1B parameters and above* | | | | | | | | | | | | | | | |
| **cohere-transcribe-2.0** | **2.99** | 2.98 | 2.06 | **2.73** | **2.45** | **1.21** | 2.57 | **3.48** | **2.72** | **4.05** | **3.23** | **2.28** | **2.28** | **3.05** | **6.84** |
| Musci-ASR | 7.74 | 3.60 | 3.01 | 4.98 | 4.46 | 2.90 | 4.17 | 7.98 | 13.46 | 30.75 | 9.76 | 6.76 | 2.85 | 5.46 | 8.21 |
| Nemotron-3.5-Transcribe-30B | 5.75 | 3.13 | 2.45 | 3.93 | 3.69 | 1.69 | 3.44 | 4.47 | 4.61 | 26.36 | 5.58 | 4.05 | 3.12 | 6.03 | 8.00 |
| Qwen3-ASR-1.7B | 6.83 | 3.06 | 2.73 | 4.10 | 3.93 | 2.31 | 3.70 | 6.86 | 12.04 | 26.95 | 9.02 | 5.28 | 2.67 | 5.57 | 7.39 |
| cohere-transcribe-03-2026 | 5.33 | 5.54 | 3.32 | 4.29 | 4.05 | 2.50 | 4.18 | 5.64 | 5.25 | 7.86 | 7.27 | 4.05 | 3.78 | 6.26 | 10.68 |
| Voxtral-Small-24B | 6.00 | **2.85** | **1.95** | 2.96 | 2.63 | 1.42 | **2.27** | 3.86 | 8.27 | 16.13 | 7.87 | 7.85 | 6.75 | 7.70 | 11.47 |
| whisper-large-v3 | 5.31 | 3.95 | 2.53 | 5.01 | 3.77 | 2.09 | 3.37 | 5.39 | 4.49 | 11.11 | 9.50 | 4.61 | 2.69 | 8.17 | 7.61 |
| *Open models below 1B parameters* | | | | | | | | | | | | | | | |
| **cohere-transcribe-2.0-nano** | **4.51** | **3.95** | 2.68 | 4.31 | 3.68 | 1.73 | 3.55 | **4.80** | 5.44 | **7.38** | **4.35** | **4.17** | **2.67** | 5.54 | 8.83 |
| thewhisper-large-v3-turbo | 4.58 | 4.05 | **2.55** | **4.21** | **3.64** | **1.68** | **3.28** | 5.09 | **4.32** | 9.48 | 5.71 | 4.27 | 2.68 | **5.18** | 7.96 |
| parakeet-ultra | n/a | 4.18 | 2.79 | 4.34 | 4.35 | 2.12 | 3.84 | 6.57 | 5.93 | 31.69 | n/a | n/a | n/a | n/a | n/a |
| Rumble-2-Flash | 6.58 | 4.67 | 3.22 | 5.88 | 5.29 | 2.72 | 4.13 | 7.14 | 7.04 | 10.86 | 14.20 | 7.65 | 3.47 | 6.89 | 9.02 |
| parakeet-tdt-0.6b-v3 | n/a | 4.84 | 3.43 | 4.81 | 5.01 | 2.75 | 4.60 | 7.49 | 7.14 | 34.76 | n/a | n/a | n/a | n/a | n/a |
| Qwen3-ASR-0.6B | 11.82 | 4.11 | 4.35 | 6.97 | 6.43 | 4.98 | 5.91 | 13.98 | 24.44 | 48.13 | 17.99 | 8.50 | 3.28 | 8.68 | **7.73** |
| granite-5.0-470m-turboctc | n/a | 4.60 | 3.99 | 6.01 | 4.98 | 3.33 | 6.42 | n/a | n/a | n/a | n/a | 5.00 | n/a | n/a | n/a |
| *APIs* | | | | | | | | | | | | | | | |
| yoob ASR Pro v1 | 5.38 | 3.15 | 2.17 | 3.53 | 3.31 | 1.70 | 3.17 | 3.85 | 3.70 | 25.19 | 5.50 | 6.05 | 2.66 | 4.24 | 7.09 |
| Zoom Scribe v2.1 Pro | n/a | 2.80 | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a | n/a |
| MAI-Transcribe-2.5 | **2.38** | 2.39 | 1.56 | **2.15** | 2.31 | **0.85** | 1.85 | **2.82** | **1.60** | **2.97** | 3.28 | 1.65 | 2.08 | **2.28** | 5.46 |
| Qwen3.1 ASR Flash | 4.81 | **1.64** | **1.01** | 3.14 | 3.61 | 1.44 | **1.46** | 5.88 | 6.59 | 21.39 | 8.42 | **0.89** | **1.77** | 4.85 | **5.18** |
| Voxtral Small Transcribe 3 | 2.80 | 2.44 | 1.59 | 2.27 | **2.18** | 0.88 | 1.96 | 3.07 | 2.09 | 3.54 | 3.90 | 2.63 | 2.50 | 3.39 | 6.72 |
| ElevenLabs Scribe v3 | 2.74 | 2.49 | 1.66 | 2.62 | 2.32 | 1.15 | 2.48 | 2.97 | 2.06 | 3.72 | 4.08 | 2.16 | 2.18 | 2.44 | 6.09 |
| Gemini 3.5 Transcribe | 3.24 | 2.86 | 1.72 | 3.19 | 2.69 | 0.91 | 2.14 | 3.57 | 2.84 | 6.20 | 3.75 | 3.15 | 2.48 | 2.49 | 7.33 |
| OpenAI gpt-transcribe | 3.54 | 2.94 | 2.02 | 3.47 | 2.98 | 1.52 | 2.95 | 3.81 | 3.01 | 4.64 | 4.95 | 3.84 | 2.53 | 3.55 | 7.35 |

_Per-language error rate on FLEURS (WER %; CER % for `ja`, `ko`, and `zh`; lower is better) across all 14 supported languages, from our own runs. Best result in each section is in **bold** (APIs are not bolded where an open model is better). `n/a` indicates languages not supported by the model._

</details>

## Resources

* [Technical report](https://cohere.com/research/papers/cohere-transcribe-2-0-robust-speech-recognition-with-timestamps-2026-12-07) with the method and full results.
* [Blog post](https://cohere.com/blog/transcribe-2) announcing the release.
* [Documentation](https://docs.cohere.com/docs/transcribe) for the Cohere API, where the models are `transcribe-2.0` and `transcribe-2.0-nano`.
* [Demo](https://huggingface.co/spaces/CohereLabs/cohere-transcribe-2.0) of both models.
* Live leaderboards: [Open ASR Leaderboard](https://huggingface.co/spaces/hf-audio/open_asr_leaderboard), [Far-field ASR Leaderboard](https://huggingface.co/spaces/treble-technologies/ffasr), [FA-Bench](https://www.olewave.com/en/leaderboard/fa-bench), and [Nyra Speech Timing Benchmark](https://github.com/nyrahealth/nyra_speech_timing_benchmark).

## Strengths and Limitations

Cohere Transcribe 2 Nano is a dedicated ASR model for accurate, efficient transcription.

### Strengths

Cohere Transcribe 2 Nano is the fastest model in the family, suited to on-device use, low-latency workloads, and high-volume serving. At 450M parameters (a quarter the size of Cohere Transcribe (03-2026)), it improves on the previous 2B release across our benchmark suite, including on average across all 14 languages on FLEURS (4.51% vs. 5.33%), and sits on the open-weight accuracy–throughput Pareto frontier. On one H100 in vLLM, it transcribes long audio at 8,120 RTFx, and 6,115 RTFx with word timestamps (6.6× the fastest competing open timestamp pipeline). A single encoder pass handles transcription, word-level timing, and standalone forced alignment, matching the 2B model's timing accuracy while staying accurate on far-field, noisy, accented, and long-form speech. It also rarely hallucinates on non-speech audio (0.61% on HushBench, down from 48.71% in 03-2026).

### Limitations

* **No native streaming.** The model transcribes offline audio rather than streaming token by token. Small-batch latency is low (0.14 s for 60 s of audio on one B200 with `fast-gpu-asr` for the 2B model), and vLLM supports VAD-segmented streaming over WebSockets.

* **No unstructured prompting.** Conditioning is limited to the built-in language and transcript-mode (`verbatim` / `clean`) controls; free-form text prompts and custom vocabulary lists are not supported.

* **No speaker diarization.** The model does not attribute words to speakers; pair it with an external diarization model for multi-speaker audio.

* **Word timestamp evaluation scope and serving resolution.** Word timing has been evaluated on English, French, and Dutch only. In vLLM, timestamps come from the 80 ms CTC head rather than the 10 ms boundary head (well suited to subtitles and audio citations; use `transformers` when you need full 10 ms precision).

* **Automatic language detection on short clips.** With `language=None`, the model does not return the predicted language label. On clips of 4 s or longer, auto mode matches passing the language explicitly and can help on code-switched and dialectal speech (up to 5.83 pp lower WER on SwitchLingua Arabic–English and 2.30 pp lower on dialectal Arabic). On shorter clips, error rates rise (+0.90 pp for 2B and +2.29 pp for Nano on Common Voice clips under 3 s, mostly from transcribing a word or two in another language). Pass `language` explicitly on short utterances when you know it, and merge VAD segments shorter than 4 s.

  <details>
  <summary><b>Auto vs. explicit language WER by utterance duration</b></summary>

  ![Auto vs. explicit language WER difference by utterance duration](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano/resolve/f99c597/assets/lid_length.png)

  _Error-rate difference (`language=auto` minus explicit language; positive means auto mode is worse) by utterance duration, macro-averaged across languages with 95% paired bootstrap confidence intervals (14 languages on FLEURS, 13 excluding `zh` on Common Voice). From 4 s onward on Common Voice, and across all durations on FLEURS, both modes are nearly identical._

  </details>

* **Code-switching.** On mixed-language speech, Cohere Transcribe 2 Nano makes more than twice as many errors as Cohere Transcribe 2 (14.91% vs. 7.05% WER on SwitchLingua). Use the 2B model if your audio frequently switches between languages.

## Ecosystem support 🚀

Cohere Transcribe 2 Nano is supported on the following libraries and platforms:

* [`transformers`](https://huggingface.co/docs/transformers/main/en/model_doc/cohere_asr_v2) (see [Quick Start](#quick-start) above).
* [`vLLM`](https://github.com/vllm-project/vllm) for online serving (see [`CohereLabs/cohere-transcribe-2.0-nano-vllm`](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano-vllm)).
* [`fast-gpu-asr`](https://github.com/SoundsGoodAI/fast-gpu-asr/pull/2) for high-throughput batched offline inference on NVIDIA GPUs.

If you have added support for the model somewhere not included above, please raise an issue or PR!

If you find issues with any of these, please raise an issue with the respective library.

## Model Card Contact

For errors or additional questions about details in this model card, contact [labs@cohere.com](mailto:labs@cohere.com) or raise an issue.

Terms of Use: We hope that the release of these models will make community-based research efforts more accessible, by releasing the weights of highly performant 2B and 450M parameter models to researchers all over the world. This model is governed by an Apache 2.0 license.

### Citation

To cite this model, please use the following BibTeX:

```bibtex
@techreport{mack2026coheretranscribe2,
  author      = {Julian Mack and Ekagra Ranjan and Shaun Cassini and Bharat Venkitesh and Dhruti Joshi and Pierre Richemond and Acyr Locatelli},
  title       = {cohere-transcribe-2.0: robust speech recognition with timestamps},
  institution = {Cohere},
  year        = {2026},
  url         = {https://cohere.com/research/papers/cohere-transcribe-2-0-robust-speech-recognition-with-timestamps-2026-12-07}
}
```
