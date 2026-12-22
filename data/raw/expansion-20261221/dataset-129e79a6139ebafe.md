---
language:
- en
license: cc-by-4.0
size_categories:
- 100M<n<1B
task_categories:
- image-to-text
- visual-question-answering
dataset_info:
- config_name: CC-MAIN-2013-20
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 19908676196
    num_examples: 3878063
  download_size: 9303464923
  dataset_size: 19908676196
- config_name: CC-MAIN-2013-48
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 15282078925
    num_examples: 3091537
  download_size: 6965036866
  dataset_size: 15282078925
- config_name: CC-MAIN-2014-10
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7227087609
    num_examples: 1390034
  download_size: 3259239561
  dataset_size: 7227087609
- config_name: CC-MAIN-2014-15
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 10106913108
    num_examples: 1968361
  download_size: 4567738362
  dataset_size: 10106913108
- config_name: CC-MAIN-2014-23
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7997621043
    num_examples: 1455331
  download_size: 3468852905
  dataset_size: 7997621043
- config_name: CC-MAIN-2014-35
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 6228103779
    num_examples: 1219200
  download_size: 2849584613
  dataset_size: 6228103779
- config_name: CC-MAIN-2014-41
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 8321822952
    num_examples: 1573955
  download_size: 3775989970
  dataset_size: 8321822952
- config_name: CC-MAIN-2014-42
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7732679416
    num_examples: 1511931
  download_size: 3505766162
  dataset_size: 7732679416
- config_name: CC-MAIN-2014-49
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 4473311810
    num_examples: 837735
  download_size: 1982728919
  dataset_size: 4473311810
- config_name: CC-MAIN-2014-52
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7292722888
    num_examples: 1304730
  download_size: 2957626766
  dataset_size: 7292722888
- config_name: CC-MAIN-2015-06
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 5775826679
    num_examples: 1061940
  download_size: 2462379667
  dataset_size: 5775826679
- config_name: CC-MAIN-2015-11
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 6263650452
    num_examples: 1129411
  download_size: 2528026633
  dataset_size: 6263650452
- config_name: CC-MAIN-2015-14
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 4524425019
    num_examples: 885221
  download_size: 1939222111
  dataset_size: 4524425019
- config_name: CC-MAIN-2015-18
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 6195227565
    num_examples: 1104115
  download_size: 2634204322
  dataset_size: 6195227565
- config_name: CC-MAIN-2015-22
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7008276790
    num_examples: 1290530
  download_size: 2913627974
  dataset_size: 7008276790
- config_name: CC-MAIN-2015-27
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 4320140953
    num_examples: 784496
  download_size: 1828575226
  dataset_size: 4320140953
- config_name: CC-MAIN-2015-32
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 4952806590
    num_examples: 875601
  download_size: 2065207099
  dataset_size: 4952806590
- config_name: CC-MAIN-2015-35
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 6053257306
    num_examples: 1086470
  download_size: 2632032769
  dataset_size: 6053257306
- config_name: CC-MAIN-2015-40
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 5206096790
    num_examples: 924036
  download_size: 2203603087
  dataset_size: 5206096790
- config_name: CC-MAIN-2015-48
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 8343050753
    num_examples: 1537468
  download_size: 3489600630
  dataset_size: 8343050753
- config_name: CC-MAIN-2016-07
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 9329220105
    num_examples: 1738650
  download_size: 4005599785
  dataset_size: 9329220105
- config_name: CC-MAIN-2016-18
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 3897220786
    num_examples: 747570
  download_size: 1675500816
  dataset_size: 3897220786
- config_name: CC-MAIN-2016-22
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 4623903344
    num_examples: 857060
  download_size: 2000624854
  dataset_size: 4623903344
- config_name: CC-MAIN-2016-26
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 3414418701
    num_examples: 627995
  download_size: 1403890884
  dataset_size: 3414418701
- config_name: CC-MAIN-2016-30
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 7244342539
    num_examples: 1183776
  download_size: 2913394840
  dataset_size: 7244342539
- config_name: CC-MAIN-2016-36
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 5402565529
    num_examples: 915878
  download_size: 2248454753
  dataset_size: 5402565529
- config_name: CC-MAIN-2016-40
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 5938544915
    num_examples: 1113534
  download_size: 2530904625
  dataset_size: 5938544915
- config_name: CC-MAIN-2016-44
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 15819536321
    num_examples: 3528637
  download_size: 6516546200
  dataset_size: 15819536321
