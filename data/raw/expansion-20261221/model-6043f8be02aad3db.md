---
license: apache-2.0
base_model: Qwen/Qwen3-0.6B
datasets:
  - abisee/cnn_dailymail
pipeline_tag: text-generation
language:
  - en
tags:
  - summarization
  - lora
model-index:
  - name: AIR-small-2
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
            value: 0.403
          - type: rouge2
            value: 0.176
          - type: rougeL
            value: 0.374
---

# AIR-small-2

Model card following [Google's Model Card framework](https://modelcards.withgoogle.com/about). As requested by the [BoKSA](https://boksa.hbo-ict-hva.nl/profiles/ai-engineer/design-and-realise/model-cards/#model-cards)

## Model details

- **What:** Qwen3-0.6B fine-tuned with LoRA to summarize English news articles into one paragraph.
- **Why:** the light model of AIR, a student project (Responsible AI studio, Amsterdam University of Applied Sciences) on a router that sends easy texts to a small model and hard texts to a large one. The router already uses the "stock" version of Qwen3-0.6B, so this is a drop-in replacement.
- **Version:** 1.0, trained on 2026-12-08 with the code at commit `a013d9f` (`individual/Wisse/light-summarizer/` in the project's GitLab repository).
- **Files:** weights and tokenizer on [Hugging Face](https://huggingface.co/wissehva/AIR-small-2), plus `qwen3-lora-BF16.gguf` for llama.cpp.
- **Architecture:** decoder-only transformer (Qwen3), 0.6B parameters, BF16 or float32.
- **License:** Apache 2.0, same as the base model.

## Intended use

- **For:** English news articles of about 200 to 800 words, summarized in about 60 words.
- **Users:** mainly developers of the AIR router.
- **Out of scope:** very short input, other languages, legal or medical documents, and any use where a wrong fact causes harm without a person checking the summary against the source.

## Factors

Quality depends on:

- **Input length.** Longer articles score lower, and articles past 512 tokens were cut during training.
- **Source and writing style.** The training data comes from two outlets, and articles in CNN's style score much lower (see Quantitative analyses).
- **Domain.** The model only saw news. On other text it mostly copies sentences, and on very short text it invents content.

## Metrics

- **ROUGE-1, ROUGE-2, ROUGE-L** (with stemming, summary-level ROUGE-L): word, word-pair and longest-sequence overlap with the human-written highlights. ROUGE rewards overlap, not correctness, so it cannot detect invented facts.
- **Repeated sentences:** the share of summaries that contain the same sentence twice, a measure of fluency.
- **Latency:** median time per summary on an Apple M-series laptop (M4 Pro 24GB).

## Training data

- 19,984 articles from the CNN/DailyMail 3.0.0 training split: the first 20,000 after shuffling with seed 42, minus 16 whose highlights are longer than 256 tokens (broken references).
- Articles are cut to 512 tokens. The target is the article's highlights joined into one paragraph.
- The prompt asks for the length of the target, rounded to 10 words, so the model learns to follow the requested length.

### Training procedure

- LoRA (rank 16, alpha 32, dropout 0.05, all linear layers): about 10M of 0.6B parameters train, the rest stays frozen. The adapters are merged into the weights afterwards.
- The loss only counts the summary, not the prompt, so the model learns to write summaries and not to repeat articles.
- 1 epoch, AdamW, learning rate 2e-4 with 5% warm-up and linear decay, effective batch size 16, float32 weights with bfloat16 compute.
- 71 minutes on one NVIDIA A10 (SURF Research Cloud). Validation loss 1.72 on 200 validation articles.

## Evaluation data

The first 1,000 articles of a 2,000-article sample of the CNN/DailyMail 3.0.0 test split (seed `42`). Every method in the comparison is scored on these same articles. The test split shares no articles with the training split.

## Quantitative analyses

### Overall

| Method | ROUGE-1 | ROUGE-2 | ROUGE-L | Words | Repeats | Latency |
| --- | --- | --- | --- | --- | --- | --- |
| Lead-3 (first three sentences) | 0.403 | 0.177 | 0.365 | 78 | – | 11 ms |
| Qwen3-0.6B, not fine-tuned | 0.357 | 0.105 | 0.318 | 56 | – | 918 ms |
| [AIR-small-1](https://huggingface.co/wissehva/AIR-small-1) (SmolLM2-135M) | 0.362 | 0.148 | 0.337 | 63 | 17% | 504 ms |
| **AIR-small-2** | **0.403** | **0.176** | **0.374** | **60** | **3%** | **913 ms** |

Repeats are only measured for the fine-tuned models, because the older runs did not save their summaries. AIR-small-2 matches Lead-3 on ROUGE-1 and ROUGE-2 and beats it on ROUGE-L (higher on 53% of articles), at the same speed as the untrained Qwen3-0.6B.

### Per subgroup (ROUGE-L)

| Subgroup | Articles | Lead-3 | Qwen3-0.6B, not fine-tuned | AIR-small-1 | AIR-small-2 |
| --- | --- | --- | --- | --- | --- |
| Under 400 words | 241 | 0.387 | 0.341 | 0.378 | **0.410** |
| 400 to 800 words | 464 | 0.366 | 0.319 | 0.340 | **0.374** |
| Over 800 words | 295 | 0.344 | 0.296 | 0.300 | **0.345** |
| CNN-style (`(CNN)` dateline) | 84 | 0.241 | 0.244 | 0.231 | **0.257** |
| Other (mostly Daily Mail) | 916 | 0.376 | 0.324 | 0.347 | **0.385** |

- AIR-small-2 is the best method in every subgroup.
- All methods lose quality on long articles. The gap with Lead-3 shrinks there, probably because training cut articles at 512 tokens.
- CNN-style articles score about 0.13 lower for every method, because their highlights are more abstract and less like the article's sentences. With 84 articles, this group is small.

### Unfamiliar input

Tested by hand on three texts that are not news:

- **Very short instruction (17 words):** invents a summary of an article that does not exist and repeats one sentence ("It says that the media is a powerful tool...").
- **Team email (90 words):** copies four of the email's sentences. Correct, but not shortened much.
- **Science paragraph (130 words):** copies three sentences. Correct.

On longer non-news text it falls back to copying sentences and stays factual. On very short text it invents content.

## Ethical considerations

- **Invented facts.** The model can state things that are not in the article, and ROUGE does not measure this. News names real people, so a wrong claim about a person can harm them.
- **Privacy.** The model runs on the AIR server, so texts are not sent to a third party. The model does not store input, but the AIR API keeps the source text in its history for 7 days by default (`AIR_HISTORY_TEXT_DAYS`).
- **Prompt injection.** The article goes into the same message as the instruction, so instructions written inside a pasted text can change the output.
- **Bias.** Trained only on CNN and Daily Mail articles from 2007 to 2015: US and UK news, with the framing, topics and gaps of those two outlets.
- **Dataset terms.** CNN/DailyMail is meant for research use. Check its terms before any commercial use.

## Caveats and recommendations

- Show the source text next to the summary and mark the summary as machine-written.
- Check summaries of short or non-news input, or cap the requested length for short texts.
- Use greedy decoding (`do_sample=False`). `generation_config.json` still holds Qwen's sampling defaults, and the scores above are greedy.
- Use the Qwen3 chat template with thinking off and the training prompt, as in the example below. The AIR router does this automatically.
- The AIR sufficiency predictor was fitted on the untrained Qwen3-0.6B and may need refitting for this model.
- ROUGE is the only quality metric so far. A faithfulness check and a human evaluation are still to do.

## How to use

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("wissehva/AIR-small-2")
model = AutoModelForCausalLM.from_pretrained("wissehva/AIR-small-2")

words = 60
prompt = (
    f"<document>\n{article}\n</document>\n\n"
    f"Summarize the document above in about {words} words ({words // 20} sentences). "
    "Use your own words and do not copy sentences from the document. Keep only the main "
    "points. Write only the summary."
)
text = tokenizer.apply_chat_template(
    [{"role": "user", "content": prompt}],
    add_generation_prompt=True,
    tokenize=False,
    enable_thinking=False,
)
inputs = tokenizer(text, return_tensors="pt")
output = model.generate(**inputs, max_new_tokens=256, do_sample=False)
print(tokenizer.decode(output[0, inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```

In the AIR router: `AIR_LIGHT_GGUF=wissehva/AIR-small-2/qwen3-lora-BF16.gguf`.
