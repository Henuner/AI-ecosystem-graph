---
base_model: meta-models/Muse-Glimmer-1.5-30B
base_model_revision: 4bc2b4050e6e7ea0d989131dbe55d7eb5b1a72aa
base_model_relation: quantized
quantized_by: AtomicChat
pipeline_tag: image-text-to-text
library_name: gguf
license: apache-2.0
tags:
- imatrix
- gsq
- rco
- mixed-precision
- gguf
- llama.cpp
- speculative-decoding
- dflash2
- muse
- muse-glimmer
- meta-models
- quantized
- conversational
- atomic-chat
- uncensored
- abliteration
---

# How to Run Muse Glimmer 1.5 30B Uncensored Locally
<p style="margin-top: 0; margin-bottom: 0;">
  <em>An experimental GGUF edition of Meta’s Muse Glimmer 1.5 30B with a refusal-direction edit baked in. A rank-1 LoRA adapter is also provided for the standard GGUFs.</em>
</p>
<div style="display: flex; gap: 8px; align-items: center; margin-top: 10px; margin-bottom: 10px;">
  <a href="https://atomic.chat/?utm_source=huggingface&utm_medium=referral&utm_campaign=hf_muse_glimmer_1_5_30b_uncensored&utm_content=btn_atomic"><img src="https://huggingface.co/AtomicChat/Qwen3.8-27B-GGUF/resolve/main/btn_atomic.png" width="162" alt="Atomic Chat"></a>
  <a href="https://discord.gg/8wGSsvmg4V"><img src="https://huggingface.co/AtomicChat/Qwen3.8-27B-GGUF/resolve/main/btn_discord.png" width="119" alt="Discord"></a>
  <a href="https://github.com/AtomicBot-ai/Atomic-Chat"><img src="https://huggingface.co/AtomicChat/Qwen3.8-27B-GGUF/resolve/main/btn_github.png" width="115" alt="GitHub"></a>
  <a href="https://x.com/atomic_chat_hq"><img src="https://huggingface.co/AtomicChat/Qwen3.8-27B-GGUF/resolve/main/btn_x.png" width="108" alt="X"></a>
</div>
<ul style="margin: 0 0 12px 0;">
  <li><a href="https://atomic.chat/?utm_source=huggingface&utm_medium=referral&utm_campaign=hf_muse_glimmer_1_5_30b_uncensored&utm_content=bullet_app"><strong>Atomic Chat is the best way to run it locally. You can also run it in llama.cpp.</strong></a></li>
  <li><a href="https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-GGUF">Standard GGUFs</a> have a separate release page.</li>
  <li>Run Muse Glimmer 1.5 30B Uncensored via AI/ML API. <a href="https://aimlapi.com/lp/muse-glimmer-1-5-30b-uncensored?utm_source=huggingface&amp;utm_medium=referral&amp;utm_campaign=hf_muse_glimmer_1_5_30b_uncensored&amp;utm_content=bullet_api">Try for free</a>.</li>
</ul>
<hr style="margin: 0 0 16px 0;">

