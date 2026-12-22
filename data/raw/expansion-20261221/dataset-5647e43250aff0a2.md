---
license: cdla-permissive-2.0
task_categories:
- image-text-to-text
tags:
- ocr
- math
pretty_name: SynthFormulaNet
size_categories:
- 1M<n<10M
---
# SynthFormulaNet

<div style="display: flex; justify-content: center; align-items: center;">
    <img src="https://cdn-uploads.huggingface.co/production/uploads/663e1254887b6f5645a0399f/CDdqkx3VNpNTC7naBhweh.png" alt="Formula Example" style="width: 1000px; height: auto; margin-right: 20px;">
</div>

**SynthFormulaNet** is a multimodal dataset designed for training the **SmolDocling** model. It contains over **6.4 million** pairs of synthetically rendered images depicting mathematical formulas and their corresponding LaTeX representations. The LaTeX data was collected from permissively licensed sources, and the images were generated using LaTeX at 120 DPI with diverse rendering styles, fonts, and layout configurations to maximize visual variability. This dataset also includes the [mathwriting](https://arxiv.org/pdf/2404.10690]) dataset rendered at 120DPI.

---

## Dataset Statistics

* **Total samples**: 6,452,704

  * **Training set**: 6,130,068
  * **Validation set**: 161,317
  * **Test set**: 161,319

* **Modalities**: Image, Text

* **Image Generation**: Synthetic (LaTeX)

---

## Data Format

Each dataset entry is structured as follows:

```json
{
  "images": [PIL Image],
  "texts": [
    {
      "assistant": "<loc_x0><loc_y0><loc_x1><loc_y1>FORMULA</formula>",
      "source": "SynthFormulaNet",
      "user": "<formula>"
    }
  ]
}
```

Each formula has been normalized so that each LaTeX symbol is separated by a space.<br>
Example: <br>
C _ { G } ( \Phi , \mathcal { E } ) \leq <br>

Note: Equation numbers (e.g., "(1)", "(2)", "(a)" etc.) that are visually rendered alongside certain formulas are not included in the ground-truth LaTeX representations.

---

## Intended Use

* Training multimodal models for **document understanding**, specifically:

  * Formula snippet extraction and transcription to Latex

---

## Citation

If you use SynthFormulaNet, please cite:

```bibtex
@article{nassar2025smoldocling,
  title={SmolDocling: An ultra-compact vision-language model for end-to-end multi-modal document conversion},
  author={Nassar, Ahmed and Marafioti, Andres and Omenetti, Matteo and Lysak, Maksym and Livathinos, Nikolaos and Auer, Christoph and Morin, Lucas and de Lima, Rafael Teixeira and Kim, Yusik and Gurbuz, A Said and others},
  journal={arXiv preprint arXiv:2503.11576},
  year={2025}
}
@article{gervais2024mathwriting,
  title={Mathwriting: A dataset for handwritten mathematical expression recognition},
  author={Gervais, Philippe and Fadeeva, Anastasiia and Maksai, Andrii},
  journal={arXiv preprint arXiv:2404.10690},
  year={2024}
}
```