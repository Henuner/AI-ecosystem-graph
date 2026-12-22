---
license: apache-2.0
language:
- en
library_name: transformers
pipeline_tag: text-generation
tags:
- tinybrainbot
- small-language-model
- from-scratch
- mixture-of-experts
- moe
- mixtral
- reasoning
- question-answering
- gguf
datasets:
- karpathy/climbmix-400b-shuffle
- ArrowLabs/DCLM-Ultra
- ArrowLabs/DCLM-Ultra-1.1
- HuggingFaceFW/fineweb-edu
- allenai/dolmino-mix-1124
- allenai/dolma3_dolmino_pool
- HuggingFaceTB/smollm-corpus
- HuggingFaceTB/cosmopedia
- wikimedia/wikipedia
- common-pile/youtube_filtered
- codeparrot/github-code-clean
- sentence-transformers/gooaq
- sentence-transformers/eli5
- AxiomicLabs/FactBase-DCLM
- HuggingFaceFW/finephrase
- nvidia/OpenMathInstruct-2
- openbmb/UltraData-Math
- HuggingFaceTB/finemath
- microsoft/orca-math-word-problems-200k
model-index:
- name: TinyBrainBot-360M-A75M-v6-Think
  results:
    - task:
        type: text-generation
      dataset:
        type: allenai/ai2_arc
        name: ARC-Easy
        config: ARC-Easy
        split: test
      metrics:
        - type: acc_norm
          value: 66.79
          name: acc_norm (0-shot)
    - task:
        type: text-generation
      dataset:
        type: allenai/ai2_arc
        name: ARC-Challenge
        config: ARC-Challenge
        split: test
      metrics:
        - type: acc_norm
          value: 41.04
          name: acc_norm (0-shot)
    - task:
        type: text-generation
      dataset:
        type: Rowan/hellaswag
        name: HellaSwag
        split: validation
      metrics:
        - type: acc_norm
          value: 43.93
          name: acc_norm (0-shot)
    - task:
        type: text-generation
      dataset:
        type: ybisk/piqa
        name: PIQA
        split: validation
      metrics:
        - type: acc_norm
          value: 70.78
          name: acc_norm (0-shot)
    - task:
        type: text-generation
      dataset:
        type: AxiomicLabs/Arithmark-3.0
        name: ArithMark-3.0
        split: test
      metrics:
        - type: acc_norm
          value: 59.00
          name: acc_norm (0-shot)
---

# TinyBrainBot-360M-A75M-v6-Think

