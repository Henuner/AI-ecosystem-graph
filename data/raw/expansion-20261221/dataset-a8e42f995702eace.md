---
pretty_name: Jev-Tiny CPU fine-tuning on Speech Commands
language:
- en
license: cc-by-4.0
task_categories:
- audio-classification
source_datasets:
- google/speech_commands
tags:
- speech-commands
- keyword-spotting
- funasr
configs:
- config_name: default
  data_files:
  - split: train
    path: train.parquet
  - split: validation
    path: validation.parquet
  - split: test
    path: test.parquet
---

# Train a three-way speech classifier on a CPU

Can Tiny distinguish “yes”, “no” and another spoken word after hearing a handful of examples? Train its Choice head on **48 recordings**, select a checkpoint on **12**, and listen to the **36** held-out decisions. On one Apple M4 with four CPU threads, training took **4 min 27 s** and peaked at **4.95 GiB** resident memory. The exported head is **131,392 bytes** and reuses the original Tiny checkpoint. [Download the recordings and manifests](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-Speech-Commands-CPU-Tutorial/resolve/main/jev-cpu-speech-commands.zip) · [Model and SDK](https://github.com/QwenAudio/Qwen-Audio-Jev) · [FunASR recipe in English](https://github.com/modelscope/FunASR/blob/68b9971ff952f1ea868a58009a4ad9ab480cfb8f/examples/qwen_audio_jev/finetune/README.md) · [中文训练指南](https://github.com/modelscope/FunASR/blob/68b9971ff952f1ea868a58009a4ad9ab480cfb8f/examples/qwen_audio_jev/finetune/README_zh.md)

| Held-out word | Original Tiny | After CPU fine-tuning |
| --- | ---: | ---: |
| yes | 12/12 | 11/12 |
| no | 12/12 | 12/12 |
| other | 0/12 | 10/12 |
| **Total** | **24/36** | **33/36** |

Ten earlier errors were corrected, and one “yes” became an error. Listen to the [“off” corrected from `no` to `other`](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-Speech-Commands-CPU-Tutorial/viewer/default/test?row=18) and the [“yes” that changed to `other`](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-Speech-Commands-CPU-Tutorial/viewer/default/test?row=7). The other two remaining misses were “up” classified as “yes” and “go” classified as “no”. Each split uses different speakers. Here `other` includes only “go”, “off”, “on” and “up”. These figures describe these 36 English clips. [Inspect all 36 predictions and probabilities](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-Speech-Commands-CPU-Tutorial/resolve/main/heldout-results.jsonl)

## Reproduce the run

Run the [Jupyter notebook](https://github.com/QwenAudio/Qwen-Audio-Jev/blob/main/finetune/speech_commands_cpu.ipynb) locally or [Open in Colab](https://colab.research.google.com/github/QwenAudio/Qwen-Audio-Jev/blob/main/finetune/speech_commands_cpu.ipynb) to train the Choice head on a CPU and listen to held-out examples.

Start in a new directory with Bash, Python 3.12, FFmpeg on your PATH and about 2 GB for the Tiny model download. Use a fresh environment and a compatible PyTorch/TorchAudio pair. On Linux, run `python -m pip install torch==2.10.0 torchaudio==2.10.0 --index-url https://download.pytorch.org/whl/cpu`. On macOS, `python -m pip install torch==2.10.0 torchaudio==2.10.0` installs the corresponding wheels.

```bash
git init -q FunASR
git -C FunASR fetch --depth 1 https://github.com/modelscope/FunASR.git 68b9971ff952f1ea868a58009a4ad9ab480cfb8f
git -C FunASR checkout --detach FETCH_HEAD
git init -q Jev
git -C Jev fetch --depth 1 https://github.com/QwenAudio/Qwen-Audio-Jev.git 7755d393bb9663fc16595b8ededb3d2424dfa6db
git -C Jev checkout --detach FETCH_HEAD
export JEV_SOURCE="$PWD/Jev"
export RECIPE="$PWD/FunASR/examples/qwen_audio_jev/finetune"
python -m pip install -e './FunASR[train]' -r "$JEV_SOURCE/requirements/hf.txt" openai-whisper
```

The ZIP contains the 96 original WAVs and ready-to-use FunASR manifests. This command checks its SHA-256 before extraction. It also downloads the exact base checkpoint, which the Hub caches for subsequent runs.

```bash
export WORK="$(mktemp -d "$PWD/jev-cpu.XXXXXXXX")"
python - <<'PY'
import hashlib, io, os, zipfile
from urllib.request import urlopen

url = "https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-Speech-Commands-CPU-Tutorial/resolve/main/jev-cpu-speech-commands.zip"
with urlopen(url) as response:
    archive = response.read()
assert hashlib.sha256(archive).hexdigest() == "b234498375b3accf14494510532d9d96dad648e7d0e7e59e6307203966b3685b"
with zipfile.ZipFile(io.BytesIO(archive)) as data:
    data.extractall(os.environ["WORK"])
PY
export JEV_CHECKPOINT="$(python -c 'from huggingface_hub import snapshot_download; print(snapshot_download("FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny", revision="63057b786f90c0faf5a98ffaa285e05c9bb76a5d"))')"
export OMP_NUM_THREADS=4 MKL_NUM_THREADS=4 OPENBLAS_NUM_THREADS=1 VECLIB_MAXIMUM_THREADS=4
export PYTHONPATH="$JEV_SOURCE/src${PYTHONPATH:+:$PYTHONPATH}"
```

Train for three epochs. The trainer keeps the Tiny backbone frozen, trains the active head in float32, and selects the epoch with the lowest development loss. The compact export rounds the chosen head to the original base precision (BF16).

```bash
python "$RECIPE/train.py" --jev-source "$JEV_SOURCE" --checkpoint "$JEV_CHECKPOINT" \
  --train "$WORK/train.jsonl" --validation "$WORK/dev.jsonl" --output "$WORK/run" \
  --device cpu --trainable heads --seq-length 2048 --epochs 3 --learning-rate 0.0001 --seed 42
python "$RECIPE/export.py" --run "$WORK/run" --weights model.pt.best \
  --decision-head --output "$WORK/head"
```

Evaluate both models on the same held-out rows. Each predictions file contains one probability per candidate per recording.

```bash
evaluate_model() {
  local model="$1"
  shift
  python "$JEV_SOURCE/benchmark/run.py" --gpus 0 --seq-length 2048 \
    --checkpoint "$JEV_CHECKPOINT" --data "$WORK/heldout.jsonl" \
    "$@" --output "$WORK/$model.jsonl"
  python "$JEV_SOURCE/benchmark/evaluate.py" --data "$WORK/heldout.jsonl" \
    --predictions "$WORK/$model.jsonl" --output "$WORK/$model.metrics.json"
}
evaluate_model original
evaluate_model tuned --decision-head "$WORK/head/decision-head.json"
```

## Recordings and splits

Pete Warden and the Speech Commands contributors collected the audio. The recordings retain the original WAV bytes and the Creative Commons Attribution 4.0 International license. The ZIP includes the original license and corpus README, a per-file checksum list, the split assignments, and the sampling protocol. One clip per speaker was selected before training. The 48 training and 12 development clips come from Google's official training partition. The tutorial `test` split is drawn from Google's validation partition. Google's official test set was held apart. Model weights use the terms on the Tiny model card. [Original corpus](https://www.tensorflow.org/datasets/catalog/speech_commands) · [Speech Commands paper](https://arxiv.org/abs/1804.03209) · [Data license](https://creativecommons.org/licenses/by/4.0/) · [Tiny model card](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny)


The [Qwen-Audio-Jev paper](https://arxiv.org/abs/2610.21614) describes the Tiny model and its Choice head. This tutorial shows how to train that head on a small set of spoken commands using a CPU.
