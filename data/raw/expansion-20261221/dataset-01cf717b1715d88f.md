---
pretty_name: Qwen Audio Jev on NISQA live telephone calls
license: cc-by-4.0
language:
- de
size_categories:
- n<1K
tags:
- audio
- speech-quality
- model-evaluation
- mean-opinion-score
configs:
- config_name: default
  data_files:
  - split: test
    path: data/test-*.parquet
---

# How well do Base and Tiny hear poor call quality?

Listen to all 232 German recordings from NISQA LiveTalk and compare the listeners’ mean opinion score (MOS) with the original and fine-tuned Jev-Tiny ratings in native BF16 and C++ Q8. Each row keeps the original WAV, counts of all 24 human ratings, and the three earlier Base/Tiny runs with their five level probabilities. One is the lowest quality and five is the highest. [Browse recordings](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/viewer/default/test) · [Download the per-clip CSV](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/resolve/main/evaluation/by-clip.csv)

## What the full test set shows

The Base and Tiny GPU runs used the same NVIDIA L20Z, BF16, question, audio files and five rating levels. The third run used Tiny on an Apple M4 CPU with FP32 and four threads. All scores below are the direct model outputs with no fitted calibration.

| Run | Mean absolute error (MOS) ↓ | Root mean square error (MOS) ↓ | Recording Spearman ↑ | Condition Spearman ↑ | Human low-score clips recovered |
|---|---:|---:|---:|---:|---:|
| Base · GPU BF16 | 1.732 | 1.872 | 0.626 | 0.829 | 17/26 |
| Tiny · GPU BF16 | 1.748 | 1.916 | 0.328 | 0.560 | 19/26 |
| Tiny · CPU FP32 | 1.747 | 1.915 | 0.328 | 0.552 | 19/26 |

Base ordered the recordings more like the listeners than Tiny did (Spearman 0.626 versus 0.328). Both models gave high absolute scores. Listeners averaged 2.76 MOS across all clips, versus 4.49 for Base and 4.48 for Tiny on GPU. When restricted to the 24 lowest predicted scores for manual review, Base recovered 17 of the 26 listener-identified low-quality clips and Tiny recovered 19.

Mean absolute error measures the typical distance in points from the listener mean. Recording Spearman measures how well the model orders individual clips. The condition statistic ranks the 58 four-recording averages. For the low-score comparison we selected the bottom tenth of each list, including ties at the boundary. The human group contains 26 recordings with MOS at or below 1.417. [Exact values and cutoffs](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/blob/main/evaluation/metrics.json)

| Run | 200 calls, MAE ↓ | 200 calls, Spearman ↑ | 32 reference clips, MAE ↓ | 32 reference clips, Spearman ↑ |
|---|---:|---:|---:|---:|
| Base · GPU BF16 | 1.735 | 0.633 | 1.710 | 0.548 |
| Tiny · GPU BF16 | 1.772 | 0.306 | 1.597 | 0.371 |
| Tiny · CPU FP32 | 1.773 | 0.306 | 1.590 | 0.379 |

## Apply a rating head trained on English phone audio

A separate FunASR study fitted the Tiny Score head on 1,020 English recordings, chose its checkpoint on 200 other English recordings and evaluated it on the same 232 German test clips. Mean absolute error on the 1–5 scale was 0.438 for the trained head and 0.659 for a linear calibration fitted to the original Tiny scores on the training split. In the viewer, compare `tiny_bf16_mos` with `tiny_tuned_bf16_mos` for the native GPU runs, or `tiny_q8_mos` with `tiny_tuned_q8_mos` for the four-thread Apple M4 runs. Both Q8 weights used the same converter. Each `*_abs_error` column is the absolute distance from `human_mos` in rating points. Original and tuned Q8 averaged 1.767 and 0.431 points of error. [Listen to the noise reference and compare all four scores](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/viewer/default/test?row=4) · [Hear a mobile call](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/viewer/default/test?row=33) · [C++ settings and full evaluation](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny-NISQA-Live/blob/2ab230d58a2dc33c8bf1a539052a38f0f34e4082/gguf/README.md)