- config_name: CC-MAIN-2016-50
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 10822695594
    num_examples: 2215939
  download_size: 4439728574
  dataset_size: 10822695594
- config_name: CC-MAIN-2017-04
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 11949732148
    num_examples: 2441316
  download_size: 5045763620
  dataset_size: 11949732148
- config_name: CC-MAIN-2017-09
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 12473370126
    num_examples: 2561539
  download_size: 5398993614
  dataset_size: 12473370126
- config_name: CC-MAIN-2017-13
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 12209904783
    num_examples: 2458486
  download_size: 5422393873
  dataset_size: 12209904783
- config_name: CC-MAIN-2017-17
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 13763109013
    num_examples: 2615558
  download_size: 6025106556
  dataset_size: 13763109013
- config_name: CC-MAIN-2017-22
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 14456991831
    num_examples: 2775332
  download_size: 6258001465
  dataset_size: 14456991831
- config_name: CC-MAIN-2017-26
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 15036103558
    num_examples: 2973499
  download_size: 6813218532
  dataset_size: 15036103558
- config_name: CC-MAIN-2017-30
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 18833639414
    num_examples: 3870197
  download_size: 8464443468
  dataset_size: 18833639414
- config_name: CC-MAIN-2017-34
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 25828116836
    num_examples: 4848154
  download_size: 11599137919
  dataset_size: 25828116836
- config_name: CC-MAIN-2017-39
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 29432150311
    num_examples: 4840435
  download_size: 13172655761
  dataset_size: 29432150311
- config_name: CC-MAIN-2017-43
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 32672966840
    num_examples: 5724493
  download_size: 15041820212
  dataset_size: 32672966840
- config_name: CC-MAIN-2017-47
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 34301891443
    num_examples: 5291581
  download_size: 15593452226
  dataset_size: 34301891443
- config_name: CC-MAIN-2017-51
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 30012533603
    num_examples: 5466672
  download_size: 14005518471
  dataset_size: 30012533603
- config_name: CC-MAIN-2018-05
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 47738703452
    num_examples: 8053879
  download_size: 22533983733
  dataset_size: 47738703452
- config_name: CC-MAIN-2018-09
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 45503126107
    num_examples: 8045410
  download_size: 21900491411
  dataset_size: 45503126107
- config_name: CC-MAIN-2018-13
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 43904789090
    num_examples: 7980931
  download_size: 21178075620
  dataset_size: 43904789090
- config_name: CC-MAIN-2018-17
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 44481167440
    num_examples: 8699878
  download_size: 21623780968
  dataset_size: 44481167440
- config_name: CC-MAIN-2018-22
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 64369136465
    num_examples: 13332059
  download_size: 32293951649
  dataset_size: 64369136465
- config_name: CC-MAIN-2018-26
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 81232597180
    num_examples: 16249638
  download_size: 41007491366
  dataset_size: 81232597180
- config_name: CC-MAIN-2018-30
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 151537007358
    num_examples: 32535697
  download_size: 77517210537
  dataset_size: 151537007358
- config_name: CC-MAIN-2018-34
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 39026071869
    num_examples: 6347230
  download_size: 19285382621
  dataset_size: 39026071869
- config_name: CC-MAIN-2018-39
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 35948493161
    num_examples: 6372711
  download_size: 17597722170
  dataset_size: 35948493161
- config_name: CC-MAIN-2018-43
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 50928918805
    num_examples: 8758225
  download_size: 25291022646
  dataset_size: 50928918805
- config_name: CC-MAIN-2018-47
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 43961213014
    num_examples: 7270815
  download_size: 22024998684
  dataset_size: 43961213014
- config_name: CC-MAIN-2018-51
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 58902353921
    num_examples: 10215384
  download_size: 29497256483
  dataset_size: 58902353921
- config_name: CC-MAIN-2019-04
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 54814836003
    num_examples: 9930553
  download_size: 27458854931
  dataset_size: 54814836003
- config_name: CC-MAIN-2019-09
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 54426174385
    num_examples: 8897510
  download_size: 28125345656
  dataset_size: 54426174385
- config_name: CC-MAIN-2019-13
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 48712051219
    num_examples: 7803004
  download_size: 25156014252
  dataset_size: 48712051219
- config_name: CC-MAIN-2019-18
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 48203751852
    num_examples: 7532171
  download_size: 24844412087
  dataset_size: 48203751852
