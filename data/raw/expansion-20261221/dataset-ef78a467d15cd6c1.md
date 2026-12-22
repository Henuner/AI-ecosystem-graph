---
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
license: cc-by-4.0
task_categories:
- text-to-image
language:
- en
size_categories:
- 1M<n<10M
pretty_name: "Text-to-Image Human Preferences: 7.7M votes, 57 models"
tags:
- rapidata
- benchmark
- benchmark.ai
- text-to-image
- image-generation
- Human
- Preference
- coherence
- alignment
- rlhf
- dpo
- reward-model
- pairwise-comparison
- human-feedback
dataset_info:
  features:
  - name: prompt
    dtype: string
  - name: prompt_tags
    list: string
  - name: image1
    dtype: image
  - name: image2
    dtype: image
  - name: model1
    dtype: string
  - name: model2
    dtype: string
  - name: weighted_results_image1_coherence
    dtype: float32
  - name: weighted_results_image2_coherence
    dtype: float32
  - name: detailed_results_coherence
    dtype: string
  - name: weighted_results_image1_preference
    dtype: float32
  - name: weighted_results_image2_preference
    dtype: float32
  - name: detailed_results_preference
    dtype: string
  - name: weighted_results_image1_alignment
    dtype: float32
  - name: weighted_results_image2_alignment
    dtype: float32
  - name: detailed_results_alignment
    dtype: string
  - name: weighted_results_image1_text_coherence
    dtype: float32
  - name: weighted_results_image2_text_coherence
    dtype: float32
  - name: detailed_results_text_coherence
    dtype: string
---

# Text-to-Image Human Preferences: 7.7M votes, 57 models

With **<!-- auto:votes -->7,899,900<!-- /auto:votes --> human votes**, this is the largest open text-to-image human-preference
dataset we know of. The votes compare **<!-- auto:models -->61<!-- /auto:models --> text-to-image models** on
**<!-- auto:prompts -->1,514<!-- /auto:prompts --> prompts** in **<!-- auto:rows -->932,422<!-- /auto:rows --> head-to-head image pairs**: pairwise
preference data for RLHF, DPO and reward models, and for evaluating image models.

