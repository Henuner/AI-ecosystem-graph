---
annotations_creators:
- no-annotation
language_creators:
- found
- machine-generated
multilinguality:
- multilingual
- translation
source_datasets:
- original
task_categories:
- translation
- text-generation
license:
- mit
- cc-by-nc-4.0
license_link: https://huggingface.co/datasets/jknafou/TransCorpus-bio#licence-per-config
config_licenses:
  eng_Latn: mit
  spa_Latn: mit
  fra_Latn: mit
  deu_Latn: mit
  hin_Deva: mit
  por_Latn: cc-by-nc-4.0
  grn_Latn: cc-by-nc-4.0
language:
- en
- es
- fr
- de
- hi
- pt
- gn
tags:
- arxiv:2609.26347
- life-sciences
- clinical
- biomedical
- bio
- medical
- biology
- synthetic
pretty_name: TransCorpus-bio
size_categories:
- 100M<n<1B
translations:
- config_name: spa_Latn
  source_config: eng_Latn
  toolkit: TransCorpus Toolkit
  toolkit_url: https://github.com/jknafou/TransCorpus
  model: M2M-100 1.2B
  model_url: https://huggingface.co/facebook/m2m100_1.2B
- config_name: fra_Latn
  source_config: eng_Latn
  toolkit: TransCorpus Toolkit
  toolkit_url: https://github.com/jknafou/TransCorpus
  model: M2M-100 1.2B
  model_url: https://huggingface.co/facebook/m2m100_1.2B
- config_name: deu_Latn
  source_config: eng_Latn
  toolkit: TransCorpus Toolkit
  toolkit_url: https://github.com/jknafou/TransCorpus
  model: M2M-100 1.2B
  model_url: https://huggingface.co/facebook/m2m100_1.2B
- config_name: hin_Deva
  source_config: eng_Latn
  toolkit: TransCorpus Toolkit
  toolkit_url: https://github.com/jknafou/TransCorpus
  model: M2M-100 1.2B
  model_url: https://huggingface.co/facebook/m2m100_1.2B
- config_name: por_Latn
  source_config: eng_Latn
  toolkit: RhoZeta
  toolkit_url: https://github.com/jknafou/RhoZeta
  toolkit_version: 3.0.0.dev0
  model: jknafou/nllb-200-3.3B-ct2-float16
  model_url: https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6
  source_repo: jknafou/TransCorpus-bio
  source_revision: 8acb700ae506675e90fd909092577b1f4be15b87
  model_id: e44998d1060419fc
  conversion: CTranslate2 4.8.1 float16 conversion of facebook/nllb-200-3.3B (revision 1a07f7d1), published as jknafou/nllb-200-3.3B-ct2-float16
  model_repo: jknafou/nllb-200-3.3B-ct2-float16
  model_revision: 5f068e82ee1c5756e230f6c9813436321de13bb6
  base_model: facebook/nllb-200-3.3B
  model_bin_sha256: 7a67df402a9db669e212ba4b7ef78548ac6a38470aae9b6e0938797096e790f8
  decoding:
    patience: 2
  repair:
  - decimal
  - hyphen
  - paren
  layout: full
  join:
    key:
    - pmid
    row: _rhozeta.src
  treat:
    accession: keep
    acronym: translate
    cite: keep
    cjk_punct: fullwidth
    date: localize
    display_math: keep
    docket: localize
    doi: keep
    email: keep
    emoji: keep
    fence: keep
    figure: localize
    format: text
    formula: keep
    gene: keep
    hashtag: keep
    html: tags
    html_tag: keep
    indented: keep
    inline_code: keep
    inline_math: keep
    layout: keep
    list_marker: keep
    measure: localize
    mention: keep
    money: localize
    name: translate
    number: localize
    para_tag: keep
    percent: localize
    placeholder: keep
    pmid: keep
    product: keep
    quote: translate
    quote_marks: target
    refnum: keep
    statute: keep
    table: cells
    template: keep
    ticker: keep
    truncation: retry
    url: keep
  license: cc-by-nc-4.0
  provenance: por_Latn/PROVENANCE.json
  source_splits:
    train: eng_Latn
  columns:
  - text
  source_tokens: 7518772286
  source_sentences: 200787601
  source_tokens_distinct: 7486443511
  source_tokens_counted: NLLB-200 tokenizer, the sentences as segmented, without special tokens
  plans:
    train: d4b34d9619305489
  compute:
    covers:
      complete: false
      units: 1433
      of_units: 4313
      rows: 7167136
      of_rows: 21567136
      from: '2026-11-18'
      to: '2026-11-19'
    gpu_hours_busy: 667.09
    gpu_hours_allocated: 754.29
    kwh_gpu_nvml: 168.003
    kwh_gpu_nvml_sets: 165.47
    kwh_per_million_source_tokens: 0.0596
    source_tokens: 2819318624
    retranslated_source_tokens: 154297830
    gpus:
    - NVIDIA A100 80GB PCIe
    - NVIDIA A100-PCIE-40GB
    - NVIDIA GeForce RTX 2080 Ti
    - NVIDIA GeForce RTX 3090
    - NVIDIA GeForce RTX 4090
    - NVIDIA GeForce RTX 5090
    - NVIDIA H100 NVL
    - NVIDIA H200 NVL
    - NVIDIA RTX 5000 Ada Generation
    - NVIDIA RTX A5000
    - NVIDIA RTX A5500
    - NVIDIA RTX A6000
    - NVIDIA RTX PRO 4500 Blackwell
    - NVIDIA RTX PRO 6000 Blackwell Server Edition
    - NVIDIA TITAN RTX
    kwh_cpu_rapl: 12.506
