---
license: apache-2.0
base_model: HuggingFaceTB/SmolLM2-135M-Instruct
datasets:
  - abisee/cnn_dailymail
pipeline_tag: text-generation
language:
  - en
tags:
  - summarization
model-index:
  - name: AIR-small-1
    results:
      - task:
          type: summarization
        dataset:
          name: CNN/DailyMail 3.0.0 (test, 1,000-article sample)
          type: abisee/cnn_dailymail
          config: 3.0.0
          split: test
        metrics:
          - type: rouge1
            value: 0.362
          - type: rouge2
            value: 0.148
          - type: rougeL
            value: 0.337
---

# AIR-small-1

Model card following [Google's Model Card framework](https://modelcards.withgoogle.com/about). As requested by the [BoKSA](https://boksa.hbo-ict-hva.nl/profiles/ai-engineer/design-and-realise/model-cards/#model-cards)

## Model details

- **What:** SmolLM2-135M-Instruct fine-tuned to summarize English news articles into one paragraph.
- **Why:** a candidate light model for AIR, a student project (Responsible AI studio, Amsterdam University of Applied Sciences) on a router that sends easy texts to a small model and hard texts to a large one. It tests how far a model 4.4 times smaller than the router's current light model (Qwen3-0.6B) can get.
- **Version:** 1.1, trained on 2026-12-08 with the code at commit `a013d9f` (`individual/Wisse/light-summarizer/` in the project's GitLab repository).
- **Files:** weights and tokenizer on [Hugging Face](https://huggingface.co/wissehva/AIR-small-1), plus `smollm2-BF16.gguf` for llama.cpp.
- **Architecture:** decoder-only transformer (Llama architecture), 135M parameters, float32.
- **License:** Apache 2.0, same as the base model.

## Intended use

- **For:** English news articles of about 200 to 800 words, summarized in about 60 words, where speed matters more than the best quality.
- **Users:** developers of the AIR router.
- **Out of scope:** very short input, other languages, legal or medical documents, and any use where a wrong fact causes harm without a person checking the summary against the source.

## Factors

Quality depends on:

- **Input length.** Longer articles score clearly lower, and articles past 512 tokens were cut during training.
- **Source and writing style.** The training data comes from two outlets, and articles in CNN's style score much lower (see Quantitative analyses).
- **Domain.** The model only saw news articles. On other text it mostly copies sentences and on very short text it invents content and loops.

## Metrics

- **ROUGE-1, ROUGE-2, ROUGE-L** (with stemming, summary-level ROUGE-L): word, word-pair and longest-sequence overlap with the human-written highlights. ROUGE rewards overlap, not correctness, so it cannot detect invented facts.
- **Repeated sentences:** the share of summaries that contain the same sentence twice, a measure of fluency.
- **Latency:** median time per summary on an Apple M-series laptop (M4 Pro 24GB).

## Training data

- 19,981 articles from the CNN/DailyMail 3.0.0 training split: the first 20,000 after shuffling with seed 42, minus 19 whose highlights are longer than 256 tokens (broken references).
- Articles are cut to 512 tokens. The target is the article's highlights joined into one paragraph.
- The prompt asks for the length of the target, rounded to 10 words, so the model learns to follow the requested length.

### Training procedure

- Full fine-tuning (all weights). The loss only counts the summary, not the prompt, so the model learns to write summaries and not to repeat articles.
- 1 epoch, AdamW, learning rate 2e-5 with 5% warm-up and linear decay, effective batch size 16, float32 weights with bfloat16 compute.
- 13 minutes on one NVIDIA A10 (SURF Research Cloud). Validation loss 1.90 on 200 validation articles.
- Version 1.0 was the same training on an Apple M4 Pro (90 minutes, 20,000 articles, no filter). It scored almost the same (ROUGE-L 0.334), so the result is reproducible.

## Evaluation data

The first 1,000 articles of a 2,000-article sample of the CNN/DailyMail 3.0.0 test split (seed `42`). Every method in the comparison is scored on these same articles. The test split shares no articles with the training split.

## Quantitative analyses

### Overall

| Method | ROUGE-1 | ROUGE-2 | ROUGE-L | Words | Repeats | Latency |
| --- | --- | --- | --- | --- | --- | --- |
| Lead-3 (first three sentences) | 0.403 | 0.177 | 0.365 | 78 | – | 11 ms |
| Qwen3-0.6B, not fine-tuned | 0.357 | 0.105 | 0.318 | 56 | – | 918 ms |
| **AIR-small-1** | **0.362** | **0.148** | **0.337** | **63** | **17%** | **504 ms** |
| [AIR-small-2](https://huggingface.co/wissehva/AIR-small-2) (Qwen3-0.6B + LoRA) | 0.403 | 0.176 | 0.374 | 60 | 3% | 913 ms |

Repeats are only measured for the fine-tuned models, because the older runs did not save their summaries. AIR-small-1 beats the untrained Qwen3-0.6B on every ROUGE score and is 1.8 times faster, but it does not reach Lead-3 (higher ROUGE-L on 41% of articles) or AIR-small-2.

### Per subgroup (ROUGE-L)

| Subgroup | Articles | Lead-3 | Qwen3-0.6B, not fine-tuned | AIR-small-1 | AIR-small-2 |
| --- | --- | --- | --- | --- | --- |
| Under 400 words | 241 | 0.387 | 0.341 | 0.378 | 0.410 |
| 400 to 800 words | 464 | 0.366 | 0.319 | 0.340 | 0.374 |
| Over 800 words | 295 | 0.344 | 0.296 | 0.300 | 0.345 |
| CNN-style (`(CNN)` dateline) | 84 | 0.241 | 0.244 | 0.231 | 0.257 |
| Other (mostly Daily Mail) | 916 | 0.376 | 0.324 | 0.347 | 0.385 |

- AIR-small-1 loses most on long articles: from 0.378 to 0.300, almost down to the untrained Qwen3-0.6B. Training cut articles at 512 tokens, and the small model handles long input worst.
- CNN-style articles score about 0.13 lower for every method, because their highlights are more abstract and less like the article's sentences. Here AIR-small-1 is the weakest method. With 84 articles, this group is small.

### Unfamiliar input

Tested by hand on three texts that are not news:

- **Very short instruction (17 words):** invents a story and repeats one sentence five times ("The new employee is a new employee.").
- **Team email (90 words):** copies three of the email's sentences. Correct.
- **Science paragraph (130 words):** copies four sentences. Correct, but barely shorter than the input.

On longer non-news text it falls back to copying sentences and stays factual. On very short text it invents content and loops.

## Ethical considerations

- **Invented facts.** The model can state things that are not in the article, and ROUGE does not measure this. News names real people, so a wrong claim about a person can harm them.
- **Privacy.** The model runs on the AIR server, so texts are not sent to a third party. The model does not store input, but the AIR API keeps the source text in its history for 7 days by default (`AIR_HISTORY_TEXT_DAYS`).
- **Prompt injection.** The article goes into the same message as the instruction, so instructions written inside a pasted text can change the output.
- **Bias.** Trained only on CNN and Daily Mail articles from 2007 to 2015: US and UK news, with the framing, topics and gaps of those two outlets.
- **Dataset terms.** CNN/DailyMail is meant for research use. Check its terms before any commercial use.

## Caveats and recommendations

- Prefer AIR-small-2 when quality matters. Use AIR-small-1 only where its 1.8 times higher speed is worth the lower quality.
- Show the source text next to the summary and mark the summary as machine-written.
- Do not use it for short input, or cap the requested length for short texts. Expect repeated sentences in about one in six summaries.
- Use greedy decoding (`do_sample=False`) and the SmolLM2 chat template with its default system message and the training prompt, as in the example below. The AIR router does this automatically.
- With this model as the light model, the AIR sufficiency predictor turns off and the router's cost signal (which assumes 0.6B parameters) is too high.
- ROUGE is the only quality metric so far. A faithfulness check and a human evaluation are still to do.

## How to use

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("wissehva/AIR-small-1")
model = AutoModelForCausalLM.from_pretrained("wissehva/AIR-small-1")

words = 60
prompt = (
    f"<document>\n{article}\n</document>\n\n"
    f"Summarize the document above in about {words} words ({words // 20} sentences). "
    "Use your own words and do not copy sentences from the document. Keep only the main "
    "points. Write only the summary."
)
text = tokenizer.apply_chat_template(
    [{"role": "user", "content": prompt}], add_generation_prompt=True, tokenize=False
)
inputs = tokenizer(text, return_tensors="pt")
output = model.generate(**inputs, max_new_tokens=256, do_sample=False)
print(tokenizer.decode(output[0, inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```

In the AIR router: `AIR_LIGHT_GGUF=wissehva/AIR-small-1/smollm2-BF16.gguf`.
