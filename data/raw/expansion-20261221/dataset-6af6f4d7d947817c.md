---
license: cc-by-nc-4.0
task_categories:
- image-classification
language:
- en
size_categories:
- 1M<n<10M
configs:
- config_name: core
  data_files:
  - split: train
    path: core/train-*
  - split: validation
    path: core/validation-*
  - split: test
    path: core/test-*
- config_name: reddit
  data_files:
  - split: test
    path: reddit/test-*
- config_name: supplement_t2i
  data_files:
  - split: train
    path: supplement/t2i/*/*.parquet
- config_name: supplement_edit
  data_files:
  - split: train
    path: supplement/edit/*/*.parquet
- config_name: supplement_reddit
  data_files:
  - split: train
    path: supplement/reddit/*/*.parquet
- config_name: supplement_civitai
  data_files:
  - split: train
    path: supplement/civitai/*/*.parquet
tags:
- deepfake
- synthetic
- fake
dataset_info:
- config_name: core
  features:
  - name: image
    dtype: image
  - name: prompt
    dtype: string
  - name: label
    dtype: string
  - name: model
    dtype: string
  - name: type
    dtype: string
  - name: release_date
    dtype: string
  - name: row_id
    dtype: string
  - name: image_sha256
    dtype: string
  - name: prompt_kind
    dtype: string
  - name: prompt_model
    dtype: string
  - name: prompt_revision
    dtype: string
  - name: prompt_version
    dtype: string
  splits:
  - name: validation
    num_examples: 58453
  - name: test
    num_examples: 91397
  - name: train
    num_examples: 2300034
  download_size: 3420545249254
- config_name: reddit
  features:
  - name: image
    dtype: image
  - name: prompt
    dtype: string
  - name: label
    dtype: string
  - name: model
    dtype: string
  - name: type
    dtype: string
  - name: release_date
    dtype: string
  - name: row_id
    dtype: string
  - name: image_sha256
    dtype: string
  - name: prompt_kind
    dtype: string
  - name: prompt_model
    dtype: string
  - name: prompt_revision
    dtype: string
  - name: prompt_version
    dtype: string
  splits:
  - name: test
    num_examples: 36087
  download_size: 24572693678
- config_name: supplement_t2i
  features:
  - {name: image, dtype: image}
  - {name: label, dtype: string}
  - {name: model, dtype: string}
  - {name: type, dtype: string}
  - {name: release_date, dtype: string}
  - {name: row_id, dtype: string}
  - {name: image_sha256, dtype: string}
  - {name: added_at, dtype: string}
  - {name: prompt, dtype: string}
  - {name: conditioning_prompt, dtype: string}
  - {name: model_revision, dtype: string}
  - {name: pipeline_class, dtype: string}
  - {name: profile, dtype: string}
  - {name: seed, dtype: int64}
  - {name: parameters, dtype: string}
  - {name: generated_at, dtype: string}
  splits:
  - name: train
    num_examples: 13000
  download_size: 17468807918
- config_name: supplement_edit
  features:
  - {name: image, dtype: image}
  - {name: label, dtype: string}
  - {name: model, dtype: string}
  - {name: type, dtype: string}
  - {name: release_date, dtype: string}
  - {name: row_id, dtype: string}
  - {name: image_sha256, dtype: string}
  - {name: added_at, dtype: string}
  - {name: license, dtype: string}
  - {name: source_image, dtype: image}
  - {name: instruction, dtype: string}
  - {name: model_revision, dtype: string}
  - {name: pipeline_class, dtype: string}
  - {name: edit_family, dtype: string}
  - {name: edit_type, dtype: string}
  - {name: difficulty, dtype: string}
  - {name: seed, dtype: int64}
  - {name: num_inference_steps, dtype: int64}
  - {name: guidance_scale, dtype: float64}
  - {name: assignment_split, dtype: string}
  - {name: source_id, dtype: string}
  - {name: source_sha256, dtype: string}
  - {name: source_dataset, dtype: string}
  - {name: source_url, dtype: string}
  - {name: source_page_url, dtype: string}
  - {name: source_license_url, dtype: string}
  - {name: source_license_name, dtype: string}
  - {name: source_author, dtype: string}
  - {name: sample_id, dtype: string}
  splits:
  - name: train
    num_examples: 156520
  download_size: 322388918686
