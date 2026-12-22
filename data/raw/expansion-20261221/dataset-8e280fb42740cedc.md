---
language:
- afr
- amh
- ara
- arz
- aze
- bel
- ben
- bul
- cat
- ces
- cym
- dan
- deu
- ell
- eng
- est
- eus
- fas
- fin
- fra
- gle
- glg
- guj
- hbs
- heb
- hin
- hrv
- hun
- hye
- ind
- isl
- ita
- jpn
- kan
- kat
- kaz
- khm
- kir
- kor
- lav
- lit
- ltz
- mal
- mar
- mkd
- mlt
- mon
- msa
- mya
- nep
- nld
- nor
- pan
- pol
- por
- ron
- rus
- sin
- slk
- slv
- spa
- sqi
- srp
- swe
- tam
- tel
- tgl
- tha
- tur
- ukr
- urd
- uzb
- vie
- yid
- zho
multilinguality:
- multilingual
task_categories:
- question-answering
config_names:
- afr
- amh
- ara
- arz
- aze
- bel
- ben
- bul
- cat
- ces
- cym
- dan
- deu
- ell
- eng
- est
- eus
- fas
- fin
- fra
- gle
- glg
- guj
- hbs
- heb
- hin
- hrv
- hun
- hye
- ind
- isl
- ita
- jpn
- kan
- kat
- kaz
- khm
- kir
- kor
- lav
- lit
- ltz
- mal
- mar
- mkd
- mlt
- mon
- msa
- mya
- nep
- nld
- nor
- pan
- pol
- por
- ron
- rus
- sin
- slk
- slv
- spa
- sqi
- srp
- swe
- tam
- tel
- tgl
- tha
- tur
- ukr
- urd
- uzb
- vie
- yid
- zho
tags:
- question-answering
license: cc-by-4.0
size_categories:
- 10M<n<100M
dataset_info:
- config_name: afr
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 1268326
    num_examples: 2565
- config_name: amh
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 1943034
    num_examples: 1571
- config_name: ara
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1631182348
    num_examples: 1159099
- config_name: arz
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 790003
    num_examples: 1067
- config_name: aze
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 13127319
    num_examples: 19738
- config_name: bel
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 3614979
    num_examples: 2146
- config_name: ben
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 86411255
    num_examples: 57943
- config_name: bul
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 308591900
    num_examples: 164015
- config_name: cat
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 45962799
    num_examples: 80189
- config_name: ces
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 353316236
    num_examples: 538343
- config_name: cym
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 994319
    num_examples: 1969
- config_name: dan
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 463981709
    num_examples: 768688
- config_name: deu
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 4225090961
    num_examples: 6653690
- config_name: ell
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 974897688
    num_examples: 494019
- config_name: eng
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 27501252118
    num_examples: 49275347
- config_name: est
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 40244321
    num_examples: 69643
- config_name: eus
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 2147305
    num_examples: 4148
- config_name: fas
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1487470661
    num_examples: 969748
- config_name: fin
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 388140313
    num_examples: 641009
- config_name: fra
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 3054368546
    num_examples: 4612398
- config_name: gle
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 3733793
    num_examples: 5659
- config_name: glg
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 2255654
    num_examples: 3418
- config_name: guj
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 13153446
    num_examples: 10797
- config_name: hbs
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 271652
    num_examples: 1080
- config_name: heb
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 501611343
    num_examples: 391084
- config_name: hin
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 643668108
    num_examples: 537488
- config_name: hrv
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 9401718
    num_examples: 17426
- config_name: hun
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 245937936
    num_examples: 363866
- config_name: hye
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 9834838
    num_examples: 6188
- config_name: ind
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 354898727
    num_examples: 652660
- config_name: isl
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 60303802
    num_examples: 91630
- config_name: ita
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1478634485
    num_examples: 2588024
- config_name: jpn
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 2833491877
    num_examples: 2512033
- config_name: kan
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 11211925
    num_examples: 7348
- config_name: kat
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 19979454
    num_examples: 14442
- config_name: kaz
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 21311822
    num_examples: 12510
- config_name: khm
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 14346463
    num_examples: 9831
- config_name: kir
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 2060181
    num_examples: 1201
- config_name: kor
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 637251566
    num_examples: 646996
- config_name: lav
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 52229869
    num_examples: 79443
- config_name: lit
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 75732368
    num_examples: 119192
