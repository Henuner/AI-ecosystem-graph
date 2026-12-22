---
license: mit
task_categories:
  - image-to-text
  - visual-question-answering
tags:
  - gaming
  - cs2
  - vlm
  - game-ai
size_categories:
  - 1K<n<10K
---

# Chimera CS2 Dataset

Labeled Counter-Strike 2 screenshots for vision-language model training.

Each sample has:
- A CS2 gameplay screenshot
- Ground truth JSON with `game_state`, `analysis`, and `advice`

## Structure

```
screenshots/    # PNG/JPG images
labels/         # Matching JSON files (same stem name)
manifest.jsonl  # Data provenance tracking
```

## Usage

```python
from datasets import load_dataset
ds = load_dataset("skkwowee/chimera-cs2")
```

## Stats

- **Labels:** 5309
- **Screenshots:** 4353

## Paper

*See, Then Think: Two-Phase VLM Training for Game Understanding*

## Code

[github.com/skkwowee/chimera](https://github.com/skkwowee/chimera)
