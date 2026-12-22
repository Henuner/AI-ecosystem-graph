---
license: cc-by-sa-4.0
language: [en, es]
pretty_name: Telar
task_categories: [multiple-choice, question-answering, sentence-similarity, summarization, text-classification, text-generation, text-retrieval, translation]
size_categories: [1M<n<10M]
tags: [wikipedia, multitask, synthetic, decontaminated]
annotations_creators: [machine-generated]
language_creators: [found, machine-generated]
multilinguality: [multilingual, translation]
source_datasets: [original]
configs:
- config_name: classify-en
  data_files:
  - split: train
    path: data/classify-en/*/train-*.parquet
  - split: validation
    path: data/classify-en/*/validation-*.parquet
  - split: test
    path: data/classify-en/*/test-*.parquet
- config_name: classify-es
  data_files:
  - split: train
    path: data/classify-es/*/train-*.parquet
  - split: validation
    path: data/classify-es/*/validation-*.parquet
  - split: test
    path: data/classify-es/*/test-*.parquet
- config_name: cloze-en
  data_files:
  - split: train
    path: data/cloze-en/*/train-*.parquet
  - split: validation
    path: data/cloze-en/*/validation-*.parquet
  - split: test
    path: data/cloze-en/*/test-*.parquet
- config_name: cloze-es
  data_files:
  - split: train
    path: data/cloze-es/*/train-*.parquet
  - split: validation
    path: data/cloze-es/*/validation-*.parquet
  - split: test
    path: data/cloze-es/*/test-*.parquet
- config_name: corpus-en
  data_files:
  - split: train
    path: data/corpus-en/*/train-*.parquet
  - split: validation
    path: data/corpus-en/*/validation-*.parquet
  - split: test
    path: data/corpus-en/*/test-*.parquet
- config_name: corpus-es
  data_files:
  - split: train
    path: data/corpus-es/*/train-*.parquet
  - split: validation
    path: data/corpus-es/*/validation-*.parquet
  - split: test
    path: data/corpus-es/*/test-*.parquet
- config_name: definitions-en
  data_files:
  - split: train
    path: data/definitions-en/*/train-*.parquet
  - split: validation
    path: data/definitions-en/*/validation-*.parquet
  - split: test
    path: data/definitions-en/*/test-*.parquet
- config_name: definitions-es
  data_files:
  - split: train
    path: data/definitions-es/*/train-*.parquet
  - split: validation
    path: data/definitions-es/*/validation-*.parquet
  - split: test
    path: data/definitions-es/*/test-*.parquet
- config_name: facts-en
  data_files:
  - split: train
    path: data/facts-en/*/train-*.parquet
  - split: validation
    path: data/facts-en/*/validation-*.parquet
  - split: test
    path: data/facts-en/*/test-*.parquet
- config_name: facts-es
  data_files:
  - split: train
    path: data/facts-es/*/train-*.parquet
  - split: validation
    path: data/facts-es/*/validation-*.parquet
  - split: test
    path: data/facts-es/*/test-*.parquet
- config_name: parallel-en-es
  data_files:
  - split: train
    path: data/parallel-en-es/*/train-*.parquet
  - split: validation
    path: data/parallel-en-es/*/validation-*.parquet
  - split: test
    path: data/parallel-en-es/*/test-*.parquet
- config_name: qa-en
  default: true
  data_files:
  - split: train
    path: data/qa-en/*/train-*.parquet
  - split: validation
    path: data/qa-en/*/validation-*.parquet
  - split: test
    path: data/qa-en/*/test-*.parquet
- config_name: qa-es
  data_files:
  - split: train
    path: data/qa-es/*/train-*.parquet
  - split: validation
    path: data/qa-es/*/validation-*.parquet
  - split: test
    path: data/qa-es/*/test-*.parquet
- config_name: retrieval-en
  data_files:
  - split: train
    path: data/retrieval-en/*/train-*.parquet
  - split: validation
    path: data/retrieval-en/*/validation-*.parquet
  - split: test
    path: data/retrieval-en/*/test-*.parquet
- config_name: retrieval-es
  data_files:
  - split: train
    path: data/retrieval-es/*/train-*.parquet
  - split: validation
    path: data/retrieval-es/*/validation-*.parquet
  - split: test
    path: data/retrieval-es/*/test-*.parquet
- config_name: simplify-en
  data_files:
  - split: train
    path: data/simplify-en/*/train-*.parquet
  - split: validation
    path: data/simplify-en/*/validation-*.parquet
  - split: test
    path: data/simplify-en/*/test-*.parquet
- config_name: summarize-en
  data_files:
  - split: train
    path: data/summarize-en/*/train-*.parquet
  - split: validation
    path: data/summarize-en/*/validation-*.parquet
  - split: test
    path: data/summarize-en/*/test-*.parquet
- config_name: summarize-es
  data_files:
  - split: train
    path: data/summarize-es/*/train-*.parquet
  - split: validation
    path: data/summarize-es/*/validation-*.parquet
  - split: test
    path: data/summarize-es/*/test-*.parquet
- config_name: verified
  data_files:
  - split: train
    path: verified.parquet
---
# Telar

A multitask collection of 1,572,771 rows built from freely licensed sources, organised in 18 subsets (task × language) and split by subject area. It grows as new subtopics are added. Last update: 2026-12-21.

## Quick start

```python
from datasets import load_dataset

qa = load_dataset("Jayoru/telar", "qa-en")
# a single area of a subset:
area = load_dataset("Jayoru/telar", data_files={"train": "data/qa-en/behavior/train-*.parquet"})
```

## Subsets

