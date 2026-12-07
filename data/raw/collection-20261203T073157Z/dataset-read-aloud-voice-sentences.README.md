---
license: cc-by-4.0
language:
- en
- he
task_categories:
- automatic-speech-recognition
pretty_name: Read-Aloud Voice Sentences
tags:
- speech
- asr
- fine-tuning
- parakeet
- code-switching
- single-speaker
size_categories:
- n<1K
configs:
- config_name: default
  data_files:
  - split: test
    path: data/test-*.parquet
  - split: train
    path: data/train-*.parquet
---
# Read-Aloud Voice Sentences

<!-- dataset-card-frame:begin -->
[![Type: Audio](https://img.shields.io/badge/Type-Audio-1f6feb)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Role: Master](https://img.shields.io/badge/Role-Master-bf8700)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![Superset: every split-out](https://img.shields.io/badge/Superset-every_split--out-b60205)](https://huggingface.co/datasets/Hebrish/Dataset-Index) [![DOI: 10.57967/hf/10996](https://img.shields.io/badge/DOI-10.57967%2Fhf%2F10996-0969da)](https://doi.org/10.57967/hf/10996)

**Audio dataset, master.** Every take from the capture app. Model training reads this dataset at a pinned revision; the split-outs are copies of its rows. **Superset** of every split-out of this type; the index lists them. Every audio dataset as one tree, with hours: [the audio index](https://huggingface.co/datasets/danielrosehill/Audio-Dataset-Index). How every dataset fits together: [the dataset index](https://huggingface.co/datasets/Hebrish/Dataset-Index).
<!-- dataset-card-frame:end -->

**Write-up:** [Datasets for fine-tuning speech recognition on your own voice](https://blog.danielrosehill.com/posts/speech-recognition-fine-tuning-datasets-read-aloud-sentences-98gpq6/)

Read-aloud sentences from **one speaker**, recorded on a **phone** (OnePlus Nord 3 5G, internal microphone).

**Website: [hebrish.app](https://hebrish.app)**: get the Hebrish keyboard for Android and the desktop apps, see the results, and find every model, dataset and demo in one place.

**Speaker:** Daniel Rosehill, the dataset's author, who was born in Ireland and speaks English with an **Irish accent**, and who lives in Jerusalem. Every recording, including the imported `ehms_*` rows, is his voice.

**Deliberate variation:** he sometimes changes his speaking speed on purpose (fast and rushed, or slow) and sometimes says a word the way people commonly mispronounce it, to make the models robust to real speech. The transcript is always the sentence as written, so a take whose speed or pronunciation sounds off against its card is usually intentional, not a recording error.
They are intended for fine-tuning [`nvidia/parakeet-tdt-0.6b-v2`](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2)
on a single speaker's voice, for use with on-device dictation.

The dataset grows over time. Batches are pushed straight from the capture app on the phone.

**Recording device.** Every phone take was recorded on a **OnePlus Nord 3 5G** using its **internal microphone**, with browser echo cancellation, noise suppression and auto gain turned off. The exception is the `ehms_*` rows (`mode: "import"`, `device: null`). These were imported from [`Hebrish/English-Hebrew-Mixed-Sentences`](https://huggingface.co/datasets/Hebrish/English-Hebrew-Mixed-Sentences), recorded 2025-11-17 on another device, and their transcripts were updated to this dataset's spelling and casing (the original wording is in `original_text`). Filter on `mode != "import"` for phone-only data.

**Subsets.** This is the full, undifferentiated dataset. Two derived datasets carry its phone takes for one kind of data, unchanged (same ids, columns and split), and are updated on every push:

- [`danielrosehill/English-Hebrew-Codeswitching-Sentences`](https://huggingface.co/datasets/danielrosehill/English-Hebrew-Codeswitching-Sentences): rows tagged `code_switch`
- [`danielrosehill/Tech-Sentences`](https://huggingface.co/datasets/danielrosehill/Tech-Sentences): rows tagged `tech`

## Used in

This dataset trains [`danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching`](https://huggingface.co/danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching). That model runs on-device in **[Parlance](https://github.com/Hebrish-ASR/Parlance-Dictation)**, the project's dictation app, which offers it alongside stock Parakeet: an [Android APK](https://github.com/Hebrish-ASR/Parlance-Dictation/releases/download/android-v0.1.0/Parlance-v0.1.0.apk) (voice keyboard), an [Ubuntu / Debian .deb](https://github.com/Hebrish-ASR/Parlance-Dictation/releases/download/desktop-v0.1.0/parlance_0.1.0-1_amd64.deb) and a [Windows .zip](https://github.com/Hebrish-ASR/Parlance-Dictation/releases/download/desktop-v0.1.0/Parlance-v0.1.0-windows-x64.zip).

![Parlance on Linux: the Model tab, choosing between stock Parakeet and the fine-tunes](https://raw.githubusercontent.com/Hebrish-ASR/Parlance-Dictation/main/docs/screenshots/desktop-model.png)

Its recordings are also the source of the independent [ASR-Eval-Bench](https://huggingface.co/datasets/danielrosehill/ASR-Eval-Bench) (2026-11-23), where Sabich-Rolling scored 3.7% WER on held-out clips against 6.4% for the best of 25 cloud models (one speaker, read speech, home advantage; see the bench for caveats).

## Models trained on this dataset, and their results

[Parakeet v1.0](https://huggingface.co/danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching)
(Jachnun) and a streaming
[Nemotron fine-tune](https://huggingface.co/Hebrish/Nemotron-Speech-Streaming-EN-0.6B-English-Hebrew-Codeswitching)
were trained on this dataset at revision `550bfcaa0f84` and scored on 2026-10-19 on its
term-disjoint test split (387 code-switched clips, never trained on). Code-switching WER: stock
Parakeet TDT 0.6B v2 11.3%, PoC-3 6.0%, **v1.0 5.1%**, Nemotron 5.8% (offline decoding).
Held-out terms written correctly: 25.9%, 45.7%, **47.8%** and 44.4%. On the public
[English-Hebrew-Codeswitching-ASR-Benchmark](https://huggingface.co/datasets/Hebrish/English-Hebrew-Codeswitching-ASR-Benchmark),
v1.0 writes 73.3% of the Hebrew terms correctly, against 32.6% for stock v2.

![Held-out split of this dataset: stock v2, PoC-3, v1.0 and Nemotron](https://huggingface.co/datasets/danielrosehill/Read-Aloud-Voice-Sentences/resolve/main/figures/heldout-compare.png)

**One speaker's voice:** every training and test clip is the same speaker, so these numbers rank
models on that speaker only. Full results: [hebrish.app/benchmarks](https://hebrish.app/benchmarks);
all the datasets: [hebrish.app/datasets](https://hebrish.app/datasets).

## Contents

| Category | What the sentences contain |
|---|---|
| `code_switch` | English with everyday Hebrew words written in **Latin letters**. The spellings follow a single canonical convention. |
| `names` | Jewish and Israeli first names, surnames and Israeli place names, each with one canonical spelling |
| `email` / `message` | Sentences in the style of dictated emails, WhatsApp messages and notes to self. This is the main use case: email dictation on Android. |
| `tech` | Software, DevOps, cloud and AI vocabulary |
| `homophone` | Sentences whose context settles which spelling of a homophone is meant |
| `general` | Everyday spoken English |
| `target_word` / `typed` | Sentences generated on demand around one word, or typed in by the speaker |

## Wanted data

Where the dataset is meant to grow next, from a voice note by the speaker (2026-10-18; [audio](https://huggingface.co/danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching/resolve/main/notes/2026-10-18-voice-note.mp3), [transcript](https://huggingface.co/danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching/blob/main/notes/2026-10-18-voice-note-transcript.md); the full list of ideas is in the [model card](https://huggingface.co/danielrosehill/Parakeet-TDT-0.6B-v2-English-Hebrew-Codeswitching)):

- **Messier acoustic conditions.** Most takes were recorded at home. Takes from the street, cafés and the shuk, and with a baby crying nearby, are wanted, even for sentences with no new vocabulary.
- **More microphones.** All phone takes so far come from one OnePlus Nord 3 5G; desktop-microphone takes are to follow.
- **Pronunciation variants.** Hebrew words with two common pronunciations (Diaspora and Israeli) are recorded in both, with one spelling.
- **Other speakers, later.** Female voices, other English accents common in Israel, and Sephardi and Ashkenazi Hebrew pronunciations. Until then every row is the speaker's own voice.
- **Better condition tags.** Tags set on the phone are often missing; correcting them afterwards, possibly with an audio classifier, is planned.

## Layout

The dataset uses the standard `audiofolder` layout, so `load_dataset("danielrosehill/Read-Aloud-Voice-Sentences")`
works directly.

```
data/train/audio/<id>.wav    16 kHz mono 16-bit PCM
data/train/metadata.jsonl
data/test/...                held-out set, never trained on
```

The `test` split is **term-disjoint** for `code_switch` and `tech`. A held-out Hebrew or technical
term never appears in `train`, so the evaluation measures generalisation to unseen vocabulary.

## Columns

| Column | Meaning |
|---|---|
| `text` | Ground-truth transcript: punctuated and cased, to match Parakeet v2's output style |
| `categories`, `target_terms` | What the sentence exercises, and which term the evaluation scores |
| `prompt_source` | Where the sentence text came from (see Licence) |
| `edited` | `true` when the speaker corrected the prompt before or after reading it |
| `duration_s`, `environment`, `device`, `recorded_at` | Recording metadata |
| `conditions` | Recording conditions noted on the phone (`background-noise`, `recorded-outdoors`, `in-car`, ...); missing on the earliest rows |
| `hebrew_pronunciation` | `israeli`, `ashkenazi`, `mixed`, or null when not tagged (see Pronunciation handling) |
| `variant_groups` | ids of the Ashkenazi / Israeli pronunciation pairs whose spellings occur in `text`, `[]` when none (see Pronunciation handling) |
| `variant_spelling` | `israeli`, `ashkenazi`, `mixed`, or null: the tradition of those spellings in `text` |

## Filtering by type

A row can have several categories (`code_switch`, `tech`, `names`, `long`, `email`, `message`, `homophone`, `general`, `yiddish`, `religious`), so one kind of data can be used on its own:

```python
from datasets import load_dataset
ds = load_dataset("danielrosehill/Read-Aloud-Voice-Sentences")
code_switch = ds["train"].filter(lambda r: "code_switch" in r["categories"])
```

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
in `hebrew_pronunciation`. Rows with Jewish religious vocabulary are tagged `religious` and mirrored to
[Jewish-Religious-Terminology-Sentences](https://huggingface.co/datasets/Hebrish/Jewish-Religious-Terminology-Sentences);
every such row is also `code_switch`, so it stays in the code-switching training data.

## Licence and attribution

- **Book passages (`task` `story`, 2026-11-07):** rows whose `prompt_source` starts `book:` name their book and licence: *The Ultra-Scale Playbook* (Apache-2.0), *The Smol Training Playbook* (CC BY 4.0), *The Maltese Falcon* (public domain in the US).
- Audio and transcripts: **CC-BY-4.0**.
- Sentence text whose `prompt_source` starts with `tatoeba:<id>` comes from [Tatoeba](https://tatoeba.org) under
  **CC-BY 2.0 FR**. The id identifies the source sentence: `https://tatoeba.org/en/sentences/show/<id>`.
- Sentence text whose `prompt_source` starts with `generated:` was written for this dataset by the named model. A second model from a
  different family then reviewed it for correct Hebrew usage and natural phrasing. It is released under CC-BY-4.0 with the rest of the dataset.
- Sentence text whose `prompt_source` starts with `enron:<message-id number>` is a single sentence taken from the **Enron email corpus**,
  which the US Federal Energy Regulatory Commission made public and CMU redistributes. Its licence status is **inferred** (public record);
  it has never been formally licensed. Sentences were filtered and reviewed to exclude names, personal content and identifying details.
- Sentence text from `english-hebrew-mixed-sentences` and `tech-sentences-for-asr-training` comes from the
  author's earlier datasets, [`Hebrish/English-Hebrew-Mixed-Sentences`](https://huggingface.co/datasets/Hebrish/English-Hebrew-Mixed-Sentences)
  and [`danielrosehill/Tech-Sentences-For-ASR-Training`](https://huggingface.co/datasets/danielrosehill/Tech-Sentences-For-ASR-Training), both MIT.
