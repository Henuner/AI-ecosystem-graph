---
dataset_info:
- config_name: split_0
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 126006279839.24
    num_examples: 902252
  download_size: 123990907824
  dataset_size: 126006279839.24
- config_name: split_1
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125795553260.43
    num_examples: 900689
  download_size: 123796846512
  dataset_size: 125795553260.43
- config_name: split_2
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125828523118.63
    num_examples: 901249
  download_size: 123804581848
  dataset_size: 125828523118.63
- config_name: split_3
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125819649121.47
    num_examples: 900181
  download_size: 123798657272
  dataset_size: 125819649121.47
- config_name: split_4
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 126080929970.63
    num_examples: 900849
  download_size: 124068543981
  dataset_size: 126080929970.63
- config_name: split_5
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125143451658.52
    num_examples: 897696
  download_size: 123144661808
  dataset_size: 125143451658.52
- config_name: split_6
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125759976232.73
    num_examples: 899279
  download_size: 123739479476
  dataset_size: 125759976232.73
- config_name: split_7
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: text
    dtype: string
  - name: whisper_transcript
    sequence: int64
  - name: input_length
    dtype: int64
  - name: labels
    sequence: int64
  splits:
  - name: train
    num_bytes: 125999936662.94
    num_examples: 901762
  download_size: 123986291543
  dataset_size: 125999936662.94
configs:
- config_name: split_0
  data_files:
  - split: train
    path: split_0/train-*
- config_name: split_1
  data_files:
  - split: train
    path: split_1/train-*
- config_name: split_2
  data_files:
  - split: train
    path: split_2/train-*
- config_name: split_3
  data_files:
  - split: train
    path: split_3/train-*
- config_name: split_4
  data_files:
  - split: train
    path: split_4/train-*
- config_name: split_5
  data_files:
  - split: train
    path: split_5/train-*
- config_name: split_6
  data_files:
  - split: train
    path: split_6/train-*
- config_name: split_7
  data_files:
  - split: train
    path: split_7/train-*
---
