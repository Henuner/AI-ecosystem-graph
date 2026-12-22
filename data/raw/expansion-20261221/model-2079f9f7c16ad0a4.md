---
license: apache-2.0
base_model: yuanhau/commit-message
base_model_relation: quantized
library_name: llama.cpp
pipeline_tag: summarization
inference: false
language:
- en
tags:
- gguf
- t5
- codet5
- encoder-decoder
- commit-message-generation
---

# hpware commit-message CodeT5 GGUFs

GGUF conversions of [yuanhau/commit-message](https://huggingface.co/yuanhau/commit-message), a 222,882,048-parameter CodeT5 encoder-decoder fine-tuned on filtered hpware commit messages with historical code/project context.

## Files

| Requested precision/type | File | Size |
|---|---|---:|
| F16 | `commit-message-F16.gguf` | 426.3 MiB |
| Q8_0 | `commit-message-Q8_0.gguf` | 227.1 MiB |
| Q4_K_M | `commit-message-Q4_K_M.gguf` | 139.9 MiB |
| Q2_K | `commit-message-Q2_K.gguf` | 90.1 MiB |
| Q1_0 | `commit-message-Q1_0.gguf` | 47.1 MiB |

The requested Q8/Q4/Q2/Q1 files use the explicit llama.cpp types **Q8_0, Q4_K_M, Q2_K, Q1_0**. Quantized files contain mixed tensor types where the quantizer retains norms or embeddings at higher precision; the label is not a claim that every tensor uses exactly that many bits. Q1_0 is the native binary quantization type, not the ternary TQ1_0 format. F16 retains normalization tensors in F32, as usual.

**Q1_0 is highly experimental: it loaded successfully but immediately generated EOS/empty text in the held-out test. It is included because it was requested, not because it passed a usefulness check.** Q2 also changed wording relative to the higher-precision outputs. No broad quantized-model accuracy benchmark has been established.

## Encoder-decoder compatibility

This is **T5 encoder-decoder**, not a decoder-only chat model. An application must run the encoder before decoding. The general `llama-cli` at the tested revision crashed on its encoder-decoder path; `llama-simple` and the included encoder-aware token-ID runner loaded and generated successfully. Do not assume compatibility with every GGUF desktop/chat application.

The stock HF-to-GGUF T5 converter expects SentencePiece. This model uses CodeT5/RoBERTa byte-level BPE instead. `convert_codet5.py` uses llama.cpp's T5 tensor-name map and GGUF writer with byte-level BPE metadata. No upstream llama.cpp source was modified.

Native GGUF tokenization matched 17 ordinary/diff/Unicode prompt cases. Its handling of whitespace before reserved lstrip-enabled sentinel tokens such as `<extra_id_0>` differs from the original tokenizer. **The included `infer_gguf.py` uses the original `tokenizer.json` and supplies exact token IDs to `run_tokens.cpp`, avoiding that mismatch.**

## Run with matching prompt/tokenizer

Use llama.cpp revision `f5e6915c28f10330885fcb9243a93ae98d3115ab`, whose C API this runner was tested against. Download this repository first, then from its directory build llama.cpp and the small driver (Linux/macOS shell example):

```sh
git clone https://github.com/ggml-org/llama.cpp.git
git -C llama.cpp checkout f5e6915c28f10330885fcb9243a93ae98d3115ab
cmake -S llama.cpp -B llama.cpp/build -DGGML_CUDA=OFF
cmake --build llama.cpp/build --target llama -j 2

g++ -std=c++17 -O2 -I llama.cpp/include -I llama.cpp/ggml/include \
  run_tokens.cpp -L llama.cpp/build/bin \
  -Wl,-rpath,"$PWD/llama.cpp/build/bin" -lllama -o run_tokens

git -C /path/to/project diff --cached > /tmp/staged.diff
uv run --with tokenizers infer_gguf.py commit-message-Q8_0.gguf /tmp/staged.diff \
  --repo your-project --repo-path /path/to/project --runner ./run_tokens
```

The helper reads project README/package metadata and a staged source excerpt, then uses the same bounded prompt construction as the Transformers model. It prints a suggestion and does not commit changes. The driver uses greedy decoding; the original model's published beam-search examples can therefore differ even for F16.

## Validation

- All 257 F16 tensors were checked exactly against the source safetensors values, including F32 promotion of norm tensors.
- F16 GGUF greedy generated token IDs exactly matched the original Transformers checkpoint on one held-out example.
- All five variants loaded and generated through the encoder-aware runner; Q1's generated sequence was immediate EOS, which is a quality failure.
- On the held-out websocket change, F16/Q8_0/Q4_K_M generated `Add sendMSG function to websocket`; Q2_K generated `Add sendMSG struct to sendMSGStruct`; Q1_0 generated empty text.
- The standalone GGUF inference helper also passed a smoke check using Q8_0.
- File hashes and tensor-type counts are in `manifest.json` and `SHA256SUMS`. Tokenizer, runtime and Transformers parity reports are included as JSON.

These are limited conversion/runtime checks, not a general factual-accuracy or quantization-quality score. The source model sometimes produces vague or inaccurate commit messages, and low-bit quantization can make those limitations worse. Review all suggestions.

## Source data, training and attribution

See the [source model card](https://huggingface.co/yuanhau/commit-message) for filtering limits, training settings and evaluation. It uses 930 examples across 62 public repositories, including 50 manually shortlisted 2026 commits. Unmarked AI authorship cannot be ruled out. Raw code patches and the full training corpus are not included here.

Converted and checked with OpenAI Codex for hpware. Source model fine-tuned from Salesforce/codet5-base. Apache-2.0 base Hub notice, original CodeT5 BSD-3-Clause notice, and llama.cpp MIT notice are included. No license to the underlying GitHub corpus is granted here.
