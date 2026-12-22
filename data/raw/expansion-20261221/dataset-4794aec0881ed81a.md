---
language:
- ab
- hy
- as
- av
- az
- ba
- be
- pt
- bg
- ca
- ce
- cv
- hr
- cs
- da
- nl
- en
- fa
- fi
- fr
- ka
- gu
- hi
- hu
- is
- id
- it
- ja
- kk
- ko
- ky
- lv
- lt
- lb
- ms
- ml
- mr
- ne
- or
- os
- pl
- ru
- sl
- es
- sw
- te
- tk
- uz
- cy
- aus
- brx
- arr
- crh
- myv
- xal
- krc
- kjh
- lez
- mni
- mhr
- mdf
- nog
- raj
- tt
- tyv
- sah
license: cc-by-nc-4.0
task_categories:
- audio-classification
tags:
- antispoofing
- text-to-speech
- anti-spoofing
- audio-deepfake-detection
- speech
- benchmark
- arena-ready
pretty_name: LRL spoof
size_categories:
- 1M<n<10M
configs:
- config_name: default
  data_files:
  - split: test
    path: audio/lrl_spoof-*.tar
viewer: false
arxiv:
- '2603.02364'
- '2612.23279'
---

# LRLspoof

[![arXiv](https://img.shields.io/badge/arXiv-2603.02364-b31b1b.svg)](https://arxiv.org/abs/2603.02364)
[![Conference](https://img.shields.io/badge/INTERSPEECH-2026-1f6feb.svg)](https://arxiv.org/abs/2603.02364)
[![AASIST4](https://img.shields.io/badge/arXiv-2612.23279%20(AASIST4)-b31b1b.svg)](https://arxiv.org/abs/2612.23279)
[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

> [!IMPORTANT]
> **Official dataset for our INTERSPEECH 2026 paper**
> *"When Spoof Detectors Travel: Evaluation Across 66 Languages in the
> Low-Resource Language Spoofing Corpus"* ([arXiv:2603.02364](https://arxiv.org/abs/2603.02364)).
> This repository hosts the benchmark, evaluation protocol, and baseline
> submissions released with the paper. If you use LRLspoof, please
> [cite it](#citation).

Multilingual low-resource-language anti-spoofing benchmark: 1,304,455 TTS (spoof)
utterances across 66 languages and many TTS systems. **Spoof-only** (no bonafide).

The audio ships as 61 plain `.tar` shards, `audio/lrl_spoof-000000.tar` …
`audio/lrl_spoof-000060.tar` (≤5 GB each, ~304 GB total). Every shard is
self-contained, so you can download and extract any subset; extracting all of
them rebuilds the full `lrl_spoof/<language>/<tts_model>/<file>` tree.
`load_dataset` is not the access path here. `data/labels.parquet`
(utterance_id + label, all spoof) exists only for arena re-verification.

```bash
hf download lab260/LRLspoof --type dataset --include "audio/*" --local-dir LRLspoof
for f in LRLspoof/audio/lrl_spoof-*.tar; do tar -xf "$f" -C LRLspoof; done
```

## Audio format
The audio was repacked **losslessly** from the original release: every `.flac`
decodes to exactly the same samples as its original `.wav`, and every other file
is byte-identical to the original (verified file-by-file with SHA-256).

| Stored as | Files | What it is |
|---|---|---|
| `.flac` | 1,164,447 | integer PCM (16/24-bit), and float WAVs whose samples are exact 16/24-bit values |
| `.wav` | 117,844 | 32-bit float WAV, kept byte-for-byte (FLAC cannot store float) |
| `.mp3` | 21,706 | `polish/outetts`: MP3 data that the original release stored under a `.wav` name, kept byte-for-byte |
| `.wav` | 458 | empty or unreadable files from the original release, kept byte-for-byte |

`audio/manifest.jsonl` has one row per stored file: `name`, `shard`, `sha256`,
`utterance_id`, the original file's `src_sha256`, `sr`, `subtype`, `frames`,
and for audio the `pcm_sha256` of the decoded samples.

This repack replaces the original WAV release (`lrl_spoof.tar.gz.part_aa` …
`part_bq`, 452 GB), which has been removed from the Hub. Nothing was lost: the
manifest records the SHA-256 of every original file (`src_sha256`) and of its
decoded samples (`pcm_sha256`).

## Arena scoring
Scored on **1-SRR** (`srr_complement`, lower is better) at a fixed threshold t*
**calibrated on DeepVoice**. A submission must include a `calibration` block with
the DeepVoice operating-point threshold.

## utterance_id convention
`utterance_id` = the audio file path relative to the dataset root, **always with
the original `.wav` extension**, e.g. `english/fastpitch/line_59.wav` — even
though that file is now stored as `lrl_spoof/english/fastpitch/line_59.flac`.
Ids are unchanged from the original release, so existing `scores.txt` files
stay valid. To get the id from a stored path, drop the leading `lrl_spoof/` and
replace a `.flac`/`.mp3` extension with `.wav` (or look it up in
`audio/manifest.jsonl`). A submitter's `scores.txt` keys by this id;
emit `<utterance_id> <score>` with higher score = more bonafide.

## Citation

If you use LRLspoof, please cite our INTERSPEECH 2026 paper:

```bibtex
@inproceedings{borodin2026lrlspoof,
  title     = {When Spoof Detectors Travel: Evaluation Across 66 Languages
               in the Low-Resource Language Spoofing Corpus},
  author    = {Borodin, Kirill and Kudryavtsev, Vasiliy and Maslov, Maxim
               and Gorodnichev, Mikhail and Mkrtchian, Grach},
  booktitle = {Proc. INTERSPEECH 2026},
  year      = {2026},
  note      = {arXiv:2603.02364},
  url       = {https://arxiv.org/abs/2603.02364}
}
```

LRLspoof is also presented in the AASIST4 technical report. Please also cite:

```bibtex
@misc{borodin2026aasist4largescalestudyspeech,
      title={AASIST4: A Large-Scale Study of Speech Deepfake Detection across Foundation Models, Data and Benchmarks}, 
      author={Kirill Borodin and Maxim Maslov and Vasilii Kudryavtsev and German Berezin and Ksenia Lysikova and Nikita Vasiliev and Ivan Viakhirev and Grach Mkrtchian},
      year={2026},
      eprint={2612.23279},
      archivePrefix={arXiv},
      primaryClass={cs.SD},
      url={https://arxiv.org/abs/2612.23279}, 
}
```

## License

This dataset is licensed under the
[Creative Commons Attribution-NonCommercial 4.0 International License](https://creativecommons.org/licenses/by-nc/4.0/) (CC BY-NC 4.0).

Copyright © 2026 lab260.

## Contact

- Email: kborodin.research@gmail.com
- Telegram: [@korallll_ai](https://t.me/korallll_ai)
