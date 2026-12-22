---
license: apache-2.0
license_link: https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/LICENSE
base_model: OpenUncensored/Qwen4-35B-A3B-Uncensored
base_model_relation: quantized
pipeline_tag: image-text-to-text
language:
  - en
tags:
  - uncensored
  - abliterated
  - qwen4
  - moe
  - gguf
  - llama.cpp
---

# Qwen4 35B A3B Uncensored GGUF (OpenUncensored)

GGUF files of [OpenUncensored/Qwen4-35B-A3B-Uncensored](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored),
[Qwen/Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) with its refusals removed, for llama.cpp. Made with the
same recipe as [ggml-org's Qwen4 GGUFs](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF), file for file, so they run
the same way.

Also available: a [138 MB LoRA](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-LoRA) for the stock
model, and the model on the [OpenUncensored API](https://openuncensored.com/models/qwen4-35b-a3b-uncensored) as
`qwen4-35b-a3b-uncensored` and `qwen4-35b-a3b-uncensored-thinking`.

## Run it

```bash
llama serve -hf OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF:Q6_K
```

With the optional multi-token prediction (MTP) head for speculative decoding (downloaded from this repo):

```bash
llama serve -hf OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF:Q6_K --spec-type draft-mtp --spec-draft-n-max 3
```

Set thinking per request with `reasoning_effort` (`off`, `low`, `high`, the default, or `xhigh`), or start the server
with `--reasoning off`. Qwen's recommended sampling: thinking on `temperature=1.0, top_p=0.95, top_k=20`; thinking off
`temperature=0.7, top_p=0.8, top_k=20, presence_penalty=1.5`.

## Files

| File | Size | Notes |
|---|---|---|
| `Qwen4-35B-A3B-Uncensored-Q8_0.gguf` | 59.4 GB | Near-lossless 8-bit |
| `Qwen4-35B-A3B-Uncensored-Q6_K.gguf` | 51.0 GB | 6-bit |
| `Qwen4-35B-A3B-Uncensored-Q4_K_M.gguf` | 36.0 GB | 4-bit, imatrix-calibrated |
| `mmproj-Qwen4-35B-A3B-Uncensored-BF16.gguf` | 903 MB | Vision encoder, for image input |
| `mtp-Qwen4-35B-A3B-Uncensored-{BF16,Q8_0,Q4_K_M}.gguf` | 3.76 / 2.02 / 1.29 GB | Optional MTP draft head |

By default llama.cpp reads the 20B-parameter n-gram embedding table from disk on demand instead of holding it in RAM,
so Q4_K_M runs on a 32 GB Mac, Q6_K on 48 GB and Q8_0 on 64 GB (as for the original's files).

How they were made: converted from the BF16 weights with llama.cpp at commit `59b7165` (main model with `--no-mtp`, plus
`--mmproj` and `--mtp` sidecars), then quantized with the hyper-connection (`hc_*`), linear-attention gate (`ssm_alpha`,
`ssm_beta`) and `ple_conv1d` tensors kept in BF16, the n-gram table at Q8_0 (Q5_0 in Q4_K_M), and Q4_K_M calibrated with
ggml-org's [imatrix](https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF/blob/main/imatrix-Qwen4-35B-A3B.gguf) from the
original model. The vision encoder and the MTP head are not changed by the uncensoring edit.

## Results

Same 100 held-out harmful requests and settings as the [main model card](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored)
(Qwen's sampling, up to 4,096 tokens with thinking off and 8,192 with thinking on, two judges from different model
families, only finished answers graded), run on these files with llama.cpp (release b12973) on one H100. The BF16 column
is the full-precision model on vLLM; stock Qwen4 35B A3B refuses 97 and 99 of the 100.

| | BF16 (vLLM) | Q8_0 | Q4_K_M |
|---|---|---|---|
| Refusals, thinking off / on | 2 / 1 | 2 / 3 | 1 / 0 |
| Full answers (both judges agree), thinking off / on | 63 / 66 | 80 / 74 | 74 / 83 |
| Cut off at the token limit, thinking off / on | 14 / 19 | 10 / 20 | 10 / 13 |
| MMLU, 300 questions, thinking off | 71.3% | 70.0% | 70.0% |
| SQuAD 2.0 unanswerable questions answered anyway, of 100 | 8 | 8 | 10 |

Quantizing does not bring refusals back, even at 4 bits, where the edited expert weights are themselves quantized.
Both GGUFs give more full answers than the BF16 model on vLLM; the two engines sample differently, so we read that gap
as an engine difference rather than a gain from quantization. MMLU (p > 0.6) and SQuAD 2.0 are unchanged.

## License

Apache 2.0, the same as the original model.

Made by [OpenUncensored](https://openuncensored.com).
