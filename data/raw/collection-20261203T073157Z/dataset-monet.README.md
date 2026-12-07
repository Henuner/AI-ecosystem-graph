---
license: apache-2.0
pretty_name: MONET
task_categories:
- text-to-image
- image-feature-extraction
- zero-shot-image-classification
language:
- en
size_categories:
- 100M<n<1B
tags:
- text-to-image
- image-text
- multimodal
- captioning
- synthetic-data
configs:
- config_name: parquet
  data_files:
  - split: train
    path:
      - "v1.2.0/**/**/*.parquet"
  default: true
  features:
  - name: __key__
    dtype: string
  - name: thumbnail
    dtype: image
  - name: aesthetic_jasperai
    dtype: float32
  - name: aesthetic_laion-improved
    dtype: float32
  - name: aspect_ratio
    dtype: float32
  - name: caption_florence-2-large
    dtype: string
  - name: caption_gemini-2.5-flash-lite
    dtype: string
  - name: caption_internvl-3-8b
    dtype: string
  - name: caption_original
    dtype: string
  - name: caption_sharegpt4v-7b
    dtype: string
  - name: classifier_clip-vit-base-patch32
    dtype: string
  - name: classifier_yolo
    dtype: string
  - name: detection-face_mediapipe
    dtype: string
  - name: detection_yolo
    dtype: string
  - name: embedding_clip-vit-base-patch32
    sequence: float32
  - name: embedding_dinov2-vitg14
    sequence: float32
  - name: embedding_sscd
    sequence: float32
  - name: embedding_vae-dc-sana1p5-1p6b-1024px-tiling-128-resolution-512x512
    sequence: float32
  - name: hash_md5
    dtype: string
  - name: hash_perceptual
    dtype: string
  - name: hash_sha256
    dtype: string
  - name: height
    dtype: int64
  - name: id
    dtype: string
  - name: least_dimension
    dtype: int64
  - name: license
    dtype: string
  - name: nsfw_bumble
    dtype: float32
  - name: nsfw_falcon
    dtype: float32
  - name: nsfw_jasperai
    dtype: float32
  - name: resolution
    dtype: int64
  - name: source
    dtype: string
  - name: sscd_cluster_id
    dtype: string
  - name: sscd_nn
    dtype: float32
  - name: url
    dtype: string
  - name: white_pixels
    dtype: float32
  - name: width
    dtype: int64
  - name: wk_jasperai
    dtype: float32
  - name: wk_laion
    dtype: float32
- config_name: webdataset
  data_files:
  - split: train
    path:
      - "v1.2.0/**/**/*.tar"
---

## Dataset Card for MONET

**MONET** (**M**assive, **O**pen, **N**on-redundant and **E**nriched **T**ext-to-image dataset) is a large-scale, curated image-text dataset designed for training text-to-image (T2I) systems. It contains **103.8 million** high-quality image-text pairs distilled from **2.9 billion** raw pairs across nine heterogeneous open sources (6 *real* and 3 *synthetic*) through successive stages of safety filtering, domain-based filtering, exact and near-duplicate removal, and re-captioning with multiple vision-language models, and is further augmented with synthetically generated samples. Each image is released with pre-computed embeddings, structured annotations and pre-encoded VAE latents to accelerate downstream use.

A 4B-parameter latent diffusion model trained *exclusively* on MONET reaches competitive GenEval and DPG scores, demonstrating that MONET lowers the barrier to large-scale, reproducible text-to-image research.

