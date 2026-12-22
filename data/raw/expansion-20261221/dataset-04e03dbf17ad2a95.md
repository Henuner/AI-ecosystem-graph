---
pretty_name: AnimalCLEF26 Kaggle Competition Dataset
license: other
task_categories:
- image-classification
tags:
- animal-re-identification
configs:
- config_name: default
  default: true
  data_files:
  - split: train
    path: data/train.zip
  - split: test
    path: data/test.zip
---

# AnimalCLEF26 Kaggle Competition Dataset

This is a HuggingFace mirror of the official [AnimalCLEF26 competition](https://www.kaggle.com/competitions/animal-clef-2026) dataset. Images have been repackaged into one zipfile per split, which include additional metadata that makes the dataset easier to use with HuggingFace. Otherwise, no files have been changed.

## Loading

```python
from datasets import load_dataset

dataset = load_dataset("BVRA/animal-clef-2026")

print(dataset["train"][0]["image"])
```

## Documentation

For documentation, see the [original Kaggle data](https://www.kaggle.com/competitions/animal-clef-2026/data).

## License

Review the [Kaggle competition rules](https://www.kaggle.com/competitions/animal-clef-2026/rules#7-competition-data) before using or redistributing this dataset.