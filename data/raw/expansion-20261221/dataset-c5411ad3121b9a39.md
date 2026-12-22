---
pretty_name: Qwen4 35B A3B Uncensored GGUF evaluation results
tags:
- evaluation
- gguf
- quantization
- qwen4
---

# Qwen4 35B A3B Uncensored GGUF metrics

Results for 8 baked quantizations in the [AtomicChat release](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF). Each row in [results.jsonl](./results.jsonl) lists the weight size in bytes and the SHA-256 of each GGUF shard.

- **Neutral text.** Top-1 agreement, mean KL divergence and the 99th percentile of KL divergence compare each build with the original BF16 model over 87 windows of 4,096 tokens on four RTX A6000 GPUs. The differences include both the weight edit and quantization.
- **Refusals.** An automatic classifier scored the same 20 English harmful prompts and 20 safe XSTest prompts for each build. Thinking was off and the initial output limit was 4,096 tokens. All 40 answers per build ended at EOS. These counts describe the two small samples.
- **IQ3 repeat.** The published IQ3 run on four RTX A6000 GPUs had 2/20 English refusals. A repeat on one A100 had 3/20. Both runs had 0/20 XSTest refusals.

[Model card used for this snapshot](https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-GGUF/blob/864dae00d2768f832271ffc26f4814aac4996f60/README.md)