`recording_type` distinguishes the publisher’s 32 anchor/reference recordings from the 200 call recordings. `source_speaker` is the anonymous code in the original WAV filename, covering eight speakers. To reproduce the join by recording ID, download [compare_tiny.py](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/resolve/main/evaluation/compare_tiny.py) and run `python compare_tiny.py > comparison.csv`. It verifies the four pinned input tables, checks the listener means and prints every prediction and error. [Source annotations](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/blob/main/source/NISQA_TEST_LIVETALK_file.csv) · [Download the head and reproduce the study](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny-NISQA-Live) · [Compare all 232 paired results](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny-NISQA-Live/blob/44048dff53a161e25160577a0824bc8c2974e3dd/study/by-file.csv)

## Listen to two recordings from the same speaker

| Recording | Source condition | Human MOS | Base GPU | Tiny GPU | Tiny CPU |
|---|---|---:|---:|---:|---:|
| [c02_f3.wav](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/viewer/default/test?row=4) | Anchor: FB P50MNRU 25dB | 1.375 | 4.691 | 4.884 | 4.874 |
| [c09_f3.wav](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/viewer/default/test?row=33) | Mobile phone | 3.083 | 4.999 | 4.984 | 4.983 |

The first example is a synthetic reference condition. The second is a mobile call. The hosted Tiny demo lets you choose either clip, listen first and then submit it for a new prediction. Its runtime can produce slightly different values from the controlled runs here. [Try the listening comparison](https://huggingface.co/spaces/FunAudioLLM/qwen-audio-jev?demo=quality-mnru)

## Reproduce the comparison

The input was “Rate the overall perceptual speech quality from 1 to 5.” For each recording the estimate is the sum of each rating level multiplied by its predicted probability. Table values use the mapped 1–5 score and the exact mean of 24 integer votes per file. The four clips for every condition contribute equally. [Question, checkpoint revisions and raw output hashes](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/blob/main/evaluation/protocol.json) · [SDK and reproduction instructions](https://github.com/QwenAudio/Qwen-Audio-Jev/tree/main/benchmark/quality/NISQA)

```python
import pandas as pd

rows = pd.read_csv("https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/resolve/main/evaluation/by-clip.csv")
for column in ["base_bf16_mos", "tiny_bf16_mos", "tiny_cpu_fp32_mos"]:
    error = rows[column] - rows["human_mos"]
    print(column, error.abs().mean(), rows[column].corr(rows["human_mos"], method="spearman"))
```

The original NISQA authors collected 5,568 votes for 232 German recordings from eight speakers. This subset comprises 200 telephone or VoIP recordings and 32 reference clips. Different languages, devices and applications require their own evaluation. The released checkpoints’ training overlap with these recordings is unknown. [NISQA corpus](https://zenodo.org/records/4728081) · [Base checkpoint](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev) · [Tiny checkpoint](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny)

## Attribution

The recordings and human ratings are from *NISQA — A Deep CNN-Self-Attention Model for Multidimensional Speech Quality Prediction with Crowdsourced Datasets*, Gabriel Mittag, Babak Naderi, Assmaa Chehadi and Sebastian Möller (2021). The authors release NISQA_TEST_LIVETALK for research under CC BY 4.0. This edition retains the original WAV bytes, packages them in Parquet, aggregates human rating counts and adds model predictions. [Paper](https://arxiv.org/abs/2104.09494) · [Original subset notice](https://huggingface.co/datasets/FunAudioLLM/Jev-NISQA-LIVETALK-Evaluation/blob/main/source/readme.txt) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

The [Qwen-Audio-Jev paper](https://arxiv.org/abs/2610.21614) describes the two models evaluated here. This comparison uses the same NISQA telephone recordings for both models and includes a separate CPU run for Tiny.
