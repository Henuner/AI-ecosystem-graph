---
license: apache-2.0
language:
- zh
- en
library_name: llama.cpp
tags:
- index-translate
- multimodal
- translation
- image-to-text
- automatic-speech-recognition
- gguf
---

# Index-Translate-omni-35B-GGUF

Quantization source: [IndexTeam/Index-Translate-omni-35B on ModelScope](https://modelscope.cn/models/IndexTeam/Index-Translate-omni-35B). This export uses the complete public source snapshot, with 74 files pinned by SHA-256, including 693 language tensors, 333 visual tensors and 529 shared-native audio tensors. Source manifest SHA-256: `d3c6a02b3eb99d843f1aff5b3066d926d8c99a9fb359dd5cdd81945309c87f05`.

Built on the Index-Translate family, with multilingual text translation, terminology and formatting constraints, image translation, speech recognition, and bidirectional Chinese–English speech translation.

## Original Model Reference

Source: [Index-Translate-Omni model card](https://modelscope.cn/models/IndexTeam/Index-Translate-omni-35B). The tables below reproduce the upstream results for the original models. They are not new benchmark results for this quantized export; see the format-specific verification below for the checks actually performed here.

## Text Translation

| Model | FLORES COMET22 ↑ | WMT24++ COMET22 ↑ | WMT26 Judge ↑ | MEME ↑ |
|---|---:|---:|---:|---:|
| Index-Translate 2B | 0.8655 | 0.8489 | 60.26 | 0.6443 |
| Index-Translate-Omni 2B | 0.8655 | 0.8489 | 60.26 | 0.6443 |
| Index-Translate 9B | 0.8789 | 0.8601 | 75.35 | 0.7387 |
| Index-Translate-Omni 9B | 0.8789 | 0.8601 | 75.35 | 0.7387 |
| Index-Translate 35BA3B (preview) | 0.8794 | 0.8586 | 76.76 | 0.7405 |
| Index-Translate-Omni 35BA3B | 0.8795 | 0.8593 | 78.01 | 0.7405 |

### Instruction Following

| Model | instTrans Quality / IFscore ↑ | instTrans_minor Quality / IFscore ↑ / Off-target ↓ | IFMTBench XCOMET-XXL / IFscore ↑ |
|---|---:|---:|---:|---:|
| Index-Translate 2B | 0.5391 / 0.7569 | 0.3050 / 0.6586 / 3.97% | 0.7712 / 0.7584 |
| Index-Translate-Omni 2B | 0.5391 / 0.7569 | 0.3050 / 0.6586 / 3.97% | 0.7712 / 0.7584 |
| Index-Translate 9B | 0.6771 / 0.8209 | 0.5222 / 0.7725 / 3.47% | 0.7957 / 0.8760 |
| Index-Translate-Omni 9B | 0.6771 / 0.8209 | 0.5222 / 0.7725 / 3.47% | 0.7957 / 0.8760 |
| Index-Translate 35BA3B (preview) | 0.6901 / 0.8336 | 0.5151 / 0.7715 / 4.05% | 0.7926 / 0.8991 |
| Index-Translate-Omni 35BA3B | 0.6867 / 0.8371 | 0.5163 / 0.7843 / 3.62% | 0.7934 / 0.9070 |

Original Index-Translate figures come from the [published benchmarks](https://huggingface.co/IndexTeam/Index-Translate-9B#evaluation). The original 35BA3B reference is the published preview checkpoint.

## Speech

CER is a percentage (lower is better). BLEU and chrF2 are higher-is-better. Translation cells show BLEU / chrF2 / target CER.

| Model | Chinese ASR CER ↓ | English ASR CER ↓ | English → Chinese | Chinese → English |
|---|---:|---:|---:|---:|
| Index-Translate-Omni 2B | 13.8113 | 34.2560 | 36.982 / 30.357 / 43.3452 | 30.747 / 51.152 / 48.0670 |
| Index-Translate-Omni 9B | 17.8917 | 14.4097 | 43.507 / 36.312 / 41.3767 | 34.656 / 55.376 / 46.3720 |
| Index-Translate-Omni 35BA3B | 13.0053 | 15.4950 | 40.074 / 32.862 / 44.8097 | 32.411 / 53.452 / 46.1700 |

35BA3B uses one shared audio encoder and connector for all four tasks, with repetition penalty 1.1 for English ASR and the original decoding for the other tasks. Results use the same 30 fixed samples per task. One English → Chinese case reached the 256-token limit with no target translation and remains in the score. Sample counts differ across model sizes.

## Image Translation

COMET22 × 100 (higher is better). Each Omni model is compared with its Qwen3.5 baseline on paired evaluated subsets.

| Model | MMTIT ↑ | FLORES-rendered ↑ | Vistra ↑ |
|---|---:|---:|---:|
| Qwen3.5-2B | 52.164 | 50.187 | 55.326 |
| Index-Translate-Omni 2B | 65.809 | 53.612 | 65.596 |
| Qwen3.5-9B | 73.814 | 67.804 | 68.963 |
| Index-Translate-Omni 9B | 77.604 | 68.438 | 71.815 |
| Qwen3.5-35B-A3B | 75.602 | 70.005 | 71.067 |
| Index-Translate-Omni 35BA3B | 77.011 | 69.891 | 71.482 |

Image scores are retained from the evaluated image configurations and cover the evaluated subsets.


## GGUF Export

Omni translation model exported for **llama.cpp**, with language weights and a separate vision projector.

**Audio limitation:** GGUF contains the language model and optional `mmproj` vision support. It does **not** contain the original audio encoder, audio connector or audio runtime. It is not an end-to-end audio translation model. Use the FP8 or FP4 repository for the portable audio modules.

## Formats

| Quantization | File | Size | PPL | Change vs f16 |
|---|---|---:|---:|---:|
| `f16` | `Index-Translate-omni-35B.f16-00001-of-00002.gguf` | 44.67 GB | 10.3591 | baseline |
| `Q8_0` | `Index-Translate-omni-35B.Q8_0.gguf` | 36.90 GB | 10.2629 | -0.93% |
| `Q6_K` | `Index-Translate-omni-35B.Q6_K.gguf` | 28.51 GB | 10.3571 | -0.02% |
| `Q5_K_M` | `Index-Translate-omni-35B.Q5_K_M.gguf` | 24.73 GB | 10.6325 | +2.64% |
| `Q5_K_S` | `Index-Translate-omni-35B.Q5_K_S.gguf` | 23.98 GB | 10.5102 | +1.46% |
| `Q4_K_M` | `Index-Translate-omni-35B.Q4_K_M.gguf` | 21.17 GB | 9.8836 | -4.59% |
| `Q4_K_S` | `Index-Translate-omni-35B.Q4_K_S.gguf` | 19.89 GB | 10.2842 | -0.72% |
| `Q3_K_L` | `Index-Translate-omni-35B.Q3_K_L.gguf` | 18.12 GB | 10.0490 | -2.99% |
| `Q3_K_M` | `Index-Translate-omni-35B.Q3_K_M.gguf` | 16.76 GB | 10.4829 | +1.20% |
| `Q3_K_S` | `Index-Translate-omni-35B.Q3_K_S.gguf` | 15.18 GB | 11.1155 | +7.30% |
| `Q2_K` | `Index-Translate-omni-35B.Q2_K.gguf` | 12.94 GB | 11.7878 | +13.79% |
| `IQ4_XS` | `Index-Translate-omni-35B.IQ4_XS.gguf` | 18.94 GB | 10.2417 | -1.13% |

`f16` is the conversion baseline, not an FP8 file. The `mmproj-f16` and `mmproj-Q8_0` files are vision projectors, not standalone language models. For 35B, download all F16 shards when using F16; the other quantizations are single-file GGUFs.

## Usage

Use a llama.cpp build at or after commit `9e2a04a439edc49f08c5acdafefae19dfa25a658` with Qwen3.5 support:

```bash
llama-cli -m Index-Translate-omni-35B.Q4_K_M.gguf -ngl 99 --single-turn \
  -p 'Translate into English: 人工智能正在改变内容创作。'
```

For image input, add `--mmproj Index-Translate-omni-35B.mmproj-f16.gguf --image /path/to/image.jpg`. Download the language GGUF and the projector separately.

## Verification

Every listed language quantization and both vision projectors were loaded and exercised on an H100 using llama.cpp. Language perplexity uses the same short held-out corpus, 128-token context and one chunk. The table is a small regression check, not a comprehensive translation benchmark; differences on this sample must not be interpreted as a quality ranking. Both projectors were tested with an image-generation call. End-to-end audio was not tested for GGUF because it is outside this format.

See `validation.json` and `SHA256SUMS.txt` for exact results and file hashes.

## Mirrors

- Hugging Face: https://huggingface.co/IndexTeam/Index-Translate-omni-35B-GGUF
- ModelScope: https://modelscope.cn/models/IndexTeam/Index-Translate-omni-35B-GGUF
