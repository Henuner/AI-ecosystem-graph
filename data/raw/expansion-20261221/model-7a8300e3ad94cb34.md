---
license: apache-2.0
pipeline_tag: translation
library_name: gguf
base_model: tencent/Hy-MT3-30B-A3B
base_model_relation: quantized
---

# Hy-MT3-30B-A3B-GGUF

Hy-MT3-30B-A3B-GGUF packages the mixture-of-experts Hy-MT3 multilingual translation model in GGUF format.

[Original GGUF release](https://huggingface.co/tencent/Hy-MT3-30B-A3B-GGUF) · [Original base model](https://huggingface.co/tencent/Hy-MT3-30B-A3B)

## Weights and usage

- `Hy-MT3-30B-A3B-IQ2.gguf`
- `Hy-MT3-30B-A3B-Q4_K_M.gguf`
- `Hy-MT3-30B-A3B-Q8_0.gguf`

Run this model locally for translation in [Unsloth Desktop](https://unsloth.ai/). Choose one of the GGUF quantizations above, load it in the app, and ask it to translate your text into the target language.

See the original release for supported languages, prompt examples, and inference settings.

## License

Apache 2.0. See the original [license file](LICENSE.txt).