- config_name: supplement_reddit
  features:
  - {name: image, dtype: image}
  - {name: label, dtype: string}
  - {name: model, dtype: string}
  - {name: type, dtype: string}
  - {name: release_date, dtype: string}
  - {name: row_id, dtype: string}
  - {name: image_sha256, dtype: string}
  - {name: added_at, dtype: string}
  - {name: subreddit, dtype: string}
  - {name: post_date, dtype: string}
  - {name: nsfw_score, dtype: float64}
  splits:
  - name: train
    num_examples: 80934
  download_size: 57030933620
- config_name: supplement_civitai
  features:
  - {name: image, dtype: image}
  - {name: label, dtype: string}
  - {name: model, dtype: string}
  - {name: type, dtype: string}
  - {name: release_date, dtype: string}
  - {name: row_id, dtype: string}
  - {name: image_sha256, dtype: string}
  - {name: added_at, dtype: string}
  - {name: prompt, dtype: string}
  - {name: negative_prompt, dtype: string}
  - {name: base_model, dtype: string}
  - {name: model_version_name, dtype: string}
  - {name: source_created_at, dtype: string}
  - {name: frame_index, dtype: string}
  - {name: nsfw_score, dtype: float64}
  splits:
  - name: train
    num_examples: 121257
  download_size: 129528581319
---

# Dataset Card for OpenFake

OpenFake is a dataset and benchmark for detecting AI-generated images, with a focus on politically and socially salient content where misinformation risk is highest. It pairs real photographs with synthetic counterparts produced by a wide range of frontier proprietary generators, open-source diffusion models, and community fine-tunes. A separate in-the-wild test set is sourced from Reddit to evaluate detector performance on naturally circulated synthetic media.

## Versions

This is the **v2.1** release. The `core` and `reddit` configs are unchanged from **v2.0**, the version the paper's results are reported on; v2.1 only adds the `supplement_*` configs described below. Every release is a git tag, so any version can be loaded exactly:

```python
from datasets import load_dataset
core_v2 = load_dataset("ComplexDataLab/OpenFake", "core", revision="v2.0")  # the paper's benchmark
ds_v1 = load_dataset("ComplexDataLab/OpenFake", revision="v1.0")           # original release
```

Versioning scheme:

- **Major versions** (`v1.0`, `v2.0`, ...) re-cut the `core` benchmark splits. They are rare and accompany a paper version.
- **Minor versions** (`v2.1`, `v2.2`, ...) add newly generated and collected data to the append-only `supplement_*` configs, roughly monthly, from the automated pipeline. Rows already published are never changed or removed, except on a takedown request.

What changed in v2:

- New real-image sources (Pexels added to training; DOCCI and ImageNet used for OOD test reals)
- Many new generators including frontier proprietary models (nano-banana family, GPT Image 1.5 and 2.0) and recent open-source releases (Flux.2, Z-Image, HiDream variants, Chroma, etc.)
- Large addition of community fine-tunes and LoRAs sourced from Civitai, including video-generator outputs
- Restructured splits with a held-out OOD-model test set and a separate in-the-wild Reddit test config
- Standardized schema across all splits and configs

A detailed changelog is at the bottom of this card.

## Configurations

The benchmark configs (frozen at `v2.0`):

- **`core`** (default): the main detection benchmark. Three splits: `train`, `validation`, `test`. The test split is held-out OOD models (no overlap with training generators) paired with real images from sources distinct from training reals. This is the cleanest setup for measuring generalization to unseen generators.
- **`reddit`**: in-the-wild test set only (`test` split). Synthetic images scraped from AI-generation subreddits, real images scraped from photography subreddits. Use this to evaluate how detectors trained on `core` transfer to naturally circulated content with platform compression and unknown provenance.

