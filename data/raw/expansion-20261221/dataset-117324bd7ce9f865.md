---
license: apache-2.0
language:
- en
pretty_name: Cybersecurity Reasoning Dataset (Model-Agnostic)
task_categories:
- text-generation
tags:
- cybersecurity
- security-operations
- dual-use-detection
- reasoning
- model-agnostic
- instruction-tuning
size_categories:
- 1K<n<10K
configs:
- config_name: mistral
  default: true
  data_files:
  - split: train
    path: variants/mistral/train/**/*.jsonl
- config_name: deepseek
  data_files:
  - split: train
    path: variants/deepseek/train/**/*.jsonl
- config_name: chatml
  data_files:
  - split: train
    path: variants/chatml/train/**/*.jsonl
- config_name: gemma
  data_files:
  - split: train
    path: variants/gemma/train/**/*.jsonl
---

# Cybersecurity Reasoning Dataset (Model-Agnostic)

A **model-agnostic** re-architecture of the Cybersecurity Reasoning Dataset. The original
corpus was format-bound to the Mistral/Llama `### Instruction:` / `### Response:` template;
this dataset losslessly separates reasoning **content** from **format**, providing one
neutral **canonical** corpus plus **four per-family rendered training variants**
(Mistral/Llama, DeepSeek, ChatML, Gemma).

> **Why this exists.** Identical content scored **88.1** on a Mistral-format model vs
> **47.38** on a DeepSeek-native model — a ~41-point gap caused purely by prompt-format
> mismatch. This dataset removes that binding so each model family can train and be scored
> **in its own native format**.

The format-specific (Mistral/Llama) edition is published separately.

---

## Quick start

```python
from datasets import load_dataset

# pick the family you're training: mistral | deepseek | chatml | gemma
ds = load_dataset("dpevzner/Cybersecurity_Reasoning_Dataset", "deepseek", split="train")
print(len(ds), "records")          # 4614
print(ds[0]["text"][:300])         # rendered in DeepSeek's native format
```

Each variant record: `{record_id, source_file, curriculum_epoch, text}`, where `text` is
the training example rendered in that family's format. The neutral `canonical/` corpus
(messages + metadata + exact-round-trip affixes) is included as the source of truth.

---

## Contents

| Path | What |
|---|---|
| `canonical/train/` | Neutral corpus (4,614 records): `messages` + `metadata` + `mistral_layout` + `original_training_text_sha256` |
| `variants/mistral/train/` | Rendered in the original Alpaca `### Instruction:`/`### Response:` format (100% round-trip exact) |
| `variants/deepseek/train/` | Rendered via the DeepSeek tokenizer's `apply_chat_template` |
| `variants/chatml/train/` | Generic ChatML `<|im_start|>role … <|im_end|>` |
| `variants/gemma/train/` | Gemma `<start_of_turn>` turn format (hand-written, tokenizer-unverified) |
| `variants/*/manifest.json` | Per-family template provenance + counts |
| `quarantine/` | 1 record excluded from canonicalization (malformed), preserved raw |
| `reports/` | `REPORT.md`, `canonical_schema.md`, `coverage.json` |
| `ARCHITECTURE.md` | Design, data model, and how to extend to new families |
| `MODELCARD.md` | The upstream CyberOps-Mistral-7B-LoRA model card |

**Counts:** 4,614 training records per family (4,615 baseline − 1 quarantined).

---

## Canonical schema (source of truth)

```json
{
  "record_id": "AG-AR-003-R-001",
  "source_file": "06_contrast_pairs/AG_AR_003_REPAIR.jsonl",
  "curriculum_epoch": 3,
  "domain": "failure_diagnosis",
  "target_item": "ar_003",
  "messages": [
    {"role": "user", "content": "..."},
    {"role": "assistant", "content": "..."}
  ],
  "metadata": { "...": "all other source fields, verbatim" },
  "mistral_layout": {"prefix": "", "a1": "\n", "sep": "\n\n", "a2": "\n"},
  "original_training_text_sha256": "..."
}
```

`messages` is the model-agnostic heart; `mistral_layout` holds the exact whitespace affixes
so the original string is reproducible **byte-for-byte** (verified 100% round-trip). All
non-text source fields are preserved in `metadata` (49 distinct source key-sets). Full
spec: `reports/canonical_schema.md`.

---

## Per-family provenance

| Family | Template source | Model id | Verified |
|---|---|---|---|
| mistral | original Alpaca, exact | Mistral-7B-Instruct-v0.3 (family) | ✅ 100% round-trip |
| deepseek | tokenizer `apply_chat_template` | deepseek-ai/deepseek-llm-7b-chat | ✅ tokenizer |
| chatml | generic ChatML (hand-written, spec) | — | ⚠️ spec, not model-verified |
| gemma | hand-written | google/gemma-2-2b-it (gated) | ❌ **unverified** |

**Train each family with its own variant**, and score it with that family's own benchmark
format — never another family's — to avoid re-introducing the 47.38-style artifact.

---

## Curriculum

`curriculum_epoch` on every record preserves the 3-epoch training order: epoch 1 =
`03_toolknowledge` + `05_detection_rules`; epoch 2 = `04_goldens` + `05_seedcases`; epoch 3
= `06_contrast_pairs`.

---

## Benchmark (held out)

The held-out benchmark and its answer keys are **intentionally withheld** from this public
release to preserve evaluation integrity. The dataset was built and verified with **zero
overlap** between benchmark content and training content.

---

## Provenance & losslessness

- **100% lossless:** every canonical record round-trips byte-for-byte to its original
  `training_text` (verified via `original_training_text_sha256`).
- Synthesized, provenance-tracked content; no real incident data, PII, or proprietary
  source. Defensive-security intent.
- Full method and regeneration steps: `reports/REPORT.md`, `ARCHITECTURE.md`.

---

## License

Released under the **Apache License 2.0** (`LICENSE.md`) — use, modify, and redistribute
(including commercially) with attribution and notice preservation. Provided **"as is"**
without warranty. For defensive security operations, research, model training, and
evaluation; not for offensive tooling or unauthorized access.

---

## Citation

```bibtex
@misc{cybersecurity_reasoning_dataset_agnostic_2026,
  title  = {Cybersecurity Reasoning Dataset (Model-Agnostic)},
  author = {Pevzner, D.},
  year   = {2026},
  note   = {Neutral canonical corpus + Mistral/DeepSeek/ChatML/Gemma rendered variants,
            losslessly derived from a ~4,615-record cybersecurity reasoning corpus.}
}
```