- config_name: CC-MAIN-2019-22
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 51674379059
    num_examples: 8339842
  download_size: 26257475492
  dataset_size: 51674379059
- config_name: CC-MAIN-2019-26
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 43336967638
    num_examples: 7320268
  download_size: 21900316910
  dataset_size: 43336967638
- config_name: CC-MAIN-2019-30
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 46313133200
    num_examples: 7682281
  download_size: 23262218065
  dataset_size: 46313133200
- config_name: CC-MAIN-2019-35
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 49570657315
    num_examples: 8098108
  download_size: 24938729240
  dataset_size: 49570657315
- config_name: CC-MAIN-2019-39
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 43538081906
    num_examples: 7102645
  download_size: 21728983014
  dataset_size: 43538081906
- config_name: CC-MAIN-2019-43
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 52817470138
    num_examples: 8567061
  download_size: 26105523209
  dataset_size: 52817470138
- config_name: CC-MAIN-2019-47
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 42252827792
    num_examples: 6775943
  download_size: 21228532199
  dataset_size: 42252827792
- config_name: CC-MAIN-2019-51
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 38926356094
    num_examples: 6415558
  download_size: 19510339598
  dataset_size: 38926356094
- config_name: CC-MAIN-2020-05
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 48189844491
    num_examples: 7921372
  download_size: 24235687030
  dataset_size: 48189844491
- config_name: CC-MAIN-2020-10
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 48904133840
    num_examples: 8211791
  download_size: 24576159189
  dataset_size: 48904133840
- config_name: CC-MAIN-2020-16
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 51243682770
    num_examples: 8578633
  download_size: 25485035979
  dataset_size: 51243682770
- config_name: CC-MAIN-2020-24
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 59424939072
    num_examples: 10438139
  download_size: 29827361603
  dataset_size: 59424939072
- config_name: CC-MAIN-2020-29
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 66229730938
    num_examples: 11475631
  download_size: 33030161773
  dataset_size: 66229730938
- config_name: CC-MAIN-2020-34
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 54287690582
    num_examples: 9495610
  download_size: 27018821467
  dataset_size: 54287690582
- config_name: CC-MAIN-2020-40
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 71587907978
    num_examples: 12058149
  download_size: 35795677487
  dataset_size: 71587907978
- config_name: CC-MAIN-2020-45
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 59172857400
    num_examples: 9694734
  download_size: 29495814784
  dataset_size: 59172857400
- config_name: CC-MAIN-2020-50
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 58557861606
    num_examples: 9539918
  download_size: 29083801775
  dataset_size: 58557861606
- config_name: CC-MAIN-2021-04
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 74507336015
    num_examples: 12273028
  download_size: 36874887518
  dataset_size: 74507336015
- config_name: CC-MAIN-2021-10
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 60802783945
    num_examples: 10176190
  download_size: 30326513365
  dataset_size: 60802783945
- config_name: CC-MAIN-2021-17
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 75061494488
    num_examples: 12343366
  download_size: 37345114890
  dataset_size: 75061494488
- config_name: CC-MAIN-2021-21
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 70036417178
    num_examples: 11584034
  download_size: 34806730527
  dataset_size: 70036417178
- config_name: CC-MAIN-2021-25
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 73653674063
    num_examples: 12065281
  download_size: 36581310312
  dataset_size: 73653674063
- config_name: CC-MAIN-2021-31
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 79535885182
    num_examples: 13383552
  download_size: 39702500971
  dataset_size: 79535885182
- config_name: CC-MAIN-2021-39
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 90302065651
    num_examples: 14794773
  download_size: 45211764750
  dataset_size: 90302065651
- config_name: CC-MAIN-2021-43
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 108356023335
    num_examples: 17698206
  download_size: 54292215300
  dataset_size: 108356023335
- config_name: CC-MAIN-2021-49
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 95867022229
    num_examples: 15643875
  download_size: 47902433321
  dataset_size: 95867022229
- config_name: CC-MAIN-2022-05
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 97602903488
    num_examples: 15772898
  download_size: 48711364812
  dataset_size: 97602903488
- config_name: CC-MAIN-2022-21
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 127495492928
    num_examples: 21745889
  download_size: 63379692210
  dataset_size: 127495492928
- config_name: CC-MAIN-2022-27
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 128061655541
    num_examples: 21580054
  download_size: 63763936007
  dataset_size: 128061655541
