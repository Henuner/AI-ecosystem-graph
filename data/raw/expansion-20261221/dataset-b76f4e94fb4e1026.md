---
pretty_name: Annotations of English MLS
annotations_creators:
- expert-generated
language_creators:
- crowdsourced
- expert-generated
language:
- en
license:
- cc-by-4.0
multilinguality:
- multilingual
paperswithcode_id: multilingual-librispeech
size_categories:
- 100K<n<1M
source_datasets:
- original
task_categories:
- automatic-speech-recognition
- text-to-speech
- text-to-audio
dataset_info:
  features:
  - name: original_path
    dtype: string
  - name: begin_time
    dtype: float64
  - name: end_time
    dtype: float64
  - name: original_text
    dtype: string
  - name: audio_duration
    dtype: float64
  - name: speaker_id
    dtype: string
  - name: book_id
    dtype: string
  - name: snr
    dtype: float32
  - name: c50
    dtype: float32
  - name: speech_duration
    dtype: float64
  - name: speaking_rate
    dtype: string
  - name: phonemes
    dtype: string
  - name: stoi
    dtype: float64
  - name: si-sdr
    dtype: float64
  - name: pesq
    dtype: float64
  - name: text
    dtype: string
  - name: utterance_pitch_mean
    dtype: float64
  - name: utterance_pitch_std
    dtype: float64
  - name: gender
    dtype: string
  - name: pitch
    dtype: string
  - name: noise
    dtype: string
  - name: reverberation
    dtype: string
  - name: speech_monotony
    dtype: string
  - name: sdr_noise
    dtype: string
  - name: pesq_speech_quality
    dtype: string
  - name: text_description
    dtype: string
  splits:
  - name: dev
    num_bytes: 4775237
    num_examples: 3807
  - name: test
    num_bytes: 4733364
    num_examples: 3769
  - name: train
    num_bytes: 13483840182
    num_examples: 10808037
  download_size: 6021511626
  dataset_size: 13493348783
configs:
- config_name: default
  data_files:
  - split: dev
    path: data/dev-*
  - split: test
    path: data/test-*
  - split: train
    path: data/train-*
---

# Dataset Card for Annotations of English MLS


This dataset consists in **annotations of the [English subset of the Multilingual LibriSpeech (MLS) dataset](https://huggingface.co/datasets/parler-tts/mls_eng)**. 

MLS dataset is a large multilingual corpus suitable for speech research. The dataset is derived from read audiobooks from LibriVox and consists of 
8 languages - English, German, Dutch, Spanish, French, Italian, Portuguese, Polish. It includes about 44.5K hours of English and a total of about 6K hours for other languages.

This dataset includes an annotation of English MLS. Refers to this [dataset card](https://huggingface.co/datasets/facebook/multilingual_librispeech) for the other languages. 

The `text_description` column provides natural language annotations on the characteristics of speakers and utterances, that have been generated using [the Data-Speech repository](https://github.com/huggingface/dataspeech).

This dataset was used alongside its [original version](https://huggingface.co/datasets/parler-tts/mls_eng) and [LibriTTS-R](https://huggingface.co/datasets/blabble-io/libritts_r) to train Parler-TTS [Mini v1]((https://huggingface.co/parler-tts/parler-tts-mini-v1)) and [Large v1](https://huggingface.co/parler-tts/parler-tts-large-v1).
A training recipe is available in [the Parler-TTS library](https://github.com/huggingface/parler-tts).


### Motivation

This dataset is a reproduction of work from the paper [Natural language guidance of high-fidelity text-to-speech with synthetic annotations](https://www.text-description-to-speech.com) by Dan Lyth and Simon King, from Stability AI and Edinburgh University respectively. 
It was designed to train the Parler-TTS [Mini v1]((https://huggingface.co/parler-tts/parler-tts-mini-v1)) and [Large v1](https://huggingface.co/parler-tts/parler-tts-large-v1) models

Contrarily to other TTS models, Parler-TTS is a **fully open-source** release. All of the datasets, pre-processing, training code and weights are released publicly under permissive license, enabling the community to build on our work and develop their own powerful TTS models.
Parler-TTS was released alongside:
* [The Parler-TTS repository](https://github.com/huggingface/parler-tts) - you can train and fine-tuned your own version of the model.
* [The Data-Speech repository](https://github.com/huggingface/dataspeech) - a suite of utility scripts designed to annotate speech datasets.
* [The Parler-TTS organization](https://huggingface.co/parler-tts) - where you can find the annotated datasets as well as the future checkpoints.

## Usage

Here is an example on how to load the only the `train` split.

```py
from dataset import load_dataset

load_dataset("parler-tts/mls-eng-speaker-descriptions", split="train")
```

Streaming is also supported.

```py
from dataset import load_dataset

load_dataset("parler-tts/mls-eng-speaker-descriptions", streaming=True)
```

**Note:** This dataset doesn't actually keep track of the audio column of the original version. You can merge it back to the original dataset using [this script](https://github.com/huggingface/dataspeech/blob/main/scripts/merge_audio_to_metadata.py) from Parler-TTS or, even better, get inspiration from [the training script](https://github.com/huggingface/parler-tts/blob/main/training/run_parler_tts_training.py) of Parler-TTS, that efficiently process multiple annotated datasets.


### License

Public Domain, Creative Commons Attribution 4.0 International Public License ([CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/legalcode))

## Citation

```
@article{Pratap2020MLSAL,
  title={MLS: A Large-Scale Multilingual Dataset for Speech Research},
  author={Vineel Pratap and Qiantong Xu and Anuroop Sriram and Gabriel Synnaeve and Ronan Collobert},
  journal={ArXiv},
  year={2020},
  volume={abs/2012.03411}
}
```

```
@misc{lacombe-etal-2024-dataspeech,
  author = {Yoach Lacombe and Vaibhav Srivastav and Sanchit Gandhi},
  title = {Data-Speech},
  year = {2024},
  publisher = {GitHub},
  journal = {GitHub repository},
  howpublished = {\url{https://github.com/ylacombe/dataspeech}}
}
```

```
@misc{lyth2024natural,
      title={Natural language guidance of high-fidelity text-to-speech with synthetic annotations},
      author={Dan Lyth and Simon King},
      year={2024},
      eprint={2402.01912},
      archivePrefix={arXiv},
      primaryClass={cs.SD}
}
```