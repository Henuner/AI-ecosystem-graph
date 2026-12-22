---
annotations_creators:
  - machine-generated
task_categories:
  - automatic-speech-recognition
  - text-to-speech
language:
  - en
  - bg
  - hr
  - cs
  - da
  - nl
  - et
  - fi
  - fr
  - de
  - el
  - hu
  - ga
  - it
  - lv
  - lt
  - mt
  - pl
  - pt
  - ro
  - sk
  - sl
  - es
  - sv
language_creators:
  - found
multilinguality:
  - multilingual
pretty_name: MOSEL
license: cc-by-4.0
tags:
  - speech
  - speech-to-text
  - open-source
  - whisper
  - text
  - audio
configs:
  - config_name: bg
    data_files:
      - split: train_voxpopuli
        path: bg/voxpopuli*
      - split: train_youtubecommons
        path: bg/ytc*
  - config_name: cs
    data_files:
      - split: train_voxpopuli
        path: cs/voxpopuli*
      - split: train_youtubecommons
        path: cs/ytc*
  - config_name: da
    data_files:
      - split: train_voxpopuli
        path: da/voxpopuli*
      - split: train_youtubecommons
        path: da/ytc*
  - config_name: de
    data_files:
      - split: train_voxpopuli
        path: de/voxpopuli*
      - split: train_youtubecommons
        path: de/ytc*
  - config_name: el
    data_files:
      - split: train_voxpopuli
        path: el/voxpopuli*
      - split: train_youtubecommons
        path: el/ytc*
  - config_name: en
    data_files:
      - split: train_voxpopuli
        path: en/voxpopuli*
      - split: train_librilight
        path: en/librilight*
      - split: train_youtubecommons
        path: en/ytc*
  - config_name: es
    data_files:
      - split: train_voxpopuli
        path: es/voxpopuli*
      - split: train_youtubecommons
        path: es/ytc*
  - config_name: et
    data_files:
      - split: train_voxpopuli
        path: et/voxpopuli*
      - split: train_youtubecommons
        path: et/ytc*
  - config_name: fi
    data_files:
      - split: train_voxpopuli
        path: fi/voxpopuli*
      - split: train_youtubecommons
        path: fi/ytc*
  - config_name: fr
    data_files:
      - split: train_voxpopuli
        path: fr/voxpopuli*
      - split: train_youtubecommons
        path: fr/ytc*
  - config_name: hr
    data_files:
      - split: train_voxpopuli
        path: hr/voxpopuli*
      - split: train_youtubecommons
        path: hr/ytc*
  - config_name: hu
    data_files:
      - split: train_voxpopuli
        path: hu/voxpopuli*
      - split: train_youtubecommons
        path: hu/ytc*
  - config_name: it
    data_files:
      - split: train_voxpopuli
        path: it/voxpopuli*
      - split: train_youtubecommons
        path: it/ytc*
  - config_name: lt
    data_files:
      - split: train_voxpopuli
        path: lt/voxpopuli*
      - split: train_youtubecommons
        path: lt/ytc*
  - config_name: lv
    data_files:
      - split: train_voxpopuli
        path: lv/voxpopuli*
      - split: train_youtubecommons
        path: lv/ytc*
  - config_name: mt
    data_files:
      - split: train_voxpopuli
        path: mt/voxpopuli*
      - split: train_youtubecommons
        path: mt/ytc*
  - config_name: nl
    data_files:
      - split: train_voxpopuli
        path: nl/voxpopuli*
      - split: train_youtubecommons
        path: nl/ytc*
  - config_name: pl
    data_files:
      - split: train_voxpopuli
        path: pl/voxpopuli*
      - split: train_youtubecommons
        path: pl/ytc*
  - config_name: pt
    data_files:
      - split: train_voxpopuli
        path: pt/voxpopuli*  
      - split: train_youtubecommons
        path: pt/ytc*
  - config_name: ro
    data_files:
      - split: train_voxpopuli
        path: ro/voxpopuli*
      - split: train_youtubecommons
        path: ro/ytc*
  - config_name: sk
    data_files:
      - split: train_voxpopuli
        path: sk/voxpopuli*
      - split: train_youtubecommons
        path: sk/ytc*
  - config_name: sl
    data_files:
      - split: train_voxpopuli
        path: sl/voxpopuli*
      - split: train_youtubecommons
        path: sl/ytc*
  - config_name: sv
    data_files:
      - split: train_voxpopuli
        path: sv/voxpopuli*
      - split: train_youtubecommons
        path: sv/ytc*