- config_name: CC-MAIN-2022-33
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 126436062118
    num_examples: 21495687
  download_size: 63067252044
  dataset_size: 126436062118
- config_name: CC-MAIN-2022-40
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 123806739937
    num_examples: 20206120
  download_size: 61929035270
  dataset_size: 123806739937
- config_name: CC-MAIN-2022-49
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 152577158166
    num_examples: 24634059
  download_size: 76529854484
  dataset_size: 152577158166
- config_name: CC-MAIN-2023-06
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 174815301023
    num_examples: 28962355
  download_size: 87301203013
  dataset_size: 174815301023
- config_name: CC-MAIN-2023-14
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 227631152876
    num_examples: 37223376
  download_size: 114188282465
  dataset_size: 227631152876
- config_name: CC-MAIN-2023-23
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 321036722459
    num_examples: 52119692
  download_size: 161491274249
  dataset_size: 321036722459
- config_name: CC-MAIN-2023-40
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 648032999611
    num_examples: 101292016
  download_size: 317965522325
  dataset_size: 648032999611
- config_name: CC-MAIN-2023-50
  features:
  - name: general_metadata
    struct:
    - name: domain
      sequence: string
    - name: fluency_prob
      dtype: float64
    - name: id
      dtype: string
    - name: non_advertisement_prob
      dtype: float64
    - name: politics_prob
      dtype: float64
    - name: porn_prob
      dtype: float64
    - name: toxic_prob
      dtype: float64
    - name: url
      dtype: string
  - name: images
    sequence: string
  - name: texts
    sequence: string
  - name: metadata
    list:
    - name: aesthetic_prob
      dtype: float64
    - name: bytes
      dtype: int64
    - name: d_hash
      dtype: string
    - name: d_hash_dup_count
      dtype: int64
    - name: height
      dtype: int64
    - name: img_url_sha
      dtype: string
    - name: p_hash
      dtype: string
    - name: p_hash_dup_count
      dtype: int64
    - name: unsafe_prob
      dtype: float64
    - name: width
      dtype: int64
  splits:
  - name: train
    num_bytes: 744768384551
    num_examples: 117073004
  download_size: 365332295606
  dataset_size: 744768384551
configs:
- config_name: CC-MAIN-2013-20
  data_files:
  - split: train
    path: CC-MAIN-2013-20/train-*
- config_name: CC-MAIN-2013-48
  data_files:
  - split: train
    path: CC-MAIN-2013-48/train-*
- config_name: CC-MAIN-2014-10
  data_files:
  - split: train
    path: CC-MAIN-2014-10/train-*
- config_name: CC-MAIN-2014-15
  data_files:
  - split: train
    path: CC-MAIN-2014-15/train-*
- config_name: CC-MAIN-2014-23
  data_files:
  - split: train
    path: CC-MAIN-2014-23/train-*
- config_name: CC-MAIN-2014-35
  data_files:
  - split: train
    path: CC-MAIN-2014-35/train-*
- config_name: CC-MAIN-2014-41
  data_files:
  - split: train
    path: CC-MAIN-2014-41/train-*
- config_name: CC-MAIN-2014-42
  data_files:
  - split: train
    path: CC-MAIN-2014-42/train-*
- config_name: CC-MAIN-2014-49
  data_files:
  - split: train
    path: CC-MAIN-2014-49/train-*
- config_name: CC-MAIN-2014-52
  data_files:
  - split: train
    path: CC-MAIN-2014-52/train-*
- config_name: CC-MAIN-2015-06
  data_files:
  - split: train
    path: CC-MAIN-2015-06/train-*
- config_name: CC-MAIN-2015-11
  data_files:
  - split: train
    path: CC-MAIN-2015-11/train-*
- config_name: CC-MAIN-2015-14
  data_files:
  - split: train
    path: CC-MAIN-2015-14/train-*
- config_name: CC-MAIN-2015-18
  data_files:
  - split: train
    path: CC-MAIN-2015-18/train-*
- config_name: CC-MAIN-2015-22
  data_files:
  - split: train
    path: CC-MAIN-2015-22/train-*
- config_name: CC-MAIN-2015-27
  data_files:
  - split: train
    path: CC-MAIN-2015-27/train-*
- config_name: CC-MAIN-2015-32
  data_files:
  - split: train
    path: CC-MAIN-2015-32/train-*
- config_name: CC-MAIN-2015-35
  data_files:
  - split: train
    path: CC-MAIN-2015-35/train-*