- config_name: ltz
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 1338383
    num_examples: 2248
- config_name: mal
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 10000744
    num_examples: 6276
- config_name: mar
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 35725073
    num_examples: 30658
- config_name: mkd
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 12725055
    num_examples: 8467
- config_name: mlt
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 654051
    num_examples: 1040
- config_name: mon
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 4164087
    num_examples: 2670
- config_name: msa
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 11877638
    num_examples: 24448
- config_name: mya
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 3413120
    num_examples: 1545
- config_name: nep
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 3269207
    num_examples: 1610
- config_name: nld
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1631469573
    num_examples: 2651923
- config_name: nor
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 188019595
    num_examples: 316320
- config_name: pan
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 5465491
    num_examples: 3017
- config_name: pol
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1102362206
    num_examples: 1662457
- config_name: por
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1032295830
    num_examples: 1648309
- config_name: ron
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 334687976
    num_examples: 546709
- config_name: rus
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 5936192629
    num_examples: 3667473
- config_name: sin
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 1705426
    num_examples: 1266
- config_name: slk
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 116523310
    num_examples: 177748
- config_name: slv
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 32304657
    num_examples: 49867
- config_name: spa
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 3581507538
    num_examples: 5744678
- config_name: sqi
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 5297884
    num_examples: 7323
- config_name: srp
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 17646314
    num_examples: 15226
- config_name: swe
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 504018049
    num_examples: 832140
- config_name: tam
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 24798354
    num_examples: 19815
- config_name: tel
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 30040442
    num_examples: 23949
- config_name: tgl
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 12567333
    num_examples: 21467
- config_name: tha
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 690227786
    num_examples: 502215
- config_name: tur
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 884477758
    num_examples: 1449903
- config_name: ukr
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1231637206
    num_examples: 805505
- config_name: urd
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 10897170
    num_examples: 7159
- config_name: uzb
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1903376
    num_examples: 3413
- config_name: vie
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 983676933
    num_examples: 1173796
- config_name: yid
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  splits:
  - name: default
    num_bytes: 4784925
    num_examples: 2349
- config_name: zho
  features:
  - name: id
    dtype: string
  - name: origin
    dtype: string
  - name: url
    dtype: string
  - name: question
    dtype: string
  - name: answer
    dtype: string
  - name: topic
    dtype: string
  - name: question_type
    dtype: string
  splits:
  - name: default
    num_bytes: 1061015788
    num_examples: 1266966
configs:
- config_name: afr
  data_files:
  - split: default
    path: data/afr.jsonl
- config_name: amh
  data_files:
  - split: default
    path: data/amh.jsonl
- config_name: ara
  data_files:
  - split: default
    path: data/ara.jsonl
- config_name: arz
  data_files:
  - split: default
    path: data/arz.jsonl
- config_name: aze
  data_files:
  - split: default
    path: data/aze.jsonl
- config_name: bel
  data_files:
  - split: default
    path: data/bel.jsonl
- config_name: ben
  data_files:
  - split: default
    path: data/ben.jsonl
- config_name: bul
  data_files:
  - split: default
    path: data/bul.jsonl
- config_name: cat
  data_files:
  - split: default
    path: data/cat.jsonl
- config_name: ces
  data_files:
  - split: default
    path: data/ces.jsonl
- config_name: cym
  data_files:
  - split: default
    path: data/cym.jsonl
- config_name: dan
  data_files:
  - split: default
    path: data/dan.jsonl
- config_name: deu
  data_files:
  - split: default
    path: data/deu.jsonl
- config_name: ell
  data_files:
  - split: default
    path: data/ell.jsonl
- config_name: eng
  data_files:
  - split: default
    path: data/eng.jsonl
- config_name: est
  data_files:
  - split: default
    path: data/est.jsonl
- config_name: eus
  data_files:
  - split: default
    path: data/eus.jsonl
- config_name: fas
  data_files:
  - split: default
    path: data/fas.jsonl
- config_name: fin
  data_files:
  - split: default
    path: data/fin.jsonl
- config_name: fra
  data_files:
  - split: default
    path: data/fra.jsonl
- config_name: gle
  data_files:
  - split: default
    path: data/gle.jsonl
- config_name: glg
  data_files:
  - split: default
    path: data/glg.jsonl
- config_name: guj
  data_files:
  - split: default
    path: data/guj.jsonl
- config_name: hbs
  data_files:
  - split: default
    path: data/hbs.jsonl
