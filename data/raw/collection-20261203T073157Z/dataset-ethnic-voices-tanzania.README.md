---
pretty_name: >-
  Ethnic Voices Tanzania: A Multilingual Speech and Text Dataset for Six
  Tanzanian Ethnic Languages
task_categories:
- automatic-speech-recognition
- text-generation
tags:
- speech
- tanzania
- low-resource-languages
- multilingual
- read-speech
configs:
- config_name: sukuma
  default: true
  data_dir: data/sukuma
  drop_labels: true
- config_name: hehe
  data_dir: data/hehe
  drop_labels: true
- config_name: zinza
  data_dir: data/zinza
  drop_labels: true
- config_name: runyambo
  data_dir: data/runyambo
  drop_labels: true
- config_name: subi
  data_dir: data/subi
  drop_labels: true
- config_name: luguru
  data_dir: data/luguru
  drop_labels: true
license: cc-by-4.0
size_categories:
- 10B<n<100B
---
# Ethnic Voices Tanzania: A Multilingual Speech and Text Dataset for Six Tanzanian Ethnic Languages

### Tanzanian Ethnic Voices (EVOC) Speech Dataset

## Overview

The **Tanzanian Ethnic Voices (EVOC) Speech Dataset** is a multilingual
speech resource designed to support research and technology for
underrepresented Tanzanian languages: **Sukuma, Hehe, Zinza, Runyambo,
Subi, and Luguru**.

The corpus contains **91,872 recorded utterances** totaling
**462.07 hours of recorded audio** from
**405 canonical pseudonymous speaker groups**, with individual
**16 kHz mono, 16-bit PCM WAV** recordings and metadata in JSON Lines
format (`metadata.jsonl`). Language configurations can be loaded
independently for ASR, multilingual representation learning, language
identification, and computational language documentation.

**Text-reference note:** The `text` field is the original written
prompt presented during recording. It is **not necessarily an
independently verified word-for-word transcription** of the speech.
Researchers requiring precise reference transcriptions should
perform task-appropriate transcription checking.

