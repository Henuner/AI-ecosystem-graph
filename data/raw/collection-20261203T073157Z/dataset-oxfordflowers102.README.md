---
annotations_creators: []
language: en
license: other
size_categories:
- 1K<n<10K
task_categories:
- image-classification
- image-segmentation
task_ids: []
pretty_name: Oxford Flowers 102
tags:
- fiftyone
- image
- image-classification
- image-segmentation
dataset_summary: '



  ![image/png](dataset_preview.gif)



  This is a [FiftyOne](https://github.com/voxel51/fiftyone) dataset with 8189 samples.


  ## Installation


  If you haven''t already, install FiftyOne:


  ```bash

  pip install -U fiftyone

  ```


  ## Usage


  ```python

  import fiftyone as fo

  import fiftyone.utils.huggingface as fouh


  # Load the dataset

  # Note: other available arguments include ''max_samples'', etc

  dataset = fouh.load_from_hub("Voxel51/OxfordFlowers102")


  # Launch the App

  session = fo.launch_app(dataset)

  ```

  '
---

# Dataset Card for Oxford Flowers 102


![image/png](dataset_preview.gif)


This is a [FiftyOne](https://github.com/voxel51/fiftyone) dataset with 8189 samples.

## Installation

If you haven't already, install FiftyOne:

```bash
pip install -U fiftyone
```

## Usage

```python
import fiftyone as fo
import fiftyone.utils.huggingface as fouh

# Load the dataset
# Note: other available arguments include 'max_samples', etc
dataset = fouh.load_from_hub("Voxel51/OxfordFlowers102")

# Launch the App
session = fo.launch_app(dataset)
```


## Dataset Details

### Dataset Description

102 category dataset, consisting of 102 flower categories. The flowers chosen to be flower commonly occuring in the United Kingdom. Each class consists of between 40 and 258 images. The details of the categories and the number of images for each class can be found on this [category statistics page](https://www.robots.ox.ac.uk/~vgg/data/flowers/102/categories.html). The images have large scale, pose and light variations. In addition, there are categories that have large variations within the category and several very similar categories. 



- **Curated by:** Nilsback, M-E. and Zisserman, A.
- **Language(s) (NLP):** en
- **License:** other

### Dataset Sources

<!-- Provide the basic links for the dataset. -->

- **Homepage:** https://www.robots.ox.ac.uk/~vgg/data/flowers/102/
- **Paper:** https://www.robots.ox.ac.uk/~vgg/publications/2008/Nilsback08/
- **Demo:** https://try.fiftyone.ai/datasets/oxford-flowers-102/samples


## Citation

<!-- If there is a paper or blog post introducing the dataset, the APA and Bibtex information for that should go in this section. -->

**BibTeX:**

```bibtext
@InProceedings{Nilsback08,
  author       = "Maria-Elena Nilsback and Andrew Zisserman",
  title        = "Automated Flower Classification over a Large Number of Classes",
  booktitle    = "Indian Conference on Computer Vision, Graphics and Image Processing",
  month        = "Dec",
  year         = "2008",
}
```


## Dataset Card Authors

[Jacob Marks](https://huggingface.co/jamarks)