- config_name: heb
  data_files:
  - split: default
    path: data/heb.jsonl
- config_name: hin
  data_files:
  - split: default
    path: data/hin.jsonl
- config_name: hrv
  data_files:
  - split: default
    path: data/hrv.jsonl
- config_name: hun
  data_files:
  - split: default
    path: data/hun.jsonl
- config_name: hye
  data_files:
  - split: default
    path: data/hye.jsonl
- config_name: ind
  data_files:
  - split: default
    path: data/ind.jsonl
- config_name: isl
  data_files:
  - split: default
    path: data/isl.jsonl
- config_name: ita
  data_files:
  - split: default
    path: data/ita.jsonl
- config_name: jpn
  data_files:
  - split: default
    path: data/jpn.jsonl
- config_name: kan
  data_files:
  - split: default
    path: data/kan.jsonl
- config_name: kat
  data_files:
  - split: default
    path: data/kat.jsonl
- config_name: kaz
  data_files:
  - split: default
    path: data/kaz.jsonl
- config_name: khm
  data_files:
  - split: default
    path: data/khm.jsonl
- config_name: kir
  data_files:
  - split: default
    path: data/kir.jsonl
- config_name: kor
  data_files:
  - split: default
    path: data/kor.jsonl
- config_name: lav
  data_files:
  - split: default
    path: data/lav.jsonl
- config_name: lit
  data_files:
  - split: default
    path: data/lit.jsonl
- config_name: ltz
  data_files:
  - split: default
    path: data/ltz.jsonl
- config_name: mal
  data_files:
  - split: default
    path: data/mal.jsonl
- config_name: mar
  data_files:
  - split: default
    path: data/mar.jsonl
- config_name: mkd
  data_files:
  - split: default
    path: data/mkd.jsonl
- config_name: mlt
  data_files:
  - split: default
    path: data/mlt.jsonl
- config_name: mon
  data_files:
  - split: default
    path: data/mon.jsonl
- config_name: msa
  data_files:
  - split: default
    path: data/msa.jsonl
- config_name: mya
  data_files:
  - split: default
    path: data/mya.jsonl
- config_name: nep
  data_files:
  - split: default
    path: data/nep.jsonl
- config_name: nld
  data_files:
  - split: default
    path: data/nld.jsonl
- config_name: nor
  data_files:
  - split: default
    path: data/nor.jsonl
- config_name: pan
  data_files:
  - split: default
    path: data/pan.jsonl
- config_name: pol
  data_files:
  - split: default
    path: data/pol.jsonl
- config_name: por
  data_files:
  - split: default
    path: data/por.jsonl
- config_name: ron
  data_files:
  - split: default
    path: data/ron.jsonl
- config_name: rus
  data_files:
  - split: default
    path: data/rus.jsonl
- config_name: sin
  data_files:
  - split: default
    path: data/sin.jsonl
- config_name: slk
  data_files:
  - split: default
    path: data/slk.jsonl
- config_name: slv
  data_files:
  - split: default
    path: data/slv.jsonl
- config_name: spa
  data_files:
  - split: default
    path: data/spa.jsonl
- config_name: sqi
  data_files:
  - split: default
    path: data/sqi.jsonl
- config_name: srp
  data_files:
  - split: default
    path: data/srp.jsonl
- config_name: swe
  data_files:
  - split: default
    path: data/swe.jsonl
- config_name: tam
  data_files:
  - split: default
    path: data/tam.jsonl
- config_name: tel
  data_files:
  - split: default
    path: data/tel.jsonl
- config_name: tgl
  data_files:
  - split: default
    path: data/tgl.jsonl
- config_name: tha
  data_files:
  - split: default
    path: data/tha.jsonl
- config_name: tur
  data_files:
  - split: default
    path: data/tur.jsonl
- config_name: ukr
  data_files:
  - split: default
    path: data/ukr.jsonl
- config_name: urd
  data_files:
  - split: default
    path: data/urd.jsonl
- config_name: uzb
  data_files:
  - split: default
    path: data/uzb.jsonl
- config_name: vie
  data_files:
  - split: default
    path: data/vie.jsonl
- config_name: yid
  data_files:
  - split: default
    path: data/yid.jsonl
- config_name: zho
  data_files:
  - split: default
    path: data/zho.jsonl
