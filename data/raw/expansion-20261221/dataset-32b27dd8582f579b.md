---
dataset_info:
- config_name: auto-wiki-qa-nemotron
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 1196387647.0
    num_examples: 154956
  download_size: 727414127
  dataset_size: 1196387647.0
- config_name: jaquad
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 320156779.0
    num_examples: 31253
  download_size: 193751770
  dataset_size: 320156779.0
- config_name: jqara
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 145718289.0
    num_examples: 19515
  download_size: 88747775
  dataset_size: 145718289.0
- config_name: jsquad
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 522496746.0
    num_examples: 61659
  download_size: 314581564
  dataset_size: 522496746.0
- config_name: miracl
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 132222209.0
    num_examples: 25905
  download_size: 80131067
  dataset_size: 132222209.0
- config_name: mkqa
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 259757008.0
    num_examples: 30310
  download_size: 150994362
  dataset_size: 259757008.0
- config_name: mr-tydi
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 101172434.0
    num_examples: 18200
  download_size: 61159190
  dataset_size: 101172434.0
- config_name: nli
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 164069576.0
    num_examples: 222429
  download_size: 97112924
  dataset_size: 164069576.0
- config_name: quiz-no-mori
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 329043958.0
    num_examples: 37437
  download_size: 203047561
  dataset_size: 329043958.0
- config_name: quiz-works
  features:
  - name: id
    dtype: string
  - name: anc
    dtype: string
  - name: pos
    dtype: string
  - name: neg
    sequence: string
  splits:
  - name: train
    num_bytes: 248933514.0
    num_examples: 30631
  download_size: 152073490
  dataset_size: 248933514.0
configs:
- config_name: auto-wiki-qa-nemotron
  data_files:
  - split: train
    path: auto-wiki-qa-nemotron/train-*
- config_name: jaquad
  data_files:
  - split: train
    path: jaquad/train-*
- config_name: jqara
  data_files:
  - split: train
    path: jqara/train-*
- config_name: jsquad
  data_files:
  - split: train
    path: jsquad/train-*
- config_name: miracl
  data_files:
  - split: train
    path: miracl/train-*
- config_name: mkqa
  data_files:
  - split: train
    path: mkqa/train-*
- config_name: mr-tydi
  data_files:
  - split: train
    path: mr-tydi/train-*
- config_name: nli
  data_files:
  - split: train
    path: nli/train-*
- config_name: quiz-no-mori
  data_files:
  - split: train
    path: quiz-no-mori/train-*
- config_name: quiz-works
  data_files:
  - split: train
    path: quiz-works/train-*
---


## License Information

|Name|Type|License (根拠)|
|-|-|-|
|JaNLI|NLI|[CC-BY-SA-4.0](https://huggingface.co/datasets/hpprc/janli)|
|NU-SNLI|NLI|[CC-BY-SA-4.0](https://huggingface.co/datasets/cl-nagoya/nu-snli)|
|NU-MNLI|NLI|[CC-BY-SA-3.0, MIT, Others](https://huggingface.co/datasets/cl-nagoya/nu-mnli)|
|Mr. TyDi|Retrieval|[Apache 2.0](https://huggingface.co/datasets/castorini/mr-tydi)|
|MIRACL|Retrieval|[Apache 2.0](https://huggingface.co/datasets/miracl/miracl)|
|Auto Wiki QA Nemotron|QA & Retrieval|[CC-BY-SA-4.0](https://huggingface.co/datasets/hpprc/auto-wiki-qa-nemotron)|
|JSQuAD|QA & Retrieval|[CC-BY-SA-4.0](https://github.com/yahoojapan/JGLUE)|
|JQaRA (dev, unused)|QA|[CC-BY-SA-4.0](https://huggingface.co/datasets/hotchpotch/JQaRA#:~:text=%E3%81%B0%E5%B9%B8%E3%81%84%E3%81%A7%E3%81%99%E3%80%82-,%E3%83%A9%E3%82%A4%E3%82%BB%E3%83%B3%E3%82%B9,%E3%81%A7%E3%81%82%E3%82%8B%20CC%20BY%2DSA%204.0%20%E3%81%BE%E3%81%9F%E3%81%AF%20GFDL%E3%81%A8%E3%81%97%E3%81%BE%E3%81%99%E3%80%82,-%E8%AC%9D%E8%BE%9E)|
|JaQuAD|QA & Retrieval|[CC-BY-SA-3.0](https://huggingface.co/datasets/SkelterLabsInc/JaQuAD)|
|MKQA|QA|[CC-BY-3.0](https://huggingface.co/datasets/apple/mkqa)|
|Quiz Works|QA|[Free (二次利用自由)](https://quiz-works.com/about)|
|Quiz No Mori|QA|[Free (二次利用自由)](https://quiz-schedule.info/quiz_no_mori/quizforestsecond.html)|