**A small question-answering model that shows its work.** It is a new branch of the [TinyBrainBot-360M-A75M-v6-Base](https://huggingface.co/nkthebass/tinybrainbot-360m-a75m-v6-base) training run, re-trained at the end on worked word problems and then given a short question-answering tune: single questions in, short answers out, with
the reasoning written in a `<think>` block when the question needs it. 383M parameters, about 75M active per token
(mixture of experts), trained from scratch. It loads as a standard `MixtralForCausalLM`, with no custom code, and ships
with GGUF files.

Against the published TinyBrainBot-360M-A75M-v6-Base, the whole branch (new decay, science tune and think tune together) moved
HellaSwag +0.6, ARC-Easy +4.1, ARC-Challenge +3.1 and PIQA -1.2, and lifted four-choice word-problem probes from
12.4 to 23.0 (GSM8K), 9.2 to 32.1 (SVAMP) and 14.8 to 39.2 (ASDiv). The think tune itself, which has no
conversation data, added 1.5 on ARC-Easy, 0.9 on ARC-Challenge and about 5 points on the SVAMP, ASDiv and MultiArith probes.

**Q: Tom has 3 boxes with 6 pencils each. He gives away 5 pencils. How many are left?**

```
<think>
Tom starts with 3 boxes with 6 pencils each, so he has 3 * 6 = 18 pencils.
He gives away 5 pencils, so he has 18 - 5 = 13 pencils left.
</think>
The answer is 13.
```

**Q: Which gas do plants take in from the air to make food?**

```
Carbon dioxide
```

## Scores

Zero-shot, full test sets, acc_norm; *(raw acc)* underneath. Scored like a base model: plain text, no chat template.

| Model | Params | HellaSwag | ARC-E | ARC-C | PIQA |
|---|--:|--:|--:|--:|--:|
| **TinyBrainBot-360M-A75M-v6-Think** (this model) | 383M (75M active) | **43.93** | **66.79** | **41.04** | **70.78** |
| &nbsp;&nbsp;*(raw acc)* | | *35.51* | *70.41* | *38.14* | *70.02* |
| TinyBrainBot-360M-A75M-v6-Base | 383M (75M active) | 43.29 | 62.67 | 37.97 | 72.03 |
| SmolLM2-360M | 362M | 56.30 | 68.48 | 38.31 | 71.60 |
| LFM-2.5-350M-Base | 355M | 45.16 | 68.86 | 41.13 | 67.63 |
| MobileLLM-R1-360M-base | 359M | 44.20 | 61.32 | 34.56 | 68.44 |
| Boris-2-Think | 144M | 50.13 | 63.93 | 34.81 | 72.31 |
| KLM-1.6 | 99.0M | 45.28 | 61.07 | 33.53 | 70.18 |
| SmolLM2-135M | 135M | 43.22 | 58.63 | 29.69 | 68.44 |

Other models' numbers are from the [Open SLM Leaderboard](https://huggingface.co/spaces/AxiomicLabs/Open_SLM_Leaderboard).

Wider suite, all zero-shot on the full sets (lm-eval, float32). 9 of the 12 benchmarks are higher than on TinyBrainBot-360M-A75M-v6-Base:

| Benchmark | acc_norm (or acc) | raw acc | TinyBrainBot-360M-A75M-v6-Base |
|---|--:|--:|--:|
| HellaSwag | 43.93 | 35.51 | 43.29 |
| ARC-Easy | 66.79 | 70.41 | 62.67 |
| ARC-Challenge | 41.04 | 38.14 | 37.97 |
| PIQA | 70.78 | 70.02 | 72.03 |
| WinoGrande | 52.33 |  | 50.43 |
| OpenBookQA | 36.80 | 24.80 | 38.20 |
| BoolQ | 50.34 |  | 46.82 |
| SciQ | 82.60 | 87.00 | 79.30 |
| LAMBADA (OpenAI) | 35.38 |  | 34.72 |
| MMLU | 23.60 |  | 25.13 |
| CommonsenseQA | 21.29 |  | 20.80 |
| Social IQa | 40.12 |  | 39.20 |
| ArithMark-3 | 59.00 | 58.70 | 44.70 |

### Word problems

Four-choice probes made from public test questions (500 GSM8K, 293 SVAMP, 400 ASDiv, 180 MultiArith), scored the way
ArithMark is: the question, then " The answer is", then each of four numbers. Chance is 25. Each set comes in two
versions. In **near**, the wrong answers are within a few of the right one. In **trap**, the wrong answers include a number
from the question and the result of a single step.

| Model | Wrong answers | GSM8K | SVAMP | ASDiv | MultiArith |
|---|---|--:|--:|--:|--:|
| **TinyBrainBot-360M-A75M-v6-Think** (this model) | near | 47.0 | 47.1 | 61.8 | 48.9 |
| &nbsp;&nbsp;*(raw acc)* | | *55.0* | *49.1* | *62.2* | *48.9* |
| **TinyBrainBot-360M-A75M-v6-Think** (this model) | trap | 23.0 | 32.1 | 39.2 | 27.8 |
| &nbsp;&nbsp;*(raw acc)* | | *17.8* | *30.4* | *38.8* | *28.3* |
| TinyBrainBot-360M-A75M-v6-Base | near | 47.0 | 32.4 | 37.8 | 35.6 |
| &nbsp;&nbsp;*(raw acc)* | | *56.6* | *33.8* | *40.0* | *35.6* |
| TinyBrainBot-360M-A75M-v6-Base | trap | 12.4 | 9.2 | 14.8 | 13.3 |
| &nbsp;&nbsp;*(raw acc)* | | *9.8* | *8.5* | *14.8* | *13.3* |

A trap score below 25 means the model is picking the number copied from the question.

**Overlap.** Many SVAMP, ASDiv and MultiArith questions also appear, word for word, in
`microsoft/orca-math-word-problems-200k`, which is in the pretraining mix: 67%, 69% and 76% of these probe questions.
Treat those three columns as questions the model may have seen in pretraining. For the think tune, every Orca-Math row
sharing a 10-word run with any probe question was removed first. GSM8K has no word-for-word overlap.

## Quick start

```python
from transformers import AutoModelForCausalLM, AutoTokenizer
repo = "nkthebass/tinybrainbot-360m-a75m-v6-think"
tok = AutoTokenizer.from_pretrained(repo)
model = AutoModelForCausalLM.from_pretrained(repo)
msgs = [{"role": "user", "content": "Sara had 15 stickers. She gave 4 to Ben and 3 to Mia. How many stickers does Sara have left?"}]
ids = tok.apply_chat_template(msgs, add_generation_prompt=True, return_tensors="pt")
out = model.generate(ids, max_new_tokens=200)        # greedy, set in generation_config.json
print(tok.decode(out[0][ids.shape[1]:], skip_special_tokens=True))
```

Ask one question per conversation and decode greedily (or at a low temperature, without a repetition penalty: a
penalty stops it from repeating the numbers in the question). To keep only the answer:

```python
import re; answer = re.sub(r"<think>.*?</think>", "", reply, flags=re.S).strip()
```

**GGUF** (llama.cpp, LM Studio, Jan, Ollama): Q8_0 (409 MB), Q4_K_M (239 MB) or F16 (768 MB). The chat template is
embedded, chats tokenize exactly like transformers, and greedy F16 output matches transformers. The quantized files
can pick a different answer where two are close.

```
llama-cli -m tinybrainbot-360m-a75m-v6-think-Q8_0.gguf -cnv --temp 0 --repeat-penalty 1.0
```

## Training

**27.7B tokens.** This is a new branch of the v6 training run, not a fine-tune of the published
[TinyBrainBot-360M-A75M-v6-Base](https://huggingface.co/nkthebass/tinybrainbot-360m-a75m-v6-base) weights. It starts from that run's checkpoint just before the
learning-rate decay and replaces the decay with a mix that is 20% word problems worked out in English.

**1. Pretraining up to the branch point (25.3B tokens).** The 17.9B of 360M-A75M-v5.1-Base plus 7.4B of the v6 run (web
text, books, textbooks, math text, spoken-language transcripts); the mixes are on the v6 base card. This part includes
3% Python-generated arithmetic practice.

**2. New decay (2.1B tokens).** Learning rate 6e-4 decaying toward zero over a planned 3.0B tokens. The run was stopped
at step 104,500 of 108,026, with the learning rate at 1.3e-4; the two low-rate tunes below finish the job.

| Decay mix | Share |
|---|--:|
| Word problems worked out in English: TinyGSM-MIND, CraneMath, TinyMATH-MIND (AI2 Dolmino) | 20% |
| Textbooks: Cosmopedia (school-level audiences) | 16% |
| Q&A and facts: our distilled sets, GooAQ, FactBase-DCLM, finephrase FAQ, ELI5 | 15% |
| Wikipedia (dense and Simple English) | 11% |
| Web: FineWeb-Edu top pages, DCLM-Ultra-1.1, ClimbMix | 10% |
| WikiHow (Cosmopedia) | 9% |
| Grade-school science Q&A (ours, three sets) | 6% |
| Everyday activities, commonsense, reasoning and writing (our distilled sets, finephrase tutorials) | 6% |
| How-to Q&A (ours) | 3% |
| YouTube-Commons transcripts | 3% |
| Math problems (Orca-Math, UltraData-Math) | 1% |
| Code (github-code-clean) | 1% |

No arithmetic drills in this part or in any later one. TinyGSM-MIND and TinyMATH-MIND are look-alikes of GSM8K and MATH
training problems, not the benchmark items themselves; the GSM8K train split in the same collection was left out.

**3. Science tune (0.22B tokens, experts only).** The recipe of the v6 base: twelve of the 24 experts in each layer
trained at 5e-5 on science and how-to text, with attention, routers, embeddings, the other experts and the four
experts per layer that math text uses most frozen. 1,450 steps on explained-answer Q&A, then 200 steps with
short-answer science questions added (131k tokens per step). After this stage the model scored about HellaSwag 43.1,
ARC-Easy 65.1, ARC-Challenge 40.1, PIQA 71.1.

**Think tune (39M tokens, 300 steps).** Single-turn chats, loss on the answer only, AdamW at 5e-5. It is trained the
way a patch is: the experts that the science tune trained were left untouched, twelve of the other experts in each
layer were trained, and attention, norms and routers moved at a fifth of the rate (1e-5).

| Tune data | Share | What |
|---|--:|---|
| Word problems with the work shown | 30% | Orca-Math problems with a short solution, as question, `<think>` solution `</think>`, "The answer is N." |
| Reasoning with the work shown | 26% | our general-reasoning Q&A (logic, schedules, unit prices, dates), written by a larger model, with the reasoning in a `<think>` block and a short answer after it |
| Short-answer science questions | 12% | the set that lifted ARC in the science tune, as chats; yes and no answers balanced |
| Short facts | 12% | one-line factual Q&A (ours) |
| Explained answers | 12% | longer "why" and "how" Q&A (ours) |
| Everyday how and why | 4% | short practical answers (ours) |
| Word problems, answer only | 2% | Orca-Math problems answered with just "The answer is N." |
| Declining harmful requests | 2% | refusals with a short `<think>` reason, next to look-alike harmless questions |

**The tune sets are described** at [nkthebass/tinybrainbot-synthetic-data](https://huggingface.co/datasets/nkthebass/tinybrainbot-synthetic-data): what each one contains, what wrote it, a
few example rows and its overlap counts. The data files themselves are not published.

No benchmark train or test data was used on purpose, and no GSM8K-derived set is in the tune. The one overlap we know
of is described under [Word problems](#word-problems).

**Recipe:** AdamW (betas 0.9/0.95, weight decay 0.1), fp16 mixed precision, 2x Tesla V100 16GB.

## Evaluation

```
lm_eval --model hf --model_args pretrained=nkthebass/tinybrainbot-360m-a75m-v6-think,dtype=float32 --tasks hellaswag,arc_easy,arc_challenge,piqa --num_fewshot 0
python bencharithmark-3.py --model nkthebass/tinybrainbot-360m-a75m-v6-think --dtype float32
```

## Limitations

- **It still gets word problems wrong**, more so with several steps or percentages; it gets 16 of the 20 test questions in [`samples.md`](samples.md) right.
- **PIQA, MMLU and OpenBookQA are lower than on the v6 base** (PIQA -1.2).
- **ArithMark-3 (59.0) is helped by the arithmetic practice in the earlier pretraining** (see Training), so it is not comparable with the 260M models, which never saw such data.
- **Not a chat model.** It was tuned on single questions: no small talk, no system prompts, and follow-up turns are
  untested.
- **Yes/no questions are still weak.** BoolQ went from 46.8 to 50.3, which is still below always answering
  yes (62).
- It makes up facts and can be confidently wrong. It saw a small set of refusals, so it declines some harmful requests,
  but it is not safety-tuned.
- English only, 2,048-token context.

An example of a wrong answer:

**Q: A shirt costs $40 and is on sale for 25% off. What is the sale price?**

```
<think>
We can find the sale price by calculating 25% of $40, which is $40 times 0.25 equals $10.
</think>
The shirt costs $10 after the discount.
```