---
<h1 align="center">WebFAQ Q&A Dataset</h1>
<h4 align="center">
   <p>
       <a href=#overview>Overview</a> |
       <a href=#details>Details</a>  |
       <a href=#structure>Structure</a>  |
       <a href=#examples>Examples</a> |
       <a href=#considerations>Considerations</a> |
       <a href=#license>License</a> |
       <a href=#citation>Citation</a> |
       <a href=#contact>Contact</a> |
       <a href=#acknowledgement>Acknowledgement</a>
   <p>
</h4>

## Overview

The **WebFAQ Q&A Dataset** is a broad-coverage corpus of **96 million** natural question-answer (QA) pairs in **75 languages**, gathered from FAQ pages on the web. It leverages structured [schema.org FAQPage](https://schema.org/FAQPage) annotations, making it a unique resource for large-scale Question Answering research. Each entry includes a question, the corresponding answer, and additional metadata such as language, topic, and question type.

**Why is it useful?**  
- Designed for **multilingual open-domain Question Answering** research.  
- Offers substantial linguistic diversity (49% non-English samples).  
- Provides labeled metadata for deeper analyses (topic, question type).  

**Background**  
- Data was collected from the [Common Crawl](https://commoncrawl.org) dumps (Oct 2022 – Oct 2024) processed by [Web Data Commons](https://webdatacommons.org).  
- After parsing and cleaning, the final corpus contains QAs that are intended by website owners to be publicly accessible.

The WebFAQ collection further includes:
1. **Retrieval Datasets**  
   If you need a curated subset of WebFAQ for **training or benchmarking retrieval models**, check out the [WebFAQ Retrieval Datasets](https://huggingface.co/datasets/PaDaS-Lab/webfaq-retrieval), which include official train/test splits in 49 languages.

2. **Bilingual Corpora**  
   WebFAQ also provides **QA-aligned bilingual datasets** (bitexts) created via state-of-the-art cross-lingual sentence embedding and automated translation evaluation. These can be used for **machine translation, bitext mining**, or **cross-lingual IR** experiments. Please check out the check out the [WebFAQ Bilingual Datasets](https://huggingface.co/datasets/PaDaS-Lab/webfaq-bitexts) for more information.

## Details

### Languages

75 languages with ≥1,000 samples each, including low-resource languages. 49 of these languages appear in ≥100 distinct websites, ensuring variety in topics and writing style.  

| Language       | %    | Language       | %    |
|----------------|------|----------------|------|
| eng (English)  | 51.2 | ita (Italian)  | 2.7  |
| deu (German)   | 6.9  | jpn (Japanese) | 2.6  |
| spa (Spanish)  | 6.0  | pol (Polish)   | 1.7  |
| fra (French)   | 4.8  | por (Portuguese) | 1.7 |
| rus (Russian)  | 3.8  | tur (Turkish)  | 1.5  |
| nld (Dutch)    | 2.8  | Other          | 13.0 |

> **Note**: Languages are specified through their corresponding ISO 639-3 code (e.g., "eng", "deu", "fra").

### Topics

|                  | Topic                                                | %    |
|------------------|------------------------------------------------------|------|
| ✈️               | Traveling and Hospitality                            | 34.1 |
| 🛒               | Products and Commercial Services                     | 19.8 |
| ❤️               | Healthcare Services, Wellness, and Lifestyle         | 13.0 |
| 🎵               | Entertainment, Recreation, and Leisure               | 9.7  |
| 🎓               | Employment, Education, and Training                  | 9.5  |
| 🏦               | Banking, Financial Services, and Insurance           | 6.0  |
| ⚖️               | Legal Services, Regulations, and Government          | 4.0  |
| ℹ️               | General Information and Other                        | 3.9  |

### Question Types

| Question Type                | %    |
|------------------------------|------|
| What                         | 24.3 |
| How                          | 17.1 |
| Is, are, do, does            | 16.7 |
| Which                        | 11.4 |
| Can, will, may, shall        | 7.3  |
| [No Question Word]           | 6.5  |
| When                         | 6.0  |
| Where                        | 5.5  |
| Why                          | 3.0  |
| Who                          | 2.0  |

## Structure

The raw Q&A dataset is offered in 75 language-specific subsets with one default split. Within these subsets, each row represents a single QA pair. The primary fields include:

- **`id`**: Unique identifier for each sample.  
- **`origin`**: Specifies the FAQ's website through scheme, host, and optionally, port.  
- **`url`**: URL of the webpage where the QA pair was extracted.  
- **`question`**: Natural-language question.  
- **`answer`**: Corresponding answer text.  
- *Optionally:* **`topic`**: One of eight broad categories (e.g., “Traveling and Hospitality”).  
- *Optionally:* **`question_type`**: (What, Who, How, Why, When, Where, etc.).

> **Note**: The Q&A dataset does not include an official train/validation/test split. If you require such splits (e.g., for training models), you can create them programmatically or consider using the separate [WebFAQ retrieval dataset splits](#overview). Furthermore, the language is not given as a field in the dataset, as it is specified through the selected subset. The topic and question type are optional fields that are only present in the 49 language subsets with ≥100 websites.

## Examples

Below is a sample record in JSON-like format:

```json
{
  "id": "256a247bc6fa1f366512affe9327cc85",
  "origin": "http://0.suzhoulvsen.com",
  "url": "http://0.suzhoulvsen.com/pimcore",
  "question": "What is Pimcore Development?",
  "answer": "Skynet Technologies uses Pimcore as a data experience management platform to create websites, custom applications, PIM solutions, DAM solutions, ecommerce websites, and more.",
  "topic": "Employment, Education and Training",
  "question_type": "What"
}
```

Below is an example in Python using the 🤗 [Datasets library](https://github.com/huggingface/datasets):

```python
from datasets import load_dataset

dataset = load_dataset("PaDaS-Lab/webfaq", "eng")["default"]

print(dataset[0])
# Example output:
# {
#   'id': '256a247bc6fa1f366512affe9327cc85',
#   'origin': 'http://0.suzhoulvsen.com',
#   'url': 'http://0.suzhoulvsen.com/pimcore',
#   'question': 'What is Pimcore Development?',
#   'answer': 'Skynet Technologies uses Pimcore as a data experience management platform to create websites, custom applications, PIM solutions, DAM solutions, ecommerce websites, and more.',
#   'topic': 'Employment, Education and Training',
#   'question_type': 'What'
# }
```

## Considerations

Please note the following considerations when using the collected QAs:

- *[Q&A Dataset]* **Risk of Duplicate or Near-Duplicate Content**: The raw Q&A dataset is large and includes minor paraphrases.  
- *[Retrieval Dataset]* **Sparse Relevance**: As raw FAQ data, each question typically has one “best” (on-page) answer. Additional valid answers may exist on other websites but are not labeled as relevant.  
- **Language Detection Limitations**: Some QA pairs mix languages, or contain brand names, which can confuse automatic language classification.  
- **No Guarantee of Factual Accuracy**: Answers reflect the content of the source websites. They may include outdated, biased, or incorrect information.  
- **Copyright and Privacy**: Please ensure compliance with any applicable laws and the source website’s terms.

## License

The **Collection of WebFAQ Datasets** is shared under [**Creative Commons Attribution 4.0 (CC BY 4.0)**](https://creativecommons.org/licenses/by/4.0/) license.

> **Note**: The dataset is derived from public webpages in Common Crawl snapshots (2022–2024) and intended for **research purposes**. Each FAQ’s text is published by the original website under their terms. Downstream users should verify any usage constraints from the **original websites** as well as [Common Crawl’s Terms of Use](https://commoncrawl.org/terms-of-use/).

## Citation

If you use this dataset in your research, please consider citing the associated paper:

```bibtex
@misc{dinzinger2025webfaq,
    title={WebFAQ: A Multilingual Collection of Natural Q&amp;A Datasets for Dense Retrieval},
    author={Michael Dinzinger and Laura Caspari and Kanishka Ghosh Dastidar and Jelena Mitrović and Michael Granitzer},
    year={2025},
    eprint={2502.20936},
    archivePrefix={arXiv},
    primaryClass={cs.CL}
}
```

## Contact

For inquiries and feedback, please feel free to contact us via E-Mail ([michael.dinzinger@uni-passau.de](mailto:michael.dinzinger@uni-passau.de)) or start a discussion on HuggingFace or GitHub.

## Acknowledgement

We thank the Common Crawl and Web Data Commons teams for providing the underlying data, and all contributors who helped shape the WebFAQ project.

### Thank you

We hope the **Collection of WebFAQ Datasets** serves as a valuable resource for your research. Please consider citing it in any publications or projects that use it. If you encounter issues or want to contribute improvements, feel free to get in touch with us on HuggingFace or GitHub.

Happy researching!