**Dataset repository:** [Ethnic-Voices-Tz/ethnic-voices-tanzania](https://huggingface.co/datasets/Ethnic-Voices-Tz/ethnic-voices-tanzania)  
**Dataset DOI:** [10.57967/hf/11649](https://doi.org/10.57967/hf/11649)  
**License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/)

## Languages and dataset splits

| Language | Training (~70%) | Validation (~10%) | Testing (~20%) | Total |
|:--|--:|--:|--:|--:|
| Sukuma | 16,953 | 2,410 | 4,856 | 24,219 |
| Hehe | 16,427 | 2,347 | 4,693 | 23,467 |
| Zinza | 9,489 | 1,356 | 2,711 | 13,556 |
| Runyambo | 13,105 | 1,872 | 3,744 | 18,721 |
| Subi | 4,488 | 642 | 1,281 | 6,411 |
| Luguru | 3,849 | 551 | 1,098 | 5,498 |
| **Total** | **64,311** | **9,178** | **18,383** | **91,872** |

The three partitions are disjoint by **canonical pseudonymous speaker
ID**, not merely by recording. All recordings belonging to an
identified speaker appear in one partition. Exact proportions are
approximate because speaker groups have different numbers of clips.
The testing partition is held apart from training and validation;
it is **not** an independently transcribed, human-curated ASR benchmark.

## Audio duration by language and split

The released corpus contains **462.07 hours of recorded audio** across
**91,872 utterances**, contributed by **405 pseudonymous speaker groups**.
The duration breakdown is shown below alongside the total number of recordings
for each language.

| Language | Training (hours) | Validation (hours) | Testing (hours) | Total (hours) | Recordings |
|:--|--:|--:|--:|--:|--:|
| Sukuma | 75.13 | 10.88 | 20.81 | 106.82 | 24,219 |
| Hehe | 77.19 | 12.88 | 22.90 | 112.98 | 23,467 |
| Zinza | 58.51 | 9.00 | 16.79 | 84.31 | 13,556 |
| Runyambo | 59.42 | 7.21 | 18.36 | 84.99 | 18,721 |
| Subi | 25.65 | 4.36 | 10.62 | 40.63 | 6,411 |
| Luguru | 22.77 | 4.32 | 5.25 | 32.34 | 5,498 |
| **Total** | **318.67** | **48.66** | **94.73** | **462.07** | **91,872** |

**Exact cumulative recording duration:** 462:03:56.128 (hours:minutes:seconds),
equivalent to approximately **462.07 decimal hours**.

**Duration methodology:** Local 16 kHz PCM WAV durations were calculated
from sample-frame counts and cross-checked against the `duration_seconds`
values in all 18 local and published Hugging Face `metadata.jsonl` files
(published metadata revision: `72af4194ced16c84c284920d305a3f076ee7fa6a`).
The three methods agree at the reported two-decimal-hour precision.
These are **total recording hours, including silence and pauses**, not
voice-activity-only speech hours. Individual table entries are rounded
to two decimal places; displayed split totals may differ slightly from the
grand total when added after rounding.

## Data collection and content

The recordings were collected through structured read-prompt
activities. Each item contains the recorded speech and the original
prompt text associated with its collection entry. Pronunciation,
omissions, repetitions, background noise, and actual spoken content
can differ from the corresponding written prompt.

Demographic attributes are sourced from the original collection
records and mapped to the canonical speaker grouping. They are not
predicted from audio. Conflicting or missing source categories are
left blank rather than inferred.

## Audio and metadata structure

The dataset follows the Hugging Face **AudioFolder** layout. Each
language has a `train`, `validation`, and `test` subdirectory with
individual WAV files and a corresponding `metadata.jsonl`:

```text
data/
  sukuma/
    train/
      metadata.jsonl
      audio/<hash-prefix>/<utterance_id>.wav
    validation/
      metadata.jsonl
      audio/<hash-prefix>/<utterance_id>.wav
    test/
      metadata.jsonl
      audio/<hash-prefix>/<utterance_id>.wav
  hehe/
  zinza/
  runyambo/
  subi/
  luguru/
```

All other language folders use the same structure. Hash-prefix
folders limit the number of individual files per audio directory.

| Field | Description |
|:--|:--|
| `file_name` | Relative path to the associated WAV file |
| `utterance_id` | Pseudonymous utterance identifier |
| `text` | Original written reading prompt (not certified verbatim speech) |
| `speaker_id` | Canonical pseudonymous speaker grouping |
| `language` | Language of the recording |
| `prompt_id` | Written-prompt identifier |
| `duration_seconds` | Duration in seconds |
| `split` | `train`, `validation`, or `test` |
| `sample_rate` | Sample rate in hertz (16,000) |
| `channels` | Number of channels (1) |
| `codec` | Audio encoding (`pcm_s16le`) |
| `gender` | Source-recorded gender category, when available |
| `age_group` | Source-recorded age range |
| `education` | Standardized educational level |
| `occupation` | Recognized, standardized occupation label |
| `occupation_group` | Broader occupation category |
| `region` | Recorded administrative region |
| `district` | Recorded district |
| `recording_environment` | Setting recorded during collection |

Demographics appear with concise names for usability. Recorded
categories are retained when available, including rare combinations;
unrecognized free-text occupation responses are not copied verbatim.
A missing value is represented by an empty string. Source records
containing conflicting information for a speaker are not arbitrarily
resolved. `speaker_id` is stable across that speaker's recordings.

When loaded via Hugging Face Datasets, audio is accessed using the
`audio` feature linked from `file_name`.

## Quality assurance and limitations

Audio was screened for WAV-format compliance, exact-PCM duplicate conflicts, duration anomalies, voice activity, and selected prompt/audio plausibility issues. Targeted listening of sampled recordings from a **300-recording prioritized QA queue** identified unusable audio, discrepancies between spoken content and written prompts, partial or repeated readings, and a recording consistent with its prompt. These observations supported the screening procedures used to identify potentially problematic recordings. Consequently, **99.7% (299 of 300)** of the prioritized recordings were conservatively withheld from the initial release. The targeted review provided supporting quality-control evidence rather than comprehensive individual verification of the entire queue.

The resulting 91,872 recordings passed the applicable technical
release-selection criteria. These checks do not establish complete
word-for-word transcription accuracy or exhaustive linguistic and
dialect verification. Most text references are written prompts
rather than independently validated speech transcriptions.

## Loading the dataset

```python
from datasets import load_dataset

repo = "Ethnic-Voices-Tz/ethnic-voices-tanzania"
sukuma_test = load_dataset(repo, "sukuma", split="test", streaming=True)
sample = next(iter(sukuma_test))
print(sample["text"], sample["gender"], sample["occupation"])
```

Replace `sukuma` with `hehe`, `zinza`, `runyambo`, `subi`, or `luguru`,
and select `train`, `validation`, or `test` as needed. Streaming
allows iteration without downloading the entire dataset first.

## Research applications

- Low-resource speech recognition and transfer learning (with additional transcription verification for evaluation)
- Cross-lingual and multilingual acoustic modelling
- Speech representation and language identification research
- Analysis of speaker diversity and model performance across demographic groups
- Computational language documentation

## Ethics, access, and responsible use

Participant and institutional permissions for public distribution
and research reuse were confirmed by the project publisher.
Published metadata uses pseudonymous identifiers and excludes
participant names, phone numbers, contact addresses, Kobo IDs,
submission UUIDs, GPS coordinates, and private collection notes.
Pseudonymization does not guarantee that recorded voices are
unrecognizable to those already familiar with a speaker.
Users should respect participant privacy and refrain from
unauthorized re-identification or profiling.

## License and citation

The dataset is publicly available under the **Creative Commons Attribution
4.0 International (CC BY 4.0)** license. Subject to the license terms and
applicable rights, users may share and adapt the material, including for
commercial purposes, provided that appropriate attribution is given,
a link to the license is supplied, and changes are indicated when made.
See the [full license terms](https://creativecommons.org/licenses/by/4.0/).

Please cite the dataset using the following **preferred scholarly citation**
and identify the exact Hugging Face revision used for reproducibility:

```bibtex
@misc{telemala2026ethnicvoices,
  author    = {Telemala, Joseph P. and
               Nyamtiga, Baraka W. and
               Nyinondi, Onesmo S. and
               Lyimo, Neema N. and
               Msigwa, Wema L. and
               Ishengoma, Farian S.},
  title     = {Ethnic Voices Tanzania: A Multilingual Speech and Text Dataset for Six Tanzanian Ethnic Languages},
  year      = {2026},
  publisher = {Hugging Face},
  doi       = {10.57967/hf/11649},
  url       = {https://huggingface.co/datasets/Ethnic-Voices-Tz/ethnic-voices-tanzania}
}
```

## Project team and contributors

The project was conducted by a research team at **Sokoine University of Agriculture (SUA)** 
in collaboration with a researcher from Baraza la Kiswahili la Taifa (BAKITA) 
and language-community contributors and linguistic support personnel. 
The project **Ethnic Voices Tanzania** maintains the dataset repository; 
repository ownership does not replace attribution to the individual dataset authors. 

We acknowledge the contributions of participating speakers, local community
leaders, research assistants, translators, and language specialists across
the six language communities.

## Funding acknowledgment

This work was carried out with support from [lacunafund.org](http://lacunafund.org/) and google.org.

## Disclaimer

The views expressed herein do not necessarily represent those of Lacuna Fund, its Steering Committee, or CENIA.

## Maintenance and revisions

The ethnic-voices-tanzania corpus is an evolving research resource. Corrections
to prompt references, demographic categories, audio quality
annotations, or dataset partitions may be provided in subsequent
revisions. Users should record the Hugging Face commit revision
for reproducible research.

---

*Tanzanian Ethnic Voices (EVOC) — supporting speech technology for Tanzania's indigenous languages.*