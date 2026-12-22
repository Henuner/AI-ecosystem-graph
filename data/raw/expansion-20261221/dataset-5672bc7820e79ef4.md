---
pretty_name: "T2I Model Comparison — 600 Prompts × 17 Models"
language:
  - en
task_categories:
  - text-to-image
tags:
  - image
  - text-to-image
  - image-generation
  - benchmark
  - model-comparison
size_categories:
  - 10K<n<100K
---

# T2I Model Comparison — 600 Prompts × 17 Models

**A large-scale open comparison of 17 text-to-image models across 600 identical prompts, with 10,200 generated images and an interactive explorer.**

🚀 **[Try the live comparison tool →](https://huggingface.co/spaces/kruatech/t2i-model-comparison-space)**
Pick a category and a prompt to see all 17 models render the exact same description — or drop any two side by side with full generation metadata.

_Actively maintained: recently expanded to 17 models and fully re-synced image resolution and metadata across the entire dataset._

## At a glance

- **600** unique prompts across **34** categories
- 17 text-to-image models evaluated on the same 600 prompts
- **10,200** generated images
- Full original generation metadata preserved for every image — prompt, negative prompt, seed, steps, guidance scale, resolution, and model ID
- Metadata mirrored in `index.json` for programmatic access
- Live interactive comparison tool — no setup required

## Why this comparison

Most model comparisons cherry-pick a handful of flattering examples. This one doesn't.

600 prompts spanning portraits, landscapes, architecture, art styles, text rendering, graphic design, anatomy, and more — each rendered by all 17 models using the exact same prompt text. No hand-picked winners, no marketing angle. Just the same input, side by side, so you can judge for your own use case.

## No ranking

This is not a leaderboard. There's no aggregate score, no "best model" declared.

Different models win at different things — one nails Cyrillic text, another handles complex anatomy, a third wins on stylization. The benchmark's job is to make those differences visible, not to pick a winner for you.

## Methodology

- Every model receives the exact same prompt text.
- The first generated image is retained for every model–prompt pair.
- No outputs are manually selected, replaced based on quality, or post-processed.
- Original generation metadata is preserved in the PNG metadata of every image.
- The same metadata is extracted into `index.json` for programmatic access.

## Models

| Model | Short name |
|-------|-----------|
| [black-forest-labs/FLUX.2-klein-9B](https://huggingface.co/black-forest-labs/FLUX.2-klein-9B) | FLUX.2-klein-9B |
| [diffusers/FLUX.2-dev-bnb-4bit](https://huggingface.co/diffusers/FLUX.2-dev-bnb-4bit) | FLUX.2-dev-bnb-4bit |
| [zai-org/GLM-Image](https://huggingface.co/zai-org/GLM-Image) | GLM-Image |
| [kandinskylab/Kandinsky-5.0-T2I-Lite-sft-Diffusers](https://huggingface.co/kandinskylab/Kandinsky-5.0-T2I-Lite-sft-Diffusers) | Kandinsky-5.0-T2I-Lite-sft-Diffusers |
| [meituan-longcat/LongCat-Image](https://huggingface.co/meituan-longcat/LongCat-Image) | LongCat-Image |
| [Qwen/Qwen-Image-2512](https://huggingface.co/Qwen/Qwen-Image-2512) | Qwen-Image-2512 |
| [Tongyi-MAI/Z-Image](https://huggingface.co/Tongyi-MAI/Z-Image) | Z-Image |
| [Tongyi-MAI/Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) | Z-Image-Turbo |
| [HiDream-ai/HiDream-O1-Image-Dev](https://huggingface.co/HiDream-ai/HiDream-O1-Image-Dev) | HiDream-O1-Image-Dev |
| [HiDream-ai/HiDream-O1-Image](https://huggingface.co/HiDream-ai/HiDream-O1-Image) | HiDream-O1-Image |
| [ideogram-ai/ideogram-4-fp8](https://huggingface.co/ideogram-ai/ideogram-4-fp8) | ideogram-4-fp8 |
| [Boogu/Boogu-Image-0.1-Base](https://huggingface.co/Boogu/Boogu-Image-0.1-Base) | Boogu-Image-0.1-Base |
| [Boogu/Boogu-Image-0.1-Turbo](https://huggingface.co/Boogu/Boogu-Image-0.1-Turbo) | Boogu-Image-0.1-Turbo |
| [krea/Krea-2-Raw](https://huggingface.co/krea/Krea-2-Raw) | Krea-2-Raw |
| [krea/Krea-2-Turbo](https://huggingface.co/krea/Krea-2-Turbo) | Krea-2-Turbo |
| [microsoft/Mage-Flow](https://huggingface.co/microsoft/Mage-Flow) | Mage-Flow |
| [microsoft/Mage-Flow-Turbo](https://huggingface.co/microsoft/Mage-Flow-Turbo) | Mage-Flow-Turbo |

## Categories (34 groups)

| Category | Prompts |
|----------|---------|
| Abstract | 16 |
| Animal | 28 |
| Architecture | 38 |
| Art ink drawing | 10 |
| Art oil painting | 10 |
| Art pencil drawing | 9 |
| Art watercolor | 9 |
| Cartoon | 26 |
| Cinematic portrait | 8 |
| Complex anatomy | 6 |
| Diverse portrait close-up | 25 |
| Diverse portrait environmental | 25 |
| Diverse portrait full body | 25 |
| Diverse portrait medium shot | 25 |
| Documentary portrait | 8 |
| Fantasy and sci-fi | 28 |
| Fashion | 14 |
| Food | 35 |
| Graphic design | 62 |
| Landscape fog | 9 |
| Landscape night | 9 |
| Landscape rain | 9 |
| Landscape sunrise | 9 |
| Landscape sunset | 9 |
| Low-key portrait | 3 |
| People interaction | 21 |
| Product object | 38 |
| Street portrait | 8 |
| Studio portrait | 8 |
| Text | 6 |
| Text Cyrillic | 29 |
| Text Latin | 13 |
| Text mixed language | 6 |
| Transport | 16 |

## Dataset structure

```
{group}/
  {prompt_name}/
    FLUX.2-klein-9B.png
    FLUX.2-dev-bnb-4bit.png
    GLM-Image.png
    ...
index.json
```

Each prompt directory contains exactly one PNG image from every included model. Original generation metadata is preserved in the PNG metadata of every image and mirrored in `index.json` for programmatic access.

## How to use

```python
import json

with open("index.json") as f:
    index = json.load(f)

for prompt_name, models in index["Diverse portrait close-up"].items():
    print(prompt_name)
    for model, data in models.items():
        print(f"  {model}: {data['file']}")
        print(f"  seed: {data['seed']}, steps: {data['steps']}")
```

## Notes

Some images may contain model-generated safety or moderation placeholders. These outputs are intentionally preserved as part of the model behavior documentation.

**ideogram-4-fp8** triggered its own content-safety filter on roughly **80%** of the prompts in this dataset. The returned moderation placeholders are preserved without replacement or filtering.

The **LongCat-Image** outputs were re-generated because the original batch used an incorrect resolution. The batch was replaced solely to correct this technical issue, not based on output quality.

## License

Images are AI-generated outputs. Prompts and index metadata are released under **CC BY 4.0** — free to use with attribution.

## Citation

```bibtex
@dataset{krutilin2026t2icomparison,
  author    = {Anton Krutilin},
  title     = {T2I Model Comparison: 600 Prompts × 17 Models},
  year      = {2026},
  publisher = {Hugging Face},
  url       = {https://huggingface.co/datasets/kruatech/t2i-model-comparison}
}
```

## Author

Anton Krutilin

📧 Email: a@krutilin.pro
<br>💬 Telegram: [@kruatech](https://t.me/kruatech)
<br>💬 Discord: kruatech
<br>🤗 Hugging Face: [kruatech](https://huggingface.co/kruatech)