- config_name: grn_Latn
  source_config: eng_Latn
  toolkit: RhoZeta
  toolkit_url: https://github.com/jknafou/RhoZeta
  toolkit_version: 3.0.0
  model: jknafou/nllb-200-3.3B-ct2-float16
  model_url: https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6
  source_repo: jknafou/TransCorpus-bio
  source_revision: 0a37acbc1d4db9dcb2c173cf74563d5cc75ea3ca
  model_id: e44998d1060419fc
  conversion: CTranslate2 4.8.1 float16 conversion of facebook/nllb-200-3.3B (revision 1a07f7d1), published as jknafou/nllb-200-3.3B-ct2-float16
  model_repo: jknafou/nllb-200-3.3B-ct2-float16
  model_revision: 5f068e82ee1c5756e230f6c9813436321de13bb6
  base_model: facebook/nllb-200-3.3B
  model_bin_sha256: 7a67df402a9db669e212ba4b7ef78548ac6a38470aae9b6e0938797096e790f8
  decoding:
    patience: 2
  repair:
  - decimal
  - digits
  - hyphen
  - list_space
  - number_added
  - paren
  - paren_added2
  - terminal
  layout: full
  join:
    key:
    - pmid
    row: _rhozeta.src
  treat:
    accession: keep
    acronym: translate
    cite: keep
    cjk_punct: fullwidth
    date: localize
    display_math: keep
    docket: localize
    doi: keep
    email: keep
    emoji: keep
    fence: keep
    figure: localize
    format: text
    formula: keep
    gene: keep
    hashtag: keep
    html: tags
    html_tag: keep
    indented: keep
    inline_code: keep
    inline_math: keep
    layout: keep
    list_marker: keep
    measure: localize
    mention: keep
    money: localize
    name: translate
    number: localize
    para_tag: keep
    percent: localize
    placeholder: keep
    pmid: keep
    product: keep
    quote: translate
    quote_marks: target
    refnum: keep
    statute: keep
    table: cells
    template: keep
    ticker: keep
    truncation: retry
    url: keep
  license: cc-by-nc-4.0
  provenance: grn_Latn/PROVENANCE.json
  source_splits:
    train: eng_Latn
  columns:
  - text
  source_tokens: 7519167712
  source_sentences: 200799863
  source_tokens_distinct: 7486818969
  source_tokens_counted: NLLB-200 tokenizer, the sentences as segmented, without special tokens
  plans:
    train: b8c8b4f7e5688aac
  compute:
    covers:
      complete: true
      units: 4313
      of_units: 4313
      rows: 21567136
      of_rows: 21567136
      from: '2026-11-26'
      to: '2026-11-28'
    gpu_hours_busy: 1688.77
    gpu_hours_allocated: 1745.48
    kwh_gpu_nvml: 419.464
    kwh_gpu_nvml_sets: 417.128
    kwh_per_million_source_tokens: 0.056
    source_tokens: 7486818969
    retranslated_source_tokens: 485351902
    gpus:
    - NVIDIA A100 80GB PCIe
    - NVIDIA A100-PCIE-40GB
    - NVIDIA GeForce RTX 2080 Ti
    - NVIDIA GeForce RTX 3090
    - NVIDIA GeForce RTX 4090
    - NVIDIA GeForce RTX 5090
    - NVIDIA H100 NVL
    - NVIDIA RTX 5000 Ada Generation
    - NVIDIA RTX A5000
    - NVIDIA RTX A5500
    - NVIDIA RTX A6000
    - NVIDIA RTX PRO 4500 Blackwell
    - NVIDIA RTX PRO 6000 Blackwell Server Edition
    - NVIDIA TITAN RTX
    - Tesla V100-PCIE-32GB
    kwh_cpu_rapl: 23.346
