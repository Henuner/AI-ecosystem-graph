---
license: other
license_name: mixed-upstream-licenses
pretty_name: Marimba Bench
language: [en, es, fr, it, pt, ro, ar, zh, de, hi, ja, ko, ru]
task_categories: [audio-classification, voice-activity-detection]
size_categories: [10K<n<100K]
tags: [audio, speech, voice-activity-detection, speaker-verification, language-identification, marimba, arxiv:2611.18330]
configs:
  - config_name: ami_segments
    data_files:
      - split: test
        path: ami_segments/test-*.parquet
      - split: train
        path: ami_segments/train-*.parquet
      - split: validation
        path: ami_segments/validation-*.parquet
  - config_name: ami_vad
    data_files:
      - split: test
        path: ami_vad/test-*.parquet
      - split: train
        path: ami_vad/train-*.parquet
      - split: validation
        path: ami_vad/validation-*.parquet
  - config_name: common_voice_en
    data_files:
      - split: train
        path: common_voice_en/train-*.parquet
  - config_name: common_voice_es
    data_files:
      - split: train
        path: common_voice_es/train-*.parquet
  - config_name: common_voice_fr
    data_files:
      - split: train
        path: common_voice_fr/train-*.parquet
  - config_name: common_voice_it
    data_files:
      - split: train
        path: common_voice_it/train-*.parquet
  - config_name: common_voice_pt
    data_files:
      - split: train
        path: common_voice_pt/train-*.parquet
  - config_name: common_voice_ro
    data_files:
      - split: train
        path: common_voice_ro/train-*.parquet
  - config_name: fleurs_ar_eg
    data_files:
      - split: test
        path: fleurs_ar_eg/test-*.parquet
      - split: train
        path: fleurs_ar_eg/train-*.parquet
      - split: validation
        path: fleurs_ar_eg/validation-*.parquet
  - config_name: fleurs_cmn_hans_cn
    data_files:
      - split: test
        path: fleurs_cmn_hans_cn/test-*.parquet
      - split: train
        path: fleurs_cmn_hans_cn/train-*.parquet
      - split: validation
        path: fleurs_cmn_hans_cn/validation-*.parquet
  - config_name: fleurs_de_de
    data_files:
      - split: test
        path: fleurs_de_de/test-*.parquet
      - split: train
        path: fleurs_de_de/train-*.parquet
      - split: validation
        path: fleurs_de_de/validation-*.parquet
  - config_name: fleurs_en_us
    data_files:
      - split: test
        path: fleurs_en_us/test-*.parquet
      - split: train
        path: fleurs_en_us/train-*.parquet
      - split: validation
        path: fleurs_en_us/validation-*.parquet
  - config_name: fleurs_es_419
    data_files:
      - split: test
        path: fleurs_es_419/test-*.parquet
      - split: train
        path: fleurs_es_419/train-*.parquet
      - split: validation
        path: fleurs_es_419/validation-*.parquet
  - config_name: fleurs_fr_fr
    data_files:
      - split: test
        path: fleurs_fr_fr/test-*.parquet
      - split: train
        path: fleurs_fr_fr/train-*.parquet
      - split: validation
        path: fleurs_fr_fr/validation-*.parquet
  - config_name: fleurs_hi_in
    data_files:
      - split: test
        path: fleurs_hi_in/test-*.parquet
      - split: train
        path: fleurs_hi_in/train-*.parquet
      - split: validation
        path: fleurs_hi_in/validation-*.parquet
  - config_name: fleurs_it_it
    data_files:
      - split: test
        path: fleurs_it_it/test-*.parquet
      - split: train
        path: fleurs_it_it/train-*.parquet
      - split: validation
        path: fleurs_it_it/validation-*.parquet
  - config_name: fleurs_ja_jp
    data_files:
      - split: test
        path: fleurs_ja_jp/test-*.parquet
      - split: train
        path: fleurs_ja_jp/train-*.parquet
      - split: validation
        path: fleurs_ja_jp/validation-*.parquet
  - config_name: fleurs_ko_kr
    data_files:
      - split: test
        path: fleurs_ko_kr/test-*.parquet
      - split: train
        path: fleurs_ko_kr/train-*.parquet
      - split: validation
        path: fleurs_ko_kr/validation-*.parquet
  - config_name: fleurs_pt_br
    data_files:
      - split: test
        path: fleurs_pt_br/test-*.parquet
      - split: train
        path: fleurs_pt_br/train-*.parquet
      - split: validation
        path: fleurs_pt_br/validation-*.parquet
  - config_name: fleurs_ru_ru
    data_files:
      - split: test
        path: fleurs_ru_ru/test-*.parquet
      - split: train
        path: fleurs_ru_ru/train-*.parquet
      - split: validation
        path: fleurs_ru_ru/validation-*.parquet
  - config_name: kokoro_pii
    data_files:
      - split: train
        path: kokoro_pii/train-*.parquet
  - config_name: musan
    data_files:
      - split: train
        path: musan/train-*.parquet
  - config_name: speech_commands
    data_files:
      - split: test
        path: speech_commands/test-*.parquet
      - split: train
        path: speech_commands/train-*.parquet
      - split: validation
        path: speech_commands/validation-*.parquet
  - config_name: voxconverse_segments
    data_files:
      - split: test
        path: voxconverse_segments/test-*.parquet
      - split: validation
        path: voxconverse_segments/validation-*.parquet
  - config_name: voxconverse_vad
    data_files:
      - split: test
        path: voxconverse_vad/test-*.parquet
      - split: validation
        path: voxconverse_vad/validation-*.parquet