Built by [Rapidata](https://rapidata.ai/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card) for [Benchmark.ai](https://www.benchmark.ai/image?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card) and collected with the
[Rapidata Python SDK](https://docs.rapidata.ai/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card). Each row is a head-to-head comparison between two models' images for the **same**
prompt, judged by human annotators on up to four questions — Alignment, Preference, Coherence and Text coherence.

Every image is ranked purely by human judgement, no automated metrics. This is the data behind the
**[Benchmark.ai image leaderboard](https://www.benchmark.ai/image?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card)**.

If you get value from this dataset and would like to see more in the future, please consider liking it ❤️

<strong>To evaluate your own models and create a leaderboard, check out our [MRI](https://docs.rapidata.ai/mri/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card).</strong>

<br>
<br>

<div align="center">
  <h1>🏆 Live Leaderboard</h1>
  <p>Explore the full interactive leaderboard on Benchmark.ai — compare models side by side, browse matchups and prompts, and slice the standings by capability, output type, subject and prompt source.</p>
  <a href="https://www.benchmark.ai/image?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card">
    <img src="https://huggingface.co/datasets/Rapidata/text-to-image-human-feedback-benchmark/resolve/main/media/leaderboard.png" width="800" alt="Benchmark.ai Image Benchmark — click to open the interactive leaderboard">
  </a>
  <p><em>👆 Click to open it on <a href="https://www.benchmark.ai/image?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card">benchmark.ai</a>, or on <a href="https://app.rapidata.ai/mri/benchmarks/bmk_1Pet6iHzbf6RQu?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card">Rapidata</a></em></p>
</div>

## At a glance

| | |
| --- | --- |
| Head-to-head comparisons (rows) | **<!-- auto:rows -->932,422<!-- /auto:rows -->** |
| Human votes | **<!-- auto:votes -->7,899,900<!-- /auto:votes -->** (Alignment 2,125,433 · Preference 2,154,363 · Coherence 2,119,078 · Text coherence 1,281,022) |
| Models compared | **<!-- auto:models -->61<!-- /auto:models -->** |
| Prompts | **<!-- auto:prompts -->1,514<!-- /auto:prompts -->** (616 of them ask for rendered text) |
| Model–prompt pairs with images | **85,158** |
| Annotator countries | **149** |
| Last synced | <!-- auto:updated -->2026-12-04<!-- /auto:updated --> |

## Use for RLHF, DPO and reward models

Each row is one pairwise comparison, so every question a pair was judged on gives a chosen and a rejected image. The
`weighted_results_*` columns are weighted vote sums; this turns them into a win share and keeps the clear wins:

```python
from datasets import load_dataset

# Images are embedded (about 430 GB in total), so stream the rows.
ds = load_dataset("Rapidata/text-to-image-human-feedback-benchmark", split="train", streaming=True)

# Annotators picked the image with MORE glitches on these two questions.
PICKS_WORSE = {"coherence", "text_coherence"}

def to_dpo_pair(row, question="preference", min_share=0.75):
    w1 = row[f"weighted_results_image1_{question}"]
    w2 = row[f"weighted_results_image2_{question}"]
    if w1 is None or w2 is None or w1 + w2 == 0:
        return None  # this pair was not judged on `question`
    share = w1 / (w1 + w2)
    if question in PICKS_WORSE:
        share = 1 - share
    if max(share, 1 - share) < min_share:
        return None  # keep only clear wins
    chosen, rejected = ("image1", "image2") if share > 0.5 else ("image2", "image1")
    return {"prompt": row["prompt"], "chosen": row[chosen], "rejected": row[rejected]}

pairs = (pair for pair in map(to_dpo_pair, ds) if pair is not None)
```

`question` is one of `alignment`, `preference`, `coherence` and `text_coherence`. On Coherence and Text coherence
annotators picked the image with **more** glitches, so the snippet flips those two (see [Dataset structure](#dataset-structure)).

## Related work

How this dataset compares with other open text-to-image human-preference datasets, using the sizes their papers report:

| Dataset | Paper | Human judgments |
| --- | --- | --- |
| **This dataset** (2026) | — | <!-- auto:votes -->7,899,900<!-- /auto:votes --> votes on <!-- auto:rows -->932,422<!-- /auto:rows --> image pairs from <!-- auto:models -->61<!-- /auto:models --> models |
| Finding the Subjective Truth (Rapidata, 2024) | [arXiv:2409.11904](https://arxiv.org/abs/2409.11904) | over 2 million annotations on 4,512 images from 4 models |
| HPD v2 (Human Preference Score v2) | [arXiv:2306.09341](https://arxiv.org/abs/2306.09341) | 798,090 choices on 433,760 image pairs |
| Pick-a-Pic | [arXiv:2305.01569](https://arxiv.org/abs/2305.01569) | over 500,000 examples, 35,000 distinct prompts |
| ImageReward | [arXiv:2304.05977](https://arxiv.org/abs/2304.05977) | 137k expert comparisons |

## The leaderboards

Every model is compared on the **same kind** of image pairs across four independent questions, run as four
leaderboards on one Rapidata benchmark:

| Leaderboard | Question shown to annotators | Prompt shown? | Measures |
| --- | --- | --- | --- |
| **Alignment** | *"Which image matches the description better?"* | Yes | how faithfully the image depicts the prompt |
| **Preference** | *"Which image looks higher quality and more visually appealing?"* | No | overall visual appeal, independent of the prompt |
| **Coherence** | *"Which image has more glitches and is more likely to be AI generated?"* | No | visual soundness — the image with **fewer** artifacts wins |
| **Text coherence** | *"In which image does the text have glitches or is harder to read?"* | No | legibility of rendered text — the image with **fewer** text glitches wins (text prompts only) |

<style>

.vertical-container {
    display: flex;
    flex-direction: column;
    gap: 60px;
}

.horizontal-container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    gap: 60px;
}
.image-container img {
  max-height: 300px;
  margin: 0;
  object-fit: contain;
  width: auto;
  box-sizing: content-box;
}
.image-container img.big {
  max-height: 400px;
}
.image-container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: .5rem
}
  .container {
    width: 90%;
    margin: 0 auto;
  }
  .text-center {
    text-align: center;
  }
  .score-amount {
    margin: 0;
    margin-top: 10px;
  }
  .score-percentage {
    font-size: 12px;
    font-weight: semi-bold;
  }

</style>


## Alignment

The alignment score measures how well the image matches its prompt. Annotators saw the prompt and were asked: "Which image matches the description better?"

<div class="vertical-container">
  <div class="container">
   <div class="text-center">
      <q>a cat chasing a horse</q>
    </div>
    <div class="image-container">
      <div>
        <h3 class="score-amount">Reve 2.1</h3>
        <div class="score-percentage">Alignment ELO <!-- auto:elo:Alignment:Reve 2.1 -->1107 (#13)<!-- /auto:elo:Alignment:Reve 2.1 --> · 100% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/e35fb2c6-b1c1-448e-847b-b8b4c3db8236.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">HunyuanImage 3.0</h3>
        <div class="score-percentage">Alignment ELO <!-- auto:elo:Alignment:HunyuanImage 3.0 -->942 (#38)<!-- /auto:elo:Alignment:HunyuanImage 3.0 --> · 0% of votes</div>
        <img src="https://assets.rapidata.ai/454fbe0e-8b99-4b09-9cef-c8692ee3124f.webp" width=500>
      </div>
    </div>
  </div>
  <div class="container">
   <div class="text-center">
      <q>Book cover, deep navy background: a heraldic oval crest with a silver border, pierced by a katana and a crossbow bolt. Title (not touching the edge): &quot;Comandante Vega: Orion&quot;.</q>
    </div>
    <div class="image-container">
      <div>
        <h3 class="score-amount">GPT Image 2.5 (Flare)</h3>
        <div class="score-percentage">Alignment ELO <!-- auto:elo:Alignment:GPT Image 2.5 (Flare) -->1299 (#4)<!-- /auto:elo:Alignment:GPT Image 2.5 (Flare) --> · 90% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/8558f089-b98b-4436-a12f-56074659f1f8.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">Pruna P-Image</h3>
        <div class="score-percentage">Alignment ELO <!-- auto:elo:Alignment:Pruna P-Image -->591 (#56)<!-- /auto:elo:Alignment:Pruna P-Image --> · 10% of votes</div>
        <img src="https://assets.rapidata.ai/5497b993-6346-4fb0-b6d4-7ef95cd7ffb0.jpeg" width=500>
      </div>
    </div>
  </div>
</div>

## Preference

The preference score reflects how visually appealing annotators found each image. Without seeing the prompt, they were asked: "Which image looks higher quality and more visually appealing?"

<div class="vertical-container">
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">GPT Image 2.5 (Flare)</h3>
        <div class="score-percentage">Preference ELO <!-- auto:elo:Preference:GPT Image 2.5 (Flare) -->1142 (#12)<!-- /auto:elo:Preference:GPT Image 2.5 (Flare) --> · 100% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/e9a10cda-4402-4065-a96b-f45365ae5ad2.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">FLUX.2 klein 9B</h3>
        <div class="score-percentage">Preference ELO <!-- auto:elo:Preference:FLUX.2 klein 9B -->849 (#46)<!-- /auto:elo:Preference:FLUX.2 klein 9B --> · 0% of votes</div>
        <img src="https://assets.rapidata.ai/7328c3f2-53ee-40d3-a933-42d1ebb7ff1a.png" width=500>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">nano-banana-pro</h3>
        <div class="score-percentage">Preference ELO <!-- auto:elo:Preference:nano-banana-pro -->989 (#27)<!-- /auto:elo:Preference:nano-banana-pro --> · 100% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/b239dd1b-28ee-401a-b50d-18f63548d044.jpeg" width=500>
      </div>
      <div>
        <h3 class="score-amount">Ideogram 4.0 Quality</h3>
        <div class="score-percentage">Preference ELO <!-- auto:elo:Preference:Ideogram 4.0 Quality -->746 (#53)<!-- /auto:elo:Preference:Ideogram 4.0 Quality --> · 0% of votes</div>
        <img src="https://assets.rapidata.ai/69d120e6-2a21-4532-aecf-0246b5bdaba6.webp" width=500>
      </div>
    </div>
  </div>
</div>

## Coherence

The coherence score measures whether the image is free of artifacts and visual glitches. Without seeing the prompt, annotators were asked: "Which image has **more** glitches and is **more** likely to be AI generated?" The image picked **less** often wins.

<div class="vertical-container">
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">Pruna P-Image</h3>
        <div class="score-percentage">Coherence ELO <!-- auto:elo:Coherence:Pruna P-Image -->1124 (#8)<!-- /auto:elo:Coherence:Pruna P-Image --> · picked as glitchier by 0% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/ceac3454-a06d-4782-ad1e-3f551dceec9b.jpeg" width=500>
      </div>
      <div>
        <h3 class="score-amount">Reve 2.1</h3>
        <div class="score-percentage">Coherence ELO <!-- auto:elo:Coherence:Reve 2.1 -->1154 (#4)<!-- /auto:elo:Coherence:Reve 2.1 --> · picked as glitchier by 100% of votes</div>
        <img src="https://assets.rapidata.ai/c29dd309-2295-4473-b986-6ec335d29ddc.webp" width=500>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">FLUX.2 max</h3>
        <div class="score-percentage">Coherence ELO <!-- auto:elo:Coherence:FLUX.2 max -->965 (#36)<!-- /auto:elo:Coherence:FLUX.2 max --> · picked as glitchier by 0% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/96e92606-e2b9-48d9-a874-f6d9855108c1.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">Stable Diffusion 3.5 Large</h3>
        <div class="score-percentage">Coherence ELO <!-- auto:elo:Coherence:Stable Diffusion 3.5 Large -->849 (#54)<!-- /auto:elo:Coherence:Stable Diffusion 3.5 Large --> · picked as glitchier by 100% of votes</div>
        <img src="https://assets.rapidata.ai/13b22ea9-0561-4966-8ab0-16353936a0fe.webp" width=500>
      </div>
    </div>
  </div>
</div>

## Text coherence

The text coherence score measures how cleanly a model renders text. It runs only on the 616 prompts that ask for text. Without seeing the prompt, annotators were asked: "In which image does the text have glitches or is harder to read?" The image picked **less** often wins.

<div class="vertical-container">
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">Seedream 4.5</h3>
        <div class="score-percentage">Text coherence ELO <!-- auto:elo:Text coherence:Seedream 4.5 -->1196 (#4)<!-- /auto:elo:Text coherence:Seedream 4.5 --> · picked as glitchier by 0% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/dc762603-8992-47ac-814d-8b2bf13af0ba.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">Pruna P-Image</h3>
        <div class="score-percentage">Text coherence ELO <!-- auto:elo:Text coherence:Pruna P-Image -->855 (#48)<!-- /auto:elo:Text coherence:Pruna P-Image --> · picked as glitchier by 100% of votes</div>
        <img src="https://assets.rapidata.ai/bcd18490-2fc3-4ee9-8283-38d597056c84.jpeg" width=500>
      </div>
    </div>
  </div>
  <div class="container">
    <div class="image-container">
      <div>
        <h3 class="score-amount">Recraft V4.1 Utility Pro</h3>
        <div class="score-percentage">Text coherence ELO <!-- auto:elo:Text coherence:Recraft V4.1 Utility Pro -->897 (#40)<!-- /auto:elo:Text coherence:Recraft V4.1 Utility Pro --> · picked as glitchier by 0% of votes</div>
        <img style="border: 5px solid #18c54f;" src="https://assets.rapidata.ai/84d115bc-d167-408f-8ca1-83117396132c.webp" width=500>
      </div>
      <div>
        <h3 class="score-amount">Pruna P-Image</h3>
        <div class="score-percentage">Text coherence ELO <!-- auto:elo:Text coherence:Pruna P-Image -->855 (#48)<!-- /auto:elo:Text coherence:Pruna P-Image --> · picked as glitchier by 100% of votes</div>
        <img src="https://assets.rapidata.ai/3fa51b87-44da-4814-8ca8-6104a58a9bae.jpeg" width=500>
      </div>
    </div>
  </div>
</div>

## Rankings

### Overall ranking (ELO, aggregated across all four leaderboards)

| # | Model | Lab | Overall | Alignment | Preference | Coherence | Text coherence |
|---|-------|-----|---------|-----------|------------|-----------|----------------|
| 1 | GPT Image 2.6 (Sunburst) | OpenAI | **<!-- auto:elo:overall:GPT Image 2.6 (Sunburst) -->1301 (#1)<!-- /auto:elo:overall:GPT Image 2.6 (Sunburst) -->** | <!-- auto:elo:Alignment:GPT Image 2.6 (Sunburst) -->1445 (#1)<!-- /auto:elo:Alignment:GPT Image 2.6 (Sunburst) --> | <!-- auto:elo:Preference:GPT Image 2.6 (Sunburst) -->1323 (#2)<!-- /auto:elo:Preference:GPT Image 2.6 (Sunburst) --> | <!-- auto:elo:Coherence:GPT Image 2.6 (Sunburst) -->1127 (#7)<!-- /auto:elo:Coherence:GPT Image 2.6 (Sunburst) --> | <!-- auto:elo:Text coherence:GPT Image 2.6 (Sunburst) -->1235 (#2)<!-- /auto:elo:Text coherence:GPT Image 2.6 (Sunburst) --> |
| 2 | GPT Image 2.6 (Flare) | OpenAI | **<!-- auto:elo:overall:GPT Image 2.6 (Flare) -->1279 (#2)<!-- /auto:elo:overall:GPT Image 2.6 (Flare) -->** | <!-- auto:elo:Alignment:GPT Image 2.6 (Flare) -->1392 (#2)<!-- /auto:elo:Alignment:GPT Image 2.6 (Flare) --> | <!-- auto:elo:Preference:GPT Image 2.6 (Flare) -->1288 (#3)<!-- /auto:elo:Preference:GPT Image 2.6 (Flare) --> | <!-- auto:elo:Coherence:GPT Image 2.6 (Flare) -->1118 (#9)<!-- /auto:elo:Coherence:GPT Image 2.6 (Flare) --> | <!-- auto:elo:Text coherence:GPT Image 2.6 (Flare) -->1342 (#1)<!-- /auto:elo:Text coherence:GPT Image 2.6 (Flare) --> |
| 3 | GPT Image 2.5 (Sunburst) | OpenAI | **<!-- auto:elo:overall:GPT Image 2.5 (Sunburst) -->1208 (#4)<!-- /auto:elo:overall:GPT Image 2.5 (Sunburst) -->** | <!-- auto:elo:Alignment:GPT Image 2.5 (Sunburst) -->1284 (#5)<!-- /auto:elo:Alignment:GPT Image 2.5 (Sunburst) --> | <!-- auto:elo:Preference:GPT Image 2.5 (Sunburst) -->1197 (#6)<!-- /auto:elo:Preference:GPT Image 2.5 (Sunburst) --> | <!-- auto:elo:Coherence:GPT Image 2.5 (Sunburst) -->1241 (#1)<!-- /auto:elo:Coherence:GPT Image 2.5 (Sunburst) --> | <!-- auto:elo:Text coherence:GPT Image 2.5 (Sunburst) -->1156 (#7)<!-- /auto:elo:Text coherence:GPT Image 2.5 (Sunburst) --> |
| 4 | GPT Image 2.5 (Flare) | OpenAI | **<!-- auto:elo:overall:GPT Image 2.5 (Flare) -->1176 (#5)<!-- /auto:elo:overall:GPT Image 2.5 (Flare) -->** | <!-- auto:elo:Alignment:GPT Image 2.5 (Flare) -->1299 (#4)<!-- /auto:elo:Alignment:GPT Image 2.5 (Flare) --> | <!-- auto:elo:Preference:GPT Image 2.5 (Flare) -->1142 (#12)<!-- /auto:elo:Preference:GPT Image 2.5 (Flare) --> | <!-- auto:elo:Coherence:GPT Image 2.5 (Flare) -->1212 (#2)<!-- /auto:elo:Coherence:GPT Image 2.5 (Flare) --> | <!-- auto:elo:Text coherence:GPT Image 2.5 (Flare) -->1111 (#14)<!-- /auto:elo:Text coherence:GPT Image 2.5 (Flare) --> |
| 5 | GPT Image 2.0 | OpenAI | **<!-- auto:elo:overall:GPT Image 2.0 -->1132 (#6)<!-- /auto:elo:overall:GPT Image 2.0 -->** | <!-- auto:elo:Alignment:GPT Image 2.0 -->1200 (#7)<!-- /auto:elo:Alignment:GPT Image 2.0 --> | <!-- auto:elo:Preference:GPT Image 2.0 -->1084 (#14)<!-- /auto:elo:Preference:GPT Image 2.0 --> | <!-- auto:elo:Coherence:GPT Image 2.0 -->1109 (#11)<!-- /auto:elo:Coherence:GPT Image 2.0 --> | <!-- auto:elo:Text coherence:GPT Image 2.0 -->1156 (#8)<!-- /auto:elo:Text coherence:GPT Image 2.0 --> |
| 6 | Reve 2.1 | Reve AI | **<!-- auto:elo:overall:Reve 2.1 -->1114 (#8)<!-- /auto:elo:overall:Reve 2.1 -->** | <!-- auto:elo:Alignment:Reve 2.1 -->1107 (#13)<!-- /auto:elo:Alignment:Reve 2.1 --> | <!-- auto:elo:Preference:Reve 2.1 -->1044 (#23)<!-- /auto:elo:Preference:Reve 2.1 --> | <!-- auto:elo:Coherence:Reve 2.1 -->1154 (#4)<!-- /auto:elo:Coherence:Reve 2.1 --> | <!-- auto:elo:Text coherence:Reve 2.1 -->1170 (#6)<!-- /auto:elo:Text coherence:Reve 2.1 --> |
| 7 | Nano Banana 2.1 (High Thinking) | Google | **<!-- auto:elo:overall:Nano Banana 2.1 (High Thinking) -->1111 (#9)<!-- /auto:elo:overall:Nano Banana 2.1 (High Thinking) -->** | <!-- auto:elo:Alignment:Nano Banana 2.1 (High Thinking) -->1166 (#8)<!-- /auto:elo:Alignment:Nano Banana 2.1 (High Thinking) --> | <!-- auto:elo:Preference:Nano Banana 2.1 (High Thinking) -->1153 (#10)<!-- /auto:elo:Preference:Nano Banana 2.1 (High Thinking) --> | <!-- auto:elo:Coherence:Nano Banana 2.1 (High Thinking) -->1132 (#6)<!-- /auto:elo:Coherence:Nano Banana 2.1 (High Thinking) --> | <!-- auto:elo:Text coherence:Nano Banana 2.1 (High Thinking) -->1040 (#22)<!-- /auto:elo:Text coherence:Nano Banana 2.1 (High Thinking) --> |
| 8 | Grok Image Imagine 2.0 (Medium) | SpaceXAI | **<!-- auto:elo:overall:Grok Image Imagine 2.0 (Medium) -->1103 (#10)<!-- /auto:elo:overall:Grok Image Imagine 2.0 (Medium) -->** | <!-- auto:elo:Alignment:Grok Image Imagine 2.0 (Medium) -->1149 (#9)<!-- /auto:elo:Alignment:Grok Image Imagine 2.0 (Medium) --> | <!-- auto:elo:Preference:Grok Image Imagine 2.0 (Medium) -->1048 (#21)<!-- /auto:elo:Preference:Grok Image Imagine 2.0 (Medium) --> | <!-- auto:elo:Coherence:Grok Image Imagine 2.0 (Medium) -->1092 (#15)<!-- /auto:elo:Coherence:Grok Image Imagine 2.0 (Medium) --> | <!-- auto:elo:Text coherence:Grok Image Imagine 2.0 (Medium) -->1142 (#10)<!-- /auto:elo:Text coherence:Grok Image Imagine 2.0 (Medium) --> |
| 9 | GPT Image 1.5 (High) | OpenAI | **<!-- auto:elo:overall:GPT Image 1.5 (High) -->1099 (#12)<!-- /auto:elo:overall:GPT Image 1.5 (High) -->** | <!-- auto:elo:Alignment:GPT Image 1.5 (High) -->1206 (#6)<!-- /auto:elo:Alignment:GPT Image 1.5 (High) --> | <!-- auto:elo:Preference:GPT Image 1.5 (High) -->1191 (#9)<!-- /auto:elo:Preference:GPT Image 1.5 (High) --> | <!-- auto:elo:Coherence:GPT Image 1.5 (High) -->889 (#48)<!-- /auto:elo:Coherence:GPT Image 1.5 (High) --> | <!-- auto:elo:Text coherence:GPT Image 1.5 (High) -->1134 (#13)<!-- /auto:elo:Text coherence:GPT Image 1.5 (High) --> |
| 10 | Seedream 5.5 | ByteDance | **<!-- auto:elo:overall:Seedream 5.5 -->1101 (#11)<!-- /auto:elo:overall:Seedream 5.5 -->** | <!-- auto:elo:Alignment:Seedream 5.5 -->1065 (#18)<!-- /auto:elo:Alignment:Seedream 5.5 --> | <!-- auto:elo:Preference:Seedream 5.5 -->1196 (#7)<!-- /auto:elo:Preference:Seedream 5.5 --> | <!-- auto:elo:Coherence:Seedream 5.5 -->1150 (#5)<!-- /auto:elo:Coherence:Seedream 5.5 --> | <!-- auto:elo:Text coherence:Seedream 5.5 -->1010 (#30)<!-- /auto:elo:Text coherence:Seedream 5.5 --> |
| 11 | nano-banana-2 | Google | **<!-- auto:elo:overall:nano-banana-2 -->1096 (#13)<!-- /auto:elo:overall:nano-banana-2 -->** | <!-- auto:elo:Alignment:nano-banana-2 -->1125 (#12)<!-- /auto:elo:Alignment:nano-banana-2 --> | <!-- auto:elo:Preference:nano-banana-2 -->1192 (#8)<!-- /auto:elo:Preference:nano-banana-2 --> | <!-- auto:elo:Coherence:nano-banana-2 -->1049 (#20)<!-- /auto:elo:Coherence:nano-banana-2 --> | <!-- auto:elo:Text coherence:nano-banana-2 -->1024 (#24)<!-- /auto:elo:Text coherence:nano-banana-2 --> |
| 12 | FLUX 3 Image | Black Forest Labs | **<!-- auto:elo:overall:FLUX 3 Image -->1095 (#14)<!-- /auto:elo:overall:FLUX 3 Image -->** | <!-- auto:elo:Alignment:FLUX 3 Image -->1069 (#16)<!-- /auto:elo:Alignment:FLUX 3 Image --> | <!-- auto:elo:Preference:FLUX 3 Image -->967 (#33)<!-- /auto:elo:Preference:FLUX 3 Image --> | <!-- auto:elo:Coherence:FLUX 3 Image -->1084 (#16)<!-- /auto:elo:Coherence:FLUX 3 Image --> | <!-- auto:elo:Text coherence:FLUX 3 Image -->1206 (#3)<!-- /auto:elo:Text coherence:FLUX 3 Image --> |
| 13 | Qwen-Image 2.1 | Alibaba Cloud | **<!-- auto:elo:overall:Qwen-Image 2.1 -->1093 (#15)<!-- /auto:elo:overall:Qwen-Image 2.1 -->** | <!-- auto:elo:Alignment:Qwen-Image 2.1 -->1004 (#23)<!-- /auto:elo:Alignment:Qwen-Image 2.1 --> | <!-- auto:elo:Preference:Qwen-Image 2.1 -->1262 (#4)<!-- /auto:elo:Preference:Qwen-Image 2.1 --> | <!-- auto:elo:Coherence:Qwen-Image 2.1 -->1034 (#21)<!-- /auto:elo:Coherence:Qwen-Image 2.1 --> | <!-- auto:elo:Text coherence:Qwen-Image 2.1 -->1077 (#16)<!-- /auto:elo:Text coherence:Qwen-Image 2.1 --> |
| 14 | MiniMax H3 Image | MiniMax | **<!-- auto:elo:overall:MiniMax H3 Image -->1087 (#16)<!-- /auto:elo:overall:MiniMax H3 Image -->** | <!-- auto:elo:Alignment:MiniMax H3 Image -->1041 (#19)<!-- /auto:elo:Alignment:MiniMax H3 Image --> | <!-- auto:elo:Preference:MiniMax H3 Image -->1205 (#5)<!-- /auto:elo:Preference:MiniMax H3 Image --> | <!-- auto:elo:Coherence:MiniMax H3 Image -->1028 (#22)<!-- /auto:elo:Coherence:MiniMax H3 Image --> | <!-- auto:elo:Text coherence:MiniMax H3 Image -->1086 (#15)<!-- /auto:elo:Text coherence:MiniMax H3 Image --> |
| 15 | Grok Imagine Image 2.0 | SpaceXAI | **<!-- auto:elo:overall:Grok Imagine Image 2.0 -->1074 (#17)<!-- /auto:elo:overall:Grok Imagine Image 2.0 -->** | <!-- auto:elo:Alignment:Grok Imagine Image 2.0 -->1084 (#15)<!-- /auto:elo:Alignment:Grok Imagine Image 2.0 --> | <!-- auto:elo:Preference:Grok Imagine Image 2.0 -->1031 (#25)<!-- /auto:elo:Preference:Grok Imagine Image 2.0 --> | <!-- auto:elo:Coherence:Grok Imagine Image 2.0 -->1072 (#17)<!-- /auto:elo:Coherence:Grok Imagine Image 2.0 --> | <!-- auto:elo:Text coherence:Grok Imagine Image 2.0 -->1135 (#12)<!-- /auto:elo:Text coherence:Grok Imagine Image 2.0 --> |
| 16 | Muse Image | Meta | **<!-- auto:elo:overall:Muse Image -->1066 (#18)<!-- /auto:elo:overall:Muse Image -->** | <!-- auto:elo:Alignment:Muse Image -->1129 (#11)<!-- /auto:elo:Alignment:Muse Image --> | <!-- auto:elo:Preference:Muse Image -->1061 (#18)<!-- /auto:elo:Preference:Muse Image --> | <!-- auto:elo:Coherence:Muse Image -->1058 (#18)<!-- /auto:elo:Coherence:Muse Image --> | <!-- auto:elo:Text coherence:Muse Image -->1012 (#29)<!-- /auto:elo:Text coherence:Muse Image --> |
| 17 | Qwen-Image-3.0 | Alibaba Cloud | **<!-- auto:elo:overall:Qwen-Image-3.0 -->1049 (#19)<!-- /auto:elo:overall:Qwen-Image-3.0 -->** | <!-- auto:elo:Alignment:Qwen-Image-3.0 -->1069 (#17)<!-- /auto:elo:Alignment:Qwen-Image-3.0 --> | <!-- auto:elo:Preference:Qwen-Image-3.0 -->1152 (#11)<!-- /auto:elo:Preference:Qwen-Image-3.0 --> | <!-- auto:elo:Coherence:Qwen-Image-3.0 -->965 (#35)<!-- /auto:elo:Coherence:Qwen-Image-3.0 --> | <!-- auto:elo:Text coherence:Qwen-Image-3.0 -->1004 (#32)<!-- /auto:elo:Text coherence:Qwen-Image-3.0 --> |
| 18 | nano-banana-pro | Google | **<!-- auto:elo:overall:nano-banana-pro -->1037 (#20)<!-- /auto:elo:overall:nano-banana-pro -->** | <!-- auto:elo:Alignment:nano-banana-pro -->1027 (#20)<!-- /auto:elo:Alignment:nano-banana-pro --> | <!-- auto:elo:Preference:nano-banana-pro -->989 (#27)<!-- /auto:elo:Preference:nano-banana-pro --> | <!-- auto:elo:Coherence:nano-banana-pro -->1099 (#12)<!-- /auto:elo:Coherence:nano-banana-pro --> | <!-- auto:elo:Text coherence:nano-banana-pro -->1023 (#26)<!-- /auto:elo:Text coherence:nano-banana-pro --> |
| 19 | Grok Image Imagine 2.0 (Thinking) | SpaceXAI | **<!-- auto:elo:overall:Grok Image Imagine 2.0 (Thinking) -->1014 (#22)<!-- /auto:elo:overall:Grok Image Imagine 2.0 (Thinking) -->** | <!-- auto:elo:Alignment:Grok Image Imagine 2.0 (Thinking) -->995 (#26)<!-- /auto:elo:Alignment:Grok Image Imagine 2.0 (Thinking) --> | <!-- auto:elo:Preference:Grok Image Imagine 2.0 (Thinking) -->1035 (#24)<!-- /auto:elo:Preference:Grok Image Imagine 2.0 (Thinking) --> | <!-- auto:elo:Coherence:Grok Image Imagine 2.0 (Thinking) -->1006 (#26)<!-- /auto:elo:Coherence:Grok Image Imagine 2.0 (Thinking) --> | <!-- auto:elo:Text coherence:Grok Image Imagine 2.0 (Thinking) -->1023 (#25)<!-- /auto:elo:Text coherence:Grok Image Imagine 2.0 (Thinking) --> |
| 20 | Seedream 4.5 | ByteDance | **<!-- auto:elo:overall:Seedream 4.5 -->1011 (#23)<!-- /auto:elo:overall:Seedream 4.5 -->** | <!-- auto:elo:Alignment:Seedream 4.5 -->991 (#28)<!-- /auto:elo:Alignment:Seedream 4.5 --> | <!-- auto:elo:Preference:Seedream 4.5 -->947 (#38)<!-- /auto:elo:Preference:Seedream 4.5 --> | <!-- auto:elo:Coherence:Seedream 4.5 -->940 (#41)<!-- /auto:elo:Coherence:Seedream 4.5 --> | <!-- auto:elo:Text coherence:Seedream 4.5 -->1196 (#4)<!-- /auto:elo:Text coherence:Seedream 4.5 --> |
| 21 | MAI-Image 2.5 | Microsoft AI | **<!-- auto:elo:overall:MAI-Image 2.5 -->1010 (#24)<!-- /auto:elo:overall:MAI-Image 2.5 -->** | <!-- auto:elo:Alignment:MAI-Image 2.5 -->1019 (#21)<!-- /auto:elo:Alignment:MAI-Image 2.5 --> | <!-- auto:elo:Preference:MAI-Image 2.5 -->1065 (#17)<!-- /auto:elo:Preference:MAI-Image 2.5 --> | <!-- auto:elo:Coherence:MAI-Image 2.5 -->966 (#34)<!-- /auto:elo:Coherence:MAI-Image 2.5 --> | <!-- auto:elo:Text coherence:MAI-Image 2.5 -->995 (#33)<!-- /auto:elo:Text coherence:MAI-Image 2.5 --> |
| 22 | Imagen 4 Ultra | Google | **<!-- auto:elo:overall:Imagen 4 Ultra -->989 (#25)<!-- /auto:elo:overall:Imagen 4 Ultra -->** | <!-- auto:elo:Alignment:Imagen 4 Ultra -->1012 (#22)<!-- /auto:elo:Alignment:Imagen 4 Ultra --> | <!-- auto:elo:Preference:Imagen 4 Ultra -->1052 (#19)<!-- /auto:elo:Preference:Imagen 4 Ultra --> | <!-- auto:elo:Coherence:Imagen 4 Ultra -->863 (#51)<!-- /auto:elo:Coherence:Imagen 4 Ultra --> | <!-- auto:elo:Text coherence:Imagen 4 Ultra -->1050 (#20)<!-- /auto:elo:Text coherence:Imagen 4 Ultra --> |
| 23 | Grok Imagine Image (quality) | SpaceXAI | **<!-- auto:elo:overall:Grok Imagine Image (quality) -->979 (#26)<!-- /auto:elo:overall:Grok Imagine Image (quality) -->** | <!-- auto:elo:Alignment:Grok Imagine Image (quality) -->1098 (#14)<!-- /auto:elo:Alignment:Grok Imagine Image (quality) --> | <!-- auto:elo:Preference:Grok Imagine Image (quality) -->986 (#29)<!-- /auto:elo:Preference:Grok Imagine Image (quality) --> | <!-- auto:elo:Coherence:Grok Imagine Image (quality) -->877 (#49)<!-- /auto:elo:Coherence:Grok Imagine Image (quality) --> | <!-- auto:elo:Text coherence:Grok Imagine Image (quality) -->957 (#37)<!-- /auto:elo:Text coherence:Grok Imagine Image (quality) --> |
| 24 | Seedream 5.0 Lite | ByteDance | **<!-- auto:elo:overall:Seedream 5.0 Lite -->976 (#27)<!-- /auto:elo:overall:Seedream 5.0 Lite -->** | <!-- auto:elo:Alignment:Seedream 5.0 Lite -->982 (#30)<!-- /auto:elo:Alignment:Seedream 5.0 Lite --> | <!-- auto:elo:Preference:Seedream 5.0 Lite -->843 (#47)<!-- /auto:elo:Preference:Seedream 5.0 Lite --> | <!-- auto:elo:Coherence:Seedream 5.0 Lite -->951 (#39)<!-- /auto:elo:Coherence:Seedream 5.0 Lite --> | <!-- auto:elo:Text coherence:Seedream 5.0 Lite -->1153 (#9)<!-- /auto:elo:Text coherence:Seedream 5.0 Lite --> |
| 25 | FLUX.2 flex | Black Forest Labs | **<!-- auto:elo:overall:FLUX.2 flex -->974 (#28)<!-- /auto:elo:overall:FLUX.2 flex -->** | <!-- auto:elo:Alignment:FLUX.2 flex -->993 (#27)<!-- /auto:elo:Alignment:FLUX.2 flex --> | <!-- auto:elo:Preference:FLUX.2 flex -->985 (#30)<!-- /auto:elo:Preference:FLUX.2 flex --> | <!-- auto:elo:Coherence:FLUX.2 flex -->860 (#52)<!-- /auto:elo:Coherence:FLUX.2 flex --> | <!-- auto:elo:Text coherence:FLUX.2 flex -->1076 (#17)<!-- /auto:elo:Text coherence:FLUX.2 flex --> |
| 26 | Wan 2.7 Pro | Alibaba Cloud | **<!-- auto:elo:overall:Wan 2.7 Pro -->973 (#29)<!-- /auto:elo:overall:Wan 2.7 Pro -->** | <!-- auto:elo:Alignment:Wan 2.7 Pro -->977 (#31)<!-- /auto:elo:Alignment:Wan 2.7 Pro --> | <!-- auto:elo:Preference:Wan 2.7 Pro -->982 (#32)<!-- /auto:elo:Preference:Wan 2.7 Pro --> | <!-- auto:elo:Coherence:Wan 2.7 Pro -->980 (#31)<!-- /auto:elo:Coherence:Wan 2.7 Pro --> | <!-- auto:elo:Text coherence:Wan 2.7 Pro -->954 (#38)<!-- /auto:elo:Text coherence:Wan 2.7 Pro --> |
| 27 | FLUX.2 pro | Black Forest Labs | **<!-- auto:elo:overall:FLUX.2 pro -->969 (#30)<!-- /auto:elo:overall:FLUX.2 pro -->** | <!-- auto:elo:Alignment:FLUX.2 pro -->971 (#33)<!-- /auto:elo:Alignment:FLUX.2 pro --> | <!-- auto:elo:Preference:FLUX.2 pro -->892 (#41)<!-- /auto:elo:Preference:FLUX.2 pro --> | <!-- auto:elo:Coherence:FLUX.2 pro -->986 (#30)<!-- /auto:elo:Coherence:FLUX.2 pro --> | <!-- auto:elo:Text coherence:FLUX.2 pro -->1039 (#23)<!-- /auto:elo:Text coherence:FLUX.2 pro --> |
| 28 | FIBO 2.0 | Bria AI | **<!-- auto:elo:overall:FIBO 2.0 -->966 (#31)<!-- /auto:elo:overall:FIBO 2.0 -->** | <!-- auto:elo:Alignment:FIBO 2.0 -->910 (#42)<!-- /auto:elo:Alignment:FIBO 2.0 --> | <!-- auto:elo:Preference:FIBO 2.0 -->963 (#35)<!-- /auto:elo:Preference:FIBO 2.0 --> | <!-- auto:elo:Coherence:FIBO 2.0 -->939 (#42)<!-- /auto:elo:Coherence:FIBO 2.0 --> | <!-- auto:elo:Text coherence:FIBO 2.0 -->1016 (#28)<!-- /auto:elo:Text coherence:FIBO 2.0 --> |
| 29 | FLUX.3 klein | Black Forest Labs | **<!-- auto:elo:overall:FLUX.3 klein -->963 (#32)<!-- /auto:elo:overall:FLUX.3 klein -->** | <!-- auto:elo:Alignment:FLUX.3 klein -->952 (#36)<!-- /auto:elo:Alignment:FLUX.3 klein --> | <!-- auto:elo:Preference:FLUX.3 klein -->926 (#39)<!-- /auto:elo:Preference:FLUX.3 klein --> | <!-- auto:elo:Coherence:FLUX.3 klein -->907 (#45)<!-- /auto:elo:Coherence:FLUX.3 klein --> | <!-- auto:elo:Text coherence:FLUX.3 klein -->1022 (#27)<!-- /auto:elo:Text coherence:FLUX.3 klein --> |
| 30 | Seedream 5.0 Pro | ByteDance | **<!-- auto:elo:overall:Seedream 5.0 Pro -->960 (#33)<!-- /auto:elo:overall:Seedream 5.0 Pro -->** | <!-- auto:elo:Alignment:Seedream 5.0 Pro -->963 (#34)<!-- /auto:elo:Alignment:Seedream 5.0 Pro --> | <!-- auto:elo:Preference:Seedream 5.0 Pro -->1025 (#26)<!-- /auto:elo:Preference:Seedream 5.0 Pro --> | <!-- auto:elo:Coherence:Seedream 5.0 Pro -->1008 (#25)<!-- /auto:elo:Coherence:Seedream 5.0 Pro --> | <!-- auto:elo:Text coherence:Seedream 5.0 Pro -->830 (#50)<!-- /auto:elo:Text coherence:Seedream 5.0 Pro --> |
| 31 | Qwen-Image | Alibaba Cloud | **<!-- auto:elo:overall:Qwen-Image -->958 (#34)<!-- /auto:elo:overall:Qwen-Image -->** | <!-- auto:elo:Alignment:Qwen-Image -->895 (#44)<!-- /auto:elo:Alignment:Qwen-Image --> | <!-- auto:elo:Preference:Qwen-Image -->1073 (#16)<!-- /auto:elo:Preference:Qwen-Image --> | <!-- auto:elo:Coherence:Qwen-Image -->995 (#29)<!-- /auto:elo:Coherence:Qwen-Image --> | <!-- auto:elo:Text coherence:Qwen-Image -->865 (#46)<!-- /auto:elo:Text coherence:Qwen-Image --> |
| 32 | FLUX.2 max | Black Forest Labs | **<!-- auto:elo:overall:FLUX.2 max -->958 (#35)<!-- /auto:elo:overall:FLUX.2 max -->** | <!-- auto:elo:Alignment:FLUX.2 max -->949 (#37)<!-- /auto:elo:Alignment:FLUX.2 max --> | <!-- auto:elo:Preference:FLUX.2 max -->881 (#43)<!-- /auto:elo:Preference:FLUX.2 max --> | <!-- auto:elo:Coherence:FLUX.2 max -->965 (#36)<!-- /auto:elo:Coherence:FLUX.2 max --> | <!-- auto:elo:Text coherence:FLUX.2 max -->1051 (#19)<!-- /auto:elo:Text coherence:FLUX.2 max --> |
| 33 | Grok Imagine Image | SpaceXAI | **<!-- auto:elo:overall:Grok Imagine Image -->953 (#36)<!-- /auto:elo:overall:Grok Imagine Image -->** | <!-- auto:elo:Alignment:Grok Imagine Image -->995 (#24)<!-- /auto:elo:Alignment:Grok Imagine Image --> | <!-- auto:elo:Preference:Grok Imagine Image -->965 (#34)<!-- /auto:elo:Preference:Grok Imagine Image --> | <!-- auto:elo:Coherence:Grok Imagine Image -->855 (#53)<!-- /auto:elo:Coherence:Grok Imagine Image --> | <!-- auto:elo:Text coherence:Grok Imagine Image -->1006 (#31)<!-- /auto:elo:Text coherence:Grok Imagine Image --> |
| 34 | HiDream O1 | HiDream AI | **<!-- auto:elo:overall:HiDream O1 -->952 (#37)<!-- /auto:elo:overall:HiDream O1 -->** | <!-- auto:elo:Alignment:HiDream O1 -->995 (#25)<!-- /auto:elo:Alignment:HiDream O1 --> | <!-- auto:elo:Preference:HiDream O1 -->1047 (#22)<!-- /auto:elo:Preference:HiDream O1 --> | <!-- auto:elo:Coherence:HiDream O1 -->863 (#50)<!-- /auto:elo:Coherence:HiDream O1 --> | <!-- auto:elo:Text coherence:HiDream O1 -->898 (#39)<!-- /auto:elo:Text coherence:HiDream O1 --> |
| 35 | Nano Banana | Google | **<!-- auto:elo:overall:Nano Banana -->952 (#38)<!-- /auto:elo:overall:Nano Banana -->** | <!-- auto:elo:Alignment:Nano Banana -->926 (#41)<!-- /auto:elo:Alignment:Nano Banana --> | <!-- auto:elo:Preference:Nano Banana -->948 (#37)<!-- /auto:elo:Preference:Nano Banana --> | <!-- auto:elo:Coherence:Nano Banana -->937 (#43)<!-- /auto:elo:Coherence:Nano Banana --> | <!-- auto:elo:Text coherence:Nano Banana -->985 (#34)<!-- /auto:elo:Text coherence:Nano Banana --> |
| 36 | Qwen-Image 2.0 Pro | Alibaba Cloud | **<!-- auto:elo:overall:Qwen-Image 2.0 Pro -->951 (#39)<!-- /auto:elo:overall:Qwen-Image 2.0 Pro -->** | <!-- auto:elo:Alignment:Qwen-Image 2.0 Pro -->962 (#35)<!-- /auto:elo:Alignment:Qwen-Image 2.0 Pro --> | <!-- auto:elo:Preference:Qwen-Image 2.0 Pro -->867 (#45)<!-- /auto:elo:Preference:Qwen-Image 2.0 Pro --> | <!-- auto:elo:Coherence:Qwen-Image 2.0 Pro -->932 (#44)<!-- /auto:elo:Coherence:Qwen-Image 2.0 Pro --> | <!-- auto:elo:Text coherence:Qwen-Image 2.0 Pro -->1064 (#18)<!-- /auto:elo:Text coherence:Qwen-Image 2.0 Pro --> |
| 37 | Ideogram 4.5 Quality | Ideogram | **<!-- auto:elo:overall:Ideogram 4.5 Quality -->932 (#40)<!-- /auto:elo:overall:Ideogram 4.5 Quality -->** | <!-- auto:elo:Alignment:Ideogram 4.5 Quality -->815 (#49)<!-- /auto:elo:Alignment:Ideogram 4.5 Quality --> | <!-- auto:elo:Preference:Ideogram 4.5 Quality -->796 (#52)<!-- /auto:elo:Preference:Ideogram 4.5 Quality --> | <!-- auto:elo:Coherence:Ideogram 4.5 Quality -->1114 (#10)<!-- /auto:elo:Coherence:Ideogram 4.5 Quality --> | <!-- auto:elo:Text coherence:Ideogram 4.5 Quality -->972 (#35)<!-- /auto:elo:Text coherence:Ideogram 4.5 Quality --> |
| 38 | Recraft V4.1 Utility Pro | Recraft | **<!-- auto:elo:overall:Recraft V4.1 Utility Pro -->918 (#41)<!-- /auto:elo:overall:Recraft V4.1 Utility Pro -->** | <!-- auto:elo:Alignment:Recraft V4.1 Utility Pro -->941 (#39)<!-- /auto:elo:Alignment:Recraft V4.1 Utility Pro --> | <!-- auto:elo:Preference:Recraft V4.1 Utility Pro -->835 (#48)<!-- /auto:elo:Preference:Recraft V4.1 Utility Pro --> | <!-- auto:elo:Coherence:Recraft V4.1 Utility Pro -->996 (#28)<!-- /auto:elo:Coherence:Recraft V4.1 Utility Pro --> | <!-- auto:elo:Text coherence:Recraft V4.1 Utility Pro -->897 (#40)<!-- /auto:elo:Text coherence:Recraft V4.1 Utility Pro --> |
| 39 | FLUX.2 dev | Black Forest Labs | **<!-- auto:elo:overall:FLUX.2 dev -->913 (#42)<!-- /auto:elo:overall:FLUX.2 dev -->** | <!-- auto:elo:Alignment:FLUX.2 dev -->975 (#32)<!-- /auto:elo:Alignment:FLUX.2 dev --> | <!-- auto:elo:Preference:FLUX.2 dev -->885 (#42)<!-- /auto:elo:Preference:FLUX.2 dev --> | <!-- auto:elo:Coherence:FLUX.2 dev -->905 (#46)<!-- /auto:elo:Coherence:FLUX.2 dev --> | <!-- auto:elo:Text coherence:FLUX.2 dev -->879 (#44)<!-- /auto:elo:Text coherence:FLUX.2 dev --> |
| 40 | HiDream-O1-Image-2 | HiDream AI | **<!-- auto:elo:overall:HiDream-O1-Image-2 -->909 (#43)<!-- /auto:elo:overall:HiDream-O1-Image-2 -->** | <!-- auto:elo:Alignment:HiDream-O1-Image-2 -->932 (#40)<!-- /auto:elo:Alignment:HiDream-O1-Image-2 --> | <!-- auto:elo:Preference:HiDream-O1-Image-2 -->816 (#50)<!-- /auto:elo:Preference:HiDream-O1-Image-2 --> | <!-- auto:elo:Coherence:HiDream-O1-Image-2 -->1003 (#27)<!-- /auto:elo:Coherence:HiDream-O1-Image-2 --> | <!-- auto:elo:Text coherence:HiDream-O1-Image-2 -->890 (#41)<!-- /auto:elo:Text coherence:HiDream-O1-Image-2 --> |
| 41 | Imagen 3 | Google | **<!-- auto:elo:overall:Imagen 3 -->904 (#44)<!-- /auto:elo:overall:Imagen 3 -->** | <!-- auto:elo:Alignment:Imagen 3 -->869 (#45)<!-- /auto:elo:Alignment:Imagen 3 --> | <!-- auto:elo:Preference:Imagen 3 -->959 (#36)<!-- /auto:elo:Preference:Imagen 3 --> | <!-- auto:elo:Coherence:Imagen 3 -->959 (#38)<!-- /auto:elo:Coherence:Imagen 3 --> | <!-- auto:elo:Text coherence:Imagen 3 -->794 (#53)<!-- /auto:elo:Text coherence:Imagen 3 --> |
| 42 | Imagen 4 | Google | **<!-- auto:elo:overall:Imagen 4 -->902 (#45)<!-- /auto:elo:overall:Imagen 4 -->** | <!-- auto:elo:Alignment:Imagen 4 -->836 (#47)<!-- /auto:elo:Alignment:Imagen 4 --> | <!-- auto:elo:Preference:Imagen 4 -->984 (#31)<!-- /auto:elo:Preference:Imagen 4 --> | <!-- auto:elo:Coherence:Imagen 4 -->899 (#47)<!-- /auto:elo:Coherence:Imagen 4 --> | <!-- auto:elo:Text coherence:Imagen 4 -->879 (#43)<!-- /auto:elo:Text coherence:Imagen 4 --> |
| 43 | Imagen 4 Fast | Google | **<!-- auto:elo:overall:Imagen 4 Fast -->897 (#46)<!-- /auto:elo:overall:Imagen 4 Fast -->** | <!-- auto:elo:Alignment:Imagen 4 Fast -->852 (#46)<!-- /auto:elo:Alignment:Imagen 4 Fast --> | <!-- auto:elo:Preference:Imagen 4 Fast -->893 (#40)<!-- /auto:elo:Preference:Imagen 4 Fast --> | <!-- auto:elo:Coherence:Imagen 4 Fast -->950 (#40)<!-- /auto:elo:Coherence:Imagen 4 Fast --> | <!-- auto:elo:Text coherence:Imagen 4 Fast -->888 (#42)<!-- /auto:elo:Text coherence:Imagen 4 Fast --> |
| 44 | FLUX.2 klein 9B | Black Forest Labs | **<!-- auto:elo:overall:FLUX.2 klein 9B -->892 (#47)<!-- /auto:elo:overall:FLUX.2 klein 9B -->** | <!-- auto:elo:Alignment:FLUX.2 klein 9B -->909 (#43)<!-- /auto:elo:Alignment:FLUX.2 klein 9B --> | <!-- auto:elo:Preference:FLUX.2 klein 9B -->849 (#46)<!-- /auto:elo:Preference:FLUX.2 klein 9B --> | <!-- auto:elo:Coherence:FLUX.2 klein 9B -->979 (#32)<!-- /auto:elo:Coherence:FLUX.2 klein 9B --> | <!-- auto:elo:Text coherence:FLUX.2 klein 9B -->819 (#52)<!-- /auto:elo:Text coherence:FLUX.2 klein 9B --> |
| 45 | HunyuanImage 3.0 | Tencent | **<!-- auto:elo:overall:HunyuanImage 3.0 -->884 (#48)<!-- /auto:elo:overall:HunyuanImage 3.0 -->** | <!-- auto:elo:Alignment:HunyuanImage 3.0 -->942 (#38)<!-- /auto:elo:Alignment:HunyuanImage 3.0 --> | <!-- auto:elo:Preference:HunyuanImage 3.0 -->1078 (#15)<!-- /auto:elo:Preference:HunyuanImage 3.0 --> | <!-- auto:elo:Coherence:HunyuanImage 3.0 -->751 (#55)<!-- /auto:elo:Coherence:HunyuanImage 3.0 --> | <!-- auto:elo:Text coherence:HunyuanImage 3.0 -->750 (#55)<!-- /auto:elo:Text coherence:HunyuanImage 3.0 --> |
| 46 | Ideogram 4.0 Quality | Ideogram | **<!-- auto:elo:overall:Ideogram 4.0 Quality -->879 (#49)<!-- /auto:elo:overall:Ideogram 4.0 Quality -->** | <!-- auto:elo:Alignment:Ideogram 4.0 Quality -->778 (#52)<!-- /auto:elo:Alignment:Ideogram 4.0 Quality --> | <!-- auto:elo:Preference:Ideogram 4.0 Quality -->746 (#53)<!-- /auto:elo:Preference:Ideogram 4.0 Quality --> | <!-- auto:elo:Coherence:Ideogram 4.0 Quality -->1097 (#13)<!-- /auto:elo:Coherence:Ideogram 4.0 Quality --> | <!-- auto:elo:Text coherence:Ideogram 4.0 Quality -->877 (#45)<!-- /auto:elo:Text coherence:Ideogram 4.0 Quality --> |
| 47 | ERNIE Image | Baidu | **<!-- auto:elo:overall:ERNIE Image -->864 (#51)<!-- /auto:elo:overall:ERNIE Image -->** | <!-- auto:elo:Alignment:ERNIE Image -->816 (#48)<!-- /auto:elo:Alignment:ERNIE Image --> | <!-- auto:elo:Preference:ERNIE Image -->1095 (#13)<!-- /auto:elo:Preference:ERNIE Image --> | <!-- auto:elo:Coherence:ERNIE Image -->683 (#56)<!-- /auto:elo:Coherence:ERNIE Image --> | <!-- auto:elo:Text coherence:ERNIE Image -->829 (#51)<!-- /auto:elo:Text coherence:ERNIE Image --> |
| 48 | Pruna-P-Ideogram (High) | Pruna AI | **<!-- auto:elo:overall:Pruna-P-Ideogram (High) -->861 (#52)<!-- /auto:elo:overall:Pruna-P-Ideogram (High) -->** | <!-- auto:elo:Alignment:Pruna-P-Ideogram (High) -->724 (#55)<!-- /auto:elo:Alignment:Pruna-P-Ideogram (High) --> | <!-- auto:elo:Preference:Pruna-P-Ideogram (High) -->740 (#54)<!-- /auto:elo:Preference:Pruna-P-Ideogram (High) --> | <!-- auto:elo:Coherence:Pruna-P-Ideogram (High) -->1095 (#14)<!-- /auto:elo:Coherence:Pruna-P-Ideogram (High) --> | <!-- auto:elo:Text coherence:Pruna-P-Ideogram (High) -->865 (#47)<!-- /auto:elo:Text coherence:Pruna-P-Ideogram (High) --> |
| 49 | Pruna P-Image | Pruna AI | **<!-- auto:elo:overall:Pruna P-Image -->855 (#53)<!-- /auto:elo:overall:Pruna P-Image -->** | <!-- auto:elo:Alignment:Pruna P-Image -->591 (#56)<!-- /auto:elo:Alignment:Pruna P-Image --> | <!-- auto:elo:Preference:Pruna P-Image -->821 (#49)<!-- /auto:elo:Preference:Pruna P-Image --> | <!-- auto:elo:Coherence:Pruna P-Image -->1124 (#8)<!-- /auto:elo:Coherence:Pruna P-Image --> | <!-- auto:elo:Text coherence:Pruna P-Image -->855 (#48)<!-- /auto:elo:Text coherence:Pruna P-Image --> |
| 50 | FLUX.1 Krea [dev] | Black Forest Labs | **<!-- auto:elo:overall:FLUX.1 Krea [dev] -->853 (#54)<!-- /auto:elo:overall:FLUX.1 Krea [dev] -->** | <!-- auto:elo:Alignment:FLUX.1 Krea [dev] -->803 (#51)<!-- /auto:elo:Alignment:FLUX.1 Krea [dev] --> | <!-- auto:elo:Preference:FLUX.1 Krea [dev] -->875 (#44)<!-- /auto:elo:Preference:FLUX.1 Krea [dev] --> | <!-- auto:elo:Coherence:FLUX.1 Krea [dev] -->960 (#37)<!-- /auto:elo:Coherence:FLUX.1 Krea [dev] --> | <!-- auto:elo:Text coherence:FLUX.1 Krea [dev] -->787 (#54)<!-- /auto:elo:Text coherence:FLUX.1 Krea [dev] --> |
| 51 | Luma UNI 1.1 Max | Luma Labs | **<!-- auto:elo:overall:Luma UNI 1.1 Max -->813 (#55)<!-- /auto:elo:overall:Luma UNI 1.1 Max -->** | <!-- auto:elo:Alignment:Luma UNI 1.1 Max -->777 (#53)<!-- /auto:elo:Alignment:Luma UNI 1.1 Max --> | <!-- auto:elo:Preference:Luma UNI 1.1 Max -->574 (#56)<!-- /auto:elo:Preference:Luma UNI 1.1 Max --> | <!-- auto:elo:Coherence:Luma UNI 1.1 Max -->1009 (#24)<!-- /auto:elo:Coherence:Luma UNI 1.1 Max --> | <!-- auto:elo:Text coherence:Luma UNI 1.1 Max -->845 (#49)<!-- /auto:elo:Text coherence:Luma UNI 1.1 Max --> |
| 52 | Stable Diffusion 3.5 Large | Stability AI | **<!-- auto:elo:overall:Stable Diffusion 3.5 Large -->755 (#56)<!-- /auto:elo:overall:Stable Diffusion 3.5 Large -->** | <!-- auto:elo:Alignment:Stable Diffusion 3.5 Large -->732 (#54)<!-- /auto:elo:Alignment:Stable Diffusion 3.5 Large --> | <!-- auto:elo:Preference:Stable Diffusion 3.5 Large -->815 (#51)<!-- /auto:elo:Preference:Stable Diffusion 3.5 Large --> | <!-- auto:elo:Coherence:Stable Diffusion 3.5 Large -->849 (#54)<!-- /auto:elo:Coherence:Stable Diffusion 3.5 Large --> | <!-- auto:elo:Text coherence:Stable Diffusion 3.5 Large -->597 (#56)<!-- /auto:elo:Text coherence:Stable Diffusion 3.5 Large --> |

Five retired models — Pruna-P-Ideogram (Low), Pruna-P-Ideogram (Medium), Pruna-P-Ideogram (Very Low), SenseNova U1.5 Lite and nano-banana-2.1 — no longer get new matchups and are left out of the standings; their past matchups stay in the data.

### By output type and capability

OpenAI's GPT Image 2.6 tops every output type and capability, so the last column shows the strongest model
from any other lab. The full per-category standings, including subject and prompt source, are on
[Benchmark.ai](https://www.benchmark.ai/image?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card).

| Output type | Prompts | #1 overall (ELO) | Best non-OpenAI model (ELO) |
| --- | --- | --- | --- |
| General Image | 524 | GPT Image 2.6 (Flare) (1299) | Reve 2.1 — Reve AI (1123) |
| Photorealism | 243 | GPT Image 2.6 (Sunburst) (1328) | Reve 2.1 — Reve AI (1117) |
| UI / UX | 182 | GPT Image 2.6 (Sunburst) (1351) | FLUX 3 Image — Black Forest Labs (1191) |
| Illustration & Anime | 147 | GPT Image 2.6 (Sunburst) (1260) | Seedream 5.5 — ByteDance (1199) |
| Graphic Design & Marketing | 137 | GPT Image 2.6 (Sunburst) (1377) | Qwen-Image 2.1 — Alibaba Cloud (1200) |
| Logos & Branding | 134 | GPT Image 2.6 (Sunburst) (1241) | Seedream 5.5 — ByteDance (1187) |
| Infographics | 131 | GPT Image 2.6 (Sunburst) (1369) | Nano Banana 2.1 (High Thinking) — Google (1199) |
| 3D Modeling & Rendering | 19 | GPT Image 2.6 (Sunburst) (1390) | Qwen-Image-3.0 — Alibaba Cloud (1133) |

| Capability | Prompts | #1 overall (ELO) | Best non-OpenAI model (ELO) |
| --- | --- | --- | --- |
| Attribute Binding | 758 | GPT Image 2.6 (Sunburst) (1292) | Seedream 5.5 — ByteDance (1129) |
| Text | 616 | GPT Image 2.6 (Sunburst) (1346) | Reve 2.1 — Reve AI (1127) |
| Scene Composition | 428 | GPT Image 2.6 (Sunburst) (1323) | Reve 2.1 — Reve AI (1137) |
| Knowledge & Reasoning | 384 | GPT Image 2.6 (Sunburst) (1281) | MiniMax H3 Image — MiniMax (1126) |
| Spatial & Size | 264 | GPT Image 2.6 (Flare) (1316) | MiniMax H3 Image — MiniMax (1132) |
| Number of Objects | 252 | GPT Image 2.6 (Sunburst) (1343) | Nano Banana 2.1 (High Thinking) — Google (1170) |
| Surreal | 244 | GPT Image 2.6 (Sunburst) (1279) | nano-banana-2 — Google (1124) |
| Emotion & Mood | 130 | GPT Image 2.6 (Sunburst) (1354) | Reve 2.1 — Reve AI (1148) |
| Noisy Input | 20 | GPT Image 2.6 (Flare) (1415) | FLUX 3 Image — Black Forest Labs (1231) |

## How the dataset was built

### 1. Prompts (1,514)

The prompts are drawn from established text-to-image evaluation sets, real user prompts and prompts written for this
benchmark:

| Source | Prompts |
| --- | --- |
| Rapidata Original | 328 |
| DiffusionDB | 325 |
| PartiPrompts | 243 |
| Community | 235 |
| MONET | 187 |
| DrawBench | 87 |
| ABC-6K | 40 |
| T2I-CompBench | 31 |
| DALLE3-EVAL | 20 |
| HRS-Bench | 18 |

Every prompt is tagged on three more axes, which the live leaderboard can slice by:

- **Capability** — attribute binding, text, scene composition, knowledge & reasoning, spatial & size, number of
  objects, surreal, emotion & mood, noisy input (a prompt can carry several)
- **Output type** — general image, photorealism, UI / UX, illustration & anime, graphic design & marketing, logos &
  branding, infographics, 3D modeling & rendering
- **Subject** — objects & abstract, people & portraits, animals, architecture & spaces, vehicles, sci-fi & fantasy,
  food & drink, nature & landscapes

### 2. Image generation (57 models)

Each prompt was sent to every model, and the resulting images were uploaded to a
[Rapidata MRI](https://docs.rapidata.ai/mri/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card) benchmark as one participant per model. Every model has images for
between 1,410 and 1,514 of the 1,514 prompts.

> **Alibaba Cloud** — Qwen-Image, Qwen-Image 2.0 Pro, Qwen-Image 2.1, Qwen-Image-3.0, Wan 2.7 Pro · **Baidu** — ERNIE Image · **Black Forest Labs** — FLUX 3 Image, FLUX.1 Krea [dev], FLUX.2 dev, FLUX.2 flex, FLUX.2 klein 9B, FLUX.2 max, FLUX.2 pro, FLUX.3 klein · **Bria AI** — FIBO 2.0 · **ByteDance** — Seedream 4.5, Seedream 5.0 Lite, Seedream 5.0 Pro, Seedream 5.5 · **Google** — Imagen 3, Imagen 4, Imagen 4 Fast, Imagen 4 Ultra, Nano Banana, Nano Banana 2.1 (High Thinking), nano-banana-2, nano-banana-2.1 (retired), nano-banana-pro · **HiDream AI** — HiDream O1, HiDream-O1-Image-2 · **Ideogram** — Ideogram 4.0 Quality, Ideogram 4.5 Quality · **Luma Labs** — Luma UNI 1.1 Max · **Meta** — Muse Image · **Microsoft AI** — MAI-Image 2.5 · **MiniMax** — MiniMax H3 Image · **OpenAI** — GPT Image 1.5 (High), GPT Image 2.0, GPT Image 2.5 (Flare), GPT Image 2.5 (Sunburst), GPT Image 2.6 (Flare), GPT Image 2.6 (Sunburst) · **Pruna AI** — Pruna P-Image, Pruna-P-Ideogram (High), Pruna-P-Ideogram (Low) (retired), Pruna-P-Ideogram (Medium) (retired), Pruna-P-Ideogram (Very Low) (retired) · **Recraft** — Recraft V4.1 Utility Pro · **Reve AI** — Reve 2.1 · **SenseTime** — SenseNova U1.5 Lite (retired) · **SpaceXAI** — Grok Image Imagine 2.0 (Medium), Grok Image Imagine 2.0 (Thinking), Grok Imagine Image, Grok Imagine Image (quality), Grok Imagine Image 2.0 · **Stability AI** — Stable Diffusion 3.5 Large · **Tencent** — HunyuanImage 3.0

### 3. Human evaluation

The four leaderboards were run over pairwise matchups between the models' images for the same prompt. Alignment,
Coherence and Text coherence were answered by dedicated, qualified Rapidata audiences; Preference by the open global
pool. Each pair is judged on a subset of the questions; over 99% of judged pairs have at least 5 votes on
each of them. Text
coherence runs only on the 616 text prompts. Per-annotator detail — chosen side, country, language, gender, age
bucket, occupation and the annotator's `userScore` — is preserved in the `detailed_results_*` columns. Votes came from
annotators in 149 countries.

## Dataset structure

One row per head-to-head image pair generated from the same prompt.

| Column | Type | Description |
| --- | --- | --- |
| `prompt` | string | the prompt both images were generated from |
| `prompt_tags` | list of strings | the prompt's source, capability, output type and subject tags |
| `image1` | image | the image from `model1`, embedded in the parquet file |
| `image2` | image | the image from `model2`, embedded in the parquet file |
| `model1` | string | name of the model that produced `image1` |
| `model2` | string | name of the model that produced `image2` |
| `weighted_results_image1_<q>` | float32 | sum of the `userScore` weights of the votes for `image1` on question `<q>` |
| `weighted_results_image2_<q>` | float32 | sum of the `userScore` weights of the votes for `image2` on question `<q>` |
| `detailed_results_<q>` | string | every vote on question `<q>` as a JSON array (`votedFor` is `A` for `image1` and `B` for `image2`, plus annotator demographics, `userScore` and `votedAt`) |

`<q>` is one of `alignment`, `preference`, `coherence` and `text_coherence`. A row's columns for a question it was
not judged on are empty.

- The images are embedded, so the full dataset is about 430 GB. Pass `streaming=True` to read rows without
  downloading it all first.
- The `weighted_results_*` values are **userScore-weighted vote sums, not probabilities** — they do not sum to 1.
  Divide by their sum for a normalised win share.
- **On Coherence and Text coherence a higher value is worse.** Annotators were asked which image has *more*
  glitches, and `votedFor` and `weighted_results_*` record that pick: they point to the image with **more**
  glitches. Flip these two questions before you use them as preferences.

```python
from datasets import load_dataset

ds = load_dataset("Rapidata/text-to-image-human-feedback-benchmark", split="train", streaming=True)
row = next(iter(ds))
print(row["prompt"], "|", row["model1"], "vs", row["model2"])

for q in ["alignment", "preference", "coherence", "text_coherence"]:
    w1, w2 = row[f"weighted_results_image1_{q}"], row[f"weighted_results_image2_{q}"]
    if w1 is None or w1 + w2 == 0:
        continue  # this pair was not judged on q
    print(f"{q}: {row['model1']} got {w1 / (w1 + w2):.0%} of the weighted vote")
```

## Licensing & attribution

This dataset combines material under different terms:

- **Prompts.** Prompts taken from public evaluation sets (PartiPrompts, DrawBench, DiffusionDB, MONET, T2I-CompBench,
  HRS-Bench, ABC-6K, DALLE3-EVAL) remain under their original licenses; Rapidata-original and community prompts are
  released under **CC-BY-4.0**.
- **Generated images.** Produced by third-party models. Model outputs are **governed by the terms of use of each
  respective model provider**.
- **Human annotations.** Collected via [Rapidata](https://rapidata.ai/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card), released under **CC-BY-4.0**.

## Citation

If you use this dataset, please cite it:

```bibtex
@misc{vikat2026texttoimage,
  title     = {{text-to-image-human-feedback-benchmark}},
  author    = {Vikat, Karl and Giger, Lino and M'Hamdi, Fayçal and Saadi, Mohamed Sadek and Teikari, Elias and Tollis, Manuel and Kuhlmann-Joergensen, Mads},
  year      = {2026},
  publisher = {Hugging Face},
  doi       = {10.57967/hf/11605},
  url       = {https://huggingface.co/datasets/Rapidata/text-to-image-human-feedback-benchmark}
}
```

Vikat, K., Giger, L., M'Hamdi, F., Saadi, M. S., Teikari, E., Tollis, M., & Kuhlmann-Joergensen, M. (2026).
*text-to-image-human-feedback-benchmark* [Data set]. Hugging Face.
https://doi.org/10.57967/hf/11605

The first version (16 October 2026, 761,070 comparisons) has its own DOI:
[10.57967/hf/11068](https://doi.org/10.57967/hf/11068).

## About Rapidata

Rapidata's technology makes collecting human feedback at scale faster and more accessible than ever before. Visit
[rapidata.ai](https://rapidata.ai/?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card) to learn more about how we're revolutionizing human feedback collection for
AI development.

Explore all of our live benchmarks on [Benchmark.ai](https://www.benchmark.ai/benchmarks?utm_source=huggingface&utm_medium=referral&utm_campaign=text_to_image_human_feedback_benchmark&utm_content=dataset_card).

## Related datasets

- [Rapidata/text-to-svg-human-feedback-benchmark](https://huggingface.co/datasets/Rapidata/text-to-svg-human-feedback-benchmark) — the same three core questions
  for SVGs generated by frontier LLMs.
- [Rapidata/image-to-video-camera-movement-human-feedback-benchmark](https://huggingface.co/datasets/Rapidata/image-to-video-camera-movement-human-feedback-benchmark) and
  [Rapidata/image-to-video-relative-camera-movement-human-feedback-benchmark](https://huggingface.co/datasets/Rapidata/image-to-video-relative-camera-movement-human-feedback-benchmark) — camera
  control in image-to-video models.