The supplement configs (append-only, added from v2.1; see [Supplement](#supplement)):

- **`supplement_t2i`**: new open-source text-to-image generators run on the OpenFake prompt bank.
- **`supplement_edit`**: instruction-guided edits of real photographs, with the source image alongside each edit.
- **`supplement_reddit`**: newer in-the-wild Reddit images (synthetic and real), collected after v2.0.
- **`supplement_civitai`**: community generations from Civitai posted after v2.0, including frames from video generators.

```python
core = load_dataset("ComplexDataLab/OpenFake", "core")          # train / validation / test
wild = load_dataset("ComplexDataLab/OpenFake", "reddit", split="test")        # in the wild test dataset
edits = load_dataset("ComplexDataLab/OpenFake", "supplement_edit", split="train", revision="v2.1")
prompts = load_dataset("ComplexDataLab/OpenFake", data_files="prompt-image_bank.csv", split="train")       # extra prompt bank to generate new images
```

## Dataset Details

### Description

OpenFake covers high-resolution real and synthetic images centered on politically relevant media: faces of public figures, news-type events such as disasters and protests, and multimodal meme-style images with text overlays. Each image carries structured metadata with the prompt, source model (for synthetic), model type (base / fine-tune / LoRA / video), and release date.

* **Authors:** Victor Livernoche; Akshatha Arodi; Andrey Ambartsumov; Andreea Musulan; Zachary Yang; Adam Salvail; Gaétan Marceau Caron; Jean-François Godbout; Reihaneh Rabbany
* **Curated by:** Victor Livernoche; Andrey Ambartsumov; Akshatha Arodi; Jie Zang
* **Funded by:** CIFAR AI Chairs Program; Centre for the Study of Democratic Citizenship (CSDC); IVADO; Canada First Research Excellence Fund; Mila
* **Language(s):** English (prompts and captions)
* **License:** CC-BY-NC-4.0. Subsets produced with proprietary generators are released under non-commercial terms due to provider non-compete clauses; see the paper for the full breakdown.

### Sources

- **Repository:** https://huggingface.co/datasets/ComplexDataLab/OpenFake
- **Arena (crowdsourced adversarial platform):** https://huggingface.co/spaces/CDL-AMLRT/OpenFakeArena
- **Paper (v1):** https://arxiv.org/abs/2509.09495

## Schema

All splits of `core` and `reddit` share the same columns (the supplement configs add their own; see [Supplement](#supplement)):

| Column         | Type     | Description                                                                          |
|----------------|----------|--------------------------------------------------------------------------------------|
| `image`        | image    | The image itself (decoded automatically by `datasets`).                              |
| `label`        | string   | `real` or `fake`.                                                                    |
| `model`        | string   | Generator name for synthetic images, or source identifier for real images (`laion`, `pexels`, `docci`, `imagenet`, `reddit`). |
| `prompt`       | string   | The text prompt used to produce the synthetic image, or the descriptive caption for a real image. May be empty for some real-image sources. |
| `type`         | string   | Generator class: `base`, `finetune`, `lora`, `image` (for non-generator real photos), `video` (for frames extracted from text-to-video / image-to-video models). |
| `release_date` | string   | First release date of the generator, or collection date for real images. Format varies (`YYYY-MM` or `YYYY-MM-DD`). |
| `row_id` | string | Stable row identifier. |
| `image_sha256` | string | SHA-256 of the embedded image bytes. |
| `prompt_kind` | string | Published prompt, corrected generation prompt, or Qwen caption. |
| `prompt_model` | string | Caption model ID when `prompt_kind` is `qwen_caption`. |
| `prompt_revision` | string | Immutable caption-model revision. |
| `prompt_version` | string | Version of the captioning instruction. |

There are no image overlaps between splits.

## Real-image sources

Multiple sources are used because the OOD design depends on real images coming from different distributions in train versus test:

- **LAION (filtered).** Politically salient or newsworthy images filtered from ReLAION-5B using Qwen2.5-VL. Carries authentic web compression artifacts. Used in `core/train` and `core/validation`.
- **Pexels.** High-quality stock photographs added in v2. Used in `core/train` and `core/validation` to expose detectors to clean professional photography.
- **DOCCI.** Densely captioned natural images. Used as a held-out real-image source for `core/test` so that OOD evaluation does not share real-image distribution with training.
- **ImageNet.** Used alongside DOCCI in `core/test` for diversity of natural-image content.
- **Reddit photography subreddits.** Real images for `reddit/test`. Carries platform-specific compression and naturalistic capture conditions.

## Synthetic-image sources

Synthetic images come from a deliberately diverse generator set, grouped below by category. Specific model strings appear in the `model` column.

**Frontier proprietary models**
- OpenAI: `gpt-image-1`, `gpt-image-1.5`, `gpt-image-2.0`
- Google: `nano-banana`, `nano-banana-pro`, `imagen-3`, `imagen-4`
- Midjourney: `midjourney-6`, `midjourney-7`
- Ideogram: `ideogram-2.0`, `ideogram-3.0`
- Recraft: `recraft-v2`, `recraft-v3`
- Black Forest Labs: `flux-1.1-pro`
- xAI: `grok-2-image-1212`
- DALL·E 3

**Open-source flagships**
- Stable Diffusion family: `sd-1.4`, `sd-1.5`, `sd-2.1`, `sdxl`, `sdxl-turbo`, `sd-3.5`
- Flux family: `flux.1-dev`, `flux.1-schnell`, `flux.2-dev`, `flux.2-klein-4b`, `flux.2-klein-9b`
- Other: `z-image-turbo`, `qwen-image`, `chroma`, `mystic`, `hidream-i1-full`, `playground-v2.5`, `kolors`, `lumina`, `aurora`, `seedream`

**Community fine-tunes and LoRAs (sampled from Civitai)**
- SDXL fine-tunes: `sdxl-epic-realism`, `sdxl-juggernaut`, `sdxl-realvis-v5`, `sdxl-touchofrealism`
- SD 1.5 fine-tunes: `sd-1.5-dreamshaper`, `sd-1.5-epicdream`, `realistic-vision-v5.1`
- Illustrious / anime fine-tunes: many variants
- Specialized LoRAs (`flux-amateursnapshotphotos`, `flux-realism`, etc.)

**Video-generation models (frames extracted from output)**
- `veo-3`, `wan-2.1`, `wan-2.2`, `wan-2.5`, `kling`, `hunyuan-video`, `ltxv-2.3`, `seedream-video`, and others

For training distribution, see the per-model row counts at the [statistics page](https://huggingface.co/datasets/ComplexDataLab/OpenFake/blob/main/STATISTICS.md) (if published) or compute directly from the loaded dataset.

## Splits and OOD design

| Split                | Purpose                                | Real source(s)         | Synthetic models                              |
|----------------------|----------------------------------------|------------------------|-----------------------------------------------|
| `core/train`         | Training data                          | LAION + Pexels         | All in-train generators                       |
| `core/validation`    | In-distribution evaluation             | LAION + Pexels         | Held-out samples from in-train generators     |
| `core/test`          | Out-of-distribution model evaluation   | DOCCI + ImageNet       | Held-out OOD generators (see list below)      |
| `reddit/test`        | In-the-wild evaluation                 | Photography subreddits | Posts from AI-generation subreddits           |

The `core/test` set isolates two axes of OOD shift simultaneously: unseen generators and unseen real-image distribution. This produces a stricter generalization measure than holding out generators alone. Models held out for `core/test` include several frontier proprietary generators (`gpt-image-1.5`, `gpt-image-2.0`, `nano-banana-pro`), recent open-source releases (`flux.2-klein-9b`, `z-image-turbo`), and a set of dated-version generators (`recraft-v2`, `recraft-v3`, `midjourney-7`, `ideogram-2.0`, plus a small set of date-tagged Civitai entries).

## Supplement

The supplement holds everything OpenFake's automated pipeline generated or collected **after the v2.0 snapshot (2026-05-07)**. It is append-only: each release adds a folder `supplement/<config>/<YYYY-MM>/` and never rewrites earlier ones, except to remove rows on a takedown request or to remove personal data (see [Personal and sensitive information](#personal-and-sensitive-information)). Every row carries `added_at` (the release month it was added in) so a fixed snapshot can be reconstructed from any later version.

Each supplement config has a single `train` split. The name is a loader convention only: the supplement has no fixed train/test division. A natural use is **forward-in-time evaluation**: train on `core` (v2.0) and test on generators released after it.

> **Keeping `core/test` out-of-distribution.** Some supplement generators are also held-out `core/test` generators, for example Z-Image Turbo, FLUX.2 Klein 9B, Veo 3, Wan 2.5, Sora 2 and ERNIE-Image. If you train on supplement rows from those generators, `core/test` is no longer an unseen-generator test for them; filter on `model` (and `base_model` for Civitai) first.

### v2.1 contents (added 2026-11)

| Config | Rows | Size | Contents |
|---|---:|---:|---|
| `supplement_t2i` | 13,000 | 16 GiB | `krea/Krea-2-Turbo` (10,000), `black-forest-labs/FLUX.1-Krea-dev`, `ideogram-ai/ideogram-4-nf4-diffusers`, `lightx2v/Qwen-Image-Lightning` (1,000 each) |
| `supplement_edit` | 156,520 | 300 GiB | 11 instruction-editing models, about 14,200 edits each: FLUX.2 dev, FLUX.2 Klein 9B / 9B KV / base 4B / base 9B, Qwen-Image-Edit-2511, LongCat-Image-Edit and its Turbo variant, JoyAI-Image-Edit and its Plus variant, SDXL-InstructPix2Pix-768 |
| `supplement_reddit` | 80,934 | 53 GiB | 57,295 synthetic and 23,639 real images (51,889 of them video frames) from posts dated 2026-07-29 to 2026-11-03 |
| `supplement_civitai` | 121,257 | 121 GiB | Community generations posted 2026-05-07 to 2026-11-03 across 38 base models (top: Krea 2 Turbo, Z Image Turbo, MiniMax H3, FLUX.2 Klein, ChatGPT Images, Krea 2 Raw, Grok Imagine), including 28,600 video frames |

### Inclusion rules

A row is published only if all of these hold:

- **Generated or posted after 2026-05-07**, so nothing duplicates `core`.
- **Audited** (generated configs): the model passed the pipeline's pilot quality gate and an exhaustive technical audit (decodable, non-blank, correct dimensions, complete and duplicate-free manifest; for edits also source/output non-identity). Partial or faulted runs are excluded.
- **Reproducible** (generated configs): the pinned model revision, seed and sampler parameters are recorded in the row.
- **NSFW-filtered** (scraped configs): every Reddit and Civitai image is scored with [`Falconsai/nsfw_image_detection`](https://huggingface.co/Falconsai/nsfw_image_detection) and dropped at a score of 0.7 or higher (1,345 Reddit and 949 Civitai images); Civitai posts flagged NSFW by their uploader are dropped as well. The score is kept in `nsfw_score`.
- **Exact duplicates removed** within each config by SHA-256 of the image bytes (3,481 Reddit images).
- **Licensable** (edits): see below.

Images keep their original encoded bytes; nothing is re-compressed.

### Licenses of the edited images

An edit is an adaptation of its source photograph, so each `supplement_edit` row carries the license it inherits in the `license` column, with the source's own license, author and page in the `source_license_*`, `source_author` and `source_page_url` columns.

| Source photos | Edit rows | `license` of the edit |
|---|---:|---|
| COCO 2017 (Flickr BY, BY-NC, public domain) | 17,701 | CC BY-NC 4.0 |
| COCO 2017 (Flickr BY-NC-SA) | 16,088 | CC BY-NC-SA 4.0 |
| COCO 2017 (Flickr BY-SA) | 5,328 | CC BY-SA 4.0 |
| YFCC15M (Flickr BY, BY-NC) | 3,193 | CC BY-NC 4.0 |
| YFCC15M (Flickr BY-NC-SA) | 3,401 | CC BY-NC-SA 4.0 |
| YFCC15M (Flickr BY-SA) | 809 | CC BY-SA 4.0 |
| FFHQ | 55,000 | CC BY-NC-SA 4.0 |
| ReLAION-5B (research-safe) | 55,000 | unknown: web images with no per-image license, published on the same basis as the LAION real images in `core` |

- Edits of **NoDerivatives**-licensed photos (CC BY-ND, BY-NC-ND) are **excluded**, since those licenses do not permit sharing adapted versions (19,692 rows).
- YFCC photos whose per-image license could not be recovered are excluded as well, because an unknown Creative Commons license could be NoDerivatives (43,788 rows).
- ShareAlike sources pass their license on to the edit.

All edits indicate their modification in the `instruction` column.

All other supplement configs follow the dataset license (CC BY-NC 4.0); Reddit and Civitai images remain subject to their posters' rights and the platforms' terms, as for the existing `reddit` config.

## Uses

### Direct use

- Binary classification of real vs synthetic images, particularly on politically and socially salient content.
- Cross-generator generalization studies via the held-out OOD test split.
- Real-world transfer evaluation via the `reddit` config.
- Robustness studies (compression, resolution, content type) using metadata fields.
- Training adversarially robust detectors via community submissions through the OpenFake Arena.

### Out-of-scope use

- Training generative models on this data without consent of the original real-image rights holders.
- Use of personal imagery in ways that violate platform rules or privacy laws.
- Identity-based facial recognition or biometric profiling on real subjects appearing in the data.

## Dataset Creation

### Curation rationale

OpenFake fills a gap in deepfake detection benchmarks by combining (1) high-quality politically salient content rather than ImageNet-style abstract imagery, (2) frontier proprietary generators that prior datasets lacked access to, (3) community fine-tunes representing the actual long tail of generators encountered in deployment, and (4) a separate in-the-wild test set that measures performance on naturally circulating content rather than only lab-generated samples.

### Real-image curation

LAION images were filtered with Qwen2.5-VL to retain faces and politically salient or newsworthy events. Detailed captions were produced to drive both T2I generation and Arena prompts. Pexels, DOCCI, and ImageNet sources were sampled and integrated into specific splits as described above. Reddit real images were collected from photography-focused subreddits over a defined time window.

### Synthetic-image generation

Synthetic images were generated from a shared prompt bank derived from the captioned real images. Open-source generations follow documented sampler and step settings. Proprietary generations use each provider's standard inference API at default or near-default settings, documented per-model in the paper.

A continual-extension pipeline tracks newly released open-source models on Hugging Face and runs them through the OpenFake prompt bank, keeping the dataset current with the generator landscape. The OpenFake Arena complements this by collecting human-adversarial submissions.

### Personal and sensitive information

Source data was filtered to reduce personal or sensitive content. The dataset focuses on public figures and public events; private individuals appearing incidentally in real images are subject to the licensing terms of the original sources. See the paper's ethics section for the full discussion.

`supplement_edit` includes 55,000 edits of FFHQ portraits, which show identifiable private individuals. Every edit instruction preserves the person's identity (there are no face swaps); the edits change the background, clothing, hair, expression, visible text or setting. About 11,000 are deliberate *semantic falsification* edits (`edit_family = semantic_falsification`), such as changed signs, affiliations or event context, because that is the kind of manipulation detectors must catch. They are nonetheless manipulated images of real people: do not use them to identify, profile or depict any individual.

The scraped configs (`supplement_reddit`, `supplement_civitai`) do not publish who posted an image: no Reddit post IDs, Civitai post or media IDs, source URLs or usernames. Publishing them next to the image would tie each image to an account and keep that link after the author deletes the post. The maintainers keep this provenance privately, only to handle removal requests. `subreddit`, `post_date`, and for Civitai the generation metadata (`prompt`, `base_model`, `source_created_at`), are kept.

### Removal requests

Anyone who appears in, or holds rights to, an image in OpenFake can ask for it to be removed. Open a discussion on this dataset's page, or email the contact below, with the image's `row_id` (or `source_url`/`source_page_url` for edits). If you posted a Reddit or Civitai image, a link to your post is enough: we match it against our private provenance records and remove every row from that post. Removed rows are dropped from the next release and from any later version; for FFHQ sources, removal from FFHQ itself also follows [NVIDIA's process](https://github.com/NVlabs/ffhq-dataset).

## Bias, Risks, and Limitations

- Western political events are likely overrepresented because of source distribution.
- Synthetic images inherit the biases of the generators that produced them; this is a feature for evaluation purposes but a limitation for any other use.
- Generator labels are pipeline-assigned rather than exhaustively human-verified.
- Reddit-sourced labels rely on subreddit context (AI-generation subreddits assumed synthetic, photography subreddits assumed real); some label noise is expected at the percent level.
- Adversarial use as training data for evading detection is a risk; the license and the focus on detection are partial mitigations.

### Recommendations

Use caution when interpreting political narratives in the imagery. The dataset is for detection research; do not use it for content generation, identity-linked facial analysis, or any purpose involving real subjects without additional review.

## Citation

**BibTeX:**

```bibtex
@misc{livernoche2025openfakeopendatasetplatform,
      title={OpenFake: An Open Dataset and Platform Toward Real-World Deepfake Detection},
      author={Victor Livernoche and Akshatha Arodi and Andreea Musulan and Zachary Yang and Adam Salvail and Gaétan Marceau Caron and Jean-François Godbout and Reihaneh Rabbany},
      year={2025},
      eprint={2509.09495},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2509.09495},
}
```

**APA:**

Livernoche, V., Arodi, A., Musulan, A., Yang, Z., Salvail, A., Marceau Caron, G., Godbout, J.-F., & Rabbany, R. (2025). *OpenFake: An open dataset and platform toward real-world deepfake detection.* arXiv. https://arxiv.org/abs/2509.09495

A v2 paper update is in preparation.

## Changelog

**v2.1** (2026-11, tag `v2.1`)
- Added the append-only `supplement_t2i`, `supplement_edit`, `supplement_reddit` and `supplement_civitai` configs (371,711 rows) with data generated or collected after 2026-05-07.
- `core` and `reddit` unchanged from v2.0.
- 2026-12: removed `reddit_id` from `supplement_reddit` and `source_url`, `source_post_id`, `source_media_id` and `source_uploader` from `supplement_civitai`, which linked each image to the account that posted it. Rows, images and all other columns are unchanged.

**v2.0** (tag `v2.0`)
- New real-image sources, generators, Civitai community fine-tunes and restructured splits, as listed under [Versions](#versions).
- September 2026 repair: applied the corrected prompt mapping, captioned empty prompts with a pinned Qwen3.5-9B, removed corrupt and blank images, removed `nano-banana` rows, and added `row_id`, `image_sha256` and prompt-provenance columns.

**v1.0** (frozen at tag `v1.0`)
- Original release as described in the v1 paper

## Contact

For questions, errors, or contributions: victor.livernoche@mail.mcgill.ca, or open a discussion on this dataset's HF page.
