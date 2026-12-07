---
language:
- as
- en
license: cc-by-sa-4.0
tags:
- image-dataset
- lora-training
- assam
- assamese
- cultural-heritage
size_categories:
- 1K<n<10K
task_categories:
- text-to-image
---

# Axom AI Vision: Garima Master Dataset (অসম এআই গৰিমা ডাটাসেট)
### 1,478 Audited High-Resolution Assam Image-Caption Pairs (+ 130 Regularization Pairs = 1,608 Total)

This dataset powers **Axom AI Garima (`axom-ai/axomai-visual-garima`)**.

## Specifications
- **Clean Assam Training Pairs (`data/`):** **1,478** audited, deduplicated pairs across **65 distinct triggers** (7 Cultural Pillars + 8 High-Realism 1024px+ Documentary Categories; 174 duplicates/blur/HDR/sepia scans quarantined).
- **Class-Preservation Regularization (`regularization/`):** **130** generic global portrait, architecture, river, wildlife, cuisine, and city pairs (`metadata.csv` + `.txt`).
- **Total Corpus:** **1,608** multi-aspect 1024px sRGB PNG image-caption pairs.
- **Resolution Buckets:** `1024x1024`, `896x1152`, `1152x896`, `832x1216`, `1216x832`.
- **Quality Filters:** Strict 1024px+ realism pass, MD5 + perceptual dHash deduplication, sharpness threshold, and heavy HDR / vintage sepia filtering.
- **Licensing:** Verified CC0 / CC-BY / CC-BY-SA / Apache-2.0 open archives (Hugging Face & Wikimedia Commons).
