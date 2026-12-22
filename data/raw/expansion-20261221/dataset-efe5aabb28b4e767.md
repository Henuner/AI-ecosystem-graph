---
language:
- en
- fr
- es
- pt
- de
- ru
license: cc-by-4.0
task_categories:
- text-generation
pretty_name: Youtube Commons Corpus
tags:
- conversational
dataset_info:
  features:
  - name: video_id
    dtype: string
  - name: video_link
    dtype: string
  - name: title
    dtype: string
  - name: text
    dtype: string
  - name: channel
    dtype: string
  - name: channel_id
    dtype: string
  - name: date
    dtype: string
  - name: license
    dtype: string
  - name: original_language
    dtype: string
  - name: source_language
    dtype: string
  - name: transcription_language
    dtype: string
  - name: word_count
    dtype: int64
  - name: character_count
    dtype: int64
  splits:
  - name: train
    num_bytes: 3284822536
    num_examples: 250000
  download_size: 1830819739
  dataset_size: 3284822536
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

# 📺 YouTube-Commons 📺

**YouTube-Commons** is a collection of audio transcripts of 2,063,066 videos shared on YouTube under a CC-By license.

## Content
The collection comprises 22,709,724 original and automatically translated transcripts from 3,156,703 videos (721,136 individual channels).

In total, this represents nearly 45 billion words (44,811,518,375).

All the videos where shared on YouTube with a CC-BY license: the dataset provide all the necessary provenance information including the title, link, channel name and upload date.

The corpus is multilingual with a majority of English-speaking content (71%) for original languages. Automated translations are provided for nearly all the videos in English, French, Spanish, German, Russian, Italian and Dutch.

## Uses
The collection aims to expand the availability of conversational data for research in AI, computational social science and digital humanities. 

Most of the available resources under free licenses are written texts such as public domain works or open science articles. 

The text can be used for training model and republished with  for reproducibility purposes.

## License and ethics
All the transcripts are part of a video shared under a CC-By license. In accordance with the provision of the license, every YouTube channels is fully credited.

While content under a free license can be lawfully reproduced in any setting, there is currently a debate over the legitimacy and proper ethical use of free content for pre-training large language models.

In accordance with the philosophy of Creative Commons, we recommend that this set be preferably used for open research. Furthermore, the license requires that contribution of each individual author is properly credited. In a research context, the best way to achieve this aim would be to fully release the data sources used for training or, at the very least, provide an extensive open documentation.

## Future developments
The collection is far from covering the total amount of available YouTube videos under a Creative Commons license. We will continue to expand it significantly.

Other additional release will also focus on transcripts from other video sources not available on YouTube (especially from public service/university websites).


## Acknowledgements
The corpus was stored and processed with the generous support of Scaleway. It was built up with the support and concerted efforts of the state start-up LANGU:IA (start-up d’Etat), supported by the French Ministry of Culture and DINUM, as part of the prefiguration of the service offering of the Alliance for Language technologies EDIC (ALT-EDIC).

Pleias corpus collection projects have been also facilitated thanks to the open science LLM community support, insights and cooperation (Occiglot, Eleuther AI, Allen AI).

<div style="text-align: center;">
  <img src="https://github.com/mch-dd/datasetlogo/blob/main/scaleway.jpeg?raw=true" style="width: 33%; margin: 0 auto; display: inline-block;"/>
  <img src="https://github.com/mch-dd/datasetlogo/blob/main/ministere.png?raw=true" style="width: 33%; margin: 0 auto; display: inline-block;"/>
  <img src="https://github.com/mch-dd/datasetlogo/blob/main/occiglot.jpg?raw=true" style="width: 33%; margin: 0 auto; display: inline-block;"/>
</div>

