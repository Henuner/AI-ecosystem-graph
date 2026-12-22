---
license: apache-2.0
base_model: XHToken/Spark-X2.5-4B
base_model_relation: quantized
pipeline_tag: text-generation
library_name: gguf
tags:
  - gguf
  - llama.cpp
  - imatrix
  - spark2_5
  - long-context
  - coding
  - sharp-template
  - token-efficient
  - efficient-thinking
---

> The improved [SharpSpark 2.6 4B](https://huggingface.co/peculiar-ragdoll/Sharp-Spark-X2.6-4B-GGUF) is now available!

<div align="center">
  <img src="assets/sharpspark_banner.png" alt="SharpSpark — Spark-X2.5-4B, sharpened" width="100%">
</div>

<div align="center">
  <img src="assets/sharpspark_swe_board.png" alt="SWE-bench-Live, 17-cell slice at 3 seeds: SharpSpark-Q6 averages 5.7 solves/seed, Haiku 4.5-high 5.0, upstream Spark-Q8 3.7 — tied within confidence intervals; amortized work per solve (all wall-clock ÷ solves) is 74 min for SharpSpark-Q6, 21 min for Haiku, 145 min for stock Q8" width="100%">
</div>

<div align="center">
  <img src="assets/sharpspark_mmlu_board.png" alt="MMLU-Pro, 100-question subset at 3 seeds: SharpSpark-Q6 scores 69.0% against upstream Spark-Q8's 70.3% — a statistical tie (p=0.51) — while spending 43% fewer tokens per question at the median and 18% fewer at the mean (p=0.0002)" width="100%">
</div>

# Sharp-Spark-X2.5-4B-GGUF

Dynamic **imatrix** GGUF quants of [XHToken/Spark-X2.5-4B](https://huggingface.co/XHToken/Spark-X2.5-4B),
a 4B dense long-context model, carrying our cyber-and-coding-weighted importance matrix, a
heuristic per-tensor bit allocation, and the **Sharp-Spark** chat template.

This is a **small, fast, long-context coder that fits 6 GB-VRAM GPUs** and still holds usable speed out to six-figure context.

---

## Who is this for?

This is the coder model for people with a small-VRAM GPU and ≤ 16GB RAM.

If you have more regular RAM than 16GB, try a ([Cyber](https://huggingface.co/collections/peculiar-ragdoll/cyber-tiel-coder-35b-a3b))[TielCoder](https://huggingface.co/collections/peculiar-ragdoll/tiel-coder-35b-a3b) with partial GPU offloading instead. Its MoE architecture makes it fast even when it's split onto system RAM, and its about twice as capable.

<div align="center">
  <img src="assets/sharpspark_upgrade_swe_board.png" alt="SWE-bench-Live, same 17-cell slice: More RAM, twice the coder — SharpSpark-4B 5.7/17, the 35B-A3B MoE CyberTiel 13.0/17, frontier Opus 4.6 medium 12.0/17, Haiku 4.5 high 5.0/17. The 22 GB MoE solves about twice what the 3.6 GB 4B does and matches a frontier API model; amortized work per solve is 74 min (SharpSpark), 19 min (CyberTiel), 9 min (Opus), 21 min (Haiku). SharpSpark, CyberTiel and Haiku ran 3 seeds, Opus 1 on this slice." width="100%">
</div>

---

## Which quant should I download?

**Grab the Q6_K_XL** when you can: its performance is validated. The Q4 is a fallback.

| tier | size | pick it for |
|---|---:|---|
| **Q4_K_XL** | 2.67 GB | 4 GB VRAM GPU, or more context headroom |
| **Q5_K_XL** | 3.24 GB | 5 GB VRAM GPU, a step up from Q4 |
| **Q6_K_XL** | 3.61 GB | 6+ GB VRAM GPU, validated SWE performance |

If you find yourself needing a smaller quant than Q4, you should consider picking a natively smaller model instead. Small models like this are sensitive to quantization damage below Q6.

---

## Long context

Spark is a hybrid-attention model: of its 36 layers, **only 9 are full-attention** (every 4th layer);
the other 27 use a **512-token sliding window**. So the KV cache barely grows — only the 9 full layers
scale with context, which is what makes a 4B usable at six-figure context.

**Short vs 131k context:**

| context | prefill tok/s | decode tok/s |
|---|---:|---:|
| short (512) | 1684 | 111 |
| **131,072** | **557** | **42** |

Decode fell only **2.6×** going from empty to 131k depth. 42 tok/s
at 131k and a ~4-minute full-131k prefill are genuinely usable.

**KV cache cost.** Only 9 of the 36 layers hold a full-length cache — the other 27 are windowed to
512 tokens and cost a flat ~57 MB, so KV grows at ≈ 4 KB / token / full layer, i.e. **36 KB/token**
at `f16` and **19 KB/token** at `q8_0`:

| context | KV `f16` | KV `q8_0` |
|---|---:|---:|
| 4K | 0.21 GB | 0.11 GB |
| 8K | 0.36 GB | 0.19 GB |
| 16K | 0.66 GB | 0.35 GB |
| 32K | 1.27 GB | 0.67 GB |
| 64K | 2.47 GB | 1.31 GB |
| 128K | 4.83 GB | 2.60 GB |
| 256K | 9.49 GB | 5.16 GB |

So on a 6 GB card, Q6_K_XL (3.6 GB) leaves room for **~48k** at `f16` — or **~96k** at `q8_0`. For more still, drop the model a tier rather than the cache: **Q4_K_XL** clears 128k on the same card.

---

## The imatrix

Quantizing means deciding which weights can afford to lose precision. An **importance matrix** answers
that empirically instead of by guesswork: run the full-precision model over a calibration corpus,
record how much each weight actually moves the output, and spend bits where the measurement says they
matter.

This one is weighted toward **security and systems code** — a public, redistributable corpus of the
kind of text this model is built to work on. It was measured on the **BF16 weights directly**: at
8.2 GB the full-precision model fits in memory, so no step in the measurement chain is itself an
approximation of the model.

- **3641 chunks × 4096 tokens = 14.9 M tokens.** The run consumed the corpus to exhaustion rather than
  stopping at a preset chunk budget, so the matrix reflects all of the calibration text, not a prefix
  of it.
- **Every chunk is 4096 tokens, and that length is the whole point.** Spark's attention is mostly
  *windowed*: 27 of its 36 layers only ever see 512 tokens at a time, and just 9 attend across the
  full sequence. Calibrate on chunks at or below that 512-token window and those 9 layers are never
  put into the long-range regime they exist for — their importance scores would describe work they
  aren't doing, and the quantizer would then under-protect exactly the layers that carry long-context
  behaviour. At 4096 they are measured doing their real job.

Both figures are recorded in the file itself as `imatrix.chunk_count` and `imatrix.chunk_size`, so you
can check them rather than take our word for it.

The imatrix `.gguf` ships in this repo — point `llama-quantize --imatrix ...` at it and bake your own
tier if none of ours is what you want.

---

## The Sharp-Spark template

The embedded chat template is Spark's own, with four defects fixed and a terseness instruction spliced
in. It keeps Spark's native control tokens and DeepSeek-style tool-call format untouched: this is
Spark's own template with targeted repairs on top, not a template borrowed from another model.

Fixes over the stock template:
1. A served **system prompt replaces** the canned "you are a helpful assistant" default instead of
   trailing it.
2. The **tools block is separated and ordered** after the system prompt (stock ran them together and
   split the prompt around the tool list).
3. Reasoning history is read from `reasoning` / `thinking` as well as `reasoning_content` (vLLM /
   Responses-API compatibility).
4. Tool results render through the content-block path, so a list-of-blocks tool result no longer leaks
   a Python repr into the prompt.

Addition: a short **terseness** instruction is force-appended to the system prompt (opt out with
`chat_template_kwargs={"terse": false}`). It also stands its tool block down if the runtime injects its
own tool protocol (`suppress_tool_instructions`).

> Terseness was active for the SWE-bench-Live board at the top of this card. That board sets this build
> against upstream as shipped, which moves the quant recipe and the template together — so it does not
> credit terseness with anything on its own. Flip the flag and A/B it if you need to know.

Tool calling works through `llama-server --jinja`, which parses Spark's tool-call syntax into standard
OpenAI `tool_calls` (verified).

The raw template is in this repo as **`chat_template.jinja`** — apply it to your own quants of
Spark-X2.5-4B with `llama-server --chat-template-file chat_template.jinja`, or embed it at quant time.

---

## Requirements

Spark uses the `spark2_5` architecture, which requires a **recent llama.cpp** with Spark support (the
arch landed via [PR #27868](https://github.com/ggml-org/llama.cpp/pull/27868)). An older build will
fail to load these files. There is **no MTP / draft head** on this model, and no vision component.

Example:

```bash
llama-server -m Sharp-Spark-X2.5-4B-Q6_K_XL.gguf -ngl 99 -c 32768 --jinja \
  --temp 0.6 --top-p 0.95 --top-k 20
```

(temp 0.6 is our recommended operating point for coding.)

---

## Provenance & license

- Base model: [XHToken/Spark-X2.5-4B](https://huggingface.co/XHToken/Spark-X2.5-4B), Apache 2.0.
- BF16 GGUF converted from the base weights with the `spark2_5`-capable llama.cpp; each tier
  quantized from that BF16 with our imatrix under a heuristic per-tensor bit allocation.
- These quants inherit the base model's Apache 2.0 license.
