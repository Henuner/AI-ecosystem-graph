---
license: cc-by-4.0
task_categories:
- automatic-speech-recognition
- text-to-speech
language:
- ru
pretty_name: Russian LibriSpeech (RuLS)
dataset_info:
  features:
  - name: audio
    dtype: audio
  - name: duration
    dtype: float64
  - name: text
    dtype: string
  - name: text_no_preprocessing
    dtype: string
  - name: score
    dtype: float64
  - name: audio_filepath
    dtype: string
  splits:
  - name: test
    num_bytes: 306938686.0
    num_examples: 1352
  - name: validation
    num_bytes: 322143881.0
    num_examples: 1400
  - name: train
    num_bytes: 11695625633.712
    num_examples: 54472
  download_size: 11153661074
  dataset_size: 12324708200.712
configs:
- config_name: default
  data_files:
  - split: test
    path: data/test-*
  - split: validation
    path: data/validation-*
  - split: train
    path: data/train-*
---
# Russian LibriSpeech (RuLS)

Identifier: [SLR96](https://openslr.org/96/) from openslr.org

Summary: This dataset is based on LibriVox audiobooks

Category: Speech

License: The dataset is Public Domain in the USA.

About this resource:

Russian LibriSpeech (RuLS) dataset is based on LibriVox's public domain audio books (see BOOKS.TXT for the list of included books) and contains about 98 hours of audio data.