- config_name: CC-MAIN-2015-40
  data_files:
  - split: train
    path: CC-MAIN-2015-40/train-*
- config_name: CC-MAIN-2015-48
  data_files:
  - split: train
    path: CC-MAIN-2015-48/train-*
- config_name: CC-MAIN-2016-07
  data_files:
  - split: train
    path: CC-MAIN-2016-07/train-*
- config_name: CC-MAIN-2016-18
  data_files:
  - split: train
    path: CC-MAIN-2016-18/train-*
- config_name: CC-MAIN-2016-22
  data_files:
  - split: train
    path: CC-MAIN-2016-22/train-*
- config_name: CC-MAIN-2016-26
  data_files:
  - split: train
    path: CC-MAIN-2016-26/train-*
- config_name: CC-MAIN-2016-30
  data_files:
  - split: train
    path: CC-MAIN-2016-30/train-*
- config_name: CC-MAIN-2016-36
  data_files:
  - split: train
    path: CC-MAIN-2016-36/train-*
- config_name: CC-MAIN-2016-40
  data_files:
  - split: train
    path: CC-MAIN-2016-40/train-*
- config_name: CC-MAIN-2016-44
  data_files:
  - split: train
    path: CC-MAIN-2016-44/train-*
- config_name: CC-MAIN-2016-50
  data_files:
  - split: train
    path: CC-MAIN-2016-50/train-*
- config_name: CC-MAIN-2017-04
  data_files:
  - split: train
    path: CC-MAIN-2017-04/train-*
- config_name: CC-MAIN-2017-09
  data_files:
  - split: train
    path: CC-MAIN-2017-09/train-*
- config_name: CC-MAIN-2017-13
  data_files:
  - split: train
    path: CC-MAIN-2017-13/train-*
- config_name: CC-MAIN-2017-17
  data_files:
  - split: train
    path: CC-MAIN-2017-17/train-*
- config_name: CC-MAIN-2017-22
  data_files:
  - split: train
    path: CC-MAIN-2017-22/train-*
- config_name: CC-MAIN-2017-26
  data_files:
  - split: train
    path: CC-MAIN-2017-26/train-*
- config_name: CC-MAIN-2017-30
  data_files:
  - split: train
    path: CC-MAIN-2017-30/train-*
- config_name: CC-MAIN-2017-34
  data_files:
  - split: train
    path: CC-MAIN-2017-34/train-*
- config_name: CC-MAIN-2017-39
  data_files:
  - split: train
    path: CC-MAIN-2017-39/train-*
- config_name: CC-MAIN-2017-43
  data_files:
  - split: train
    path: CC-MAIN-2017-43/train-*
- config_name: CC-MAIN-2017-47
  data_files:
  - split: train
    path: CC-MAIN-2017-47/train-*
- config_name: CC-MAIN-2017-51
  data_files:
  - split: train
    path: CC-MAIN-2017-51/train-*
- config_name: CC-MAIN-2018-05
  data_files:
  - split: train
    path: CC-MAIN-2018-05/train-*
- config_name: CC-MAIN-2018-09
  data_files:
  - split: train
    path: CC-MAIN-2018-09/train-*
- config_name: CC-MAIN-2018-13
  data_files:
  - split: train
    path: CC-MAIN-2018-13/train-*
- config_name: CC-MAIN-2018-17
  data_files:
  - split: train
    path: CC-MAIN-2018-17/train-*
- config_name: CC-MAIN-2018-22
  data_files:
  - split: train
    path: CC-MAIN-2018-22/train-*
- config_name: CC-MAIN-2018-26
  data_files:
  - split: train
    path: CC-MAIN-2018-26/train-*
- config_name: CC-MAIN-2018-30
  data_files:
  - split: train
    path: CC-MAIN-2018-30/train-*
- config_name: CC-MAIN-2018-34
  data_files:
  - split: train
    path: CC-MAIN-2018-34/train-*
- config_name: CC-MAIN-2018-39
  data_files:
  - split: train
    path: CC-MAIN-2018-39/train-*
- config_name: CC-MAIN-2018-43
  data_files:
  - split: train
    path: CC-MAIN-2018-43/train-*
- config_name: CC-MAIN-2018-47
  data_files:
  - split: train
    path: CC-MAIN-2018-47/train-*
- config_name: CC-MAIN-2018-51
  data_files:
  - split: train
    path: CC-MAIN-2018-51/train-*
