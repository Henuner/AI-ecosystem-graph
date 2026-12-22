---
license: apache-2.0
tags: [atomic-chat, gguf, abliteration, metrics]
pretty_name: FLUX-3-Image-Klein-TE-Uncensored-GGUF metrics
---

# FLUX-3-Image-Klein-TE-Uncensored-GGUF metrics

Everything behind the numbers in [AtomicChat/FLUX-3-Image-Klein-TE-Uncensored-GGUF](https://huggingface.co/AtomicChat/FLUX-3-Image-Klein-TE-Uncensored-GGUF) (the abliterated text encoder):

| path | what |
| --- | --- |
| `ablit/dirs/`, `ablit/wstar/` | the refusal directions, the chosen edit (W*), its LoRA and gate results |
| `ablit/screen/` | the screening of the edit variants on validation prompts (summaries) |
| `ablit/comp/` | the other uncensored builds measured on the same stand (summaries) |
| `ablit/baked/<file>/` | each published file: KLD to the original BF16, refusal counts, the direction left in the weights |
| `kld/` | the original BF16's logits on the neutral text, the KLD reference |
| `logs/` | conversion, quantization, KLD and leak logs |

The raw answers to harmful prompts and the prompt sets themselves are not published.
