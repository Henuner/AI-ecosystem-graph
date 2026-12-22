---
license: cc-by-nc-3.0
language:
- en
pretty_name: Jev-Tiny ESC-50 candidate-order evaluation
size_categories:
- 1K<n<10K
task_categories:
- audio-classification
tags:
- audio
- esc-50
- qwen-audio-jev
- evaluation
- environmental-sound-classification
configs:
- config_name: default
  data_files:
  - split: test
    path: predictions.parquet
---

# Jev-Tiny on ESC-50 with two candidate orders

How often does a recording get the same label when all 50 choices change position?
The original Jev-Tiny returned the same top label on **117/2,000 (5.9%)** paired recordings. This table contains a row for every five-second clip in ESC-50 and both complete probability distributions. [Model revision](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny/tree/63057b786f90c0faf5a98ffaa285e05c9bb76a5d) · [Inference code](https://github.com/QwenAudio/Qwen-Audio-Jev/tree/c0735314ba3c7da3b8d038154cc144ff431c17db) · [Source corpus](https://github.com/karolpiczak/ESC-50/tree/33c8ce9eb2cf0b1c2f8bcf322eb349b6be34dbb6)

| Measure | Result |
| --- | ---: |
| Top-1 accuracy, order A | 426/2,000 (21.3%) |
| Top-1 accuracy, order B | 484/2,000 (24.2%) |
| Macro F1, order A / B | 0.211 / 0.239 |
| Correct in both orders | 42 |
| Correct only in A / only in B | 384 / 442 |
| Wrong in both orders | 1,132 |
| Correct when the reference occupied positions 1–25 | 855/2,000 (42.8%) |
| Correct when the reference occupied positions 26–50 | 55/2,000 (2.8%) |

![Top-1 accuracy for each group of five reference positions.](./accuracy-by-position.png)

The [paired Base and Tiny evaluation](https://huggingface.co/datasets/FunAudioLLM/Jev-ESC50-Base-Tiny-Option-Order/tree/6f34b4edddb812b51be473aaf5985e47cc1b993d) uses these exact Tiny outputs, adds the original Base checkpoint on identical clips and candidate orders, and reports a two-pass class-aligned probability mean for both models.

## What was held constant

Each of the 2,000 clips was evaluated twice on one NVIDIA L20Z in BF16. The waveform, checkpoint, question and 50 English labels stayed fixed. The question was “Which sound is most prominent in audio_0?” Labels use the upstream category names with underscores replaced by spaces. For each filename, order A sorts the categories by a deterministic SHA-256 key using seed `20261207`. Order B rotates A left by 25 slots. Every reference moves between the first and second half. Each class has 40 clips across the five original folds. The 2,000 clips come from 1,524 upstream source IDs. All 50 labels move together, so the half-by-half difference combines the reference position and the positions of the other choices. [Frozen protocol](./protocol.json) · [Counts by class, fold and position](./metrics.json)

This evaluates the released checkpoint without fitting on ESC-50 for this run. Its pretraining overlap with ESC-50 is unknown. Results describe this question and these two orders. The ten-class ESC-10 fine-tuned checkpoint is a separate model with a different answer set. Research on other backbones uses different protocols, including a 1,000-clip many-option experiment. [ESC-10 specialist](https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny-ESC10) · [Optio-Audio-Jev, sections 5.2 and 6](https://arxiv.org/html/2612.04027v2#S5.SS2)

## Read an individual result

These are the first filenames in alphabetical order that meet each description.

| Example | Reference | Order A | Order B | Listen and check the source |
| --- | --- | --- | --- | --- |
| [Different top labels](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-ESC50-Option-Order/viewer/default/test?row=0) | dog | keyboard typing | dog | [WAV](https://raw.githubusercontent.com/karolpiczak/ESC-50/33c8ce9eb2cf0b1c2f8bcf322eb349b6be34dbb6/audio/1-100032-A-0.wav) · [nfrae](https://freesound.org/s/100032/) |
| [Correct in both orders](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-ESC50-Option-Order/viewer/default/test?row=27) | pouring water | pouring water | pouring water | [WAV](https://raw.githubusercontent.com/karolpiczak/ESC-50/33c8ce9eb2cf0b1c2f8bcf322eb349b6be34dbb6/audio/1-118559-A-17.wav) · [antwash](https://freesound.org/s/118559/) |

The first columns show the reference, both predictions and whether each order was correct. Positions start at 1. `order_a` lists the 50 upstream integer category IDs in presentation order. Both `probabilities_a` and `probabilities_b` are indexed by the original 0–49 category ID, so the same array index always means the same sound. If the largest values tie, the SDK chooses the first tied label in presentation order. To recompute top-1, traverse `order_a` for A or its 25-position rotation for B. `confidence_a` and `confidence_b` are the probabilities assigned to the two selected labels. [Class names and IDs](./labels.json)

```python
from datasets import load_dataset

clips = load_dataset("FunAudioLLM/Jev-Tiny-ESC50-Option-Order", split="test")
changed = clips.filter(lambda r: not r["same_prediction"])
print(len(changed))
for r in changed.select(range(min(3, len(changed)))):
    print(r["filename"], r["reference"], r["prediction_a"], r["prediction_b"])
```

## Reproduce the two runs

The corrected manifests below supply every option name as its own description, matching the released SDK's normalization of the label list used in the original inference run. Earlier manifest files used null descriptions, which changed the prompt and could change the predicted label. The public probabilities and metrics come from the original model outputs. The fix applies to the two files used to reproduce them.

Use the pinned ESC-50 checkout and original Tiny checkpoint linked above. Install the Jev SDK and inference dependencies from the pinned code. The two downloadable JSONL manifests include all 2,000 question records per order. Decompress them in the ESC-50 root so the relative paths resolve to its `audio/` directory. From the Jev source checkout, run the standard benchmark on both manifests. [Order A](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-ESC50-Option-Order/resolve/main/order-a.jsonl.gz?download=true) · [Order B](https://huggingface.co/datasets/FunAudioLLM/Jev-Tiny-ESC50-Option-Order/resolve/main/order-b.jsonl.gz?download=true) · [Runner and output format](https://github.com/QwenAudio/Qwen-Audio-Jev/tree/c0735314ba3c7da3b8d038154cc144ff431c17db/benchmark)

```bash
# ESC50 points to the corpus root. TINY points to the downloaded checkpoint.
gzip -dc order-a.jsonl.gz > "$ESC50/order-a.jsonl"
gzip -dc order-b.jsonl.gz > "$ESC50/order-b.jsonl"
for order in a b; do
  python benchmark/run.py --data "$ESC50/order-$order.jsonl" \
    --checkpoint "$TINY" --gpus 1 --seq-length 2048 --output "predictions-$order.jsonl"
done
```

The manifests keep reference labels outside each inference request. The recorded run used PyTorch 2.8.0a0+5228986c39.nv25.06 and Transformers 5.3.0. Scores can vary across kernels and dtypes.

## Audio and attribution

Karol J. Piczak compiled ESC-50 from Freesound contributions. Upstream distributes the full corpus under CC BY-NC 3.0 and the ESC-10 subset under CC BY 3.0. The table includes original filenames, credited creators, source-license notices, Freesound links and links to the original WAVs at the pinned revision. The source corpus hosts the linked recordings. The table adds model outputs, candidate order and source hashes. [Original credits and terms](https://github.com/karolpiczak/ESC-50/tree/33c8ce9eb2cf0b1c2f8bcf322eb349b6be34dbb6/LICENSE) · [Dataset paper](https://doi.org/10.1145/2733373.2806390)

The [Qwen-Audio-Jev paper](https://arxiv.org/abs/2610.21614) describes how Tiny selects among candidate answers. This separate ESC-50 experiment tests how changing the label order affects its predictions.