- config_name: CC-MAIN-2019-04
  data_files:
  - split: train
    path: CC-MAIN-2019-04/train-*
- config_name: CC-MAIN-2019-09
  data_files:
  - split: train
    path: CC-MAIN-2019-09/train-*
- config_name: CC-MAIN-2019-13
  data_files:
  - split: train
    path: CC-MAIN-2019-13/train-*
- config_name: CC-MAIN-2019-18
  data_files:
  - split: train
    path: CC-MAIN-2019-18/train-*
- config_name: CC-MAIN-2019-22
  data_files:
  - split: train
    path: CC-MAIN-2019-22/train-*
- config_name: CC-MAIN-2019-26
  data_files:
  - split: train
    path: CC-MAIN-2019-26/train-*
- config_name: CC-MAIN-2019-30
  data_files:
  - split: train
    path: CC-MAIN-2019-30/train-*
- config_name: CC-MAIN-2019-35
  data_files:
  - split: train
    path: CC-MAIN-2019-35/train-*
- config_name: CC-MAIN-2019-39
  data_files:
  - split: train
    path: CC-MAIN-2019-39/train-*
- config_name: CC-MAIN-2019-43
  data_files:
  - split: train
    path: CC-MAIN-2019-43/train-*
- config_name: CC-MAIN-2019-47
  data_files:
  - split: train
    path: CC-MAIN-2019-47/train-*
- config_name: CC-MAIN-2019-51
  data_files:
  - split: train
    path: CC-MAIN-2019-51/train-*
- config_name: CC-MAIN-2020-05
  data_files:
  - split: train
    path: CC-MAIN-2020-05/train-*
- config_name: CC-MAIN-2020-10
  data_files:
  - split: train
    path: CC-MAIN-2020-10/train-*
- config_name: CC-MAIN-2020-16
  data_files:
  - split: train
    path: CC-MAIN-2020-16/train-*
- config_name: CC-MAIN-2020-24
  data_files:
  - split: train
    path: CC-MAIN-2020-24/train-*
- config_name: CC-MAIN-2020-29
  data_files:
  - split: train
    path: CC-MAIN-2020-29/train-*
- config_name: CC-MAIN-2020-34
  data_files:
  - split: train
    path: CC-MAIN-2020-34/train-*
- config_name: CC-MAIN-2020-40
  data_files:
  - split: train
    path: CC-MAIN-2020-40/train-*
- config_name: CC-MAIN-2020-45
  data_files:
  - split: train
    path: CC-MAIN-2020-45/train-*
- config_name: CC-MAIN-2020-50
  data_files:
  - split: train
    path: CC-MAIN-2020-50/train-*
- config_name: CC-MAIN-2021-04
  data_files:
  - split: train
    path: CC-MAIN-2021-04/train-*
- config_name: CC-MAIN-2021-10
  data_files:
  - split: train
    path: CC-MAIN-2021-10/train-*
- config_name: CC-MAIN-2021-17
  data_files:
  - split: train
    path: CC-MAIN-2021-17/train-*
- config_name: CC-MAIN-2021-21
  data_files:
  - split: train
    path: CC-MAIN-2021-21/train-*
- config_name: CC-MAIN-2021-25
  data_files:
  - split: train
    path: CC-MAIN-2021-25/train-*
- config_name: CC-MAIN-2021-31
  data_files:
  - split: train
    path: CC-MAIN-2021-31/train-*
- config_name: CC-MAIN-2021-39
  data_files:
  - split: train
    path: CC-MAIN-2021-39/train-*
- config_name: CC-MAIN-2021-43
  data_files:
  - split: train
    path: CC-MAIN-2021-43/train-*
- config_name: CC-MAIN-2021-49
  data_files:
  - split: train
    path: CC-MAIN-2021-49/train-*
- config_name: CC-MAIN-2022-05
  data_files:
  - split: train
    path: CC-MAIN-2022-05/train-*
- config_name: CC-MAIN-2022-21
  data_files:
  - split: train
    path: CC-MAIN-2022-21/train-*
- config_name: CC-MAIN-2022-27
  data_files:
  - split: train
    path: CC-MAIN-2022-27/train-*
- config_name: CC-MAIN-2022-33
  data_files:
  - split: train
    path: CC-MAIN-2022-33/train-*
- config_name: CC-MAIN-2022-40
  data_files:
  - split: train
    path: CC-MAIN-2022-40/train-*
