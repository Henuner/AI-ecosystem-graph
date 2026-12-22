---
annotations_creators:
- machine-generated
language:
- ar
- arq
- en
language_bcp47:
- ar-DZ
language_creators:
- crowdsourced
- machine-generated
license: mit
multilinguality:
- translation
pretty_name: TinyStories Algerian Darija (Arabic Script)
size_categories:
- 10K<n<100K
source_datasets:
- roneneldan/TinyStories
tags:
- algerian-arabic
- algerian-darija
- darija
- tinystories
- children-stories
- dialectal-arabic
- parallel-corpus
- cultural-adaptation
- synthetic
- llm-pretraining
- slm
task_categories:
- translation
- text-generation
task_ids:
- text2text-generation
- language-modeling
dataset_info:
  features:
  - name: id
    dtype: int64
  - name: story_algerian_darija
    dtype: string
  - name: story_english_original
    dtype: string
  - name: darija_word_count
    dtype: int64
  - name: english_word_count
    dtype: int64
  - name: model
    dtype: string
  - name: timestamp
    dtype: string
  splits:
  - name: train
    num_bytes: 29452285
    num_examples: 11326
  download_size: 18319962
  dataset_size: 29452285
---

# TinyStories Algerian Darija: Parallel Children Stories Corpus & Cultural Adaptation Pipeline

