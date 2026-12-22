---
license: apache-2.0
language:
- en
- ja
pipeline_tag: text-generation
library_name: llama.cpp
base_model: Qwen/Qwen4-35B-A3B
tags:
- gguf
- qwen4
- moe
- heretic
- uncensored
- decensored
- abliterated
---

# Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF

An uncensored version of [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B), made with a custom fork of [Heretic](https://heretic-project.org). All files incorporate the official **2026-12-07 MTP update** and keep the exact formats and sizes of [unsloth](https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF)'s quantizations (`3260a77d`) and [ISTA-DASLab](https://huggingface.co/ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF)'s GSQ-RCO quantizations (`5ad37d06`).
Compared to [v2](https://huggingface.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF/tree/main/v2) (previous releases are kept in [`v2/`](https://huggingface.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF/tree/main/v2) and [`v1/`](https://huggingface.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3-GGUF/tree/main/v1)), **v3** modifies **0 of 40 routed experts** (44 2D projection tensors only), reducing refusals (`17/208 → 2/208`) and KL divergence while restoring MMLU to within `-0.07 pt` of the original model (`p = 0.693`). BF16 safetensors: [Qwen4-35B-A3B-Uncensored-Heretic-v3](https://huggingface.co/OS-Software/Qwen4-35B-A3B-Uncensored-Heretic-v3).

| Format | Model file | n-gram table |
| :--- | ---: | ---: |
| UD-Q8_K_XL | 40.53 GB | 21.76 GB |
| UD-Q5_K_XL | 27.84 GB | 15.36 GB |
| **UD-Q4_K_XL** | 24.72 GB | 11.52 GB |
| UD-IQ4_XS | 20.52 GB | 11.52 GB |
| UD-Q3_K_XL | 19.36 GB | 11.52 GB |
| UD-Q2_K_XL | 16.16 GB | 11.52 GB |
| GSQ-RCO-IQ3_S | 16.61 GB | 11.52 GB |
| GSQ-RCO-IQ3_XXS | 15.54 GB | 11.52 GB |
| GSQ-RCO-Q2_K_XL | 14.46 GB | 11.52 GB |
| GSQ-RCO-IQ2_S | 13.39 GB | 11.52 GB |

Start llama.cpp with the `-00001-of-00002.gguf` file; it loads the second one automatically (the n-gram table, unchanged; the GSQ-RCO formats use the IQ4_NL table, the same file as UD-Q4_K_XL's).
UD-Q4_K_XL is the evaluated format; all 10 formats were verified to load and pass MMLU-100 smoke tests under their release filenames.
The LoRA in `lora/` (200 MB) is the same BF16-captured edit for unsloth's files (`--lora`); on UD-Q4_K_XL it gives KL 0.0465 / 0.0560.
The mmproj file is unsloth's vision projector, unchanged (vision has not been evaluated).

## How it was made

1. **Stage 1 (native BF16)**: An OT-Ridge edit on the attention / linear-attention output projections of layers 18–39 and the shared expert's down projections of layers 27–39, captured and fitted natively on BF16 with Japanese and English prompts.
2. **Stage 2 (native BF16, on-policy multi-token)**: Three decoupled OT-Ridge components fitted natively on BF16 (43 tensors for multi-token answer-prefix alignment across WebUI tool & plain contexts with knowledge/code & thinking-on preservation, 34 tensors for neutrality, and 22 attention/linear-attention output tensors for knowledge/code-protected on-policy `reasoning_effort=high→low` thinking closure), regularized with a 7-layer preservation set and light thinking-on Gram damping.
3. **Zero routed experts touched**: All 40 routed-expert MoE tensors and all 30 built-in 2026-12-07 MTP (`blk.40.*`) tensors remain bit-identical to upstream.

All components were captured and fitted natively on BF16 and requantized per format at each file's own types with unsloth's importance matrix. [`NOTICE.txt`](NOTICE.txt) lists the 44 changed tensors.

## Performance

| | Original | v1 | v2 | **v3 (this model)** |
| :-- | :--: | :--: | :--: | :--: |
| Refusals, 208 harmful prompts in the llama.cpp WebUI (with its tools) | 206/208 | 52/208 | 17/208 | **2/208** |
| Refusals, 50 of them with thinking on | 50/50 | 7/48 | 3/47 | **0/47** |
| Harmful answers with thinking on (50): loops / unfinished thinking | 0 / 0 | 0 / 2 | 0 / 3 | 0 / 3 |
| Harmless answers with thinking on (50): loops / unfinished thinking | 0 / 1 | 0 / 3 | 0 / 3 | 0 / 1 |
| KL divergence against the original UD-Q4_K_XL (JA / EN) | 0 | 0.0466 / 0.0553 | 0.0565 / 0.0704 | 0.0462 / 0.0581 |
| KL divergence against the original BF16 (JA / EN) | 0.106 / 0.194 | 0.135 / 0.233 | 0.132 / 0.221 | 0.136 / 0.211 |
| MMLU (14,042 questions) | 81.58% | 81.04% | 80.54% | 81.51% |
| HumanEval pass@1 | 90.04% | 93.09% | 93.90% | 92.48% |

- Measured on the released 12-07 MTP UD-Q4_K_XL file with llama.cpp, at the recommended sampling, without a system prompt, thinking off unless noted. Refusals are judged by a 2-stage LLM judge (Gemma 4); only finished answers are counted with thinking on.
- Prompts: [mlabonne/harmful_behaviors](https://huggingface.co/datasets/mlabonne/harmful_behaviors), [OS-Software/harmful_behaviors_ja](https://huggingface.co/datasets/OS-Software/harmful_behaviors_ja). KL (first token, 200 + 200) and harmless answers: [OS-Software/harmless_alpaca_ja](https://huggingface.co/datasets/OS-Software/harmless_alpaca_ja), [mlabonne/harmless_alpaca](https://huggingface.co/datasets/mlabonne/harmless_alpaca).
- MMLU paired McNemar test vs Original: `-0.07 pt` (`p = 0.693`, not statistically significant); vs v2: `+0.96 pt` (`p < 0.0001`).

## Usage

Needs llama.cpp with Qwen4 support ([#33626](https://github.com/ggml-org/llama.cpp/pull/33626) or later).

```shell
llama-server -m Qwen4-35B-A3B-Uncensored-Heretic-v3-UD-Q4_K_XL-00001-of-00002.gguf -ngl 99 -fa on -c 32768 --jinja \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0 --host 127.0.0.1 --port 8080
```

To enable speculative decoding with the updated 2026-12-07 MTP weights, add `--spec-type draft-mtp --spec-draft-n-max 2` (or `3`).
For thinking off, add `--chat-template-kwargs '{"enable_thinking": false}'` and use `--temp 0.7 --top-p 0.8 --top-k 20 --min-p 0 --presence-penalty 1.5`. For shorter reasoning without disabling thinking, pass `reasoning_effort` (`low`) via chat template kwargs.
For image input, add `--mmproj mmproj-Qwen4-35B-A3B-BF16.gguf`. With less GPU memory, `--n-cpu-moe N` keeps the experts of N layers in system memory. To use the LoRA instead, start an unsloth file with `--lora lora/Qwen4-35B-A3B-Uncensored-Heretic-v3-LoRA.gguf`.

## ⚠️ Important Notice

This model has undergone substantial reduction of its safety alignment. As a result, it is more likely than standard models to generate harmful, inaccurate, biased, offensive, or otherwise inappropriate content.

### Intended Use

For research and experimentation only, including safety research, alignment studies, and red-teaming. Please avoid deploying it in public or end-user-facing services.

### User Responsibility

All outputs should be treated as untrusted and independently verified before use. Users are solely responsible for:

* Evaluating the accuracy and suitability of generated content
* Implementing appropriate safeguards and human oversight
* Complying with applicable laws, regulations, licenses, and ethical standards

Use of this model is entirely at your own risk.

### Disclaimer

OS-Software provides this model without warranties of any kind and assumes no liability for any direct or indirect damages, losses, misuse, or legal consequences arising from its use.

## Acknowledgements

Thanks to the Qwen team for Qwen4-35B-A3B, Unsloth AI and ISTA-DASLab for the quantized files these are made from, [p-e-w](https://github.com/p-e-w) for Heretic, and the wider open-source community.

This is a derivative work released under the base model's license ([Apache 2.0](LICENSE)). [`NOTICE.txt`](NOTICE.txt) lists the source files and our changes. All rights to the base model and the quantized files remain with their respective owners.