| subset | task | rows | areas | measured precision |
|---|---|---:|---:|---:|
| [`classify-en`](#classify-en) | Topic classification | 46,106 | 20 | 82.4% |
| [`classify-es`](#classify-es) | Topic classification | 16,691 | 20 | 82.4% |
| [`cloze-en`](#cloze-en) | Cloze | 79,710 | 21 | 82.4% |
| [`cloze-es`](#cloze-es) | Cloze | 33,551 | 21 | 82.4% |
| [`corpus-en`](#corpus-en) | Clean corpus | 215,051 | 21 | – |
| [`corpus-es`](#corpus-es) | Clean corpus | 74,620 | 21 | – |
| [`definitions-en`](#definitions-en) | Definitions | 16,602 | 21 | 88.5% |
| [`definitions-es`](#definitions-es) | Definitions | 7,959 | 21 | 88.5% |
| [`facts-en`](#facts-en) | Wikidata fact QA | 24,744 | 21 | 97.0% |
| [`facts-es`](#facts-es) | Wikidata fact QA | 12,196 | 21 | 97.0% |
| [`parallel-en-es`](#parallel-en-es) | Parallel sentences | 94,619 | 21 | 93.3% |
| [`qa-en`](#qa-en) | Grounded QA | 453,481 | 21 | 98.4% |
| [`qa-es`](#qa-es) | Grounded QA | 56,066 | 21 | 98.4% |
| [`retrieval-en`](#retrieval-en) | Retrieval pairs | 317,800 | 21 | 93.1% |
| [`retrieval-es`](#retrieval-es) | Retrieval pairs | 119,683 | 21 | 93.1% |
| [`simplify-en`](#simplify-en) | Text simplification | 1,497 | 21 | 82.6% |
| [`summarize-en`](#summarize-en) | Summarization | 1,405 | 21 | 87.2% |
| [`summarize-es`](#summarize-es) | Summarization | 990 | 21 | 87.2% |

Splits (train 90 % / validation 5 % / test 5 %) are assigned by a hash of the source document, so no document appears in two splits. Every row has an `area` and a `topic` (subtopic) column.

## classify-en

**Topic classification** · 46,106 rows. Text passages labelled with their subtopic from the category tree. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 2,036 | 96 | 111 |
| `communication` | 568 | 56 | 9 |
| `culture` | 1,007 | 44 | 58 |
| `economy` | 2,271 | 113 | 93 |
| `energy` | 2,526 | 165 | 111 |
| `engineering` | 2,538 | 135 | 168 |
| `food-and-drink` | 1,900 | 102 | 78 |
| `geography` | 782 | 33 | 40 |
| `government` | 1,609 | 101 | 113 |
| `health` | 4,694 | 254 | 398 |
| `history` | 2,868 | 214 | 142 |
| `language` | 1,598 | 60 | 137 |
| `law` | 1,350 | 119 | 59 |
| `mass-media` | 1,344 | 84 | 68 |
| `mathematics` | 2,871 | 176 | 140 |
| `philosophy` | 1,712 | 123 | 112 |
| `politics` | 3,163 | 167 | 142 |
| `religion` | 1,188 | 55 | 84 |
| `science` | 2,786 | 176 | 124 |
| `technology` | 2,635 | 108 | 92 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `text` | string | Passage. |
| `label` | string | Subtopic label. |
| `parent` | string | Parent category. |
| `root` | string | Root area. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "52d23aee35bb1e7b",
 "text": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit. Abuse can come in many forms, such as: physical or verbal maltreatment, injury, assault, violation, rape, unjust practices, crimes, or other types of aggression. Some sources describe …",
 "label": "Abuse",
 "parent": "Human behavior",
 "root": "Behavior",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **82.4%** (95% CI 59.0%–93.8%) on 17 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. Rows kept only if a cross-validated logistic regression on e5 embeddings gives their label probability >= 0.80 (confident learning). 66.7% before the label-confidence filter, which keeps ~70% of the correct rows

Removed in this release: `low_label_confidence` 174,706, `verified_wrong` 4.

## classify-es

**Topic classification** · 16,691 rows. Text passages labelled with their subtopic from the category tree. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 1,134 | 35 | 76 |
| `communication` | 137 | 3 | 1 |
| `culture` | 553 | 22 | 65 |
| `economy` | 1,002 | 33 | 74 |
| `energy` | 1,113 | 62 | 71 |
| `engineering` | 766 | 82 | 77 |
| `food-and-drink` | 508 | 33 | 32 |
| `geography` | 34 | 0 | 0 |
| `government` | 496 | 26 | 34 |
| `health` | 1,298 | 49 | 82 |
| `history` | 1,106 | 73 | 59 |
| `language` | 544 | 28 | 59 |
| `law` | 231 | 36 | 9 |
| `mass-media` | 527 | 47 | 8 |
| `mathematics` | 1,035 | 69 | 72 |
| `philosophy` | 725 | 102 | 44 |
| `politics` | 1,039 | 49 | 33 |
| `religion` | 364 | 12 | 8 |
| `science` | 1,202 | 50 | 85 |
| `technology` | 1,089 | 43 | 45 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `text` | string | Passage. |
| `label` | string | Subtopic label. |
| `parent` | string | Parent category. |
| `root` | string | Root area. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "3ad18fb60c0ec03c",
 "text": "El abuso (del latín “abusus”, “ab” = contra y “usus”; uso o sea que significa un uso contrario al correcto o indicado) se refiere a quien utiliza un derecho en forma excesiva, extralimitada, impropia o injusta, como por ejemplo jugar con los sentimientos de alguien al regalarle una caja enorme llena…",
 "label": "Abuso",
 "parent": "Comportamiento humano",
 "root": "Behavior",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso",
 "source_title": "Abuso",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **82.4%** (95% CI 59.0%–93.8%) on 17 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. Rows kept only if a cross-validated logistic regression on e5 embeddings gives their label probability >= 0.80 (confident learning). 66.7% before the label-confidence filter, which keeps ~70% of the correct rows

Removed in this release: `low_label_confidence` 60,510, `verified_wrong` 5.

## cloze-en

**Cloze** · 79,710 rows. Fill-in-the-blank (`____`) multiple choice: a concept from its definition, mentions of other articles of the subtopic, and years. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 3,490 | 160 | 138 |
| `communication` | 413 | 34 | 11 |
| `culture` | 5,055 | 326 | 318 |
| `economy` | 4,894 | 290 | 195 |
| `education` | 872 | 6 | 49 |
| `energy` | 3,012 | 134 | 165 |
| `engineering` | 3,485 | 164 | 252 |
| `food-and-drink` | 3,288 | 190 | 179 |
| `geography` | 4,481 | 156 | 227 |
| `government` | 3,668 | 272 | 204 |
| `health` | 3,496 | 198 | 240 |
| `history` | 7,613 | 413 | 339 |
| `language` | 3,496 | 130 | 207 |
| `law` | 2,127 | 118 | 77 |
| `mass-media` | 2,152 | 222 | 88 |
| `mathematics` | 2,083 | 135 | 126 |
| `philosophy` | 2,488 | 161 | 161 |
| `politics` | 4,348 | 154 | 201 |
| `religion` | 3,587 | 181 | 187 |
| `science` | 3,249 | 190 | 129 |
| `technology` | 4,779 | 345 | 162 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `options` | list<item: string> | Answer options. |
| `answer` | string | Answer. |
| `answer_index` | int64 | Index of the correct option. |
| `kind` | string | Generation pattern. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "c85f5f3c232dadad",
 "question": "____ is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit.",
 "options": [
  "Cruelty",
  "Abusive supervision",
  "Bullying",
  "Abuse"
 ],
 "answer": "Abuse",
 "answer_index": 3,
 "kind": "concept",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **82.4%** (95% CI 66.5%–91.7%) on 34 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. year blanks are often unanswerable without the article

Removed in this release: `duplicate` 1,492, `verified_wrong` 6.

## cloze-es

**Cloze** · 33,551 rows. Fill-in-the-blank (`____`) multiple choice: a concept from its definition, mentions of other articles of the subtopic, and years. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 1,449 | 106 | 81 |
| `communication` | 108 | 5 | 2 |
| `culture` | 1,500 | 28 | 90 |
| `economy` | 1,266 | 55 | 84 |
| `education` | 329 | 10 | 10 |
| `energy` | 1,295 | 78 | 47 |
| `engineering` | 1,487 | 139 | 56 |
| `food-and-drink` | 1,069 | 64 | 59 |
| `geography` | 3,366 | 298 | 116 |
| `government` | 2,228 | 327 | 65 |
| `health` | 1,199 | 54 | 47 |
| `history` | 2,301 | 140 | 106 |
| `language` | 1,352 | 92 | 86 |
| `law` | 893 | 150 | 67 |
| `mass-media` | 940 | 68 | 38 |
| `mathematics` | 1,509 | 78 | 51 |
| `philosophy` | 972 | 99 | 45 |
| `politics` | 1,485 | 64 | 112 |
| `religion` | 1,203 | 118 | 42 |
| `science` | 1,906 | 83 | 82 |
| `technology` | 2,167 | 92 | 93 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `options` | list<item: string> | Answer options. |
| `answer` | string | Answer. |
| `answer_index` | int64 | Index of the correct option. |
| `kind` | string | Generation pattern. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "1e515ac08c6f9cb9",
 "question": "El ____ (del latín “abusus”, “ab” = contra y “usus”; uso o sea que significa un uso contrario al correcto o indicado) se refiere a quien utiliza un derecho en forma excesiva, extralimitada, impropia o injusta, como por ejemplo jugar con los sentimientos de alguien al regalarle una caja enorme llena …",
 "options": [
  "Violencia doméstica",
  "Bullying sexual",
  "Abuso",
  "Prejuicio"
 ],
 "answer": "Abuso",
 "answer_index": 2,
 "kind": "concept",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso",
 "source_title": "Abuso",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **82.4%** (95% CI 66.5%–91.7%) on 34 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. year blanks are often unanswerable without the article

Removed in this release: `duplicate` 545, `verified_wrong` 8.

## corpus-en

**Clean corpus** · 215,051 rows. Clean text per subtopic. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 12,408 | 698 | 627 |
| `communication` | 1,250 | 79 | 29 |
| `culture` | 12,285 | 531 | 715 |
| `economy` | 9,919 | 651 | 412 |
| `education` | 2,894 | 108 | 134 |
| `energy` | 11,403 | 582 | 546 |
| `engineering` | 12,498 | 692 | 841 |
| `food-and-drink` | 7,923 | 431 | 482 |
| `geography` | 6,086 | 319 | 438 |
| `government` | 8,690 | 558 | 399 |
| `health` | 14,340 | 808 | 910 |
| `history` | 9,372 | 601 | 550 |
| `language` | 12,691 | 654 | 780 |
| `law` | 6,660 | 367 | 274 |
| `mass-media` | 4,177 | 266 | 241 |
| `mathematics` | 9,113 | 557 | 490 |
| `philosophy` | 9,003 | 577 | 580 |
| `politics` | 10,823 | 488 | 582 |
| `religion` | 6,934 | 391 | 465 |
| `science` | 12,592 | 690 | 646 |
| `technology` | 12,627 | 666 | 508 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `text` | string | Passage. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "52d23aee35bb1e7b",
 "text": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit. Abuse can come in many forms, such as: physical or verbal maltreatment, injury, assault, violation, rape, unjust practices, crimes, or other types of aggression. Some sources describe …",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Removed in this release: `duplicate` 5,765.

## corpus-es

**Clean corpus** · 74,620 rows. Clean text per subtopic. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 4,349 | 278 | 259 |
| `communication` | 188 | 4 | 3 |
| `culture` | 3,091 | 147 | 180 |
| `economy` | 3,013 | 175 | 154 |
| `education` | 988 | 30 | 21 |
| `energy` | 4,146 | 232 | 167 |
| `engineering` | 4,071 | 209 | 217 |
| `food-and-drink` | 1,963 | 109 | 118 |
| `geography` | 2,476 | 143 | 124 |
| `government` | 2,739 | 151 | 135 |
| `health` | 4,221 | 210 | 221 |
| `history` | 4,485 | 274 | 231 |
| `language` | 3,318 | 205 | 198 |
| `law` | 1,543 | 144 | 74 |
| `mass-media` | 1,576 | 90 | 77 |
| `mathematics` | 3,536 | 221 | 163 |
| `philosophy` | 3,460 | 309 | 212 |
| `politics` | 4,236 | 274 | 248 |
| `religion` | 2,870 | 228 | 190 |
| `science` | 6,014 | 255 | 368 |
| `technology` | 4,846 | 218 | 225 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `text` | string | Passage. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "3ad18fb60c0ec03c",
 "text": "El abuso (del latín “abusus”, “ab” = contra y “usus”; uso o sea que significa un uso contrario al correcto o indicado) se refiere a quien utiliza un derecho en forma excesiva, extralimitada, impropia o injusta, como por ejemplo jugar con los sentimientos de alguien al regalarle una caja enorme llena…",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso",
 "source_title": "Abuso",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Removed in this release: `duplicate` 2,586.

## definitions-en

**Definitions** · 16,602 rows. Term and definition from each article's first sentence, plus hyponym-hypernym pairs from Hearst patterns (`kind=hearst`, noisier). No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 796 | 42 | 45 |
| `communication` | 107 | 8 | 5 |
| `culture` | 906 | 42 | 51 |
| `economy` | 734 | 49 | 28 |
| `education` | 234 | 7 | 11 |
| `energy` | 898 | 36 | 44 |
| `engineering` | 1,052 | 57 | 76 |
| `food-and-drink` | 857 | 39 | 38 |
| `geography` | 392 | 24 | 28 |
| `government` | 643 | 41 | 24 |
| `health` | 949 | 63 | 53 |
| `history` | 671 | 34 | 37 |
| `language` | 1,067 | 45 | 63 |
| `law` | 452 | 25 | 18 |
| `mass-media` | 481 | 33 | 26 |
| `mathematics` | 764 | 49 | 40 |
| `philosophy` | 587 | 30 | 36 |
| `politics` | 648 | 39 | 32 |
| `religion` | 469 | 27 | 26 |
| `science` | 1,005 | 60 | 49 |
| `technology` | 1,274 | 71 | 65 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `term` | string | Defined term. |
| `definition` | string | Definition. |
| `genus` | string | Hypernym, when found. |
| `kind` | string | Generation pattern. |
| `question` | string | Question. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "cb527c6ed8631880",
 "term": "Abuse",
 "definition": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit.",
 "genus": null,
 "kind": "lead",
 "question": "What is Abuse?",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **88.5%** (95% CI 71.0%–96.0%) on 26 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: truncated genus, circular or sub-page definitions

Removed in this release: `duplicate` 421, `verified_wrong` 6.

## definitions-es

**Definitions** · 7,959 rows. Term and definition from each article's first sentence, plus hyponym-hypernym pairs from Hearst patterns (`kind=hearst`, noisier). No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 434 | 31 | 25 |
| `communication` | 44 | 2 | 0 |
| `culture` | 349 | 15 | 17 |
| `economy` | 296 | 15 | 21 |
| `education` | 117 | 5 | 3 |
| `energy` | 484 | 24 | 26 |
| `engineering` | 497 | 26 | 20 |
| `food-and-drink` | 363 | 20 | 22 |
| `geography` | 227 | 15 | 10 |
| `government` | 246 | 11 | 16 |
| `health` | 407 | 23 | 23 |
| `history` | 376 | 24 | 14 |
| `language` | 423 | 28 | 24 |
| `law` | 159 | 18 | 6 |
| `mass-media` | 268 | 21 | 12 |
| `mathematics` | 426 | 18 | 23 |
| `philosophy` | 352 | 25 | 17 |
| `politics` | 335 | 22 | 22 |
| `religion` | 216 | 18 | 12 |
| `science` | 578 | 30 | 31 |
| `technology` | 575 | 25 | 27 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `term` | string | Defined term. |
| `definition` | string | Definition. |
| `genus` | string | Hypernym, when found. |
| `kind` | string | Generation pattern. |
| `question` | string | Question. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "0c918a86afaecbe0",
 "term": "Abuso de autoridad",
 "definition": "El abuso de autoridad, también conocido como abuso de poder o abuso de funciones, es el uso indebido de una posición de poder para obtener beneficios personales, imponer control sobre otros o causar daño.",
 "genus": null,
 "kind": "lead",
 "question": "¿Qué es Abuso de autoridad?",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso_de_autoridad",
 "source_title": "Abuso de autoridad",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **88.5%** (95% CI 71.0%–96.0%) on 26 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: truncated genus, circular or sub-page definitions

Removed in this release: `duplicate` 285, `verified_wrong` 5.

## facts-en

**Wikidata fact QA** · 24,744 rows. Template questions over Wikidata facts (CC0) about the subtopic's articles; `options` holds distractors taken from the same property. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 962 | 59 | 62 |
| `communication` | 90 | 0 | 3 |
| `culture` | 1,706 | 110 | 93 |
| `economy` | 954 | 57 | 67 |
| `education` | 434 | 17 | 20 |
| `energy` | 935 | 53 | 51 |
| `engineering` | 1,264 | 64 | 93 |
| `food-and-drink` | 999 | 52 | 56 |
| `geography` | 1,211 | 54 | 70 |
| `government` | 1,580 | 98 | 63 |
| `health` | 1,163 | 76 | 59 |
| `history` | 1,269 | 68 | 57 |
| `language` | 1,656 | 87 | 64 |
| `law` | 656 | 24 | 48 |
| `mass-media` | 1,113 | 69 | 52 |
| `mathematics` | 602 | 45 | 45 |
| `philosophy` | 833 | 46 | 32 |
| `politics` | 1,331 | 62 | 60 |
| `religion` | 967 | 58 | 52 |
| `science` | 1,265 | 71 | 59 |
| `technology` | 1,320 | 77 | 81 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `answer` | string | Answer. |
| `options` | list<item: string> | Answer options. |
| `answer_index` | int64 | Index of the correct option. |
| `property` | string | Wikidata property id. |
| `subject` | string | Wikidata subject label. |
| `subject_qid` | string | Wikidata subject id. |
| `article_url` | string | Wikipedia article of the subject. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "5ecbed7329bd23c1",
 "question": "What broader concept is monopoly a type of?",
 "answer": "market structure",
 "options": [
  "bullying",
  "harassment",
  "moral panic",
  "market structure"
 ],
 "answer_index": 3,
 "property": "P279",
 "subject": "monopoly",
 "subject_qid": "Q43637",
 "article_url": "https://en.wikipedia.org/wiki/Monopoly",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://www.wikidata.org/wiki/Q43637",
 "source_title": "monopoly",
 "license": "cc0-1.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **97.0%** (95% CI 84.7%–99.5%) on 33 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: ambiguous subjects

Removed in this release: `duplicate` 450, `verified_wrong` 4.

## facts-es

**Wikidata fact QA** · 12,196 rows. Template questions over Wikidata facts (CC0) about the subtopic's articles; `options` holds distractors taken from the same property. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 457 | 32 | 26 |
| `communication` | 34 | 0 | 0 |
| `culture` | 571 | 40 | 26 |
| `economy` | 489 | 12 | 17 |
| `education` | 153 | 4 | 12 |
| `energy` | 496 | 32 | 26 |
| `engineering` | 488 | 20 | 25 |
| `food-and-drink` | 370 | 13 | 15 |
| `geography` | 705 | 44 | 47 |
| `government` | 793 | 59 | 29 |
| `health` | 550 | 36 | 28 |
| `history` | 849 | 54 | 52 |
| `language` | 553 | 43 | 23 |
| `law` | 297 | 8 | 20 |
| `mass-media` | 616 | 43 | 30 |
| `mathematics` | 464 | 24 | 24 |
| `philosophy` | 576 | 30 | 42 |
| `politics` | 867 | 38 | 45 |
| `religion` | 541 | 14 | 40 |
| `science` | 638 | 38 | 50 |
| `technology` | 483 | 27 | 18 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `answer` | string | Answer. |
| `options` | list<item: string> | Answer options. |
| `answer_index` | int64 | Index of the correct option. |
| `property` | string | Wikidata property id. |
| `subject` | string | Wikidata subject label. |
| `subject_qid` | string | Wikidata subject id. |
| `article_url` | string | Wikipedia article of the subject. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "d3df7a9a70e6eacc",
 "question": "¿De qué es un tipo o subclase abuso de autoridad?",
 "answer": "abuso de poder",
 "options": [
  "violencia de pareja",
  "violación",
  "abuso de poder",
  "concepto político"
 ],
 "answer_index": 2,
 "property": "P279",
 "subject": "abuso de autoridad",
 "subject_qid": "Q15966660",
 "article_url": "https://es.wikipedia.org/wiki/Abuso_de_autoridad",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://www.wikidata.org/wiki/Q15966660",
 "source_title": "abuso de autoridad",
 "license": "cc0-1.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **97.0%** (95% CI 84.7%–99.5%) on 33 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: ambiguous subjects

Removed in this release: `duplicate` 225, `verified_wrong` 1.

## parallel-en-es

**Parallel sentences** · 94,619 rows. English-Spanish sentence pairs mined from interlanguage-linked articles with a multilingual margin score (WikiMatrix style) plus number, length and language filters. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 5,317 | 221 | 353 |
| `communication` | 1,092 | 60 | 2 |
| `culture` | 6,079 | 579 | 122 |
| `economy` | 5,024 | 237 | 55 |
| `education` | 958 | 0 | 28 |
| `energy` | 3,216 | 116 | 166 |
| `engineering` | 5,477 | 211 | 674 |
| `food-and-drink` | 2,084 | 95 | 69 |
| `geography` | 4,215 | 212 | 510 |
| `government` | 5,748 | 490 | 329 |
| `health` | 4,812 | 399 | 129 |
| `history` | 5,169 | 419 | 253 |
| `language` | 5,437 | 194 | 178 |
| `law` | 1,773 | 6 | 45 |
| `mass-media` | 1,422 | 113 | 161 |
| `mathematics` | 2,160 | 66 | 37 |
| `philosophy` | 5,248 | 377 | 502 |
| `politics` | 5,976 | 516 | 53 |
| `religion` | 5,313 | 277 | 106 |
| `science` | 4,300 | 420 | 92 |
| `technology` | 4,320 | 406 | 201 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `en` | string | English sentence. |
| `es` | string | Spanish sentence. |
| `cosine` | double | Cosine between both sentences (multilingual e5). |
| `margin` | double | Ratio margin score (Artetxe and Schwenk, 2019). |
| `source_url_es` | string | URL of the Spanish article. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "349df13f36c37764",
 "en": "Canons 992–997 of the 1983 Code of Canon Law provide a general regulation of indulgences.",
 "es": "El Código de Derecho Canónico de 1983 las regula detalladamente en su Libro IV, Parte I, Título IV, Capítulo IV, cánones 992 al 997.",
 "cosine": 0.905,
 "margin": 1.06,
 "source_url_es": "https://es.wikipedia.org/wiki/Indulgencia",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Indulgence",
 "source_title": "Indulgence",
 "license": "cc-by-sa-4.0",
 "lang": "en-es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **93.3%** on 120 rows (2026-11-25). Random sample of mined pairs labelled by Claude Sonnet. faithful translations; 5.8% partial, 0.8% wrong, 0% broken

Removed in this release: `duplicate` 2,308.

## qa-en

**Grounded QA** · 453,481 rows. Question-answer pairs written by an LLM from `context`, then checked without any LLM (lexical and sentence-level semantic grounding, a verbatim `evidence` quote, standalone-question rules, PII, license and 13-gram benchmark decontamination checks). They may still contain errors.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 21,535 | 1,245 | 1,288 |
| `communication` | 4,045 | 282 | 162 |
| `culture` | 23,607 | 1,093 | 1,532 |
| `economy` | 19,260 | 1,370 | 697 |
| `education` | 6,359 | 174 | 238 |
| `energy` | 21,714 | 1,097 | 806 |
| `engineering` | 29,536 | 1,691 | 2,247 |
| `food-and-drink` | 16,333 | 936 | 1,158 |
| `geography` | 11,672 | 481 | 699 |
| `government` | 17,290 | 1,225 | 971 |
| `health` | 32,580 | 1,749 | 2,205 |
| `history` | 23,836 | 1,586 | 1,190 |
| `language` | 27,476 | 1,295 | 1,668 |
| `law` | 14,565 | 765 | 697 |
| `mass-media` | 9,106 | 491 | 595 |
| `mathematics` | 16,467 | 862 | 732 |
| `philosophy` | 15,533 | 729 | 1,125 |
| `politics` | 29,578 | 1,316 | 1,407 |
| `religion` | 15,103 | 708 | 1,157 |
| `science` | 22,216 | 1,370 | 1,274 |
| `technology` | 30,426 | 1,679 | 1,252 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `answer` | string | Answer. |
| `context` | string | Source passage the QA pair was written from. |
| `evidence` | string | Verbatim sentence of `context` that supports the answer (checked by fuzzy match). |
| `qtype` | string | Question type: definicion, causa, comparacion, cifra, proceso, ejemplo or relacion. |
| `generator` | string | LLM that wrote the row. |
| `support` | double | Max e5 cosine between the answer and a context sentence. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "0088c7e2a91b61f3",
 "question": "What is the general definition of abuse?",
 "answer": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit.",
 "context": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit. Abuse can come in many forms, such as: physical or verbal maltreatment, injury, assault, violation, rape, unjust practices, crimes, or other types of aggression. Some sources describe …",
 "evidence": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit.",
 "qtype": "definicion",
 "generator": "nvidia/nemotron-3-ultra-550b-a55b",
 "support": 0.971,
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **98.4%** (95% CI 91.4%–99.7%) on 62 rows (2026-11-25). Held-out blind sample of published rows (generator with verbatim evidence, lexical grounding 0.75), labelled by Claude Sonnet (95% agreement with Claude Opus on a 300-row calibration set).

Removed in this release: `no_evidence` 1,618, `duplicate` 161.

Generators: `minimaxai/minimax-m3.1-flash` 173,671, `zai-org/glm-5.3-flash` 110,070, `nvidia/nemotron-3-ultra-550b-a55b` 100,658, `glm-4.5-flash` 37,987, `openai/gpt-oss-20b` 12,644, `glm-4.7-flash` 7,367, `qwen/qwen3.8-27b` 6,963, `openai/gpt-oss-120b` 3,025, `openai/gpt-oss-120b@runcrate` 232, `nvidia/nemotron-3-ultra-550b-a55b:free` 146, `nvidia/nemotron-3.5-lightning:free` 144, `ministral-3b-latest` 135, `gemini-3.5-flash-lite` 83, `ministral-8b-latest` 82, `qwen/qwen3.8-27b@munito` 77, `@cf/openai/gpt-oss-120b` 50, `gemini-3.6-flash` 49, `nvidia/nemotron-3-ultra-550b-a55b@requesty` 34, `deepseek-ai/deepseek-v4.1-flash-1017` 22, `baidu/ernie-5.5-flash-preview:free` 18, `nvidia/nemotron-3.5-super-vl:free` 15, `deepseek-ai/DeepSeek-V4.1-Flash` 5, `google/gemma-4-31b-it` 4.

## qa-es

**Grounded QA** · 56,066 rows. Question-answer pairs written by an LLM from `context`, then checked without any LLM (lexical and sentence-level semantic grounding, a verbatim `evidence` quote, standalone-question rules, PII, license and 13-gram benchmark decontamination checks). They may still contain errors.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 2,895 | 167 | 165 |
| `communication` | 456 | 0 | 6 |
| `culture` | 2,767 | 99 | 227 |
| `economy` | 1,456 | 78 | 165 |
| `education` | 481 | 4 | 27 |
| `energy` | 3,135 | 117 | 83 |
| `engineering` | 3,794 | 195 | 108 |
| `food-and-drink` | 2,184 | 102 | 134 |
| `geography` | 1,964 | 70 | 78 |
| `government` | 2,540 | 81 | 144 |
| `health` | 3,161 | 236 | 188 |
| `history` | 3,328 | 71 | 330 |
| `language` | 2,978 | 192 | 119 |
| `law` | 1,229 | 185 | 51 |
| `mass-media` | 1,716 | 111 | 73 |
| `mathematics` | 2,180 | 164 | 86 |
| `philosophy` | 2,634 | 190 | 155 |
| `politics` | 2,612 | 136 | 163 |
| `religion` | 2,478 | 182 | 116 |
| `science` | 2,988 | 165 | 99 |
| `technology` | 3,778 | 192 | 58 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `question` | string | Question. |
| `answer` | string | Answer. |
| `context` | string | Source passage the QA pair was written from. |
| `evidence` | string | Verbatim sentence of `context` that supports the answer (checked by fuzzy match). |
| `qtype` | string | Question type: definicion, causa, comparacion, cifra, proceso, ejemplo or relacion. |
| `generator` | string | LLM that wrote the row. |
| `support` | double | Max e5 cosine between the answer and a context sentence. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "7b7d1f2940160265",
 "question": "¿Qué significa el término 'abuso' según su etimología?",
 "answer": "El abuso significa un uso contrario al correcto o indicado, proveniente del latín 'abusus' que se compone de 'ab' (contra) y 'usus' (uso).",
 "context": "El abuso (del latín “abusus”, “ab” = contra y “usus”; uso o sea que significa un uso contrario al correcto o indicado) se refiere a quien utiliza un derecho en forma excesiva, extralimitada, impropia o injusta, como por ejemplo jugar con los sentimientos de alguien al regalarle una caja enorme llena…",
 "evidence": "El abuso (del latín 'abusus', 'ab' = contra y 'usus'; uso o sea que significa un uso contrario al correcto o indicado)",
 "qtype": "definicion",
 "generator": "glm-4.5-flash",
 "support": 0.94,
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso",
 "source_title": "Abuso",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **98.4%** (95% CI 91.4%–99.7%) on 62 rows (2026-11-25). Held-out blind sample of published rows (generator with verbatim evidence, lexical grounding 0.75), labelled by Claude Sonnet (95% agreement with Claude Opus on a 300-row calibration set).

Removed in this release: `no_evidence` 3,198, `duplicate` 4.

Generators: `minimaxai/minimax-m3.1-flash` 29,733, `zai-org/glm-5.3-flash` 9,040, `nvidia/nemotron-3-ultra-550b-a55b` 7,302, `glm-4.5-flash` 6,463, `qwen/qwen3.8-27b` 2,427, `glm-4.7-flash` 984, `openai/gpt-oss-20b` 47, `openai/gpt-oss-120b` 28, `gemini-3.6-flash` 9, `gemini-3.8-flash` 9, `ministral-3b-latest` 9, `ministral-8b-latest` 9, `nvidia/nemotron-3.5-lightning:free` 6.

## retrieval-en

**Retrieval pairs** · 317,800 rows. Query-passage pairs (inverse cloze task, section headings and questions) with hard negatives mined by embeddings outside the positive's article. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 17,705 | 918 | 875 |
| `communication` | 1,918 | 111 | 44 |
| `culture` | 18,435 | 889 | 1,100 |
| `economy` | 15,350 | 1,002 | 617 |
| `education` | 4,159 | 137 | 176 |
| `energy` | 17,251 | 865 | 902 |
| `engineering` | 17,764 | 946 | 1,270 |
| `food-and-drink` | 11,396 | 617 | 665 |
| `geography` | 9,471 | 441 | 696 |
| `government` | 12,638 | 859 | 623 |
| `health` | 20,763 | 1,091 | 1,381 |
| `history` | 14,865 | 888 | 808 |
| `language` | 19,748 | 989 | 1,167 |
| `law` | 9,886 | 484 | 382 |
| `mass-media` | 5,995 | 432 | 335 |
| `mathematics` | 13,077 | 874 | 658 |
| `philosophy` | 12,975 | 941 | 840 |
| `politics` | 16,266 | 647 | 830 |
| `religion` | 10,290 | 530 | 659 |
| `science` | 18,037 | 1,055 | 874 |
| `technology` | 18,469 | 1,007 | 717 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `query` | string | Search query. |
| `positive` | string | Relevant passage. |
| `negatives` | list<item: string> | Hard negatives mined with embeddings. |
| `query_type` | string | How the query was built. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "56fe7e2df8a16c9a",
 "query": "Abuse of authority includes harassment, interference, pressure, and inappropriate requests or favors.",
 "positive": "Abuse is the act of improper usage or treatment of a person or thing, often to unfairly or improperly gain benefit. Abuse can come in many forms, such as: physical or verbal maltreatment, injury, assault, violation, rape, unjust practices, crimes, or other types of aggression. Some sources describe …",
 "negatives": [
  "Emotional abuse is often abusive behaviour that is not physical in nature, but effects a person’s emotions, thoughts, fe…",
  "This chapter aims to examine the significant link between abusive relationships and emotional dependency; The Australian…",
  "Abusive relationships are interpersonal connections where one partner seeks to exert power and control over the other th…"
 ],
 "query_type": "ict",
 "area": "behavior",
 "topic": "Abuse",
 "source_url": "https://en.wikipedia.org/wiki/Abuse",
 "source_title": "Abuse",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **93.1%** (95% CI 78.0%–98.1%) on 29 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: ICT queries whose passage does not answer them

Removed in this release: `duplicate` 9,286, `verified_wrong` 5.

## retrieval-es

**Retrieval pairs** · 119,683 rows. Query-passage pairs (inverse cloze task, section headings and questions) with hard negatives mined by embeddings outside the positive's article. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 7,014 | 466 | 401 |
| `communication` | 739 | 41 | 14 |
| `culture` | 4,782 | 205 | 335 |
| `economy` | 5,282 | 300 | 385 |
| `education` | 1,543 | 49 | 34 |
| `energy` | 6,623 | 388 | 258 |
| `engineering` | 6,642 | 350 | 304 |
| `food-and-drink` | 3,656 | 224 | 193 |
| `geography` | 4,270 | 356 | 200 |
| `government` | 3,968 | 225 | 249 |
| `health` | 7,223 | 300 | 321 |
| `history` | 6,652 | 404 | 337 |
| `language` | 5,693 | 343 | 376 |
| `law` | 3,349 | 333 | 135 |
| `mass-media` | 2,298 | 139 | 104 |
| `mathematics` | 5,876 | 344 | 251 |
| `philosophy` | 4,859 | 424 | 298 |
| `politics` | 6,691 | 405 | 347 |
| `religion` | 4,103 | 354 | 287 |
| `science` | 8,834 | 389 | 530 |
| `technology` | 7,555 | 307 | 326 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `query` | string | Search query. |
| `positive` | string | Relevant passage. |
| `negatives` | list<item: string> | Hard negatives mined with embeddings. |
| `query_type` | string | How the query was built. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "ea9631be4f7af1fa",
 "query": "Abuso de poder, álbum de Adrián Barilari.",
 "positive": "El abuso (del latín “abusus”, “ab” = contra y “usus”; uso o sea que significa un uso contrario al correcto o indicado) se refiere a quien utiliza un derecho en forma excesiva, extralimitada, impropia o injusta, como por ejemplo jugar con los sentimientos de alguien al regalarle una caja enorme llena…",
 "negatives": [
  "Muchos jóvenes son asesinados o se suicidan todos los años debido a la dedovshchina. The New York Times informó que en 2…",
  "El distanciamiento parental puede perjudicar el desarrollo del vínculo y el apego del niño hacia sus padres,   lo que in…",
  "Según la Organización Mundial de la Salud, 3 de cada 10 adolescentes denuncian que sufren violencia en el noviazgo. Por …"
 ],
 "query_type": "ict",
 "area": "behavior",
 "topic": "Abuso",
 "source_url": "https://es.wikipedia.org/wiki/Abuso",
 "source_title": "Abuso",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-11-25"
}
```

</details>

Measured precision: **93.1%** (95% CI 78.0%–98.1%) on 29 rows (2026-11-26). Held-out blind half of a 60-row random sample (2/3 English, 1/3 Spanish) of the published export, labelled by Claude Sonnet. errors: ICT queries whose passage does not answer them

Removed in this release: `duplicate` 4,134, `verified_wrong` 2.

## simplify-en

**Text simplification** · 1,497 rows. English Wikipedia lead paired with the Simple English Wikipedia lead of the same article, kept only when the simple side is shorter-sentenced and shares the content. No LLM.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 65 | 3 | 6 |
| `communication` | 17 | 1 | 0 |
| `culture` | 117 | 5 | 9 |
| `economy` | 85 | 5 | 4 |
| `education` | 21 | 0 | 0 |
| `energy` | 63 | 1 | 3 |
| `engineering` | 59 | 1 | 5 |
| `food-and-drink` | 89 | 5 | 6 |
| `geography` | 81 | 1 | 8 |
| `government` | 57 | 3 | 5 |
| `health` | 77 | 3 | 6 |
| `history` | 82 | 6 | 2 |
| `language` | 134 | 5 | 11 |
| `law` | 35 | 1 | 1 |
| `mass-media` | 41 | 5 | 3 |
| `mathematics` | 29 | 4 | 2 |
| `philosophy` | 58 | 5 | 8 |
| `politics` | 71 | 2 | 2 |
| `religion` | 38 | 2 | 0 |
| `science` | 57 | 2 | 2 |
| `technology` | 66 | 8 | 4 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `complex` | string | English Wikipedia lead. |
| `simple` | string | Simple English Wikipedia lead of the same article. |
| `title` | string | Article title. |
| `source_url_simple` | string | URL of the Simple English Wikipedia article. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "bb1eb72fdb35f7af",
 "complex": "The campaign for the neologism \"santorum\" started with a contest held in May 2003 by Dan Savage, a sex columnist and LGBTQ rights activist. In response to then-US senator Rick Santorum's views on homosexuality and comments about same sex marriage, Savage asked his readers to create a definition for …",
 "simple": "The campaign for the neologism \"santorum\" started with a contest held in May 2003 by Dan Savage. Savage is a sex columnist and LGBT rights activist. He asked his readers to create a definition for the word \"santorum\" in response to then-U.S. Senator Rick Santorum's opinions about homosexuality, and …",
 "title": "Campaign for the neologism \"santorum\"",
 "source_url_simple": "https://simple.wikipedia.org/wiki/Campaign_for_\"santorum\"_neologism",
 "area": "behavior",
 "topic": "Anal sex",
 "source_url": "https://en.wikipedia.org/wiki/Campaign_for_the_neologism_%22santorum%22",
 "source_title": "Campaign for the neologism \"santorum\"",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-12-10"
}
```

</details>

Measured precision: **82.6%** (95% CI 62.9%–93.0%) on 23 rows (2026-11-27). Held-out blind half of a 42-pair pilot from 14 subtopics, labelled by Claude Sonnet (simple side conveys the main content, is simpler and does not contradict). only ~15% of articles have a Simple English counterpart

Removed in this release: `duplicate` 65.

## summarize-en

**Summarization** · 1,405 rows. Wikipedia section as input; 2-6 sentence summary written by an LLM, each sentence backed by a verbatim quote from the section.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 92 | 3 | 8 |
| `communication` | 29 | 2 | 4 |
| `culture` | 65 | 3 | 1 |
| `economy` | 14 | 1 | 1 |
| `education` | 16 | 0 | 0 |
| `energy` | 95 | 5 | 0 |
| `engineering` | 100 | 3 | 22 |
| `food-and-drink` | 54 | 3 | 8 |
| `geography` | 56 | 1 | 3 |
| `government` | 78 | 7 | 7 |
| `health` | 62 | 2 | 0 |
| `history` | 30 | 0 | 2 |
| `language` | 99 | 6 | 1 |
| `law` | 54 | 5 | 5 |
| `mass-media` | 29 | 1 | 8 |
| `mathematics` | 70 | 2 | 7 |
| `philosophy` | 58 | 5 | 4 |
| `politics` | 57 | 0 | 1 |
| `religion` | 34 | 2 | 2 |
| `science` | 77 | 1 | 4 |
| `technology` | 90 | 5 | 1 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `document` | string | Wikipedia section that is summarised. |
| `summary` | string | Summary written by an LLM; each sentence is backed by one quote in `evidence`. |
| `evidence` | list<item: string> | Verbatim sentence of `context` that supports the answer (checked by fuzzy match). |
| `title` | string | Article title. |
| `generator` | string | LLM that wrote the row. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "04229ce6d96c3f4d",
 "document": "The abundance of nerve endings in the anal region and rectum can make anal sex pleasurable for men and women. The internal and external sphincter muscles control the opening and closing of the anus; these muscles, which are sensitive membranes made up of many nerve endings, facilitate pleasure or pa…",
 "summary": "Anal sex can be pleasurable for men and women because the anal region and rectum contain abundant nerve endings, while the internal and external sphincter muscles help control penetration and mediate pleasure or pain. Anal stimulation may indirectly stimulate the clitoris through shared sensory nerv…",
 "evidence": [
  "The abundance of nerve endings in the anal region and rectum can make anal sex pleasurable for men and women. The intern…",
  "Indirect stimulation of the clitoris through anal penetration may be caused by the shared sensory nerves, especially the…",
  "In a male receptive partner, being anally penetrated can produce a pleasurable sensation due to the object of insertion …",
  "Researchers say adequate application of a personal lubricant, relaxation, and communication between sexual partners are …"
 ],
 "title": "Anal sex: Anatomy and stimulation",
 "generator": "minimaxai/minimax-m3.1-flash",
 "area": "behavior",
 "topic": "Anal sex",
 "source_url": "https://en.wikipedia.org/wiki/Anal_sex",
 "source_title": "Anal sex: Anatomy and stimulation",
 "license": "cc-by-sa-4.0",
 "lang": "en",
 "retrieved_at": "2026-12-10"
}
```

</details>

Measured precision: **87.2%** (95% CI 74.8%–94.0%) on 47 rows (2026-11-27). Held-out blind half of 100 LLM summaries of Wikipedia sections (2/3 English) from 30 topics, each sentence backed by a verbatim quote and checked for lexical grounding and entity support; labelled by Claude Sonnet with the full section. English 27/29, Spanish 14/18; errors: claims presented as facts, missing main ideas

Removed in this release: `duplicate` 9.

Generators: `minimaxai/minimax-m3.1-flash` 738, `glm-4.5-flash` 310, `qwen/qwen3.8-27b` 243, `zai-org/glm-5.3-flash` 66, `nvidia/nemotron-3-ultra-550b-a55b` 28, `glm-4.7-flash` 19, `openai/gpt-oss-20b` 1.

## summarize-es

**Summarization** · 990 rows. Wikipedia section as input; 2-6 sentence summary written by an LLM, each sentence backed by a verbatim quote from the section.

| area | train | validation | test |
|---|---:|---:|---:|
| `behavior` | 77 | 5 | 6 |
| `communication` | 17 | 0 | 0 |
| `culture` | 39 | 0 | 3 |
| `economy` | 42 | 0 | 5 |
| `education` | 12 | 0 | 0 |
| `energy` | 36 | 1 | 1 |
| `engineering` | 84 | 6 | 0 |
| `food-and-drink` | 28 | 0 | 0 |
| `geography` | 36 | 4 | 3 |
| `government` | 16 | 5 | 6 |
| `health` | 55 | 0 | 1 |
| `history` | 46 | 3 | 3 |
| `language` | 55 | 5 | 2 |
| `law` | 22 | 3 | 1 |
| `mass-media` | 20 | 0 | 1 |
| `mathematics` | 55 | 3 | 3 |
| `philosophy` | 27 | 6 | 5 |
| `politics` | 51 | 3 | 5 |
| `religion` | 24 | 5 | 0 |
| `science` | 70 | 2 | 4 |
| `technology` | 72 | 4 | 2 |

<details><summary>Fields and example</summary>

| field | type | description |
|---|---|---|
| `id` | string | Stable row id (hash of the text fields). |
| `document` | string | Wikipedia section that is summarised. |
| `summary` | string | Summary written by an LLM; each sentence is backed by one quote in `evidence`. |
| `evidence` | list<item: string> | Verbatim sentence of `context` that supports the answer (checked by fuzzy match). |
| `title` | string | Article title. |
| `generator` | string | LLM that wrote the row. |
| `area` | string | Subject area. |
| `topic` | string | Subtopic from the Wikipedia category tree. |
| `source_url` | string | URL of the source document (attribution). |
| `source_title` | string | Title of the source document. |
| `license` | string | License of the source, kept per row. |
| `lang` | string | Language code. |
| `retrieved_at` | string | Date the source was retrieved. |

```json
{
 "id": "5a43928c37d3faac",
 "document": "Emplazada en la parte más alta del cementerio, erigido a su vez en las faldas del Montealegre, junto al Claustro de San Francisco, la estatua, a tamaño natural y realizada en hierro fundido al igual que la verja que rodea el panteón, compuesto de dos losas y presidido por una estructura de formas su…",
 "summary": "La estatua de Magdalena arrodillada, realizada en hierro fundido, se emplaza en el cementerio junto al Claustro de San Francisco y presenta una pose de profundo recogimiento con las manos entrelazadas sobre el pecho. La vestimenta de la escultura destaca por pliegues de gran longitud y suavidad que …",
 "evidence": [
  "Emplazada en la parte más alta del cementerio, erigido a su vez en las faldas del Montealegre, junto al Claustro de San …",
  "la túnica y el manto que luce la escultura poseen una caída caracterizada por pliegues de gran longitud y suavidad... El…",
  "En cuanto al rostro, este exhibe una belleza idealizada al tiempo que una tristeza contenida que invita a la redención d…",
  "En términos generales, la pieza responde a los cánones estéticos de finales del siglo xix, hallándose firmemente encuadr…"
 ],
 "title": "Magdalena arrodillada: Diseño",
 "generator": "qwen/qwen3.8-27b",
 "area": "behavior",
 "topic": "Arrodillado",
 "source_url": "https://es.wikipedia.org/wiki/Magdalena_arrodillada",
 "source_title": "Magdalena arrodillada: Diseño",
 "license": "cc-by-sa-4.0",
 "lang": "es",
 "retrieved_at": "2026-12-14"
}
```

</details>

Measured precision: **87.2%** (95% CI 74.8%–94.0%) on 47 rows (2026-11-27). Held-out blind half of 100 LLM summaries of Wikipedia sections (2/3 English) from 30 topics, each sentence backed by a verbatim quote and checked for lexical grounding and entity support; labelled by Claude Sonnet with the full section. English 27/29, Spanish 14/18; errors: claims presented as facts, missing main ideas

Removed in this release: `duplicate` 15.

Generators: `minimaxai/minimax-m3.1-flash` 490, `glm-4.5-flash` 236, `qwen/qwen3.8-27b` 114, `zai-org/glm-5.3-flash` 100, `nvidia/nemotron-3-ultra-550b-a55b` 31, `glm-4.7-flash` 14, `openai/gpt-oss-20b` 4, `zai-org/GLM-5.3` 1.

## Verified sample

`verified` lists 240 published rows (by `id` and `config`) that were checked against their full source document during the blind precision audits and judged correct. Rows judged wrong in those audits are removed from the release. The check was done by an LLM annotator (Claude Sonnet), not by humans.

| config | verified rows |
|---|---:|
| `classify-en` | 23 |
| `classify-es` | 12 |
| `cloze-en` | 34 |
| `cloze-es` | 12 |
| `definitions-en` | 35 |
| `definitions-es` | 15 |
| `facts-en` | 36 |
| `facts-es` | 19 |
| `retrieval-en` | 35 |
| `retrieval-es` | 19 |

## Training utility

LoRA (r=16, 1 epoch) on Qwen2.5-1.5B base. Every arm trains on the same 16,000 SQuAD rows plus 8,000 extra rows; only the extra rows change. Accuracy is the letter chosen by log-likelihood on Belebele eng_Latn (900 questions) and ARC-Easy test (2,376). Differences are in accuracy points, with a 95% bootstrap interval over training seeds. Each criterion was fixed before training.

| subset added | compared with | benchmark | Δ accuracy (pt) | 95% CI | seeds | criterion |
|---|---|---|---:|---|---:|---|
| `qa-en` | 8,000 more SQuAD rows | Belebele | +12.9 | [+6.0, +20.0] | 8 | primary, passed |
| `qa-en` | 8,000 more SQuAD rows | ARC-Easy | +7.6 | [+4.6, +11.2] | 5 | secondary |
| `qa-en` | 8,000 rows of neural-bridge/rag-dataset-12000 (GPT-4 grounded QA) | ARC-Easy | +3.8 | [+0.7, +7.2] | 5 | primary, passed |
| `cloze-en` | the same 8,000 extra SQuAD rows as 4-option multiple choice (format control) | ARC-Easy | +1.8 | [+1.0, +2.6] | 5 | partial (passes on ARC-Easy only); under investigation |

One small model and two multiple-choice benchmarks: treat these as evidence for using Telar as a complement to other data, not as a general guarantee. Most of the gain from cloze-en comes from its multiple-choice format.

## Quality checks

Every row passed automatic checks without any LLM before release: required fields, free license, PII patterns, encoding, language id, near-duplicates and task-specific rules (for LLM-written QA, lexical grounding of the answer in its passage and a verbatim evidence quote).

## Decontamination

Rows sharing any 13-gram (lower-cased word tokens, as in GPT-3) with the evaluation splits of these benchmarks are removed: `rajpurkar/squad`, `rajpurkar/squad_v2`, `google/xquad`, `facebook/mlqa`, `PlanTL-GOB-ES/SQAC`, `hotpotqa/hotpot_qa`, `miracl/miracl`, `mandarjoshi/trivia_qa`, `google/boolq`, `cais/mmlu`, `openai/MMMLU`, `allenai/ai2_arc`, `BSC-LT/openbookqa-es`, `openlanguagedata/flores_plus`.

## Licenses and attribution

| license | rows |
|---|---:|
| `cc-by-sa-4.0` | 1,331,456 |
| `cc-by-4.0` | 189,327 |
| `cc0-1.0` | 41,298 |
| `cc-by-3.0` | 6,603 |
| `cc-pdm-1.0` | 2,908 |
| `cc-by-sa-3.0` | 908 |
| `cc-by-2.0` | 175 |
| `cc-by-sa-2.0` | 78 |
| `cc-by-2.5` | 16 |
| `cc-by-sa-2.5` | 2 |

The dataset license is the most restrictive one present: share-alike sources (e.g. Wikipedia, CC BY-SA) keep that license in anything derived from them. Each row carries its own `license`, `source_url` and `source_title` for attribution. To keep only CC BY / CC0 rows:

```python
ds = ds.filter(lambda r: not r['license'].startswith('cc-by-sa'))
```

| main sources | rows |
|---|---:|
| en.wikipedia.org | 931,093 |
| es.wikipedia.org | 265,105 |
| doi.org | 120,080 |
| en.wikibooks.org | 58,527 |
| wikidata.org | 36,940 |
| en.wikiversity.org | 34,859 |
| arxiv.org | 23,800 |
| europepmc.org | 17,028 |
| en.wikisource.org | 9,855 |
| dx.doi.org | 9,547 |
| es.wikibooks.org | 8,898 |
| es.wikiversity.org | 6,722 |

LLM-written subsets list their generator per row; check each model's terms before using its outputs to train other models.

## Citation

```bibtex
@misc{telar,
  title  = {Telar},
  author = {Jayoru},
  year   = {2026},
  url    = {https://huggingface.co/datasets/Jayoru/telar}
}
```
