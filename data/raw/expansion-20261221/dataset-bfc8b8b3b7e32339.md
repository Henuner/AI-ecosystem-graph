---
license: apache-2.0
language: [en, de, es, fr, pt, it, nl, cs, tr, ja, ko, zh, ar]
task_categories: [summarization, text-generation]
tags: [task-title, synthetic]
pretty_name: Synthetic task descriptions and titles
size_categories: [100K<n<1M]
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/train.jsonl
      - split: validation
        path: data/validation.jsonl
      - split: test
        path: data/test.jsonl
---

# task-titles-synthetic

Synthetic task descriptions in 13 languages, each with a short title. It is
the data [agentrq/task-title-350m-ONNX](https://huggingface.co/agentrq/task-title-350m-ONNX)
was trained and evaluated on, published so the model can be reproduced, and
retrained or adapted.

Every row is invented. Nothing comes from customers, users or the web.

## Splits

| split | rows | per language |
|---|---|---|
| train | 151,006 | English 34,720; the other 12 between 8,593 and 10,341 each |
| validation | 1,258 | about 80 per language, about 300 English; used to pick checkpoints |
| test | 12,961 | about 1,000 per language; never used in training or checkpoint selection |

Languages: English, German, Spanish, French, Portuguese, Italian, Dutch,
Czech, Turkish, Japanese, Korean, Chinese (Simplified), Arabic. A title is in
the description's language, keeping names and identifiers as written.

Half of the descriptions are short (3 to 12 words), because that is what
people mostly type; the rest run up to 160 words, some with markdown bullets.

## Fields

- `text`: the task description
- `title`: its title
- `lang`: the description's language
- `length`: the length bucket the description was written for
- `domain`, `style`: what the description was asked to be about and look like (for example "a question", "a pasted error message plus one line of context"), where recorded
- `source`: `teacher` for titles the teacher model wrote, `hand-written` for 55 test titles written by hand where the teacher returned none

## How it was made

1. **Descriptions:** [Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) (Apache-2.0), run as the [RadixArk NVFP4 build](https://huggingface.co/RadixArk/Qwen3.8-27B-NVFP4) in vLLM, wrote the descriptions across 30 domains, many styles and four lengths.
2. **Titles:** the same model titled each description, steered by a hand-written style guide and 50 hand-written example titles. Both are in `guidance/` and are not training rows. For non-English rows the request ended with a reminder to answer in the description's language.
3. **Cleaning:** rows with an empty or over-long title, duplicates, and rows whose text is not in the expected language were removed. No test or validation text appears in train.
4. **Personal data:** although everything is invented, a model can echo real-looking strings. Before publishing, every row with an email address (other than at reserved example domains), a dialable phone number, a payment-card-like or IBAN-like number, or a key-like secret was dropped: 484 train, 2 validation and 39 test rows.

`scripts/` has the generation, training, export and evaluation code
(`gen.py`, `style.py`, `build_dataset.py`, `prep_r2.py`, `langfilter.py`,
`train.py`, `export.sh`, `patch_embed.py`, `ort_preds.py`, `judge.py`,
`pairwise.py`, `mlscore.py`) and the training image's `Dockerfile`. They
were written for one machine and expect a vLLM server for the teacher; read
them before running.

## Caveats

- The descriptions and titles come from one model family, and the
  evaluation judge was that model too, so scores on this test set are
  optimistic about real-world text.
- Titles follow one house style: short, imperative, no final period.
- Some rows for a language may still contain another language in names or
  quoted text.

## Licence

Apache-2.0. The teacher model is Apache-2.0, which places no restriction on
using its outputs.
