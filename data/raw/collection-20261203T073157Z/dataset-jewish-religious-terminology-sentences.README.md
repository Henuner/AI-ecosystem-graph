---
license: cc-by-4.0
language:
- en
- he
task_categories:
- automatic-speech-recognition
pretty_name: Jewish Religious Terminology Sentences
tags:
- speech
- asr
- fine-tuning
- single-speaker
- code-switching
- hebrew
- english
- jewish
- religious-terminology
- ashkenazi
size_categories:
- 1K<n<10K
configs:
- config_name: takes
  default: true
  data_files:
  - split: train
    path: data/train-*.parquet
  - split: test
    path: data/test-*.parquet
- config_name: sentences
  data_files:
  - split: train
    path: sentences/train.parquet
  - split: test
    path: sentences/test.parquet
---
# Jewish Religious Terminology Sentences

<!-- dataset-card-frame:begin -->
[![Type: Audio](https://img.shields.io/badge/Type-Audio-1f6feb)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Role: Split-out](https://img.shields.io/badge/Role-Split--out-6e7781)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Subset of: English-Hebrew-Codeswitching-Sentences](https://img.shields.io/badge/Subset_of-English--Hebrew--Codeswitching--Sentences-0e8a16)](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences)

**Audio dataset, split-out.** Rows copied from the master, [`danielrosehill/Read-Aloud-Voice-Sentences`](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences), so one task can be browsed alone. Training reads the master, not this copy. **Subset of [`danielrosehill/English-Hebrew-Codeswitching-Sentences`](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences)**: its takes are all in that dataset too. Every audio dataset as one tree, with hours: [the audio index](https://huggingface.co/datasets/danielrosehill/Audio-Dataset-Index). How every dataset fits together: [the dataset index](https://huggingface.co/datasets/Hebrish/Dataset-Index).
<!-- dataset-card-frame:end -->

English sentences with Jewish religious vocabulary written in **Latin letters**: Shabbat and the festivals, prayer and the synagogue, Torah portions, Talmud and halacha, kashrut, and life-cycle events, read aloud by one speaker. Many words are recorded in both their **Modern Israeli** and **Ashkenazi** forms (Shabbat / Shabbos, Sukkot / Sukkos, brit / bris, Tosafot / Tosfos), and each row says which: `variant_groups` links the forms of one word, `variant_spelling` gives the tradition of the transcript's spelling and `hebrew_pronunciation` how it was read. Every row is also in [English-Hebrew-Codeswitching-Sentences](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences). The word lists are `data/religious-terms.json` and `data/pronunciation-variants.json` in the project repository.

**Website: [hebrish.app](https://hebrish.app)**: get the Hebrish keyboard for Android and the desktop apps, see the results, and find every model, dataset and demo in one place.

**Two tabs.** `sentences` lists every ground-truth sentence with a `takes` count, so
`takes = 0` shows what has not been recorded. `takes` has one row per recording with its audio, joined on `sentence_id`; a
sentence can have several takes. `load_dataset("Hebrish/Jewish-Religious-Terminology-Sentences", "sentences")` reads the text; the default config reads the takes.

Takes come from [`danielrosehill/Read-Aloud-Voice-Sentences`](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences), the full dataset, with the same ids and
train/test split, by `scripts/sync_subsets.py` in the project repository. Do not edit this dataset directly. New takes append and
only the sentence counts are rewritten.

**Speaker:** Daniel Rosehill, the dataset's author, who was born in Ireland and speaks English with an **Irish accent**, and who lives in Jerusalem. Every recording is his voice. **Deliberate variation:** he sometimes changes his speaking speed on purpose (fast and rushed, or slow) and sometimes says a word the way people commonly mispronounce it, to make the models robust to real speech. The transcript is always the sentence as written, so a take whose speed or pronunciation sounds off against its card is usually intentional, not a recording error.

All audio was recorded on a **OnePlus Nord 3 5G** phone using its **internal microphone**, with browser echo cancellation, noise suppression and auto gain turned off.

## Pronunciation handling

One of the less obvious facets of this kind of code-switching is that the words switched into
English do not come from one language with one pronunciation. Some are Modern Hebrew, some are
Yiddish, and even within Hebrew there is more than one pronunciation tradition. Modern Israeli
Hebrew uses a Sephardi-based pronunciation (Shabbat, Sukkot, brit); many English-speaking Jews use
the Ashkenazi pronunciation of the same words, especially religious ones (Shabbos, Sukkos, bris),
and one speaker can move between the two in a single conversation. On top of that is the speaker's
own accent in English. That makes this a harder target than code-switching with a single donor
language.

**Methodology.** Variants are recorded deliberately: the speaker reads some Hebrew words in more
than one pronunciation, so the same term appears in the dataset said in different ways. The
transcript follows the sentence's spelling: "Shabbat" read the Ashkenazi way is still written
"Shabbat", and only a sentence that spells the Ashkenazi form ("Shabbos") is transcribed that way.

**Tagging.** For the best results the variants should be tagged, so models can be scored, and the
data balanced, per pronunciation. Since 2026-10-19 each take has a `hebrew_pronunciation` column:

| Value | Meaning |
|---|---|
| `israeli` | Modern Israeli (Sephardi-based) pronunciation |
| `ashkenazi` | Ashkenazi pronunciation |
| `mixed` | Both within the one take |
| null | Not tagged |

Rows recorded before then are null, except those whose transcript already spells an Ashkenazi form,
which were filled as `ashkenazi`. Earlier takes that were read in a deliberate variant are still
untagged and will be retro-tagged by listening, so a null does not mean Israeli pronunciation.

**Pairs.** Since 2026-10-20 each row also has `variant_groups`, the ids from
`data/pronunciation-variants.json` that link the Israeli and Ashkenazi forms of one word (`shabbat`
for Shabbat / Shabbos, `tosafot` for Tosafot / Tosfos), and `variant_spelling`: `israeli`,
`ashkenazi`, `mixed`, or null when the transcript has no word that is spelled two ways. Sentences
written for an Ashkenazi form come pre-tagged `ashkenazi` in the capture app, so pairs are labelled
as they are recorded. Words spelled the same in both traditions (Torah, Pesach, Kiddush) differ only
in `hebrew_pronunciation`.

## Layout

```
sentences/train.parquet  one row per sentence: `id`, `text`, `takes`, `prompt_ids`, `served` and the sentence columns
data/train-*.parquet   one row per take: `audio` (the FLAC or WAV file, embedded) and every column
meta/train.jsonl       index: the same rows without audio, plus `shard`, `audio_path` and the audio's byte range
meta/schema.json       column types
data/test-*.parquet, meta/test.jsonl   held-out set, never trained on
```

Audio is 48 kHz mono 24-bit FLAC for rows from 2026-10-22 and 16 kHz mono 16-bit WAV before.

The `test` split is **term-disjoint**: a held-out term never appears in `train`.
`load_dataset("Hebrish/Jewish-Religious-Terminology-Sentences")` works directly.

## Columns

A take's `sentence_id` is its row's `id` in `sentences`. A sentence with `served: false` is no longer offered by the app; it is kept because a take used it. The columns are the same as in the main dataset: `text` (ground truth, punctuated and cased like
Parakeet v2 output), `text_he` (the same transcript with its Hebrew terms in Hebrew script, for
Hebrew-capable models), `categories`, `target_terms`, `prompt_source`, `prompt_origin` (manual / dataset / generated), `edited`, `duration_s`,
`environment`, `conditions`, `device`, `speaker`, `speaker_gender`, `contributor`, `hebrew_pronunciation`, `variant_groups`, `variant_spelling` and `recorded_at`. The main dataset's card describes them.

## Licence

CC-BY-4.0, with sentence-text attribution per `prompt_source` as described in the
[main dataset's licence section](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences#licence-and-attribution).