configs:
- config_name: eng_Latn
  default: true
  data_files:
  - split: train
    path: eng_Latn/train-*.parquet
- config_name: spa_Latn
  data_files:
  - split: train
    path: spa_Latn/train-*.parquet
- config_name: fra_Latn
  data_files:
  - split: train
    path: fra_Latn/train-*.parquet
- config_name: deu_Latn
  data_files:
  - split: train
    path: deu_Latn/train-*.parquet
- config_name: hin_Deva
  data_files:
  - split: train
    path: hin_Deva/train-*.parquet
- config_name: por_Latn
  data_files:
  - split: train
    path: por_Latn/train-*.parquet
- config_name: grn_Latn
  data_files:
  - split: train
    path: grn_Latn/train-*.parquet
---

<img alt="TransCorpus-bio, powered by RhoZeta" src="https://huggingface.co/datasets/jknafou/TransCorpus-bio/resolve/main/assets/logo/transcorpus-bio-header-auto.svg" width="800">

**TransCorpus-bio** is 21.6 million PubMed abstracts (title + abstract) in English and their machine translations, about 30 GB of text per language, one config per language, each recording the toolkit and the model that produced it (the table below and the `translations` field of this card's metadata).

## From the TransCorpus Toolkit to RhoZeta

Spanish, French, German and Hindi were translated with the [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) (fairseq, [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B), 100 languages), the tool of the [TransBERT paper](https://arxiv.org/abs/2609.26347). The toolkit is discontinued: its successor, [RhoZeta](https://github.com/jknafou/RhoZeta), translated Portuguese and translates every language added from now on.

RhoZeta translates any Hugging Face dataset with [NLLB-200 3.3B](https://huggingface.co/facebook/nllb-200-3.3B) (200 languages), on whichever Slurm clusters its user reaches by ssh, and never translates the same sentence twice. Portuguese was translated on three clusters at once and 16 GPU types, with every row and unit on record and the GPU energy of its last two days measured (the sections from *Source* down).

## Languages

| Config | Language | Rows | Translated with | Model |
|---|---|---|---|---|
| `eng_Latn` (default) | English | 21,567,136 | source (original PubMed text) | – |
| `spa_Latn` | Spanish | 21,567,136 | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `fra_Latn` | French | 21,567,136 | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `deu_Latn` | German | 21,567,136 | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `hin_Deva` | Hindi | 21,567,136 | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `por_Latn` | Portuguese | 21,567,136 | [RhoZeta](https://github.com/jknafou/RhoZeta) | [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) |
| `grn_Latn` | Guarani | 21,567,136 | [RhoZeta](https://github.com/jknafou/RhoZeta) | [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) |

Every config has the same row count and the same schema: `pmid` (int64) and `text` (string, title + abstract on one line). The `pmid` column is the original PubMed ID of the source English abstract, is identical across every language for the same document, and is unique within each config, so joining any two configs on `pmid` reconstructs an aligned parallel pair. Row order and row count were verified to match exactly across all five languages and the source PMID list before publishing.

## Usage

Load the default (English) configuration:

```python
from datasets import load_dataset

dataset = load_dataset("jknafou/TransCorpus-bio", split="train")
print(dataset[0])
# {'pmid': 21, 'text': "[Biochemical studies on camomile components/III. ..."}
```

Load a specific language with `name`:

```python
from datasets import load_dataset

dataset_fr = load_dataset("jknafou/TransCorpus-bio", name="fra_Latn", split="train")
print(dataset_fr[0])
```

Every config has the same rows in the same order, so two languages align row by row:

```python
from datasets import load_dataset, concatenate_datasets

en = load_dataset("jknafou/TransCorpus-bio", name="eng_Latn", split="train")
es = load_dataset("jknafou/TransCorpus-bio", name="spa_Latn", split="train")
assert en.data.column("pmid").equals(es.data.column("pmid"))
pairs = concatenate_datasets([en, es.rename_column("text", "text_es").remove_columns("pmid")], axis=1)
```

## Why

Outside English, biomedical NLP is low-resource: large, high-quality corpora are rare. TransCorpus-bio fills that gap with machine translation at scale, for pretraining and evaluating biomedical language models in Spanish, French, German, Hindi and Portuguese. [TransBERT-bio-fr](https://huggingface.co/jknafou/TransBERT-bio-fr), pretrained on `fra_Latn`, is state of the art on the French biomedical benchmark DrBenchmark (classification, NER, POS and STS), ahead of general-domain and earlier biomedical models.

## Migration note

This dataset previously existed as five separate repositories (`TransCorpus-bio`, `TransCorpus-bio-fr`, `TransCorpus-bio-es`, `TransCorpus-bio-de`, `TransCorpus-bio-hi`), each a single unstructured text file with no PMID and no per-language tabs. Those repositories were folded into this dataset and their addresses no longer resolve; each is now a config here: `TransCorpus-bio` → `eng_Latn`, `TransCorpus-bio-es` → `spa_Latn`, `TransCorpus-bio-fr` → `fra_Latn`, `TransCorpus-bio-de` → `deu_Latn`, `TransCorpus-bio-hi` → `hin_Deva`.

## Citation

If you use this corpus, please cite the TransBERT paper (Findings of EMNLP 2025; read it on [arXiv](https://arxiv.org/abs/2609.26347)):
```text
  @inproceedings{knafou-etal-2025-transbert,
      title = "{T}rans{BERT}: A Framework for Synthetic Translation in Domain-Specific Language Modeling",
      author = {Knafou, Julien  and
        Mottin, Luc  and
        Mottaz, Ana{\"i}s  and
        Flament, Alexandre  and
        Ruch, Patrick},
      editor = "Christodoulopoulos, Christos  and
        Chakraborty, Tanmoy  and
        Rose, Carolyn  and
        Peng, Violet",
      booktitle = "Findings of the Association for Computational Linguistics: EMNLP 2025",
      month = nov,
      year = "2025",
      address = "Suzhou, China",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2025.findings-emnlp.1053/",
      doi = "10.18653/v1/2025.findings-emnlp.1053",
      pages = "19338--19354",
      ISBN = "979-8-89176-335-7",
  }
```

<!-- rhozeta -->

## Portuguese (por_Latn)
<!-- rhozeta: plan d4b34d9619305489 -->

### Source

Translated from [jknafou/TransCorpus-bio](https://huggingface.co/datasets/jknafou/TransCorpus-bio) at revision [`8acb700ae506`](https://huggingface.co/datasets/jknafou/TransCorpus-bio/tree/8acb700ae506675e90fd909092577b1f4be15b87) (`8acb700ae506675e90fd909092577b1f4be15b87`), source config(s) `eng_Latn`. Rows are in the source's order at that revision.

### How to join

Each row is the source row with its selected text translated (media dropped).
The key is `pmid`, unique over every row (checked at publish).

```python
from datasets import load_dataset, concatenate_datasets

SRC, SRC_SHA = "jknafou/TransCorpus-bio", "8acb700ae506675e90fd909092577b1f4be15b87"
OUT = "jknafou/TransCorpus-bio"  # pin revision= to the commit you read

src = load_dataset(SRC, 'eng_Latn', split='train', revision=SRC_SHA)
out = load_dataset(OUT, 'por_Latn', split='train')
# row i of the translation is row i of the source at SRC_SHA (the files RhoZeta read, in order)
assert len(src) == len(out)
assert src.data.column("pmid").equals(out.data.column("pmid"))
out = out.rename_columns({c: c + "_por_Latn" for c in out.column_names if c not in ['_rhozeta', 'pmid']})
both = concatenate_datasets([src, out.remove_columns(['pmid'])], axis=1)  # side by side
```

### How it was made

- **Toolkit**: [RhoZeta](https://github.com/jknafou/RhoZeta), plan `d4b34d9619305489` (`por_Latn/PROVENANCE.json` records every unit).
- **Model**: [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) at revision `5f068e82ee1c5756e230f6c9813436321de13bb6`, converted from [facebook/nllb-200-3.3B](https://huggingface.co/facebook/nllb-200-3.3B); CTranslate2 4.8.1 float16 conversion of facebook/nllb-200-3.3B (revision 1a07f7d1), published as jknafou/nllb-200-3.3B-ct2-float16, `model.bin` sha256 `7a67df402a9db669e212ba4b7ef78548ac6a38470aae9b6e0938797096e790f8` (RhoZeta model id `e44998d1060419fc`).
- **Decoding**: beam 4, patience 2, no_repeat_ngram_size 4, inputs capped at 512 tokens, decode cap min(512, ceil(1.5 x longest + 10)), float16 (the plan's `decoding`: `{"patience": 2}`); segmenter SaT-3l-sm (`units-1`); its settings and model hash are in `PROVENANCE.json`.
- **Batching**: pooled, with the sentences of every run in flight with the same target language and decoding settings, and an identical sentence translated once. Each unit's batch sets and GPU models are listed in `PROVENANCE.json`, but the output is not byte-reproducible under another batch mix ([why](https://github.com/jknafou/RhoZeta/blob/main/docs/guide.md#the-pool-rhozeta-serve)).
- **Special spans** (DOIs, accessions, genes, URLs, numbers, ...) were kept, localized or translated per `--treat`; the full table is in this card's metadata (`translations[].treat`) and in `PROVENANCE.json`.
- **Translated**: `text`; kept: `pmid`.

### What was translated

`eng_Latn/train`, column `text`, 21,567,136 rows, 7,519 M source tokens (NLLB-200 tokenizer, without special tokens), eng_Latn → por_Latn; source language chosen at plan time; LID agrees (95.2 %).

### Compute

**Measured for part of the run only**: the sessions of 18–19 November 2026, which finished 1,433 of the 4,313 units (7.2 M of the 21.6 M rows). In them, 168.0 kWh of GPU energy (NVML-measured) for 2,819 M source tokens sent to the GPUs, 0.060 kWh per million; 667 GPU-hours busy of 754 allocated, on three Slurm clusters and 15 GPU models; CPU 12.5 kWh (Slurm's RAPL, 77 of 477 jobs). The other 2,880 units (14.4 M rows), translated before 18 November 2026, have no compute record: they are not counted, and nothing is extrapolated.

<details><summary>Per-GPU table (sessions of 18–19 November 2026) and how it was measured</summary>

| config | GPU | sets | GPU-h allocated | GPU-h busy | kWh (GPU, NVML) | M source tokens |
|---|---|---:|---:|---:|---:|---:|
| `por_Latn` | NVIDIA RTX PRO 6000 Blackwell Server Edition | 5,145 | 48.4 | 41.8 | 18.94 | 499.44 |
| `por_Latn` | NVIDIA GeForce RTX 3090 | 10,437 | 155.0 | 127.5 | 37.31 | 473.85 |
| `por_Latn` | NVIDIA RTX PRO 4500 Blackwell | 4,633 | 76.1 | 69.0 | 12.81 | 417.44 |
| `por_Latn` | NVIDIA TITAN RTX | 5,573 | 138.9 | 127.2 | 29.08 | 331.80 |
| `por_Latn` | NVIDIA H200 NVL | 922 | 17.6 | 16.0 | 6.43 | 230.18 |
| `por_Latn` | NVIDIA A100 80GB PCIe | 826 | 24.9 | 21.7 | 6.34 | 168.25 |
| `por_Latn` | NVIDIA GeForce RTX 5090 | 431 | 11.6 | 10.6 | 5.27 | 136.42 |
| `por_Latn` | NVIDIA RTX A5000 | 1,633 | 50.4 | 44.3 | 7.75 | 118.85 |
| `por_Latn` | NVIDIA A100-PCIE-40GB | 1,072 | 16.7 | 16.0 | 3.92 | 105.00 |
| `por_Latn` | NVIDIA RTX 5000 Ada Generation | 958 | 25.8 | 22.1 | 4.39 | 104.09 |
| `por_Latn` | NVIDIA GeForce RTX 2080 Ti | 2,670 | 147.1 | 135.4 | 27.77 | 88.62 |
| `por_Latn` | NVIDIA RTX A5500 | 929 | 25.0 | 21.0 | 3.99 | 75.17 |
| `por_Latn` | NVIDIA RTX A6000 | 516 | 14.3 | 12.8 | 3.38 | 58.53 |
| `por_Latn` | NVIDIA GeForce RTX 4090 | 75 | 1.8 | 1.7 | 0.51 | 11.01 |
| `por_Latn` | NVIDIA H100 NVL | 10 | 0.6 | 0.0 | 0.13 | 0.66 |

- **`por_Latn`**, sessions of 18–19 November 2026 (1,433 of 4,313 units, 7,167,136 of 21,567,136 rows): on three Slurm clusters, 168.00 kWh of GPU energy measured (NVML) for 2,819.32 M source tokens sent to the GPUs (0.0596 kWh per million; a sentence is sent once, whichever unit holds it, except 67.54 M tokens in sets whose translations no unit kept, sent again; the 154.30 M tokens re-translated when units were finished are in the energy, not in the tokens); 165.47 kWh in its batches, the rest the servers' idle time, start-up and calibration (5 servers' counters were last read before some of their batches (a job ended before its last collection, or the record was taken while they served): counted at their batches' energy); 667.1 GPU-hours with a batch on the GPU of 754.3 allocated by Slurm, 3,622.2 CPU-hours. Work done and not kept (sets released or answered late): 88 sets, 0.00 kWh. CPU energy (Slurm's RAPL: CPU and DRAM only, per node) 12.51 kWh over 77 of 477 jobs.
- **The whole run** (not measured as a whole): 21,567,136 rows, 7,518.77 M source tokens in 200.79 M sentences, 7,486.44 M of them in distinct sentences (each translated once); 16 GPU models translated it (each unit's are in `PROVENANCE.json`): the 15 above and Tesla V100-PCIE-32GB, which served only before 18 November.

How: each GPU server sampled its GPU's energy counter (NVML, 10 Hz); each batch's energy is the counter's step over the time it ran, shared with any batch beside it by their source tokens; a server's own figure is its counter from its first sample to its last. The allocation is Slurm's (`sacct`: elapsed time times GPUs, the jobs' share of this run by its tokens). Source tokens are counted with NLLB-200's tokenizer over the sentences as the segmenter cut them, without the language code and `</s>` the model adds to each (with them, the whole run is 7,920.35 M). The tables these figures are computed from (each set, GPU batch, server and Slurm job) are kept by whoever ran the translation; they are not part of this dataset.

</details>

## Guarani (grn_Latn)
<!-- rhozeta: plan b8c8b4f7e5688aac -->

### Source

Translated from [jknafou/TransCorpus-bio](https://huggingface.co/datasets/jknafou/TransCorpus-bio) at revision [`0a37acbc1d4d`](https://huggingface.co/datasets/jknafou/TransCorpus-bio/tree/0a37acbc1d4db9dcb2c173cf74563d5cc75ea3ca) (`0a37acbc1d4db9dcb2c173cf74563d5cc75ea3ca`), source config(s) `eng_Latn`. Rows are in the source's order at that revision.

### How to join

Each row is the source row with its selected text translated (media dropped).
The key is `pmid`, unique over every row (checked at publish).

```python
from datasets import load_dataset, concatenate_datasets

SRC, SRC_SHA = "jknafou/TransCorpus-bio", "0a37acbc1d4db9dcb2c173cf74563d5cc75ea3ca"
OUT = "jknafou/TransCorpus-bio"  # pin revision= to the commit you read

src = load_dataset(SRC, 'eng_Latn', split='train', revision=SRC_SHA)
out = load_dataset(OUT, 'grn_Latn', split='train')
# row i of the translation is row i of the source at SRC_SHA (the files RhoZeta read, in order)
assert len(src) == len(out)
assert src.data.column("pmid").equals(out.data.column("pmid"))
out = out.rename_columns({c: c + "_grn_Latn" for c in out.column_names if c not in ['_rhozeta', 'pmid']})
both = concatenate_datasets([src, out.remove_columns(['pmid'])], axis=1)  # side by side
```

### How it was made

- **Toolkit**: [RhoZeta](https://github.com/jknafou/RhoZeta), plan `b8c8b4f7e5688aac` (`grn_Latn/PROVENANCE.json` records every unit).
- **Model**: [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) at revision `5f068e82ee1c5756e230f6c9813436321de13bb6`, converted from [facebook/nllb-200-3.3B](https://huggingface.co/facebook/nllb-200-3.3B); CTranslate2 4.8.1 float16 conversion of facebook/nllb-200-3.3B (revision 1a07f7d1), published as jknafou/nllb-200-3.3B-ct2-float16, `model.bin` sha256 `7a67df402a9db669e212ba4b7ef78548ac6a38470aae9b6e0938797096e790f8` (RhoZeta model id `e44998d1060419fc`).
- **Decoding**: beam 4, patience 2, no_repeat_ngram_size 4, inputs capped at 512 tokens, decode cap min(512, ceil(1.5 x longest + 10)), float16 (the plan's `decoding`: `{"patience": 2}`); segmenter SaT-3l-sm (`units-1`); its settings and model hash are in `PROVENANCE.json`.
- **Batching**: pooled, with the sentences of every run in flight with the same target language and decoding settings, and an identical sentence translated once. Each unit's batch sets and GPU models are listed in `PROVENANCE.json`, but the output is not byte-reproducible under another batch mix ([why](https://github.com/jknafou/RhoZeta/blob/main/docs/guide.md#the-pool-rhozeta-serve)).
- **Special spans** (DOIs, accessions, genes, URLs, numbers, ...) were kept, localized or translated per `--treat`; the full table is in this card's metadata (`translations[].treat`) and in `PROVENANCE.json`.
- **Translated**: `text`; kept: `pmid`.

### What was translated

`eng_Latn/train`, column `text`, 21,567,136 rows, 7,519 M source tokens (NLLB-200 tokenizer, without special tokens), eng_Latn → grn_Latn; source language chosen at plan time; LID agrees (97 %).

### Known issues

Automatic checks of the output, not a measure of translation accuracy (which needs reference translations). Guarani is a low-resource target for NLLB-200, and this config is the model's output as it came: no sentence was edited by hand, and RhoZeta applied only the repairs listed in this card's metadata (`repair`). Measured on 2.65 M of the 21.6 M rows (530 of 4,313 units, read on 27 November 2026), so the shares below are estimates for the whole config:

- **An invented sentence.** In 0.12 % of documents (≈25,000 over the config) the model writes a thank-you formula in Guarani in the name of a Paraguayan language academy ("ATENEO DE LENGUA Y CULTURA GUARANI …"), which is not in the source. In about three cases out of four it takes the place of a source sentence, often one that opens with a structured-abstract heading (BACKGROUND AND PURPOSE, SETTING, …), whose content is then missing. Search for `ATENEO DE LENGUA Y CULTURA GUARAN` to find or drop these rows.
- **Language.** 98.1 % of sentences are identified as Guarani; 1.0 % as Spanish (medical terms written in Spanish, as is usual in Jopara); 0.08 % of documents are less than half Guarani. 0.10 % of sentences are copied from the English.
- **Spelling.** The nasal vowels mix the older circumflex and the current tilde forms (the circumflex in 21 % of rows); g̃ is written in about 0.15 % of its occurrences with an Arabic hamza below (U+0655) instead of the combining tilde; a few dozen words carry Cyrillic look-alike letters. *Paraguái* stands in for an unknown English word in ≈0.02 % of documents.
- **Numbers.** 0.86 % of the source's numbers are missing from the translation (the Portuguese config, measured the same way on the same rows: 1.30 %).

A better model, not a correction of this text, is how these will be fixed: a later revision will be a new translation.

### Compute

419.5 kWh of GPU energy (NVML-measured) for 7,487 M source tokens, 0.056 kWh per million; 1,689 GPU-hours busy of 1,745 allocated, on three Slurm clusters and 15 GPU models; CPU 23.3 kWh (Slurm's RAPL, 33 of 248 jobs).

<details><summary>Per-GPU table and how it was measured</summary>

| config | GPU | sets | GPU-h allocated | GPU-h busy | kWh (GPU, NVML) | M source tokens |
|---|---|---:|---:|---:|---:|---:|
| `grn_Latn` | NVIDIA A100 80GB PCIe | 11,946 | 149.6 | 145.3 | 41.37 | 1,081.04 |
| `grn_Latn` | NVIDIA RTX PRO 6000 Blackwell Server Edition | 14,056 | 89.0 | 87.0 | 39.12 | 1,050.90 |
| `grn_Latn` | NVIDIA GeForce RTX 5090 | 16,600 | 84.7 | 80.2 | 39.02 | 949.61 |
| `grn_Latn` | NVIDIA A100-PCIE-40GB | 20,493 | 147.9 | 147.0 | 35.42 | 907.97 |
| `grn_Latn` | NVIDIA GeForce RTX 3090 | 11,827 | 243.9 | 225.7 | 61.11 | 849.55 |
| `grn_Latn` | NVIDIA RTX PRO 4500 Blackwell | 7,996 | 123.6 | 116.3 | 22.81 | 727.10 |
| `grn_Latn` | NVIDIA TITAN RTX | 8,478 | 148.5 | 147.6 | 35.16 | 421.14 |
| `grn_Latn` | NVIDIA RTX A5500 | 3,867 | 85.1 | 80.0 | 15.09 | 296.08 |
| `grn_Latn` | NVIDIA RTX 5000 Ada Generation | 2,694 | 59.7 | 56.9 | 11.22 | 277.91 |
| `grn_Latn` | NVIDIA RTX A6000 | 2,390 | 55.0 | 53.8 | 13.85 | 257.86 |
| `grn_Latn` | Tesla V100-PCIE-32GB | 3,374 | 61.9 | 61.3 | 12.42 | 222.54 |
| `grn_Latn` | NVIDIA RTX A5000 | 2,475 | 65.5 | 61.5 | 11.10 | 189.85 |
| `grn_Latn` | NVIDIA H100 NVL | 358 | 8.2 | 7.4 | 2.95 | 122.48 |
| `grn_Latn` | NVIDIA GeForce RTX 2080 Ti | 4,432 | 415.3 | 411.8 | 76.71 | 89.51 |
| `grn_Latn` | NVIDIA GeForce RTX 4090 | 358 | 7.6 | 7.2 | 2.11 | 43.29 |

- **`grn_Latn`**: on three Slurm clusters, 419.46 kWh of GPU energy measured (NVML) for 7,486.82 M source tokens (0.0560 kWh per million); 417.13 kWh in its batches, the rest the servers' idle time, start-up and calibration (2 servers' counters were last read before some of their batches (a job ended before its last collection, or the record was taken while they served): counted at their batches' energy); 1,688.8 GPU-hours with a batch on the GPU of 1,745.5 allocated by Slurm, 7,676.5 CPU-hours. Work done and not kept (sets released or answered late): 8 sets, 0.00 kWh. CPU energy (Slurm's RAPL: CPU and DRAM only, per node) 23.35 kWh over 33 of 248 jobs.

How: each GPU server sampled its GPU's energy counter (NVML, 10 Hz); each batch's energy is the counter's step over the time it ran, shared with any batch beside it by their source tokens; a server's own figure is its counter from its first sample to its last. The allocation is Slurm's (`sacct`: elapsed time times GPUs, the jobs' share of this run by its tokens). Source tokens are counted with NLLB-200's tokenizer over the sentences as the segmenter cut them, without the language code and `</s>` the model adds to each (with them, the whole run is 7,920.77 M). The tables these figures are computed from (each set, GPU batch, server and Slurm job) are kept by whoever ran the translation; they are not part of this dataset.

</details>

## Licence per config

The configs of this dataset do not all have the same licence; the card's `license:` lists each one and this table says which config carries which. The configs made by RhoZeta carry the source config's terms together with the model's output licence; every other config keeps the licence it was published with.

| Config | Licence | Translated with | Model |
|---|---|---|---|
| `eng_Latn` | mit | source (not translated) | – |
| `spa_Latn` | mit | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `fra_Latn` | mit | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `deu_Latn` | mit | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `hin_Deva` | mit | [TransCorpus Toolkit](https://github.com/jknafou/TransCorpus) | [M2M-100 1.2B](https://huggingface.co/facebook/m2m100_1.2B) |
| `por_Latn` | cc-by-nc-4.0 | [RhoZeta](https://github.com/jknafou/RhoZeta) | [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) |
| `grn_Latn` | cc-by-nc-4.0 | [RhoZeta](https://github.com/jknafou/RhoZeta) | [jknafou/nllb-200-3.3B-ct2-float16](https://huggingface.co/jknafou/nllb-200-3.3B-ct2-float16/tree/5f068e82ee1c5756e230f6c9813436321de13bb6) |

## Per-row provenance

Each new config holds exactly the source config's columns. RhoZeta's record of every row (`_rhozeta`: status, flags, and `src`, the source file and row it was translated from) is in the side files `_rhozeta/<config>/`, which no config reads; they join by `pmid` (or row by row).

This is not legal advice: check the source's terms before reuse.

<!-- /rhozeta -->
