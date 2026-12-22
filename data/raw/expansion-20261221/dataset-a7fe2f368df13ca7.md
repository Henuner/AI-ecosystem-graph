---
license: cdla-permissive-2.0
task_categories:
- visual-question-answering
- image-text-to-text
language:
- en
tags:
- docvqa
- ocr
- document-conversion
pretty_name: DoclingMatix
size_categories:
- 1M<n<10M
---
# DoclingMatix
DoclingMatix is a large-scale, multimodal dataset designed for training vision-language models in the domain of document intelligence. It was created specifically for training the SmolDocling model, an ultra-compact model for end-to-end document conversion.

The dataset is constructed by augmenting Hugging Face's [Docmatix](https://huggingface.co/datasets/HuggingFaceM4/Docmatix). Each sample in Docmatix, which consists of a document image and a few questions and answers about it, has been transformed. The text field is now prepended with an instructional prompt, guiding a model to convert the document image into our structured DocTag format. This "prompt-tuning" format makes DoclingMatix ideal for training instruction-following models on document-related tasks.

Document Conversion: The primary intended use is to train models that can take a document image as input and generate a structured text representation as output.

Document Visual Question Answering (VQA): The dataset can be adapted for VQA tasks by creating question-answer pairs based on the document's content and structure.
---

## Dataset Statistics

* **Total samples**: 1,270,911
  * **Training set**: 1,270,911

* **Modalities**: Images, Text

---

## Intended Use

* Training multimodal models for **document conversion** and **document visual question answering**.

---

## Citation

If you use DoclingMatix, please cite:

```bibtex
@article{nassar2025smoldocling,
  title={SmolDocling: An ultra-compact vision-language model for end-to-end multi-modal document conversion},
  author={Nassar, Ahmed and Marafioti, Andres and Omenetti, Matteo and Lysak, Maksym and Livathinos, Nikolaos and Auer, Christoph and Morin, Lucas and de Lima, Rafael Teixeira and Kim, Yusik and Gurbuz, A Said and others},
  journal={arXiv preprint arXiv:2503.11576},
  year={2025}
}
```