[![Hugging Face Dataset](https://img.shields.io/badge/Hugging%20Face-Dataset-blue.svg)](https://huggingface.co/datasets/touati-kamel/TinyStories-Algerian-Darija)
[![Source: TinyStories](https://img.shields.io/badge/Source-roneneldan%2FTinyStories-orange.svg)](https://huggingface.co/datasets/roneneldan/TinyStories)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10%2B-green.svg)](https://www.python.org/)
[![Dataset Size](https://img.shields.io/badge/Stories-11.3k%20(11%2C326)-red.svg)](https://huggingface.co/datasets/touati-kamel/TinyStories-Algerian-Darija)
[![Format](https://img.shields.io/badge/Format-Parquet-purple.svg)](https://huggingface.co/datasets/touati-kamel/TinyStories-Algerian-Darija)

A large-scale, high-fidelity parallel corpus of **11,326 synthetically generated children stories** translated from Microsoft's [`roneneldan/TinyStories`](https://huggingface.co/datasets/roneneldan/TinyStories) and culturally localized into **authentic Algerian Arabic (الدارجة الجزائرية)** in clean Arabic script.

The dataset is engineered to train and evaluate Small Language Models (SLMs) and Low-Resource Dialectal LLMs on reasoning, narrative coherence, and fluent North African colloquial Arabic without Modern Standard Arabic (MSA / الفصحى) formal stiffening.

- **Hugging Face Hub:** [touati-kamel/TinyStories-Algerian-Darija](https://huggingface.co/datasets/touati-kamel/TinyStories-Algerian-Darija)
- **Primary Extraction & Adaptation Script:** [`tinystories_darija_pipeline.py`](tinystories_darija_pipeline.py)
- **Colab Notebook:** [`tinystories_darija_colab.ipynb`](tinystories_darija_colab.ipynb)

---

## Table of Contents

- [Dataset Overview](#dataset-overview)
- [Quickstart (Load with Python)](#quickstart-load-with-python)
- [Motivation & Linguistic Purpose](#motivation--linguistic-purpose)
- [Cultural Adaptation Methodology](#cultural-adaptation-methodology)
- [Quality Control & Authenticity Filtering](#quality-control--authenticity-filtering)
- [Dataset Schema & Field Descriptions](#dataset-schema--field-descriptions)
- [Sample Story Demonstrations](#sample-story-demonstrations)
- [Recommended Uses & Benchmarks](#recommended-uses--benchmarks)
- [License & Citation](#license--citation)

---

## Dataset Overview

| Attribute | Specification |
| :--- | :--- |
| **Total Stories** | **11,326 parallel story pairs** |
| **Total File Size** | **18.3 MB** (Compressed Snappy Parquet) / **29.5 MB** uncompressed |
| **Primary Split** | `train` |
| **Source Language** | English (`en`, from `roneneldan/TinyStories`) |
| **Target Language** | Algerian Arabic / Darija (`ar`, `arq`, `ar-DZ`) in clean Arabic script |
| **Vocabulary Level** | 3–8 years vocabulary, high semantic readability, clear moral themes |
| **Underlying Models** | Google Gemini 3.6 Flash / Gemini 3.5 Flash |
| **File Format** | Apache Parquet (Snappy compressed shards) |

---

## Quickstart (Load with Python)

### 1. Using Hugging Face `datasets`

```python
from datasets import load_dataset

# Stream or load the full dataset
dataset = load_dataset("touati-kamel/TinyStories-Algerian-Darija", split="train")

# Inspect sample story
sample = dataset[0]
print("--- Algerian Darija ---")
print(sample["story_algerian_darija"])
print("\n--- English Original ---")
print(sample["story_english_original"])
print(f"\nDarija Words: {sample['darija_word_count']} | English Words: {sample['english_word_count']}")
```

### 2. Using `pandas` directly from Parquet

```python
import pandas as pd

df = pd.read_parquet("hf://datasets/touati-kamel/TinyStories-Algerian-Darija/data/*.parquet")
print(f"Total stories loaded: {len(df):,}")
print(df[["id", "story_algerian_darija", "darija_word_count"]].head())
```

### 3. Using `polars` (Blazing Fast)

```python
import polars as pl

df = pl.read_parquet("hf://datasets/touati-kamel/TinyStories-Algerian-Darija/data/*.parquet")
print(df.schema)
print(df.select(["id", "story_algerian_darija", "darija_word_count"]).head(5))
```

---

## Motivation & Linguistic Purpose

Modern Large Language Models (LLMs) often struggle with colloquial Maghrebi Arabic varieties (Algerian, Moroccan, Tunisian Darija), frequently falling back into formal Modern Standard Arabic (الفصحى) or producing awkward literal word-for-word translations.

The original TinyStories benchmark demonstrated that language models with fewer than 10M parameters can produce coherent, grammatically correct English narratives when trained on simple, structured synthetic stories. **TinyStories-Algerian-Darija** bridges this gap for dialectal Arabic by providing:

1. **Colloquial Dialect Pretraining Data:** Clean, story-length narratives in authentic Algerian Darija that teach models syntax, storytelling, and vernacular morphology.
2. **True Cultural Localization:** Beyond literal translation, names, settings, expressions, and everyday objects are adapted into genuine Algerian contexts.
3. **Parallel Supervised Fine-Tuning (SFT):** The parallel English-Darija pairs serve as direct supervision for bi-directional machine translation, translation reasoning, and cross-lingual alignment.

---

## Cultural Adaptation Methodology

The pipeline in [`tinystories_darija_pipeline.py`](tinystories_darija_pipeline.py) enforces strict adaptation rules developed by native speakers:

### 1. Character Name Algerianization
English names are systematically mapped to common Algerian names across diverse demographics:
- `Lily` -> `مريم` (Meriem) / `لينة` (Lina) / `آية` (Aya) / `سيرين` (Sirine)
- `Tim` -> `أمين` (Amine) / `أنيس` (Anis) / `إياد` (Iyad) / `مهدي` (Mehdi)
- `Max` -> `بوبي` (Bobby) / `سيمبا` (Simba)
- `Mia` -> `لينة` (Lina) / `خديجة` (Khadidja)
- `Sam` -> `سامي` (Sami) / `يوسف` (Youssef) / `صهيب` (Sohaib)

### 2. Setting & Object Adaptation
- `backyard / garden` -> `الحوش` / `الجردينة`
- `neighborhood / street` -> `الحومة` / `الزنقة`
- `room` -> `شومبرة` / `البيت`
- `car / truck` -> `طوموبيل` / `كاميو`
- `baking / food` -> `كسرة` / `مقروط` / `كيكة` / `حلوة`

### 3. Oral Narrative Conventions
Stories adopt authentic Algerian oral story starters and closers:
- **Openers:** `"كان يا ما كان، في قديم الزمان..."`, `"واحد النهار..."`, `"يحكيو بلي..."`
- **Expressions:** `"طار بالفرحة"`, `"عنقها تعنيقة كبيرة"`, `"زهاو وفوتو نهار هايل"`, `"يعطيك الصحة"`

---

## Quality Control & Authenticity Filtering

Every translated narrative undergoes multi-layer automated verification before ingestion into Parquet shards:

```
Raw LLM Output
      |
      v
[1. Unicode NFKC Normalization]
      |
      v
[2. Control Characters & AI Artifact Scrubber]
      |
      v
[3. Repetition Loop & Hallucination Detector]
      |
      v
[4. Completeness & Terminal Punctuation Validator]
      |
      v
[5. Word Ratio Gate (0.45 <= Darija/English <= 3.5)]
      |
      v
[6. Authentic Darija Marker & Anti-Fusha Scanner]
      |
      v
Ingestion into Parquet Shard
```

### Verification Criteria

1. **Authentic Darija Markers:** Each story must contain genuine Algerian lexical tokens (`بزاف`, `شوية`, `هكا`, `برك`, `واش`, `شحال`, `ضرك`, `قعد`, `راح`, `جا`, `لقى`, `كاين`, `والو`, `تاع`, `نتاع`, `طوموبيل`, `حوش`, `جردينة`, `حومة`, `فرحان`, `زعفان`, `شباب`, `هايل`...). Translations lacking markers are rejected as Modern Standard Arabic leakage.
2. **Arabic Character Density:** Minimum 65% Arabic script characters, eliminating Latin artifacts or mixed text.
3. **No Truncation or Mid-Sentence Cutoffs:** Output must finish cleanly with terminal punctuation (`.`, `!`, `؟`). Stories ending with commas, conjunctions (`و`, `بصح`), or incomplete words are immediately retried.
4. **Repetition Cycle Eliminator:** N-gram scanner identifies and discards degenerate generation loops (`قعد يبكي قعد يبكي قعد يبكي...`).

---

## Dataset Schema & Field Descriptions

Each row in the dataset conforms to the schema below:

```json
{
  "id": 5,
  "story_algerian_darija": "كان يا ما كان، في واحد البحيرة كبيرة وشابة، كانت كاين فلوكة صغيورة لونها قهوي. هاد الفلوكة القهوية كانت تعجبها تلعب وتتكركب في الماء طول النهار...",
  "story_english_original": "Once upon a time, in a big lake, there was a brown kayak. The brown kayak liked to roll in the water all day long...",
  "darija_word_count": 116,
  "english_word_count": 138,
  "model": "gemini-3.6-flash",
  "timestamp": "2026-09-01T18:35:11Z"
}
```

### Field Definitions

| Column | Type | Description |
| :--- | :--- | :--- |
| `id` | `int64` | Identifier corresponding to the index in `roneneldan/TinyStories`. |
| `story_algerian_darija` | `string` | Complete story translated and culturally localized into authentic Algerian Arabic. |
| `story_english_original` | `string` | Original English story from `roneneldan/TinyStories`. |
| `darija_word_count` | `int64` | Total word count of the Algerian Darija story text. |
| `english_word_count` | `int64` | Total word count of the original English story text. |
| `model` | `string` | Generative AI model utilized for translation (`gemini-3.6-flash`, `gemini-3.5-flash`). |
| `timestamp` | `string` | ISO 8601 UTC timestamp of story generation. |

---

## Sample Story Demonstrations

### Example 1: The Brown Boat & Amine (`id: 5`)

**English Original:**
> Once upon a time, in a big lake, there was a brown kayak. The brown kayak liked to roll in the water all day long. It was very happy when it could roll and splash in the lake.
> One day, a little boy named Tim came to play with the brown kayak. Tim and the brown kayak rolled in the water together. They laughed and had a lot of fun. The sun was shining, and the water was warm.
> After a while, it was time for Tim to go home. He said goodbye to the brown kayak and gave it a big hug. The brown kayak was sad to see Tim go, but it knew they would play together again soon. So, the brown kayak kept rolling in the water, waiting for the next fun day with Tim.

**Algerian Darija Translation:**
> كان يا ما كان، في واحد البحيرة كبيرة وشابة، كانت كاين فلوكة صغيورة لونها قهوي. هاد الفلوكة القهوية كانت تعجبها تلعب وتتكركب في الماء طول النهار. كانت تفرح بزاف كي تطرش الماء وتتماوج في البحيرة.
> واحد النهار، جا طفل صغيور حباب واسمه أمين باش يلعب معاها. أمين والفلوكة القهوية بداو يتكركبو وتديهم الأمواج في الماء مع بعضهم. قعدوا يضحكوا وفرحانين بزاف. الشمش كانت ضاوية ومشرقة، والماء كان دافي وهايل.
> ومبعد شوية، لحق الوقت باش أمين يولي للدار. بقّى الخير للفلوكة القهوية وعنقها تعنيقة كبيرة. الفلوكة حزنت شوية كي شافته رايح، بصح كانت عارفة بلي رايحين يلعبوا كيفكيف عن قريب. على بيها كملت تلعب وتماوج في الماء، وتتسنى في النهار الشباب الجاي باش تلعب مع صاحبها أمين.

---

### Example 2: The Race in the Park (`id: 7`)

**English Original:**
> Once upon a time, in a peaceful town, there lived a little boy named Tim. Tim loved to run and play outside. One day, Tim saw a race in the park. He was excited and wanted to join the race.
> Tim went to his friend, Sarah, and said, "Let's start the race!" Sarah smiled and said, "Yes, let's go!" They lined up with the other kids and waited for the race to begin. When they heard the word "Go!", they started running as fast as they could.
> Tim and Sarah ran with all their speed, laughing and having fun. They could feel the wind in their hair as they raced to the finish line. In the end, Tim won the race and Sarah came in second. They were both so happy and proud of themselves. They celebrated with their friends and had a great day at the park.

**Algerian Darija Translation:**
> كان يا ما كان، في واحد المدينة هادية وشابة، كان كاين طفل صغير حشومي ومربوح اسمه أمين. أمين كان يموت على الجري واللعب برة في الهواء الطلق. واحد النهار، كان يدور في الجردينة وشاف مسابقة نتاع جري. طار بالفرحة وقرر باش يشارك فيها.
> راح أمين يجري عند صاحبته مريم وقال لها: "يا مريم، أيا نسابقوا كيفكيف!" تبسمت مريم وقالت له: "إيه، هيا بنا!" وقفو كامل الأطفال في سطر واحد، ويستناو غير فوقاش تبدأ المسابقة. غير سمعو كلمة "انطلق!"، بداو يجريو بأقصى سرعة عندهم.
> أمين ومريم كانو يجريو بكل قوتهم، يضحكو ومزهيين، والريح يضرب في شعرهم وهما رايحين لخط النهاية. في الأخير، أمين هو اللي وصل الأول وربح المسابقة، ومريم جات موراه في المرتبة الثانية. كانو الزوج فرحانين بزاف ومفتخرين برواحهم. زهاو واحتفلو مع صحابهم، وفوتو نهار هايل وشباب بزاف في الجردينة.

---

### Example 3: The Rescued Bird (`id: 12`)

**English Original:**
> One day, a girl named Mia went for a walk. She saw a big, scary house. It had a tall door and small windows. Mia was brave, so she went inside the house.
> In the house, Mia saw a birdcage. Inside the birdcage, there was a little bird. The bird was sad. It wanted to fly and be free. Mia wanted to help the bird.
> Mia opened the birdcage door. The bird flew out and was happy. It was not scary anymore. Mia and the bird were friends. They played and had fun all day.

**Algerian Darija Translation:**
> واحد النهار، خرجت بنيّة شاطرة اسمها مريم تدور وتتمشى. وهي تمشي، شافت دار كبيرة وتخوّف، بابها عالي وطاقتها صغار. وبما أن مريم كانت زاعمة وشجاعة وما تخافش، دخلت لداخل وتفرّجت واش كاين.
> داخل الدار، لقات مريم قفص. وجوّة القفص، كان كاين فرّوخ صغير، مسكين كان حزين ومغموم، حاب يطير في السما ويرجع حر. مريم حن قلبها عليه وحبت تعاونه.
> قربت مريم وفتحت باب القفص بشوية. الطير غير شاف الباب تحل، طار ورفرف بجناحيه وهو طاير بالفرحة، والدار ما بقاتش تخوّف كيما في الأول. ومِن ذاك النهار، مريم وذاك الطير ولاو حباب، وقعدوا يلعبوا ويزهاو كامل النهار.

---

## Recommended Uses & Benchmarks

- **Pretraining Small Language Models (SLMs):** Train lightweight decoder models (1M to 150M parameters) on synthetic Darija narrative data to explore grammar emergence in low-resource dialects.
- **Bi-Directional Machine Translation:** Benchmark English <-> Algerian Darija translation models.
- **Narrative Reasoning & Story Generation:** Evaluate prompt-based story completion in Arabic script Darija.
- **Speech Synthesis (TTS) & Audiobooks:** High-quality phonetic scripts for children voice synthesis in Algerian dialect.

---

## License & Citation

The dataset is shared under the **MIT License**. The original TinyStories dataset is licensed under **CDLA-Sharing-1.0** by Microsoft Corporation.

If you utilize this dataset in your research or application, please cite:

```bibtex
@dataset{touati2026tinystories_algerian_darija,
  author       = {Kamel Touati},
  title        = {TinyStories Algerian Darija: Parallel Children Stories Corpus & Cultural Adaptation},
  year         = {2026},
  publisher    = {Hugging Face},
  howpublished = {\url{https://huggingface.co/datasets/touati-kamel/TinyStories-Algerian-Darija}},
  note         = {Adapted from roneneldan/TinyStories}
}

@article{eldan2023tinystories,
  title        = {TinyStories: How Small Can Language Models Be and Still Speak Coherent English?},
  author       = {Ronen Eldan and Yuanzhi Li},
  journal      = {arXiv preprint arXiv:2305.07759},
  year         = {2023}
}
```
