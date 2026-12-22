---
license: other
task_categories:
- image-to-text
tags:
- cc12m
- images
size_categories:
- 10K<n<100K
---

# cc12m-images-000

Subset of [CC12M](https://huggingface.co/datasets/pixparse/cc12m-wds) images re-hosted as
individual JPEG files for browser access.

- **Images in this repo:** 90,000
- **Image URL pattern:** `https://huggingface.co/datasets/Neomi26/cc12m-images-000/resolve/main/{folder}/{key}.jpg`
- **Manifest:** `manifest.parquet` — columns: `key`, `image_url`, `source_url`, `caption`,
  `width`, `height`, `original_width`, `original_height`, `shard`, `repo`, `path`

Part of `Neomi26/cc12m-images-*` series — 122 repos, from `cc12m-images-000` to `cc12m-images-121`.
Global index: [`Neomi26/cc12m-images-index`](https://huggingface.co/datasets/Neomi26/cc12m-images-index)

Original dataset: [pixparse/cc12m-wds](https://huggingface.co/datasets/pixparse/cc12m-wds)