<p align="center">
  <img src="assets/monet.jpg" alt="MONET illustration" width="512" height="512"/>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2605.21272"><img src="https://img.shields.io/badge/arXiv-2605.21272-b31b1b.svg?logo=arxiv&logoColor=white" alt="Paper"></a>
  <a href="https://huggingface.co/spaces/jasperai/monet-retrieval"><img src="https://img.shields.io/badge/%F0%9F%A4%97%20Space-MONET%20Retrieval-ffcc4d" alt="MONET Retrieval"></a>
  <a href="https://huggingface.co/spaces/jasperai/monet-umap"><img src="https://img.shields.io/badge/%F0%9F%A4%97%20Space-MONET%20UMAP-ffcc4d" alt="MONET UMAP"></a>
  <a href="https://github.com/gojasper/nano-t2i"><img src="https://img.shields.io/badge/GitHub-nano--t2i-181717?logo=github&logoColor=white" alt="nano-t2i"></a>
  <a href="https://gojasper.github.io/monet/"><img src="https://img.shields.io/badge/Project-page-blue" alt="Project page"></a>
</p>

## Table of Contents

- [Dataset Summary](#dataset-summary)
- [Dataset Sources](#dataset-sources)
- [Curation Pipeline](#curation-pipeline)
- [Data Fields](#data-fields)
- [Usage](#usage)
- [Splits](#splits)
- [Supported Tasks](#supported-tasks)
- [Demos - Retrieval & UMAP](#demos)
- [Building subsets with FAISS indexes](#building-subsets)
- [Training](#training)
- [Biases, Risks, and Limitations](#biases-risks-and-limitations)
- [Ethical and Responsible Use](#ethical-and-responsible-use)
- [Maintenance & Contact](#maintenance-and-contact)
- [Changelog](#changelog)
- [Citation](#citation)

<a id="dataset-summary"></a>
## 📋 Dataset Summary

- **Name:** **MONET**: **M**assive, **O**pen, **N**on-redundant and **E**nriched **T**ext-to-image dataset
- **Primary modality:** image-text pairs
- **Scale:** 103.8M
- **Language:** English (`en`)
- **License:** Apache-2.0
- **Intended use:** text-to-image pretraining, image-retrieval, zero-shot image classification
- **Available captions:** original alt-text plus up to four synthetic captions from [Florence-2](https://huggingface.co/microsoft/Florence-2-large), [ShareGPT4V-7B](https://huggingface.co/Lin-Chen/ShareGPT4V-7B), [InternVL3-8B](https://huggingface.co/OpenGVLab/InternVL3-8B) and [Gemini-2.5-flash-lite](https://deepmind.google/technologies/gemini/), spanning short concept-level to long fine-grained descriptions
- **Available embeddings:** [CLIP ViT-B/32](https://huggingface.co/openai/clip-vit-base-patch32) (512-d), [DINOv2 ViT-G/14](https://huggingface.co/facebook/dinov2-giant) (1536-d), [SSCD disc_mixup](https://github.com/facebookresearch/sscd-copy-detection) (512-d)
- **Available metadata:** source/provenance, licensing, aesthetic scores ([LAION-improved](https://github.com/christophschuhmann/improved-aesthetic-predictor) and an internal classifier), perceptual hash (pHash), MD5/SHA-256 hashes, NSFW scores from multiple classifiers ([Bumble](https://github.com/bumble-tech/private-detector), [Falcon](https://huggingface.co/Falconsai/nsfw_image_detection), internal), watermark probability (internal, [LAION](https://github.com/LAION-AI/LAION-5B-WatermarkDetection)), SSCD cluster id and nearest-neighbor distance
- **Available structured annotations:** [YOLO-v9e](https://docs.ultralytics.com/models/yolov9/) object detections (80 COCO categories), [YOLO-v8x](https://docs.ultralytics.com/models/yolov8/) ImageNet-1k classification scores, [MediaPipe](https://mediapipe.readthedocs.io/en/latest/solutions/face_detection.html) face counts/boxes/landmarks.
- **Available latent representation:** pre-encoded [SANA-VAE](https://huggingface.co/Efficient-Large-Model/SANA1.5_1.6B_1024px_diffusers) latent for direct latent diffusion training

<a id="dataset-sources"></a>
## 🗂️ Dataset Sources

MONET is built from existing open-source datasets released under commercially permissive licenses, chosen to maximize diversity in content, visual style and resolution while supporting reproducibility.

| Source | # Images (original) | # Images (final) | Image source | Caption source | License |
|---|---|---|---|---|---|
| [LAION-2B-en](https://huggingface.co/datasets/laion/relaion2B-en-research-safe) | 2.1B | 46.3M | Common Crawl | Alt-text | CC-BY-4.0 |
| [COYO](https://huggingface.co/datasets/kakaobrain/coyo-700m) | 747M | 18.5M | Common Crawl | Alt-text | CC-BY-4.0 |
| [Common-Catalog-CC-BY](https://huggingface.co/datasets/common-canvas/commoncatalog-cc-by) | 14.6M | 11.0M | Flickr (YFCC100M) | BLIP2 | CC-BY-4.0 |
| [Megalith-10M](https://huggingface.co/datasets/madebyollin/megalith-10m) | 9.6M | 8.0M | Flickr | None | MIT (metadata) |
| [Conceptual-12M](https://huggingface.co/datasets/pixparse/cc12m-wds) | 11.0M | 6.2M | Web | Alt-text | Google (Permissive) |
| [Diffusion-Aesthetic-4K](https://huggingface.co/datasets/zhang0jhon/Aesthetic-4K) | 14k | 12.8k | Web | GPT-4o | MIT |
| *Synthetic* — [Z-Image](https://huggingface.co/Tongyi-MAI/Z-Image) | 6.2M | 5.9M | Synthetic | Generation prompt | Apache-2.0 |
| *Synthetic* — [FLUX.2-klein-4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) | 3.6M | 3.5M | Synthetic | Generation prompt | Apache-2.0 |
| *Synthetic* — [FLUX.1-schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell) | 4.5M | 4.4M | Synthetic | Generation prompt | Apache-2.0 |


<a id="curation-pipeline"></a>
## ⚙️ Curation Pipeline

<p align="center">
  <img src="assets/pipeline_v120.jpg" alt="Curation pipeline"/>
</p>

Starting from 2.9B raw pairs, the pipeline applies six successive stages, each described in the paper:

1. **Pre-filtering.** For LAION and COYO (the two largest sources), drop images below 512×512 px and with LAION aesthetic score below 5.0. After merging with the four smaller real sources and applying intra-source URL/pHash deduplication, we obtain a **121.1M** merged pool used as the reference baseline for the cumulative reductions below.
2. **Safety filtering.** LAION-2B-en is restricted to [Re-LAION-2B-en-safe](https://huggingface.co/datasets/laion/relaion2B-en-research-safe) (CSAM-vetted), and a union ensemble of three NSFW classifiers (Falcon, Bumble, internal) flags any unsafe image. A DINOv2 nearest-neighbor audit of seed NSFW images confirms no residual harmful clusters. → **118.6M** images (2.1% cumulative reduction).
3. **Deduplication.** Two-stage strategy: (i) URL + DCT-based perceptual hashing (pHash) within and across sources (~19.7M intra-source + 1.94M inter-source duplicates removed), and (ii) SSCD near-duplicate detection using `sscd_disc_mixup` 512-d embeddings, FAISS top-64 nearest neighbors, with cosine-similarity threshold 0.75 (operating point recommended by SSCD authors at 90% precision on DISC). The representative with the highest resolution and aesthetic score is kept (5.22M additional removals). → **111.5M** images (8.0% cumulative reduction).
4. **Domain-based filtering and source governance.** Drop images below 512×512 px (1.86M), images from a blocklist of stock-photo domains (*getty*, *dreamstime*, *shutterstock*, *unsplash*, *pexels*, etc.; 2.42M), and images flagged by internal and LAION watermark detectors (3.36M). These are exclusion controls and source-governance signals, not a representation of legal clearance. → **103.8M** final images (14.3% cumulative reduction).
5. **Re-captioning.** Each image is re-captioned with four VLMs of varying complexity, selected from a benchmark of BLIP2, Florence-2, FastVLM, CogVLM1/2, InternVL3-8B/14B/38B, ShareGPT4V and Gemini-2.5-flash-lite. We retain **Florence-2** (short, concept-level captions close to typical user prompts), **InternVL3-8B**, **ShareGPT4V-7B** and **Gemini-2.5-flash-lite** (long, fine-grained descriptions).
6. **Feature enrichment.** DINOv2, CLIP and SSCD embeddings; YOLO-v9e detections; YOLO-v8x ImageNet-1k classification; MediaPipe face metadata; pre-encoded SANA-VAE latents.

In addition, **synthetic data** is generated with [FLUX.1-schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell), [FLUX.2-klein-4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) and [Z-Image](https://huggingface.co/Tongyi-MAI/Z-Image) (all Apache-2.0). Prompts are drawn from re-captioned MONET and [open prompt collections](https://huggingface.co/datasets/k-mktr/improved-flux-prompts), then upsampled with [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) under a safety-aware system prompt; outputs are filtered with the same NSFW and watermark detectors.

Constructing MONET required **~175k GPU-hours** on a cluster of 60 NVIDIA L40S and 80 NVIDIA H200 GPUs, dominated by re-captioning (\~ 79%), followed by domain-based filtering (\~14%), and deduplication, synthetic generation and feature/VAE pre-encoding (\~2–3% each).

<a id="data-fields"></a>
## 🧾 Data Fields

Each instance contains:

**Identifiers & provenance**
- `id`, `__key__` — instance identifiers
- `source` — upstream dataset name (`laion`, `coyo`, `cc12m`, `commoncatalog-cc-by`, `megalith10m`, `diffusion-aesthetic-4k`, `synthetic-z-image`, `synthetic-flux-schnell`, `synthetic-flux-klein`)
- `url` — original image URL (may rot over time; image bytes are preserved in the release)
- `license` — upstream license string
- `hash_md5`, `hash_sha256`, `hash_perceptual` — content hashes (pHash is DCT-based)

**Image & geometry**
- `thumbnail` — low-resolution WEBP preview (max dimension <384 px), included in the parquet config for quick browsing; full-resolution JPEGs are in the webdataset config
- `width`, `height`, `resolution`, `aspect_ratio`, `least_dimension`, `white_pixels`

**Captions**
- `caption_original` — original alt-text or upstream caption (may be empty)
- `caption_florence-2-large` — short, concept-level caption
- `caption_sharegpt4v-7b`, `caption_internvl-3-8b`, `caption_gemini-2.5-flash-lite` — long, fine-grained captions

**Embeddings & latent** (stored as `.pth` tensors in the webdataset config, as float32 lists in the parquet config)
- `embedding_clip-vit-base-patch32` — 512-d; image–text alignment, retrieval, zero-shot classification
- `embedding_dinov2-vitg14` — 1536-d; general-purpose scene representations, retrieval, clustering
- `embedding_sscd` — 512-d; near-duplicate / copy detection, semantic similarity
- `embedding_vae-dc-sana1p5-1p6b-1024px-tiling-128-resolution-512x512`; pre-encoded SANA-VAE latent for direct latent diffusion training

**Structured annotations**
- `detection_yolo` — YOLO-v9e object detections (80 COCO categories)
- `classifier_yolo` — YOLO-v8x ImageNet-1k classification scores
- `detection-face_mediapipe` — MediaPipe face counts, boxes and landmarks
- `classifier_clip-vit-base-patch32` - Zero shot classification from CLIP-vit-base-patch32 embeddings

**Quality, safety & dedup signals**
- `aesthetic_jasperai`, `aesthetic_laion-improved` — aesthetic scores
- `nsfw_falcon`, `nsfw_bumble`, `nsfw_jasperai` — NSFW classifier scores
- `wk_jasperai` & `wk_laion` — watermark probability
- `sscd_cluster_id`, `sscd_nn` — SSCD near-duplicate cluster id and nearest-neighbor **cosine similarity** in `[0, 1]` (higher = more similar; the deduplication operating point is 0.75)

A small fraction of instances may be missing some fields due to failures in the data-processing pipeline.

<a id="usage"></a>
## 🚀 Usage

### Prerequisites

```bash
pip install webdataset huggingface_hub datasets torch
```

### Quick start - Using thumbnails and metadata (parquet / [HF datasets](https://huggingface.co/docs/datasets/en/index))

The fastest way to inspect MONET is to stream the parquet config (thumbnails + all metadata, embeddings and latents — no full-resolution image download): The parquet config carries 384-px thumbnails plus every metadata field, embedding and VAE latent, so it is dramatically smaller (~5x) than the full-resolution shards and is the right entry point for filtering, browsing, retrieval and analysis. Use the webdataset config (below) only when you need full-resolution JPEGs.

```python
from datasets import load_dataset

dataset = load_dataset(
    "jasperai/monet",
    name="parquet",
    split="train",
    streaming=True,
)

sample = next(iter(dataset))
print(sample.keys())

# dict_keys(['__key__', 'aesthetic_jasperai', 'aesthetic_laion-improved', 'aspect_ratio', 'caption_florence-2-large', 'caption_gemini-2.5-flash-lite', 'caption_internvl-3-8b', 'caption_original', 'caption_sharegpt4v-7b', 'classifier_clip-vit-base-patch32', 'classifier_yolo', 'detection-face_mediapipe', 'detection_yolo', 'embedding_clip-vit-base-patch32', 'embedding_dinov2-vitg14', 'embedding_sscd', 'embedding_vae-dc-sana1p5-1p6b-1024px-tiling-128-resolution-512x512', 'hash_md5', 'hash_perceptual', 'hash_sha256', 'height', 'id', 'least_dimension', 'license', 'nsfw_bumble', 'nsfw_falcon', 'nsfw_jasperai', 'resolution', 'source', 'sscd_cluster_id', 'sscd_nn', 'thumbnail', 'url', 'white_pixels', 'width', 'wk_jasperai', 'wk_laion'])
```

**Filtering by source or quality** (uses Parquet predicate pushdown — no extra download cost):

```python
from datasets import load_dataset

dataset = load_dataset(
    "jasperai/monet",
    name="parquet",
    split="train",
    streaming=True,
    filters=[
        ("source", "=", "laion"),
        ("aesthetic_jasperai", ">", 5.0),
        ("nsfw_jasperai", "<", 0.1),
    ],
)
```

### Quick start - Using full-resolution images ([Webdataset](https://github.com/webdataset/webdataset) / tar shards)

```python
import webdataset as wds
from huggingface_hub import HfFileSystem

fs = HfFileSystem()

urls = [
    f"pipe:curl -s -L https://huggingface.co/datasets/jasperai/monet/resolve/main/{p.removeprefix('datasets/jasperai/monet/')}"
    for p in fs.glob("datasets/jasperai/monet/v1.2.0/**/*.tar")
]

dataset = (
    wds.WebDataset(urls, shardshuffle=False, nodesplitter=wds.split_by_node)
    .decode("pil")
)


for sample in dataset:
    metadata = sample["json"]
    image = sample["jpg"]
    embedding_clip = sample["embedding_clip-vit-base-patch32.pth"]
    embedding_vae = sample["embedding_vae-dc-sana1p5-1p6b-1024px-tiling-128-resolution-512x512.pth"]
    embedding_dinov2 = sample["embedding_dinov2-vitg14.pth"]
    embedding_sscd = sample["embedding_sscd.pth"]

    print(sample.keys())
    print(metadata.keys())
    print(image.size, type(image))
    print(embedding_clip.shape, type(embedding_clip))
    print(embedding_vae.shape, type(embedding_vae))
    print(embedding_dinov2.shape, type(embedding_dinov2))
    print(embedding_sscd.shape, type(embedding_sscd))

    break

# dict_keys(['__key__', '__url__', 'embedding_clip-vit-base-patch32.pth', 'embedding_dinov2-vitg14.pth', 'embedding_sscd.pth', 'embedding_vae-dc-sana1p5-1p6b-1024px-tiling-128-resolution-512x512.pth', 'jpg', 'json'])
# dict_keys(['aesthetic_jasperai', 'aesthetic_laion-improved', 'aspect_ratio', 'caption_florence-2-large', 'caption_gemini-2.5-flash-lite', 'caption_internvl-3-8b', 'caption_original', 'caption_sharegpt4v-7b', 'classifier_clip-vit-base-patch32', 'classifier_yolo', 'detection-face_mediapipe', 'detection_yolo', 'hash_md5', 'hash_perceptual', 'hash_sha256', 'height', 'id', 'least_dimension', 'license', 'nsfw_falcon', 'nsfw_jasperai', 'resolution', 'source', 'sscd_cluster_id', 'sscd_nn', 'url', 'white_pixels', 'width', 'wk_jasperai', 'wk_laion'])
# (767, 512) <class 'PIL.Image.Image'>
# torch.Size([512]) <class 'torch.Tensor'>
# torch.Size([1, 32, 16, 16]) <class 'torch.Tensor'>
# torch.Size([1536]) <class 'torch.Tensor'>
# torch.Size([512]) <class 'torch.Tensor'>
```

**Loading a single source only** (e.g. LAION, to avoid downloading unneeded shards):

```python
urls = [
    f"https://huggingface.co/datasets/jasperai/monet/resolve/main/{p.removeprefix('datasets/jasperai/monet/')}"
    for p in fs.glob("datasets/jasperai/monet/v1.2.0/laion/**/*.tar")
]
```

Available source subdirectories under `v1.2.0/`: `laion/`, `coyo/`, `cc12m/`, `commoncatalog-cc-by/`, `megalith10m/`, `diffusion-aesthetic-4k/`, and `synthetic/` (which contains the three generator subfolders `synthetic/flux-schnell/`, `synthetic/flux-klein/` and `synthetic/z-image/`).

**Multi-node training** (`wds.split_by_node` distributes shards across ranks automatically when used with `torchrun`):

```python
dataset = (
    wds.WebDataset(urls, shardshuffle=True, nodesplitter=wds.split_by_node)
    .decode("pil")
    .shuffle(1000)
    .batched(64)
)
loader = wds.WebLoader(dataset, batch_size=None, num_workers=8)
```

<a id="splits"></a>
## ✂️ Splits

MONET is intended primarily for unsupervised T2I pre-training and is released as a single `train` pool without official train/val/test splits. Users should hold out their own evaluation sets and avoid contamination with downstream benchmarks.

We plan to add splits by category and resolution in future releases.

<a id="supported-tasks"></a>
## 🎯 Supported Tasks

- Text-to-image model pre-training (including direct latent-diffusion training via the released SANA-VAE latents)
- Image–text retrieval
- Zero-shot image classification

A 4B-parameter latent diffusion model trained exclusively on MONET reaches competitive GenEval and DPG scores; see the paper for details.

<a id="demos"></a>
## 🎨 Demos - Retrieval & UMAP

### MONET - Retrieval

Explore MONET interactively through the [jasperai/monet-retrieval](https://huggingface.co/spaces/jasperai/monet-retrieval) Hugging Face Space, which serves pre-computed FAISS indexes over the released **DINOv2**, **CLIP** and **SSCD** embeddings to enable image- and text-based retrieval across the full corpus.

### MONET - UMAP

Visualize the structure of the dataset through the [jasperai/monet-umap](https://huggingface.co/spaces/jasperai/monet-umap) Hugging Face Space, which projects the released **DINOv2** embeddings into a 2D UMAP and lets you pan, zoom and click through samples to inspect how content, style and source distribute across the corpus at a glance.

<a id="building-subsets"></a>
## 🔍 Building subsets using the FAISS indexes

The same FAISS indexes (CLIP / DINOv2 / SSCD) that power the [jasperai/monet-retrieval space](https://huggingface.co/spaces/jasperai/monet-retrieval) are published at [`jasperai/monet-retrieval-storage`](https://huggingface.co/buckets/jasperai/monet-retrieval-storage/tree/v1.2.0). They make it easy to **carve out a focused slice of MONET in seconds**.

See [`faiss/README.md`](faiss/README.md) for the full guide.


<a id="training"></a>
## 🏋️ Training

To showcase MONET as a downstream training corpus, we release [**nano-t2i**](https://github.com/gojasper/nano-t2i): a minimal, hackable codebase to train a text-to-image flow-matching model end-to-end on MONET, on a single **H200 GPU for under $300**.

`nano-t2i` is a 1.3B DiT-style flow-matching model with a [Qwen3-4B](https://huggingface.co/Qwen/Qwen3-4B) text encoder and a latent VAE backbone, trained in two phases (**512 → 1024 px**) on MONET's synthetic captions. It is built on PyTorch Lightning and 🤗 diffusers.

<a id="biases-risks-and-limitations"></a>
## ⚠️ Biases, Risks, and Limitations

- **Filtered, not random.** MONET is a heavily filtered sample of a much larger pool; it is biased toward higher-aesthetic, higher-resolution, deduplicated and safety-filtered content and is not representative of the original web distribution.
- **Demographic skew.** A representation audit on a 5M random sample with Qwen3-VL-8B-Instruct (structured prompt that elicits visual evidence before a categorical label, defaulting to *unknown* when evidence is insufficient) reveals a Western bias inherited from web sources: cultural origin is dominated by European and North American contexts; skin tones concentrate around Fitzpatrick 3–4, with lighter (1–2) and darker (5–6) tones under-represented; gender is roughly balanced; age skews strongly toward adults, with children, teenagers and elderly subjects less frequent.
- **Imperfect safety recall.** Despite a CSAM-vetted source restriction (Re-LAION-safe) and a three-classifier NSFW union, no web-scale filtering pipeline guarantees zero harmful content; downstream deployments should add output-level safety classifiers. Conversely, our intentionally conservative NSFW and watermark filtering may discard some *safe*, *compliant* images.
- **Caption noise.** Synthetic captions are VLM-generated and may occasionally hallucinate details; we mitigate by providing captions from multiple captioners with different biases and complexities.
- **Residual semantic redundancy.** While SSCD filters out near-duplicates with cosine similarity above 0.75, it deliberately keeps images that are visually distinct but semantically connected—such as multiple frames from the same sequence—to maintain diversity. We also provide SSCD scores to support more granular filtering if desired.
- **English-only scope, no structured attributes.** Captions and source corpora are English; re-captioning targets short, medium and long descriptions without structured attributes (counts, colours, spatial relations). Multilingual captions and attribute-aware prompts are natural extensions.
- **Synthetic artifacts.** Synthetic subsets (FLUX.1-schnell, FLUX.2-klein-4B, Z-Image) can improve coverage and alignment but may amplify generator-specific hallucinations and stylistic biases, only partially mitigated by our multi-model mix.
- **Validation scope.** Our downstream validation focuses on a 4B-parameter latent diffusion model at up to 1024x1024 resolution; scaling to larger models, higher resolutions and human preference studies is left to future work.
- **URL rot.** Original URLs may become unreachable; image bytes themselves are preserved in the release.

<a id="ethical-and-responsible-use"></a>
## 🛡️ Ethical and Responsible Use

- **Identifiable individuals.** MONET contains naturally occurring web images that may include identifiable people. We do **not** perform face blurring (we explicitly avoid SA-1B for this reason). MediaPipe face counts/boxes/landmarks are released so downstream users can implement privacy-aware subsampling or blurring as needed.
- **Prohibited uses.** MONET must **not** be used for surveillance, biometric identification, re-identification, or any application that targets individuals based on the demographic attributes annotated in the ethics audit. The model-inferred demographic fields must not be treated as ground truth or used for individual decision-making.
- **Sensitive attributes.** As a web-scraped corpus, MONET may incidentally contain images depicting religious symbols, political imagery, locations, or other content from which sensitive attributes could be inferred.
- **Fairness mitigations.** The demographic biases above may propagate to models trained on MONET; practitioners should monitor outputs for fairness and apply mitigations such as balanced sampling and follow established ethical-AI guidelines when releasing derived models.
- **Licensing.** MONET is released under the permissive **Apache-2.0** license. All constituent real sources use commercially permissive licenses (CC-BY-4.0, MIT, or equivalent), and the synthetic subset is generated with Apache-2.0 models, whose outputs are redistributable. The domain-based filters and source-governance steps applied during curation are exclusion controls, not a representation of legal clearance: users remain responsible for their own due diligence regarding the specific upstream terms applicable to their use case.

<a id="maintenance-and-contact"></a>
## 📬 Maintenance & Contact

MONET is hosted and maintained by Jasper Research on the Hugging Face Hub. For questions or issues, open a discussion on this page or a PR.

**Takedown / removal requests.** If you are a rights holder or a person depicted in MONET and would like an image removed, please open a discussion on this page (or contact us by email) with the sample `id` or `url`. We will remove the corresponding samples in a subsequent release.

<a id="changelog"></a>
## 📝 Changelog

All notable changes to MONET are documented here. The dataset follows [semantic versioning](https://semver.org/) (`MAJOR.MINOR.PATCH`), and each release is stored under a top-level versioned directory (e.g. `v1.0.0/`).

- **MAJOR** — backwards-incompatible changes that may break existing pipelines (e.g. removing/renaming columns, changing data types, altering the file format, or drastically changing the data distribution).
- **MINOR** — backwards-compatible additions (e.g. new columns, new rows/images, or new splits) that leave the existing schema intact.
- **PATCH** — backwards-compatible fixes that do not change the schema or overall size (e.g. caption typo fixes, dead URL updates, minor metadata corrections, removing a small number of corrupted samples).

### v1.0.0 — 2026-05-07

- Initial public release
- 105M curated image-text pairs
- Captions from Florence-2, ShareGPT4V-7B, InternVL3-8B and Gemini-2.5-flash-lite.
- Embeddings: CLIP ViT-B/32, DINOv2 ViT-G/14, SSCD; pre-encoded SANA-VAE latents.
- Structured annotations: YOLO-v9e detections, YOLO-v8x ImageNet-1k classification, MediaPipe face metadata
- Released in both `parquet` (thumbnails + metadata) and `webdataset` (full-resolution) configs.
- Tar and parquet files contain 1k images

### v1.1.0 — 2026-05-11
- Added CLIP zero-shot classification `classifier_clip-vit-base-patch32`
- Transformed shards from 1k to 10k to optimize for the HF Dataset viewer
- Filtered 300k additional blocked-domains

### v1.2.0 — 2026-06-29
- Covered missing metadata to reach 97-100% coverage
- Added `wk_laion`
- Removed 946k rows with high `nsfw_bumble` or `wk_laion`

<p align="center">
  <img src="assets/coverage_v120.jpg" alt="MONET coverage v1.2.0" width="720" height="304"/>
</p>

<a id="citation"></a>
## 📚 Citation

If you use MONET, please cite:

```bibtex
@article{aubin2026monet,
  title   = {MONET: A Massive, Open, Non-redundant and Enriched Text-to-image Dataset},
  author  = {Aubin, Benjamin and Quintana, Gonzalo I{\~n}aki and Tasar, Onur and Sreetharan, Sanjeev and Czerwinska, Urszula and Henry, Damien and Chadebec, Cl{\'e}ment},
  journal=  {arXiv preprint arXiv:2605.21272},
  year    = {2026},
  note    = {Jasper Research}
}
```

> Curious how Jasper Research is used in production?  
> <a href="https://developers.jasper.ai/docs/using-images?utm_source=JResearch&amp;utm_medium=CTA&amp;utm_campaign=MONET" target="_blank" rel="noopener noreferrer" aria-label="Discover Jasper APIs for image workflows">Discover Jasper APIs for image workflows</a>