---

<img src="./mosel-logo-transparent.png" align="center" width="100%">

### Dataset Description, Collection, and Source

The MOSEL corpus is a multilingual dataset collection including up to 950K hours of open-source speech recordings covering the 24 official languages of the European Union. We collect data by surveying labeled and unlabeled speech corpora under open-source compliant licenses.
In particular, MOSEL includes the automatic transcripts of 441k hours of unlabeled speech from VoxPopuli and LibriLight. The data is transcribed using [Whisper large v3](https://huggingface.co/openai/whisper-large-v3).
Whisper is released under the OS Apache 2.0 License which allows releasing the generated content under any license. Since LibriLight, differently from VoxPopuli, contains segments longer than Whisper's maximum duration limit of 30sec, we split them into chunks of up to 30sec.

- **Curated by:** Marco Gaido, Sara Papi, Luisa Bentivogli, Alessio Brutti, Mauro Cettolo, Roberto Gretter, Marco Matassoni, Mohamed Nabih, and Matteo Negri
- **Funded by:** FAIR, Meetween, and CINECA
- **Shared by:** Fondazione Bruno Kessler

### License
- CC-BY-4.0

### Dataset Sources

- **Collection Repository:** [MOSEL](https://github.com/hlt-mt/mosel)
- **Paper:** [MOSEL: 950,000 Hours of Speech Data for Open-Source Speech Foundation Model Training on EU Languages](http://arxiv.org/abs/2410.01036)

## Dataset Structure

### Data Config
The dataset is split into folders corresponding to the languages using the [2-letters ISO codes](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes), one for each language. Within each folder, a split for each psuedo-labeled dataset is provided. 

### Data Field
`id`: alphanumeric identifier for the segment

`language`: extended language (e.g., "english")

`text`: the content of the psuedo label

`hall_repeated_ngrams`: True/False - indicates the repetition of an *n*-gram in `text` for a minimum number of times; for *n* in 1 to 2, the threshold is 4, for *n* in 3 to 5, it is 3 

`hall_long_word`: True/False - indicates the presence of a word of at least 40 characters in `text`

`hall_frequent_single_word`: True/False - indicates that `text` consists of only one word which is the most frequent inside the whole text

## Dataset Statistics (in hours)

The following statistics refer to the whole MOSEL dataset:

| Language (LangID) | Labeled | Unlabeled | Total |
|--------|--------|--------|-------|
| Bulgarian (bg)     | 111    | 17609  | 17720 |
| Croatian (hr)     | 55     | 8106   | 8161  |
| Czech (cs)     | 591    | 18705  | 19296 |
| Danish (da)     | 20     | 13600  | 13620 |
| Dutch (nl)     | 3395   | 19014  | 22409 |
| English (en)     | 437239 | 84704  | 521943|
| Estonian (et)     | 60     | 10604  | 10664 |
| Finnish (fi)     | 64     | 14200  | 14264 |
| French (fr)     | 26984  | 22896  | 49880 |
| German (de)     | 9236   | 23228  | 32464 |
| Greek (el)     | 35     | 17703  | 17738 |
| Hungarian (hu)     | 189    | 17701  | 17890 |
| Irish (ga)     | 17     | 0      | 17    |
| Italian (it)     | 3756   | 21933  | 25689 |
| Latvian (lv)     | 173    | 13100  | 13273 |
| Lithuanian (lt)     | 36     | 14400  | 14436 |
| Maltese (mt)     | 19     | 9100   | 9119  |
| Polish (pl)     | 510    | 21207  | 21717 |
| Portuguese (pt)     | 5492   | 17526  | 23018 |
| Romanian (ro)     | 121    | 17906  | 18021 |
| Slovak (sk)     | 61     | 12100  | 12161 |
| Slovenian (sl)     | 32     | 11300  | 11332 |
| Spanish (es)     | 17471  | 21526  | 38997 |
| Swedish (sv)     | 58     | 16300  | 16358 |
| Total  | 505725 | 444467 | 950192|

However, in this repo, there are transcripts only for a subset of the MOSEL data,
corresponding to:

| Language (LangID) | Hours |
|--------|--------|
| Bulgarian (bg)     | 13892 |
| Croatian (hr)     | 5276  |
| Czech (cs)     | 14960 |
| Danish (da)     | 10087 |
| Dutch (nl)     | 12422 |
| English (en)     | 184092 |
| Estonian (et)     | 7974 |
| Finnish (fi)     | 10687 |
| French (fr)     | 20225 |
| German (de)     | 19464 |
| Greek (el)     | 10982 |
| Hungarian (hu)     | 11660 |
| Irish (ga)     | 0    |
| Italian (it)     | 16713 |
| Latvian (lv)     | 9311 |
| Lithuanian (lt)     | 10770 |
| Maltese (mt)     | 4010  |
| Polish (pl)     | 16502 |
| Portuguese (pt)     | 15434 |
| Romanian (ro)     | 12377 |
| Slovak (sk)     | 4458 |
| Slovenian (sl)     | 5851 |
| Spanish (es)     | 16970 |
| Swedish (sv)     | 9918 |
| Total  | 444035 |

## Dataset Creation
To reproduce the dataset creation, please refer to the [MOSEL README in the fbk-llm](https://github.com/hlt-mt/fbk-llm) repository.
The scripts used for hallucination detection are available in the `scripts` folder of this repository.

For version 2.0, the data has been curated with [NeMo-speech-data-processor](https://github.com/NVIDIA/NeMo-speech-data-processor).


## Changelog

### Version 2.0

 - Part of Voxpopuli transcripts have been updated (see column `text_version_changed`).
 - Added translation into English of non-English Voxpopuli transcripts without detected hallucinations.
   Translations automatically judged of low quality (<0.6 according to QE scoring with EuroLLM)
 - Added YouTube-Commons transcripts.


### Version 1.1
 - Adds missing Croatian data in Voxpopuli.

## Citation
Release 1.0:
```
@inproceedings{mosel,
  title = {{MOSEL: 950,000 Hours of Speech Data for Open-Source Speech Foundation Model Training on EU Languages}},
  author = {Marco Gaido and Sara Papi and Luisa Bentivogli and Alessio Brutti and Mauro Cettolo and Roberto Gretter and Marco Matassoni and Mohamed Nabih and Matteo Negri},
  booktitle = "Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing",
  month = nov,
  year = "2024",
  address = "Miami, United States",
  publisher = "Association for Computational Linguistics",
}
```

For changes in version 2.0:
```
@inproceedings{granary,
  title = {{Granary: Speech Recognition and Translation Dataset in 25 European Languages}},
  author = {{Nithin Rao} Koluguri and Monica Sekoyan and George Zelenfroynd and Sasha Meister and Shuoyang Ding and Sofia Kostandian and He Huang and Nikolay Karpov and Jagadeesh Balam and Vitaly Lavrukhin and Yifan Peng and Sara Papi and Marco Gaido and Alessio Brutti and Boris Ginsburg},
  booktitle = "Proc. of Interspeech 2025",
  month = aug,
  year = "2025",
  address = "Rotterdam, Netherlands",
}
```

## Dataset Card Contact
[@spapi](https://huggingface.co/spapi)