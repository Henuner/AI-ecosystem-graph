---
license: cc-by-4.0
language:
- en
- he
task_categories:
- automatic-speech-recognition
pretty_name: Israeli Name Sentences
tags:
- speech
- asr
- fine-tuning
- single-speaker
- code-switching
- hebrew
- english
- names
- israeli-names
size_categories:
- n<1K
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*.parquet
  - split: test
    path: data/test-*.parquet
---
# Israeli Name Sentences

<!-- dataset-card-frame:begin -->
[![Type: Audio](https://img.shields.io/badge/Type-Audio-1f6feb)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Role: Split-out](https://img.shields.io/badge/Role-Split--out-6e7781)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Subset of: English-Hebrew-Codeswitching-Sentences](https://img.shields.io/badge/Subset_of-English--Hebrew--Codeswitching--Sentences-0e8a16)](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences)

**Audio dataset, split-out.** Rows copied from the master, [`danielrosehill/Read-Aloud-Voice-Sentences`](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences), so one task can be browsed alone. Training reads the master, not this copy. **Subset of [`danielrosehill/English-Hebrew-Codeswitching-Sentences`](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences)**: its takes are all in that dataset too. Every audio dataset as one tree, with hours: [the audio index](https://huggingface.co/datasets/danielrosehill/Audio-Dataset-Index). How every dataset fits together: [the dataset index](https://huggingface.co/datasets/Hebrish/Dataset-Index).
<!-- dataset-card-frame:end -->

English messages and emails that mention an Israeli or Jewish **person's name**, a first name (Naftali, Yotam, Tzlil, Bat-El) or a surname (Buskila, Ifergan, Weinberg), written in its common Israeli-English spelling, read aloud by one speaker. Each sentence also has one everyday Hebrew word in Latin letters. `target_terms` gives the name. Rows start with the prompts added on 2026-10-29; name sentences recorded before then are in [English-Hebrew-Codeswitching-Sentences](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences) only. Every row is also there. **Sources and credit:** first names come from the birth statistics of the Israel Central Bureau of Statistics (CBS, הלשכה המרכזית לסטטיסטיקה): first names given to babies, 1949-2024 (as packaged in aviezerl/babynamesIL, and since 2026-11-19 the CBS's own release 391/2025, Table 1, https://www.cbs.gov.il/he/mediarelease/Pages/2025/השמות-הפרטיים-שניתנו-לילידי-2024.aspx). Surname frequencies come from Forebears (forebears.io). Since 2026-11-19, common first names still missing were added from the Population and Immigration Authority's list of registered first names on data.gov.il (National Digital Agency), cross-checked against the CBS birth counts. Full acknowledgements: https://hebrish.app/acknowledgements. The sentences are the project's own.

**Website: [hebrish.app](https://hebrish.app)**: get the Hebrish keyboard for Android and the desktop apps, see the results, and find every model, dataset and demo in one place.

**This is a subset of [`danielrosehill/Read-Aloud-Voice-Sentences`](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences)**, the full, undifferentiated
dataset. It contains every phone recording there whose `categories` include `person_names`. Rows are copied
unchanged, with the same ids, columns and train/test split, by `scripts/sync_subsets.py` in the
project repository. Do not edit this dataset directly: fix the row in the main dataset and re-sync.
The subset grows as new takes are published.

**Speaker:** Daniel Rosehill, the dataset's author, who was born in Ireland and speaks English with an **Irish accent**, and who lives in Jerusalem. Every recording is his voice. **Deliberate variation:** he sometimes changes his speaking speed on purpose (fast and rushed, or slow) and sometimes says a word the way people commonly mispronounce it, to make the models robust to real speech. The transcript is always the sentence as written, so a take whose speed or pronunciation sounds off against its card is usually intentional, not a recording error.

All audio was recorded on a **OnePlus Nord 3 5G** phone using its **internal microphone**, with browser echo cancellation, noise suppression and auto gain turned off.

## Layout

```
data/train-*.parquet   one row per take: `audio` (the FLAC or WAV file, embedded) and every column
meta/train.jsonl       index: the same rows without audio, plus `shard`, `audio_path` and the audio's byte range
meta/schema.json       column types
data/test-*.parquet, meta/test.jsonl   held-out set, never trained on
```

Audio is 48 kHz mono 24-bit FLAC for rows from 2026-10-22 and 16 kHz mono 16-bit WAV before.

The `test` split is **term-disjoint**: a held-out term never appears in `train`.
`load_dataset("Hebrish/Israeli-Name-Sentences")` works directly.

## Columns

The columns are the same as in the main dataset: `text` (ground truth, punctuated and cased like
Parakeet v2 output), `text_he` (the same transcript with its Hebrew terms in Hebrew script, for
Hebrew-capable models), `categories`, `target_terms`, `prompt_source`, `prompt_origin` (manual / dataset / generated), `edited`, `duration_s`,
`environment`, `conditions`, `device`, `speaker`, `speaker_gender`, `contributor`, `hebrew_pronunciation`, `variant_groups`, `variant_spelling` and `recorded_at`. The main dataset's card describes them.

## Licence

CC-BY-4.0, with sentence-text attribution per `prompt_source` as described in the
[main dataset's licence section](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences#licence-and-attribution).