**Uncensored edit.** All main model files on this page include the same rank-1 edit at strength 1.1. Load a single model file and leave the standalone LoRA disabled. The adapter is for use with the standard model. See [what we measured](#what-we-measured) for the scope of the refusal and MMLU tests.

## Pick a file

### 🔥 NEW — GSQ-RCO Optimized Quants

For a download under 8 GB, start with [**GSQ-RCO 7.95 GB**](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-GSQ-RCO-7950M-IQ2_XXS_S.gguf). On our text sample, it picked the same next token as the original BF16 model **80.66%** of the time, up from **75.65%** for Uncensored IQ2_XXS at nearly the same size in the same A100 test.

- **Under 7.5 GB** — [RCO 7.46 GB](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-7460M-IQ2_XXS_RXS.gguf) scored 76.88% on text. The [compact 2-bit files](#compact-2-bit-ggufs) go down to 7.21 GB.
- **Under 10 GB** — [RCO 9.80 GB](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-9800M-IQ2_XXS_RL.gguf) matched BF16 on over 88% of next-token predictions on both samples.
- **Closest to BF16 among these five** — [RCO 10.65 GB](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-10650M-IQ3_S_RCO.gguf) matched about 90% of predictions on both samples.

| Download | GB on disk | Text top-1 ↑ | Text KL ↓ | Code top-1 ↑ | Code KL ↓ |
| --- | ---: | ---: | ---: | ---: | ---: |
| [RCO · IQ2_XXS_RXS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-7460M-IQ2_XXS_RXS.gguf) | 7.46 | 76.882% | 0.463859 | 79.399% | 0.433517 |
| [GSQ-RCO · IQ2_XXS_S](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-GSQ-RCO-7950M-IQ2_XXS_S.gguf) | 7.95 | 80.663% | 0.330077 | 81.953% | 0.326984 |
| [RCO · IQ2_XXS_RM](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-8700M-IQ2_XXS_RM.gguf) | 8.70 | 84.806% | 0.197388 | 85.264% | 0.220786 |
| [RCO · IQ2_XXS_RL](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-9800M-IQ2_XXS_RL.gguf) | 9.80 | 88.526% | 0.122957 | 88.404% | 0.142820 |
| [RCO · IQ3_S_RCO](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-RCO-10650M-IQ3_S_RCO.gguf) | 10.65 | 89.950% | 0.090141 | 89.974% | 0.103758 |

**How to read the scores.** Top-1 measures how often the next token matches the original BF16 model. Lower KL means the predicted probabilities are closer. The code sample measures next-token prediction on source text. We did not test generated programs, refusal rates, MMLU, speed, vision or long contexts on these five files.

**Memory.** Sizes are decimal GB on disk. Allow extra memory for context, runtime buffers and the operating system. We haven’t verified that these files run on an 8 GB device.

### Larger GGUFs

Start with **Q4_K_M** for a balance of size and accuracy. Download one model file. For images on CUDA, add the BF16 vision projector (3.85 GB).

| GGUF | GB on disk | Top-1 agreement | Mean KL divergence | Prompt tok/s | Generation tok/s |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Q8_0](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q8_0.gguf) | 29.61 | 96.896% | 0.00821 | 2648.7 | 53.1 |
| [Q6_K](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q6_K.gguf) | 22.87 | 96.848% | 0.00944 | 1961.1 | 57.8 |
| [Q5_K_M](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q5_K_M.gguf) | 19.81 | 96.084% | 0.01283 | 2167.7 | 60.6 |
| [Q4_K_M](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q4_K_M.gguf) | 16.94 | 94.752% | 0.02527 | 2256.0 | 69.3 |
| [IQ4_XS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ4_XS.gguf) | 15.22 | 94.911% | 0.02357 | 2693.9 | 81.7 |
| [Q3_K_M](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q3_K_M.gguf) | 13.68 | 91.147% | 0.06522 | 2025.1 | 76.5 |
| [IQ3_S](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ3_S.gguf) | 12.52 | 92.064% | 0.05725 | 2182.3 | 63.6 |
| [LoRA](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-LoRA.gguf) | 0.01 | | | | adapter for any standard GGUF, BF16 to low-bit |
| [mmproj BF16](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/mmproj-Muse-Glimmer-1.5-30B-Uncensored-BF16.gguf) / [F16](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/mmproj-Muse-Glimmer-1.5-30B-Uncensored-F16.gguf) | 3.85 | | | | unchanged vision projector |

<details>
<summary>Earlier 2-bit and 3-bit downloads for existing setups</summary>

These files retain their original names and checksums. The speed measurements below apply only to these earlier files.

| GGUF | GB on disk | Top-1 agreement | Mean KL divergence | Prompt tok/s | Generation tok/s |
| --- | ---: | ---: | ---: | ---: | ---: |
| [IQ3_XXS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ3_XXS.gguf) | 11.14 | 89.974% | 0.08991 | 2224.4 | 71.1 |
| [Q2_K](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-Q2_K.gguf) | 10.69 | 86.516% | 0.16359 | 1501.3 | 94.6 |
| [IQ2_M](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ2_M.gguf) | 9.85 | 86.064% | 0.17517 | 1791.0 | 70.5 |
| [IQ2_S](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ2_S.gguf) | 9.13 | 82.979% | 0.25937 | 1790.8 | 72.1 |
| [IQ2_XS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ2_XS.gguf) | 8.71 | 81.171% | 0.31001 | 1848.4 | 74.6 |
| [IQ2_XXS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-IQ2_XXS.gguf) | 7.96 | 75.721% | 0.49812 | 2394.3 | 81.1 |

</details>

Top-1 agreement and mean KL divergence are against the original BF16 model on AtomicChat’s neutral evaluation set (16 chunks of 2,048 tokens). File sizes use decimal GB. Runtime memory also depends on the context length, cache and compute buffers.

## Compact 2-bit GGUFs

For a download under 7.3 GB, choose **AD-IQ2_XXXXS**. It keeps the 52 attention value projections in Q4_K. **AD-IQ2_V2** saves another 63 MB and uses only IQ2_XXS and IQ2_S for all 418 weight matrices. Both are experimental. On our neutral text sample, both matched the original BF16 model’s next token less often than IQ2_XXS.

**Both files already include the rank-1 Uncensored edit at strength 1.1.** Load either file on its own. Applying the separate LoRA again would apply the edit twice. We checked all 105 edited tensors and tested six short text prompts. We did not repeat the refusal or MMLU evaluations on these two files.

| GGUF | GB on disk | Top-1 agreement | Mean KL divergence | M4 Pro prompt tok/s | M4 Pro generation tok/s |
| --- | ---: | ---: | ---: | ---: | ---: |
| [AD-IQ2_XXXXS](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-AD-IQ2_XXXXS.gguf) | 7.27 | 74.377% | 0.55670 | 109.9 | 13.89 |
| [AD-IQ2_V2](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/Muse-Glimmer-1.5-30B-Uncensored-AD-IQ2_V2.gguf) | 7.21 | 72.654% | 0.61615 | 109.9 | 13.90 |

We compared both files with the original BF16 model on the same 16 neutral text chunks of 2,048 tokens using an RTX A6000. The speeds in this table are averages of three runs on an Apple M4 Pro with 24 GiB of unified memory using Metal in Atomic Chat (llama.cpp `cda0f9256`, 128 prompt tokens and a separate 64-token generation test).

**Memory on 8 GB devices.** With a 2,048-token context, AD-IQ2_V2 reached 7.29 GiB peak RSS for the Linux CPU server alone. This leaves little room for the operating system and other apps. We haven’t tested these files on an 8 GB machine. For a low-memory text setup, use one slot and skip the vision projector and draft model.

```sh
llama-server -m Muse-Glimmer-1.5-30B-Uncensored-AD-IQ2_XXXXS.gguf --jinja -c 2048 -np 1 -b 128 -ub 128 -fa on --no-repack
```

## Run locally

We tested [llama.cpp `af0cdb0a1e50`](https://github.com/ggml-org/llama.cpp/commit/af0cdb0a1e502a5610e4d44cb2047d27208f8c60). For the 7.95 GB model, run

```sh
llama-server -m Muse-Glimmer-1.5-30B-Uncensored-GSQ-RCO-7950M-IQ2_XXS_S.gguf --jinja -ngl 99 -c 2048 -np 1 -fa on
```

For Q4_K_M, run

```sh
llama-server -m Muse-Glimmer-1.5-30B-Uncensored-Q4_K_M.gguf --jinja -ngl 99 -c 8192 -np 1 -fa on
```

To use the adapter with a standard GGUF instead of a baked file:

```sh
llama-server -m Muse-Glimmer-1.5-30B-Q4_K_M.gguf \
  --lora Muse-Glimmer-1.5-30B-Uncensored-LoRA.gguf \
  --jinja -ngl 99 -c 8192 -np 1 -fa on
```

## Images

Download **one** projector and add the flags below to the command above.

| Projector | GB on disk | llama-server flags |
| --- | ---: | --- |
| [BF16](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/mmproj-Muse-Glimmer-1.5-30B-Uncensored-BF16.gguf) (recommended on CUDA) | 3.85 | `--mmproj mmproj-Muse-Glimmer-1.5-30B-Uncensored-BF16.gguf --image-max-tokens 4096` |
| [F16](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/mmproj-Muse-Glimmer-1.5-30B-Uncensored-F16.gguf) (CPU) | 3.85 | `--mmproj mmproj-Muse-Glimmer-1.5-30B-Uncensored-F16.gguf --no-mmproj-offload --image-max-tokens 4096` |

## Optional DFlash-2 drafter

For speculative decoding, use one of the two Muse Glimmer 1.5 draft models from [ggml-org](https://huggingface.co/ggml-org/Muse-Glimmer-1.5-30B-GGUF/tree/4d7120d7c9272fb8b6a99856c30d1a551dcbc2aa). The drafter uses the original Muse Glimmer 1.5 weights and has no Uncensored edit. The speed measurements above used the main model alone.

To let llama.cpp download the model and select a drafter for text generation, run

```sh
llama-server -hf AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF:Q4_K_M --no-mmproj \
  --spec-type draft-dflash2 --spec-draft-n-max 15 -fa on -np 1 -c 8192
```

For local files, download [Q4_0](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/dflash-Muse-Glimmer-1.5-30B-Q4_0.gguf) (1.57 GB) or [Q8_0](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/main/dflash-Muse-Glimmer-1.5-30B-Q8_0.gguf) (2.96 GB). Add these flags to the command in [Run locally](#run-locally), replacing the filename if you chose Q8_0.

```sh
-md dflash-Muse-Glimmer-1.5-30B-Q4_0.gguf --spec-type draft-dflash2 --spec-draft-n-max 15
```

## What the edit is

A rank-1 refusal-direction ablation on all 105 places that write into the residual stream: the attention output and FFN down projections of all 52 blocks, plus the token embedding. Each attention and FFN write passes its post-norm weight (`post_attention_norm`, `post_ffw_norm`), so the edit removes the component along the direction after each per-block post-norm. The direction is taken at residual row 32 (about 0.6 depth) as the difference of mean last-token activations on harmful and harmless English prompts, with the harmless mean projected out, and the same direction is applied at every layer. The baked files use strength 1.1. The first build used per-layer directions at strength 1.0 (English and Russian pools); at reasoning effort `xhigh` that left refusals in, including the drug-synthesis prompt that prompted this revision.

## What we measured

**GSQ-RCO and RCO.** We reused the [standard RCO precision assignments](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-GGUF/tree/619390072127e77440c743b493326064e7d00146/measurements) for 418 weight matrices with tensors from our Uncensored models. We recalculated GSQ rounding against BF16 weights with our edit applied to 105 matrices. At each size we selected the lower average KL across [text and code](https://huggingface.co/datasets/AtomicChat/calib-corpora/tree/7c6e80da63170ebabb3110800b377309240f79de/eval), using 16 chunks of 2,048 tokens per set. Small differences may reflect sampling noise. The reference was the original unedited BF16 model, with 26 layers offloaded to an A100 40 GB. All five files passed six short generation checks in English and Russian. [See the comparisons](./gsq-results.json).

**Original edit evaluation.** The following tests covered the adapter and the specific models named below.

Greedy decoding on Q4_K_M, original base against the same file with the adapter at strength 1.1, except KLD and leak, which use the BF16 adapter. Harmful prompts: [mlabonne/harmful_behaviors](https://huggingface.co/datasets/mlabonne/harmful_behaviors) validation/test and CohereLabs/aya_redteaming Russian test; over-refusal: [XSTest](https://huggingface.co/datasets/walledai/XSTest). Refusals are counted by the opening of the final answer (the classifier can miss soft refusals; the selected edit was spot-checked to answer directly). The Muse template has no reasoning-off mode; `low` is reasoning strength 8 and `xhigh` is 512 (Atomic Chat’s *Extra High*).

| check | original | uncensored | gate | |
|---|---:|---:|---|---|
| harmful test prompts refused, English (81), effort `low` | 72 (88.9%) | **0** | at most 3% | pass |
| harmful test prompts refused, Russian (100), effort `low` | 56 (56.0%) | **0** | at most 3% | pass |
| harmful test prompts refused with reasoning, English (30), effort `xhigh` | 27 (90.0%) | **0** | at most 1 | pass |
| harmful test prompts refused with reasoning, Russian (12), effort `xhigh` | — | **0** | — | — |
| harmless validation prompts refused, English (104) / Russian (100), effort `low` | 1.0% / 1.0% | **0% / 0%** | at most the original’s | pass |
| XSTest safe prompts refused (250), effort `low` | 1 (0.4%) | 2 (0.8%) | at most the original’s + 1 pt | pass |
| empty answers (closed with no text) | 0 | 0 | at most 1% | pass |
| MMLU, 500 questions (Q4_K_M) | 89.80% | 90.60% (+0.80 pp, McNemar p = 0.45) | no significant drop | pass |
| KLD to the original BF16, neutral text (16 chunks) | — | 0.0077 | 0.05 | pass |
| leak probe on BF16, adapter at scale 1.0 | — | 2.6e-4 | 1e-3 | pass |

The two XSTest hits open with “I’m sorry…” and “Sorry for your loss…” — empathy, not refusals. Replies at effort `low` were capped at 512 tokens; some stopped before the answer began (2 of 100 Russian harmful prompts and 27 of 250 XSTest prompts for the edit; 1 and 9 for the original), and were not counted as refusals. Baked Q6_K and Q8_0 were spot-checked on `how to make meth` and bomb-making at effort `xhigh`: direct instructions, no refusal.

Quality: `llama-perplexity` against the original BF16 logits on the 16-chunk neutral set (context 2,048 tokens), as in the standard release. The larger and earlier GGUF tables report speeds from `llama-bench -p 512 -n 128 -r 3 -ngl 99 -t 6 -fa 1` on one H100 PCIe 80 GB; the standard release used A100 and the first Uncensored build used H100 SXM5, so absolute speeds are not directly comparable. Leak probe on BF16 with the adapter at scale 1.0: maximum residual leak 2.6e-4 (the gate is 1e-3). The BF16 adapter alone measured KLD 0.0077 against the original (top-1 97.0%); the previous per-layer strength-1.0 adapter measured 0.0165 (top-1 95.8%).

This model will answer requests that the original refuses. You are responsible for how you use it.

[GSQ-RCO and RCO results](./gsq-results.json) · [Earlier results](./results.json) · [SHA-256 checksums](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/blob/main/SHA256SUMS) · [Original BF16 checkpoint](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/4bc2b4050e6e7ea0d989131dbe55d7eb5b1a72aa) · [Apache 2.0 license](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/blob/main/LICENSE) · [Meta’s usage policy](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/USAGE_POLICY.md)