---

<p align="center">
<img src="https://huggingface.co/datasets/charcot-ai/marimba-bench/resolve/main/assets/marimba-horizontal-black.png" class="dark:hidden" width="320" alt="marimba">
<img src="https://huggingface.co/datasets/charcot-ai/marimba-bench/resolve/main/assets/marimba-horizontal-white.png" class="hidden dark:block" width="320" alt="marimba">
</p>

# Marimba Bench

Public and synthetic audio used to train and evaluate the readouts of [Marimba](https://huggingface.co/charcot-ai/marimba), a System One model for speech ([paper](https://arxiv.org/abs/2611.18330)). Release `v1.2.0` has 25 configurations, 90,112 rows, and 136.38 hours of mono 16 kHz audio in Parquet. Each row keeps its source license.

## Quickstart

Read one voice-activity example without downloading the dataset.

```sh
python -m pip install huggingface_hub pyarrow soundfile
```

```python
from io import BytesIO

import pyarrow.parquet as pq
import soundfile as sf
from huggingface_hub import HfFileSystem

path = "datasets/charcot-ai/marimba-bench@v1.2.0/ami_vad/test-00000.parquet"
with HfFileSystem().open(path) as file:
    row = pq.ParquetFile(file).read_row_group(0).slice(0, 1).to_pylist()[0]
samples, sampling_rate = sf.read(BytesIO(row["audio"]["bytes"]), dtype="float32")

print(sampling_rate, samples.shape, len(row["frame_labels"]))
# 16000 (128000,) 80
```

`load_dataset("charcot-ai/marimba-bench", name="ami_vad", revision="v1.2.0")` loads a whole configuration with `datasets` 4 or newer. Pin the release for reproducible access.

## Data

| Configurations | Audio | Reference fields |
|---|---|---|
| `ami_vad`, `voxconverse_vad` | 8.0 s windows | `frame_labels`: 80 voice-activity labels, 100 ms each |
| `ami_segments`, `voxconverse_segments` | 2–4 s single-speaker segments | `speaker_id`, `session_id`, `start`, `end` |
| `common_voice_*`, `fleurs_*` | Read speech, at most 8.0 s | `language`, `text` |
| `speech_commands` | At most 1.0 s | Keyword in `label`; `speaker_id` |
| `musan` | 8.0 s windows, up to 4 per file | `label`: music (2,634), noise (1,391), speech (1,701) |
| `kokoro_pii` | 72 synthetic Kokoro-82M utterances | Fabricated `identifier`, `identifier_type`, `template_id`, `voice` |

All configurations share one schema; fields a configuration does not use are empty. Splits follow the upstream splits. Common Voice is a deterministic per-language sample of `train`; Speech Commands is a deterministic sample within each official split.

| Config | Source | Train | Validation | Test | Hours |
|---|---|---:|---:|---:|---:|
| `ami_segments` | AMI | 7,314 | 982 | 835 | 7.27 |
| `ami_vad` | AMI | 4,352 | 576 | 512 | 12.09 |
| `common_voice_en` | Common Voice | 3,750 | — | — | 5.78 |
| `common_voice_es` | Common Voice | 3,852 | — | — | 5.75 |
| `common_voice_fr` | Common Voice | 3,788 | — | — | 5.62 |
| `common_voice_it` | Common Voice | 3,750 | — | — | 6.41 |
| `common_voice_pt` | Common Voice | 3,750 | — | — | 4.90 |
| `common_voice_ro` | Common Voice | 3,750 | — | — | 4.21 |
| `fleurs_ar_eg` | FLEURS | 1,161 | 144 | 283 | 3.36 |
| `fleurs_cmn_hans_cn` | FLEURS | 1,187 | 150 | 349 | 3.58 |
| `fleurs_de_de` | FLEURS | 1,184 | 147 | 347 | 3.61 |
| `fleurs_en_us` | FLEURS | 1,225 | 150 | 350 | 3.63 |
| `fleurs_es_419` | FLEURS | 1,187 | 150 | 348 | 3.66 |
| `fleurs_fr_fr` | FLEURS | 1,198 | 137 | 332 | 3.63 |
| `fleurs_hi_in` | FLEURS | 1,198 | 126 | 265 | 3.41 |
| `fleurs_it_it` | FLEURS | 1,194 | 147 | 346 | 3.64 |
| `fleurs_ja_jp` | FLEURS | 1,170 | 135 | 321 | 3.56 |
| `fleurs_ko_kr` | FLEURS | 1,190 | 129 | 270 | 3.49 |
| `fleurs_pt_br` | FLEURS | 1,175 | 147 | 349 | 3.67 |
| `fleurs_ru_ru` | FLEURS | 1,235 | 150 | 344 | 3.73 |
| `kokoro_pii` | Synthetic (Kokoro-82M) | 72 | — | — | 0.12 |
| `musan` | MUSAN | 5,726 | — | — | 12.72 |
| `speech_commands` | Speech Commands v0.02 | 4,350 | 4,350 | 4,350 | 3.56 |
| `voxconverse_segments` | VoxConverse | — | 1,425 | 3,108 | 3.65 |
| `voxconverse_vad` | VoxConverse | — | 4,800 | 4,800 | 21.33 |
| **Total** | | **58,758** | **13,845** | **17,509** | **136.38** |

Two FLEURS Arabic rows (one in `train`, one in `test`) were skipped because their audio failed to decode.

## Limitations

- The collection holds training data as well as evaluation data. Check which split a model was trained on before treating a split as held out.
- The Marimba turn-end readout is trained and tested on [Smart Turn v3.2](https://huggingface.co/datasets/pipecat-ai/smart-turn-data-v3.2-train) (CC BY 4.0), which is not included here.
- `kokoro_pii` uses fabricated identifiers and contains no real personal data. It does not establish performance on real personal information.
- No private recordings are included.

## Sources and licenses

| Source | Revision | License |
|---|---|---|
| AMI Meeting Corpus (`diarizers-community/ami`) | `8cdaae2e` | CC BY 4.0 |
| VoxConverse (`diarizers-community/voxconverse`) | `3acfa1b4` | CC BY 4.0 |
| FLEURS (`google/fleurs`) | `168de341` | CC BY 4.0 |
| Speech Commands (`google/speech_commands`) | `v0.02` | CC BY 4.0 |
| Mozilla Common Voice, resampled to 16 kHz | `03c7beb9` | CC0 1.0 |
| MUSAN ([OpenSLR 17](https://www.openslr.org/17/)) | SHA-256 `86d1061c…` | CC BY 4.0 |
| Kokoro-82M (`hexgrad/Kokoro-82M`), synthetic speech | `f3ff3571` | Apache 2.0 (model) |

The audio is derived from third-party datasets and is not relicensed. Each row stays under its upstream license; CC BY 4.0 sources require attribution to the original authors. Individual MUSAN music and noise files keep their own upstream licenses. Do not attempt to identify Common Voice speakers. Changes made: resampled to 16 kHz mono, then windowed or segmented as described above.

- AMI: Carletta et al. (2005), *The AMI Meeting Corpus: A Pre-announcement*.
- VoxConverse: Chung et al. (2020), *Spot the Conversation: Speaker Diarisation in the Wild*.
- FLEURS: Conneau et al. (2022), *FLEURS: Few-shot Learning Evaluation of Universal Representations of Speech*.
- Speech Commands: Warden (2018), *Speech Commands: A Dataset for Limited-Vocabulary Speech Recognition*.
- MUSAN: Snyder, Chen, and Povey (2015), *MUSAN: A Music, Speech, and Noise Corpus*.

## Citation

```bibtex
@misc{amadori2026marimba,
  author = {Solano Amadori},
  title = {Marimba: A System One Model for Speech},
  year = {2026},
  archivePrefix = {arXiv},
  eprint = {2611.18330},
  primaryClass = {eess.AS},
  url = {https://arxiv.org/abs/2611.18330}
}
```