- config_name: CC-MAIN-2022-49
  data_files:
  - split: train
    path: CC-MAIN-2022-49/train-*
- config_name: CC-MAIN-2023-06
  data_files:
  - split: train
    path: CC-MAIN-2023-06/train-*
- config_name: CC-MAIN-2023-14
  data_files:
  - split: train
    path: CC-MAIN-2023-14/train-*
- config_name: CC-MAIN-2023-23
  data_files:
  - split: train
    path: CC-MAIN-2023-23/train-*
- config_name: CC-MAIN-2023-40
  data_files:
  - split: train
    path: CC-MAIN-2023-40/train-*
- config_name: CC-MAIN-2023-50
  data_files:
  - split: train
    path: CC-MAIN-2023-50/train-*
---

<p align="center">
  <h1 align="center">🐳 OmniCorpus: A Unified Multimodal Corpus of 10 Billion-Level Images Interleaved with Text</h1>
</p>

> ⭐️ **NOTE:** Several parquet files were marked unsafe (viruses) by official scaning of hf, while they are reported safe by ClamAV and Virustotal. 
> We found [many false positive cases](https://discuss.huggingface.co/u/mcpotato/summary) of the hf automatic scanning in hf discussions and raise [one discussion](https://discuss.huggingface.co/t/one-parquet-file-of-my-dataset-was-marked-unsafe/113745) to ask for a re-scanning.

This is the repository of OmniCorpus-CC, which contains 988 million image-text interleaved documents collected from [Common Crawl](https://commoncrawl.org/).

- Repository: https://github.com/OpenGVLab/OmniCorpus
- Paper (ICLR 2025 Spotlight): https://arxiv.org/abs/2406.08418

OmniCorpus dataset is a large-scale image-text interleaved dataset, which pushes the boundaries of scale and diversity by encompassing **8.6 billion images** interleaved with **1,696 text tokens** from diverse sources, significantly surpassing previous datasets.
This dataset demonstrates several advantages over its counterparts:

1. **Larger data scale:** Our dataset is 1.7 times larger in images and 12.5 times larger in texts compared to the previously largest multimodal dataset, LAION-5B, while maintaining excellent data quality.
2. **Richer data diversity:** Drawing from a broader range of data sources, our dataset is more diverse than other image-text interleaved datasets. It includes bilingual multimodal data in both Chinese and English, and encompasses text-centric and vision-centric documents extracted from common websites and video platforms.
3. **More flexible format:** The streaming data format of our dataset offers exceptional flexibility, allowing adaptation to various data structures, including pure text corpora, image-text pairs, and interleaved data formats.

<img width="578" alt="image" src="https://github.com/OpenGVLab/OmniCorpus/assets/47669167/641a6427-ba50-41e6-8634-8810113fd803">

The OmniCorpus contains three sections:

- **OmniCorpus-CC**: processed from dumps in Common Crawl from 2013 to Nov./Dec. 2023.
- **OmniCorpus-CW**: sourced from Chinese internet resources, will be availiable in [OpenDataLab](https://opendatalab.com/) platform.
- **OmniCorpus-YT**: samples Youtube video frames as images and collects subtitles as texts.

Code for pre-training, evaluating, main body extracting, and filtering have been released in the official [repository](https://github.com/OpenGVLab/OmniCorpus). A pre-trained model is availiable [here](https://huggingface.co/Qingyun/OmniCorpus-InternVL). 

# Data Pipeline

Our data pipeline consists of five key stages: main body extraction, preliminary text filtering, document deduplication, image downloading \& filtering, and detailed text filtering. Each stage efficiently reduces the dataset to retain only high-quality data.
Please refer to our paper for more details about the data pipeline.

<img width="723" alt="image" src="https://github.com/OpenGVLab/OmniCorpus/assets/47669167/a6de8928-58fb-4ff4-8ef9-4bd90e9ada5f">

# Usages

The image-text interleaved documents are recommanded for the following usages:
- Pre-training multimodal large language model (MLLM): Recent MLLMs (such as Flamingo series, EMU series, IDEFICS series, MM1, Cambrian-1, and xGen-MM) have shown that image-text interleaved data aids multimodal in-context learning and maintains the capabilities of large language models during multimodal fine-tuning.
- Long text-image retrieval: We provide image-text similarities calculated with CLIP, which can convert the documents to image-text retrieval dataset with longer text. A retrieval model pre-trained on such data can retrieval images based on longer text, which can be used for multimodal RAG, converting pure text to multimodal sample, etc.
- Source for futher dataset research: Our data is large-scale, which can serve as the source for researches for data curation strategies. We provide many useful attributes as metadata for each document, which can enrich the filtering strategy and reduce the cost.
- ......

# Data Format

Following common practices, the data is organized into Parquet file format.
You might encounter errors when using `pandas.read_parquet` (because the data structure contains nested elements). We recommend using fastparquet to load the parquet files.
```Python
import fastparquet
df = fastparquet.ParquetFile(parquet_file_path).to_pandas()

# You can also use iter_batches
parquet_file = pq.ParquetFile(filepath)
for batch in parquet_file.iter_batches():
    df = batch.to_pandas()
```

You can convert the i-th document and convert it into a dictionary. 
```Python
doc_dict = df.iloc[i].to_dict()
```

The document format is as follow:
```json
{
    'images': [
        <str: image_1_url>,
        None,
        <str: image_2_url>,
        None,
    ],
    'texts': [
        None,
        <str: text_paragraph_1_content>
        None,
        <str: text_paragraph_2_content>,
    ]
    'metadata': [
        <dict: image_1_metadata>,
        None,
        <dict: image_2_metadata>,
        None
    ],
    'general_metadata': {
        "url": <str: document url>,
        "id": <str: document id>,
        "domain": <list[str]: domains extracted from document url>,
        "fluency_prob": <float: the probability of fluency>,
        "non_advertisement_prob": <float: the probability of non-advertisement>,
        "porn_prob": <float: the probability of porn content>,
        "politics_prob": <float: the probability of politics content>,
        "toxic_prob": <float: the probability of toxic content>,
    }
}
```
Each image metadata is as follow:
```json
{
    "img_url_sha": <str: sha code of image url>,
    "width": <int: image width>,
    "height": <int: image height>,
    "bytes": <int: byte number of the image file>,
    "d_hash": <str: d_hash code of the image, used for image deduplication>,
    "p_hash": <str: p_hash code of the image, used for image deduplication>,
    "d_hash_dup_count": <int: duplicated times detected by d_hash code>,
    "p_hash_dup_count": <int: duplicated times detected by p_hash code>,
    "aesthetic prob": <float: aesthetic probility>,
    "unsafe prob": <float: NSFW probility>, 
}
```

# License and Terms of Use
The OmniCorpus dataset is distributed under [the CC BY 4.0 License](https://creativecommons.org/licenses/by/4.0/). The open-source code is released under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). 

The Terms of Use (ToUs) have been developed based on widely accepted standards. By accessing or using this dataset, users acknowledge their responsibility to comply with all relevant legal, regulatory, and ethical standards.
- All users, whether from academia or industry, must comply with the ToUs outlined in the CC BY 4.0 License.
- Any derived datasets or models must acknowledge the use of the OmniCorpus dataset to maintain transparency.
- The OmniCorpus must not be used in any project involving sensitive content or harmful outcomes, including but not limited to political manipulation, hate speech generation, misinformation propagation, or tasks that perpetuate harmful stereotypes or biases. 
- The use of this dataset in any manner that violates rights, such as copyright infringement, privacy breaches, or misuse of sensitive information, is strictly prohibited.
- While we do not enforce jurisdiction-specific terms, we strongly recommend that users ensure compliance with applicable local laws and regulations.
- The use of specific subset must comply with the ToUs of the primary source. Specifically, the use of OmniCorpus-CC, OmniCorpus-CW, and OmniCorpus-YT must comply with [the Common Crawl ToUs](https://commoncrawl.org/terms-of-use), the [regulations](https://www.gov.cn/zhengce/content/202409/content\_6977766.htm) on the security management of Internet data in China, and [YouTube’s ToUs](https://www.youtube.com/terms), respectively.
- These ToUs do not supersede the ToUs of the original content sources. Users must ensure that any use of the dataset’s content complies with the original ToUs and the rights of the data subjects.

# Citation

```
@inproceedings{li2024omnicorpus,
  title={OmniCorpus: A Unified Multimodal Corpus of 10 Billion-Level Images Interleaved with Text},
  author={Li, Qingyun and Chen, Zhe and Wang, Weiyun and Wang, Wenhai and Ye, Shenglong and Jin, Zhenjiang and others},
  booktitle={The Thirteenth International Conference on Learning Representations},
  year={2025}
}
```

