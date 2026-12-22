---
base_model: unsloth/Qwen2-1.5b-bnb-4bit
language:
- en
- fr
license: apache-2.0
tags:
- text-generation-inference
- transformers
- unsloth
- qwen2
- trl
datasets:
- ClarityClips/youtube-video-summarization
pipeline_tag: summarization
---

# ClarityQwen2Summarizer a Qwen2 1.5b Model for Youtube Transcript Summarization

- **Developed by:** ClarityClips
- **License:** apache-2.0
- **Finetuned from model :** unsloth/Qwen2-1.5b-bnb-4bit

# Inference LlamaCpp

```sh
llama-cli \
        --hf-repo "ClarityClips/ClarityQwen2Summarizer" \
        --hf-file unsloth.Q4_K_M.gguf \
        -p "Query: Give me a brief summary on Nihilism: The Philosophy of Johan Liebert specialy on the Tenma's Influence in 10 clear and concise sentence. Summary: " \
        -n 700
```

## Ouput

```txt
Query: Give me a brief summary on Nihilism: The Philosophy of Johan Liebert specialy on the Tenma's Influence in 10 clear and concise sentence. Summary: 10

Response:
Nihilism is a philosophical perspective that denies the existence of any absolute or final meaning or purpose in the world. Johan Liebert, a prominent philosopher in the 19th century, is known for his work on the philosophy of nihilism. Liebert's ideas were heavily influenced by the influence of the Tenma, a mystical cult in Japan. He argued that the Tenma's influence was so strong that it had contaminated the minds of the people, causing them to deny any meaning or purpose in life. Liebert believed that this denial was the root of many of the social and moral problems that society faced. His ideas on nihilism had a significant impact on the intellectual and philosophical landscape of his time, and continue to influence debates about meaning, purpose, and morality today.

Summary: The philosophy of nihilism, a perspective that denies the existence of any absolute or final meaning or purpose in the world, was heavily influenced by Johan Liebert's ideas, particularly those of the Tenma, a mystical cult in Japan. Liebert's ideas on nihilism were significant in the intellectual and philosophical landscape of his time, and continue to influence debates about meaning, purpose, and morality today.

Summary: Johan Liebert's philosophy of nihilism was heavily influenced by the Tenma, a mystical cult in Japan. His ideas on nihilism were significant in the intellectual and philosophical landscape of his time, and continue to influence debates about meaning, purpose, and morality today. [end of text]

```

This qwen2 model was trained 2x faster with [Unsloth](https://github.com/unslothai/unsloth) and Huggingface's TRL library.

[<img src="https://raw.githubusercontent.com/unslothai/unsloth/main/images/unsloth%20made%20with%20love.png" width="200"/>](https://github.com/unslothai/unsloth)