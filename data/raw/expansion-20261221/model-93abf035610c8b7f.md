---
license: cc-by-nc-sa-4.0
library_name: transformers
pipeline_tag: audio-classification
tags:
  - audio
  - custom_code
  - qwen-audio-jev
  - decision
---

# Qwen-Audio-3.1-Jev

**[Project Page & Demos](https://qwenaudio.github.io/qwen-audio-jev/)** · **[Technical Report](https://arxiv.org/abs/2610.21614)** · **[Code Repository](https://github.com/QwenAudio/Qwen-Audio-Jev)** · **[日本語で Tiny を試す](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/docs/quickstart-ja.md)**

Qwen-Audio-3.1-Jev is an audio decision model. Given audio and a
natural-language question, it produces a structured decision through three
interfaces. It combines an audio encoder with a Qwen3.5-35B-A3B MoE language
backbone and dedicated decision heads.

| Interface | Use | Output |
| --- | --- | --- |
| **Choice** | Select a category or answer from candidates | Selected option and candidate probabilities |
| **Noul** | Evaluate a proposition about the audio | Probability that the proposition is true, from 0 to 1 |
| **Score** | Rate an ordered attribute such as audio quality | Level probabilities, expected level and optional mapped rating |

Qwen-Audio-3.1-Jev supports complete-audio inference. It is intended for audio decisions
and does not generate text responses. Use [Qwen-Audio-3.1-Jev-Tiny](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny) for the streaming
interface. Choice accepts up to 64 candidates, and Score accepts up to 10 levels.

## Try an audio decision

**Does the clip contain speech?** [Listen to the 3.5-second clip](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev/resolve/4f94b714e62e89a8532e181ffdb3d8cdc0d67f08/noul-reference.wav) or [download it from ModelScope](https://modelscope.cn/models/FunAudioLLM/Qwen-Audio-3.1-Jev/resolve/0b5e0741212337e398ebe516a65df5d1c8354231/noul-reference.wav). On this clip, Base chose **speech** over music and rain. The examples below use this same WAV. You can then replace it with your own recording.

- **In your browser** · [Open the audio decision demo](https://huggingface.co/spaces/FunAudioLLM/qwen-audio-jev). Select the full model on GPU for Base.
- **On a CPU** · Use the smaller Tiny checkpoint. [Identify an instrument and check the result](https://www.funasr.com/en/deploy/qwen-audio-jev.html) or [classify a five-second clip with your own labels](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny#classify-a-recording-with-your-own-labels).
- **On one GPU** · [Run Base on the speech sample](#setup). Allow about 64.9 GiB for BF16 weights, plus activations and audio features. For batched serving, see [vLLM settings tested on one GPU](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/docs/vllm.md#validation-on-one-gpu).

[中文推理指南](https://www.funasr.com/docs/qwen-audio-jev.html) · [在 CPU 上部署 Tiny](https://www.funasr.com/deploy/qwen-audio-jev.html) · [在魔搭下载模型和示例录音](#setup) · [用标注音频微调](https://www.funasr.com/docs/qwen-audio-jev-finetuning.html)

## Setup

Choose **one** setup below. On Linux, use matching CUDA builds of PyTorch and TorchAudio and put FFmpeg on your path. We recommend Python 3.12 for new environments. Use one visible GPU. To run without optional online kernels, set these variables before starting Python.

```bash
export CUDA_VISIBLE_DEVICES=0
export USE_HUB_KERNELS=NO
ffmpeg -version
```

**Option A · Transformers** for [classification](#classify-a-recording-with-transformers) or [all three decision heads](#ask-choice-noul-and-score-questions-with-transformers). If you already have a compatible Transformers installation with Accelerate, skip this step. The command below keeps newer compatible versions.

```bash
python -m pip install "transformers>=5.26.0" "accelerate>=1.12.0"
```

**Option B · Jev SDK** for [three decisions in one model load](#audio-decisions). The [0.6.1 wheel](https://github.com/QwenAudio/Qwen-Audio-Jev/releases/tag/sdk-v0.6.1) with the `hf` extra requires Transformers 5.3.0. If your SDK already works, skip installation. Otherwise, use a separate environment to protect your current Transformers installation.

```bash
python3.12 -m venv .venv-jev-sdk
. .venv-jev-sdk/bin/activate
```

Install [matching CUDA builds of PyTorch and TorchAudio](https://pytorch.org/get-started/locally/) in this environment, then run

```bash
python -m pip install "qwen-audio-jev[hf] @ https://github.com/QwenAudio/Qwen-Audio-Jev/releases/download/sdk-v0.6.1/qwen_audio_jev-0.6.1-py3-none-any.whl#sha256=68d9025948720d0dfd96570200264b3cfc913070750c8d5085ee7a27eb8e16f6"
```

If the download times out, [install the wheel from a local file](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/docs/dependencies.md#install-from-a-wheel). Jev SDK 0.6.1 can share a Python process with FunASR. [Try it on CPU with Tiny and Paraformer](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/docs/huggingface.md#transcribe-and-identify-the-language-in-one-process).

### Download the recording first

Choose **one** source. Both examples pin the weights, sample and Python code to a specific revision. Review the [Hugging Face files](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev/tree/4f94b714e62e89a8532e181ffdb3d8cdc0d67f08) or [ModelScope files](https://modelscope.cn/models/FunAudioLLM/Qwen-Audio-3.1-Jev/files) before running the Transformers examples with `trust_remote_code=True`.

**Hugging Face**

```python
from functools import partial
from huggingface_hub import snapshot_download

download = partial(
    snapshot_download, "FunAudioLLM/Qwen-Audio-3.1-Jev",
    revision="4f94b714e62e89a8532e181ffdb3d8cdc0d67f08", local_dir="jev_base",
)
```

**ModelScope** · 使用魔搭时，先在所选环境中安装下载工具。

```bash
python -m pip install "modelscope-hub>=0.7.3"
```



```python
from functools import partial
from modelscope_hub import HubApi

download = partial(
    HubApi(endpoint="https://modelscope.cn").download_repo,
    "FunAudioLLM/Qwen-Audio-3.1-Jev", repo_type="model",
    revision="0b5e0741212337e398ebe516a65df5d1c8354231", local_dir="jev_base",
)
```

**Check the sample.** With either source, run this in the same Python session. It fetches only the 112,204-byte WAV and checks its contents before you download any weights.

```python
from hashlib import sha256
from pathlib import Path

sample = "noul-reference.wav"
audio = str(Path(download(allow_patterns=[sample])) / sample)
if sha256(Path(audio).read_bytes()).hexdigest() != "103c3f15eb3715ebc6243d142244128a3ac39b6bfae315baa6b8dc4a8be14aa8":
    raise ValueError("The speech sample is incomplete or has changed")
print(audio)
```

**Download Base once.** Allow at least 65 GiB of free disk space for the checkpoint. Both options use the local `jev_base` directory. After the download, run the example for your environment.

```python
model_dir = str(download())
```

For later offline runs from the same working directory, skip the download steps. Set `model_dir = "jev_base"` and `audio = "jev_base/noul-reference.wav"`. To use your own clip, change `audio` to its path. Start a fresh Python process when switching examples so two copies of Base never have to fit on the GPU.

## Audio decisions

In the SDK environment, use `infer_batch` to answer three questions with a single model load. The results follow the input order.

```python
from qwen_audio_jev import JevModel

model = JevModel(checkpoint=model_dir, variant="qwen-audio-3.1-jev")
voice, sound, quality = model.infer_batch([
    dict(audio=audio, task="noul", question="Does audio_0 contain speech?"),
    dict(audio=audio, task="choice", question="Which sound is most prominent in audio_0?",
         criteria={"speech": "speech", "music": "music", "rain": "rain"}),
    dict(audio=audio, task="score", question="Rate the perceived speech quality of audio_0.",
         criteria=["Very poor", "Poor", "Fair", "Good", "Excellent"],
         score_values=[1, 2, 3, 4, 5]),
])
print(voice["answers"]["q1"]["noul"])
print(sound["answers"]["q1"]["choice"], sound["answers"]["q1"]["probabilities"])
print(quality["answers"]["q1"]["mapped_score"])
```

| Question | Example output | How to read it |
| --- | --- | --- |
| Does the clip contain speech? | Noul **0.9997** | Probability of the proposition, independent of the list below |
| Which sound is most prominent? | Choice **speech (0.9945)** | Probability among speech, music and rain |
| How would you rate speech quality? | Score **4.9945 / 5** | Expected rating on the supplied 1–5 scale |

These are results for one recording with the SDK in BF16 on an L20Z. The rating is a model prediction. The raw `score` uses level indices starting at zero. Passing `score_values` also returns `mapped_score` on your chosen scale.

[Single-question Python and CLI examples](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/examples/CALLING_EXAMPLES.md) · [Labelled task examples](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/examples/TASKS.md) · [Classify musical instruments](https://www.funasr.com/en/docs/qwen-audio-jev.html) · [Fine-tune on your labels](https://www.funasr.com/en/docs/qwen-audio-jev-finetuning.html) · [FunASR training scripts](https://github.com/modelscope/FunASR/tree/main/examples/qwen_audio_jev/finetune)

For pairwise TTS voice comparisons, run both recording orders and both Choice candidate orders. The [four-order example](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/a19387bac5013ddedd19fc01ce5e768e489fe67a/docs/pairwise-voice-preference.md) maps each probability back to the underlying recording and reports disagreements. [Compare two voices in your browser](https://huggingface.co/spaces/FunAudioLLM/qwen-audio-jev?demo=voice-order) with live Tiny predictions and published full-model results for the bundled pair.

## Classify a recording with Transformers

In the Transformers environment, compare the default candidates with a list of your own. Both calls use the Choice head.

```python
import torch
from transformers import pipeline

classify = pipeline(
    "audio-classification", model=model_dir, trust_remote_code=True,
    device="cuda:0", dtype=torch.bfloat16,
)
print(classify(audio))
print(classify(audio, candidate_labels=["speech", "music", "rain"],
               question="Which sound is most prominent in audio_0?"))
```

The first call returned **speech (0.9873)** among speech, music and background noise. Replacing background noise with rain gave **speech (0.9969)**. The probabilities depend on the alternatives. Use 2–64 distinct labels and keep their order fixed for comparisons.

Use a path, audio bytes or a mono 16 kHz waveform. For arrays at another rate, pass a dictionary with `array` and `sampling_rate`. `top_k` limits the returned labels. Questions, criteria and audio share the pipeline's 2,048-token context. The SDK also supports two recordings, ordered ratings and yes/no decisions.

## Ask Choice, Noul and Score questions with Transformers

Use the same local directory in the Transformers environment. Run this example on its own. Each question ID maps to one answer.

```python
import torch
from transformers import pipeline

decide = pipeline(
    "decision", model=model_dir, trust_remote_code=True,
    device="cuda:0", dtype=torch.bfloat16,
)
answers = decide({
    "state": {"audio": [{"id": "audio_0", "role": "input"}]},
    "assets": {"audio_0": audio},
    "questions": {
        "q1": {"type": "choice", "instructions": "Which sound is most prominent in audio_0?",
               "criteria": {"speech": "speech", "music": "music", "rain": "rain"}},
        "voice": {"type": "noul", "instructions": "Does audio_0 contain speech?"},
        "quality": {"type": "score", "instructions": "Rate the perceived speech quality of audio_0.",
                    "criteria": ["Very poor", "Poor", "Fair", "Good", "Excellent"]},
    },
})
print(answers["q1"]["probabilities"], answers["voice"]["noul"], answers["quality"]["score"])
```

On the same GPU, Choice returned **speech (0.9969)**, Noul returned **0.9996**, and Score returned **3.9970** on the **0–4** level index. The classification and decision pipelines used the same question ID, wording and ordered labels for the custom Choice result.

For local PCM WAV files and encoded WAV bytes, the adapter uses the source frame count to set the resampled length. Explicit 16 kHz waveforms use their supplied length. Each question uses its own forward pass.

On NVIDIA's PyTorch 2.8.0a0 nv25.06 build with Transformers 5.26, Base defaults to the eager MoE implementation because its grouped CUDA kernel requires aligned token counts. Keep the library versions, precision and expert configuration fixed for probability comparisons. If running offline without cached optional Hub kernels, set `USE_HUB_KERNELS=NO` before importing Transformers. Across four BF16 requests on an L20Z, the largest probability difference from the SDK was below 0.000001 with the same 5.26.0 eager experts and 0.0355 against the 5.3.0 reference.

For paired recordings, supply `audio_0` and `audio_1` in order with the roles `reference` and `comparison`, and put the matching recordings in `assets`. Keep the question IDs, wording, ordered criteria and roles fixed when comparing results. The SDK also provides numerical Score scales. For streaming audio, use the Tiny checkpoint.

## Standard Hugging Face loading

For direct access to the model in the Transformers environment, use the local checkpoint with Accelerate.

```python
import torch
from transformers import AutoModel

native_model = AutoModel.from_pretrained(
    model_dir, trust_remote_code=True, dtype=torch.bfloat16, device_map={"": "cuda:0"},
).eval()
```

With Accelerate installed, `device_map="auto"` uses Transformers’ memory planner and respects `max_memory`. Base accepts a whole-model plan on CPU or on one visible CUDA GPU. Plans requiring multiple devices or disk offloading are rejected before weight loading. Set `CUDA_VISIBLE_DEVICES` to one GPU on multi-GPU systems.

The pipelines above prepare the audio and interpret the decision-head logits.
Run direct forwards with evaluation mode and `torch.inference_mode()`.

## Classifying environmental sounds with 50 labels

Base classified all 2,000 ESC-50 clips once per candidate order. Top-1 accuracy was 51.40% in the first order and 51.15% after rotating the labels by 25 positions. The top label stayed the same for 406 clips. Both checkpoints were tested on the same five-second audio and the same two orders. The data release includes questions, per-class scores and links to each recording. [Compare Base and Tiny and reproduce the run](https://huggingface.co/datasets/FunAudioLLM/Jev-ESC50-Base-Tiny-Option-Order/tree/6f34b4edddb812b51be473aaf5985e47cc1b993d)

## Listener ratings on German calls

On all 232 German NISQA live-talk recordings, Base had a mean absolute error of **1.732 points** against listener ratings on the 1–5 scale. Its per-recording Spearman rank correlation was **0.626**. These native BF16 results use the original question and include 32 reference clips. You can listen to each recording alongside the 24-vote mean, compare Base and Tiny on the same GPU, and download all predictions. [Paired recordings, results and protocol](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation) · [Listen to an example](https://huggingface.co/spaces/FunAudioLLM/qwen-audio-jev?demo=quality-mnru)

## Citation

The December 1 report covers both model sizes and Tiny's streaming evaluation. [Read the report](https://arxiv.org/abs/2610.21614v3) · [BibTeX with the full author list](https://arxiv.org/bibtex/2610.21614v3)

## License

The speech sample comes from [LibriSpeech test-clean](https://www.openslr.org/12/), utterance `6930-75918-0000`, by Vassil Panayotov, Guoguo Chen, Daniel Povey and Sanjeev Khudanpur. The clip was converted to 16 kHz mono PCM16 WAV and is distributed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Recording credits and file checksum](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev/blob/4f94b714e62e89a8532e181ffdb3d8cdc0d67f08/AUDIO_CREDITS.md)

The model weights are licensed under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
See `LICENSE`. Accompanying code retains its original licenses and notices.
