---
dataset_info:
  features:
  - name: audio
    dtype: audio
  - name: source
    dtype: string
  - name: ai_generated
    dtype: bool
  splits:
  - name: train
    num_bytes: 73484419600.0
    num_examples: 20000
  download_size: 73382282093
  dataset_size: 73484419600.0
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

# AI/Human Music (Large variant)

A dataset that comprises of both AI-generated music and human-composed music. 

This is the "large" variant of the dataset, which is around 70GiB in size. It contains 10,000 audio files from human and 10,000 audio files from AI. The distribution is: $256$ are from SunoCaps, $4,872$ are from Udio, and $4,872$ are from MusicSet. 

Data sources for this dataset:

- https://huggingface.co/datasets/blanchon/udio_dataset
- https://huggingface.co/datasets/ManzhenWei/MusicSet
- https://www.kaggle.com/datasets/miguelcivit/sunocaps
- https://huggingface.co/datasets/benjamin-paine/free-music-archive-full