---
license: apache-2.0
base_model: Helsinki-NLP/opus-mt-en-zh
base_model_relation: quantized
library_name: ctranslate2
pipeline_tag: translation
language:
- en
- zh
tags:
- translation
- ctranslate2
- int8
---

# opus-mt-en-zh — CTranslate2 int8

[Helsinki-NLP/opus-mt-en-zh](https://huggingface.co/Helsinki-NLP/opus-mt-en-zh) converted to the [CTranslate2](https://github.com/OpenNMT/CTranslate2)
format with int8 weight quantization. English → Chinese.

**Target language token:** >>cmn_Hans<< (Simplified Chinese) at the start of the source text.

This copy is made for **Voice Tool**, a local speech-to-text app for Windows: it downloads these files, checks every
SHA-256 and translates recognized Russian speech on the CPU. Anyone can use it under the license of the original model.

## Source and changes

- Original model: [Helsinki-NLP/opus-mt-en-zh](https://huggingface.co/Helsinki-NLP/opus-mt-en-zh), revision `408d9bc410a388e1d9aef112a2daba955b945255`
  (all source files were checked against the SHA-256 values published by Hugging Face before conversion).
- Changes: format conversion and int8 quantization only — `CTranslate2 4.8.5, ct2-transformers-converter --quantization int8 --low_cpu_mem_usage`.
  Quantization can slightly change some translations.
- Tokenizer files `source.spm`, `target.spm`, `vocab.json` are copied from the original repository without changes.
- No PyTorch pickle files: `model.bin` is the CTranslate2 binary format.

## Authors and license

- Authors of the original model: Language Technology Research Group at the University of Helsinki ([Helsinki-NLP](https://huggingface.co/Helsinki-NLP), OPUS-MT project, Jörg Tiedemann et al.). All credit for the model belongs to them.
- License: **Apache License 2.0** — the same as the original model. Full text: [LICENSE](LICENSE).
- Provided "as is", without warranties. Machine translation can be wrong; check important texts.

## Usage

```python
import ctranslate2, sentencepiece as spm

tr = ctranslate2.Translator("opus-mt-en-zh-ct2-int8", device="cpu", compute_type="int8")
src = spm.SentencePieceProcessor(model_file="opus-mt-en-zh-ct2-int8" + "/source.spm")
tgt = spm.SentencePieceProcessor(model_file="opus-mt-en-zh-ct2-int8" + "/target.spm")
tokens = [">>cmn_Hans<<"] + src.encode("Good afternoon, I am replying to your letter.", out_type=str) + ["</s>"]
out = tr.translate_batch([tokens], beam_size=4)[0].hypotheses[0]
print(tgt.decode_pieces([t for t in out if t not in ("</s>", "<pad>", "<unk>")]))
```
Pieces that are not in `vocab.json` should be replaced with `<unk>` (as `MarianTokenizer` does).

Split long text into sentences before translation: with several sentences in one input, some may be dropped.

## Files

| File | Size, bytes | SHA-256 |
|---|---:|---|
| `config.json` | 233 | `72901fbd8abd89fb5cf4a388f26fc681f5c4c58a1e1a88b30b879f107270e7ee` |
| `model.bin` | 79,567,635 | `327584c20bb83c7e89d595bcfa30b6ef3771c10816f707e892c4bbb1f808a8fb` |
| `shared_vocabulary.json` | 1,368,888 | `4821251fdc0a6c9e889837b42427a90cb3240f71aef89681a5a6de525182a634` |
| `source.spm` | 806,435 | `5775ddc9e3ff2fae91554da56468ad35ff56edaba870fea74447bc7234bfdaa8` |
| `target.spm` | 804,600 | `81dc94efa84e4025ef38d25d5d07429fe41e3eb29d44003f1db6fe98487b0052` |
| `vocab.json` | 1,617,791 | `f1832ca38f7aa158b9a944ff583e4901e6b37d9d4ad9241f03838e636e9cfb03` |
| `LICENSE` | 11,358 | `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30` |

The same list is in `manifest.json`.

## Citation

```bibtex
@inproceedings{tiedemann-thottingal-2020-opus,
    title = "{OPUS}-{MT} {--} Building open translation services for the World",
    author = {Tiedemann, J{\"o}rg and Thottingal, Santhosh},
    booktitle = "Proceedings of the 22nd Annual Conference of the European Association for Machine Translation",
    year = "2020",
    url = "https://aclanthology.org/2020.eamt-1.61"
}
```
