---
license: unknown
language:
- as
- bn
- brx
- hi
- kn
- ks
- kok
- ml
- mr
- ne
- or
- pa
- sat
- sd
- ta
- te
- ur
configs:
- config_name: Bengali
  data_files:
  - split: train
    path:
    - Bengali/Bonafide-data/train-*.parquet
    - Bengali/DAC_44khz/train-*.parquet
    - Bengali/Indic-Parler-TTS/train-*.parquet
    - Bengali/Omnivoice/train-*.parquet
    - Bengali/SeedVC/train-*.parquet
  - split: test
    path:
    - Bengali/Bonafide-data/test-*.parquet
    - Bengali/DAC_44khz/test-*.parquet
    - Bengali/Indic-Parler-TTS/test-*.parquet
    - Bengali/Omnivoice/test-*.parquet
    - Bengali/SeedVC/test-*.parquet
- config_name: Assamese
  data_files:
  - split: train
    path:
    - Assamese/Bonafide-data/train-*.parquet
    - Assamese/DAC_44khz/train-*.parquet
    - Assamese/Indic-Parler-TTS/train-*.parquet
    - Assamese/Omnivoice/train-*.parquet
    - Assamese/SeedVC/train-*.parquet
  - split: test
    path:
    - Assamese/Bonafide-data/test-*.parquet
    - Assamese/DAC_44khz/test-*.parquet
    - Assamese/Indic-Parler-TTS/test-*.parquet
    - Assamese/Omnivoice/test-*.parquet
    - Assamese/SeedVC/test-*.parquet
- config_name: Hindi
  data_files:
  - split: train
    path:
    - Hindi/Bonafide-data/train-*.parquet
    - Hindi/DAC_44khz/train-*.parquet
    - Hindi/Indic-Parler-TTS/train-*.parquet
    - Hindi/Omnivoice/train-*.parquet
    - Hindi/SeedVC/train-*.parquet
  - split: test
    path:
    - Hindi/Bonafide-data/test-*.parquet
    - Hindi/DAC_44khz/test-*.parquet
    - Hindi/Indic-Parler-TTS/test-*.parquet
    - Hindi/Omnivoice/test-*.parquet
    - Hindi/SeedVC/test-*.parquet
- config_name: Marathi
  data_files:
  - split: train
    path:
    - Marathi/Bonafide-data/train-*.parquet
    - Marathi/DAC_44khz/train-*.parquet
    - Marathi/Indic-Parler-TTS/train-*.parquet
    - Marathi/Omnivoice/train-*.parquet
    - Marathi/SeedVC/train-*.parquet
  - split: test
    path:
    - Marathi/Bonafide-data/test-*.parquet
    - Marathi/DAC_44khz/test-*.parquet
    - Marathi/Indic-Parler-TTS/test-*.parquet
    - Marathi/Omnivoice/test-*.parquet
    - Marathi/SeedVC/test-*.parquet
- config_name: Kannada
  data_files:
  - split: train
    path:
    - Kannada/Bonafide-data/train-*.parquet
    - Kannada/DAC_44khz/train-*.parquet
    - Kannada/Indic-Parler-TTS/train-*.parquet
    - Kannada/Omnivoice/train-*.parquet
    - Kannada/SeedVC/train-*.parquet
  - split: test
    path:
    - Kannada/Bonafide-data/test-*.parquet
    - Kannada/DAC_44khz/test-*.parquet
    - Kannada/Indic-Parler-TTS/test-*.parquet
    - Kannada/Omnivoice/test-*.parquet
    - Kannada/SeedVC/test-*.parquet
- config_name: Kashmiri
  data_files:
  - split: train
    path:
    - Kashmiri/Bonafide-data/train-*.parquet
    - Kashmiri/DAC_44khz/train-*.parquet
    - Kashmiri/Indic-Parler-TTS/train-*.parquet
    - Kashmiri/Omnivoice/train-*.parquet
    - Kashmiri/SeedVC/train-*.parquet
  - split: test
    path:
    - Kashmiri/Bonafide-data/test-*.parquet
    - Kashmiri/DAC_44khz/test-*.parquet
    - Kashmiri/Indic-Parler-TTS/test-*.parquet
    - Kashmiri/Omnivoice/test-*.parquet
    - Kashmiri/SeedVC/test-*.parquet
- config_name: Konkani
  data_files:
  - split: train
    path:
    - Konkani/Bonafide-data/train-*.parquet
    - Konkani/DAC_44khz/train-*.parquet
    - Konkani/Indic-Parler-TTS/train-*.parquet
    - Konkani/Omnivoice/train-*.parquet
    - Konkani/SeedVC/train-*.parquet
  - split: test
    path:
    - Konkani/Bonafide-data/test-*.parquet
    - Konkani/DAC_44khz/test-*.parquet
    - Konkani/Indic-Parler-TTS/test-*.parquet
    - Konkani/Omnivoice/test-*.parquet
    - Konkani/SeedVC/test-*.parquet
- config_name: Malayalam
  data_files:
  - split: train
    path:
    - Malayalam/Bonafide-data/train-*.parquet
    - Malayalam/DAC_44khz/train-*.parquet
    - Malayalam/Indic-Parler-TTS/train-*.parquet
    - Malayalam/Omnivoice/train-*.parquet
    - MalayalamSeedVC/train-*.parquet
  - split: test
    path:
    - Malayalam/Bonafide-data/test-*.parquet
    - Malayalam/DAC_44khz/test-*.parquet
    - Malayalam/Indic-Parler-TTS/test-*.parquet
    - Malayalam/Omnivoice/test-*.parquet
    - Malayalam/SeedVC/test-*.parquet
- config_name: Odia
  data_files:
  - split: train
    path:
    - Odia/Bonafide-data/train-*.parquet
    - Odia/DAC_44khz/train-*.parquet
    - Odia/Indic-Parler-TTS/train-*.parquet
    - Odia/Omnivoice/train-*.parquet
    - Odia/SeedVC/train-*.parquet
  - split: test
    path:
    - Odia/Bonafide-data/test-*.parquet
    - Odia/DAC_44khz/test-*.parquet
    - Odia/Indic-Parler-TTS/test-*.parquet
    - Odia/Omnivoice/test-*.parquet
    - Odia/SeedVC/test-*.parquet
- config_name: Punjabi
  data_files:
  - split: train
    path:
    - Punjabi/Bonafide-data/train-*.parquet
    - Punjabi/DAC_44khz/train-*.parquet
    - Punjabi/Indic-Parler-TTS/train-*.parquet
    - Punjabi/Omnivoice/train-*.parquet
    - Punjabi/SeedVC/train-*.parquet
  - split: test
    path:
    - Punjabi/Bonafide-data/test-*.parquet
    - Punjabi/DAC_44khz/test-*.parquet
    - Punjabi/Indic-Parler-TTS/test-*.parquet
    - Punjabi/Omnivoice/test-*.parquet
    - Punjabi/SeedVC/test-*.parquet
- config_name: Santali
  data_files:
  - split: train
    path:
    - Santali/Bonafide-data/train-*.parquet
    - Santali/DAC_44khz/train-*.parquet
    - Santali/Indic-Parler-TTS/train-*.parquet
    - Santali/Omnivoice/train-*.parquet
    - Santali/SeedVC/train-*.parquet
  - split: test
    path:
    - Santali/Bonafide-data/test-*.parquet
    - Santali/DAC_44khz/test-*.parquet
    - Santali/Indic-Parler-TTS/test-*.parquet
    - Santali/Omnivoice/test-*.parquet
    - Santali/SeedVC/test-*.parquet
- config_name: Nepali
  data_files:
  - split: train
    path:
    - Nepali/Bonafide-data/train-*.parquet
    - Nepali/DAC_44khz/train-*.parquet
    - Nepali/Indic-Parler-TTS/train-*.parquet
    - Nepali/Omnivoice/train-*.parquet
    - Nepali/SeedVC/train-*.parquet
  - split: test
    path:
    - Nepali/Bonafide-data/test-*.parquet
    - Nepali/DAC_44khz/test-*.parquet
    - Nepali/Indic-Parler-TTS/test-*.parquet
    - Nepali/Omnivoice/test-*.parquet
    - Nepali/SeedVC/test-*.parquet
- config_name: Telugu
  data_files:
  - split: train
    path:
    - Telugu/Bonafide-data/train-*.parquet
    - Telugu/DAC_44khz/train-*.parquet
    - Telugu/Indic-Parler-TTS/train-*.parquet
    - Telugu/Omnivoice/train-*.parquet
    - Telugu/SeedVC/train-*.parquet
  - split: test
    path:
    - Telugu/Bonafide-data/test-*.parquet
    - Telugu/DAC_44khz/test-*.parquet
    - Telugu/Indic-Parler-TTS/test-*.parquet
    - Telugu/Omnivoice/test-*.parquet
    - Telugu/SeedVC/test-*.parquet
- config_name: Sindhi
  data_files:
  - split: train
    path:
    - Sindhi/Bonafide-data/train-*.parquet
    - Sindhi/DAC_44khz/train-*.parquet
    - Sindhi/Indic-Parler-TTS/train-*.parquet
    - Sindhi/Omnivoice/train-*.parquet
    - Sindhi/SeedVC/train-*.parquet
  - split: test
    path:
    - Sindhi/Bonafide-data/test-*.parquet
    - Sindhi/DAC_44khz/test-*.parquet
    - Sindhi/Indic-Parler-TTS/test-*.parquet
    - Sindhi/Omnivoice/test-*.parquet
    - Sindhi/SeedVC/test-*.parquet
- config_name: Bodo
  data_files:
  - split: train
    path:
    - Bodo/Bonafide-data/train-*.parquet
    - Bodo/DAC_44khz/train-*.parquet
    - Bodo/Indic-Parler-TTS/train-*.parquet
    - Bodo/Omnivoice/train-*.parquet
    - Bodo/SeedVC/train-*.parquet
  - split: test
    path:
    - Bodo/Bonafide-data/test-*.parquet
    - Bodo/DAC_44khz/test-*.parquet
    - Bodo/Indic-Parler-TTS/test-*.parquet
    - Bodo/Omnivoice/test-*.parquet
    - Bodo/SeedVC/test-*.parquet
- config_name: Tamil
  data_files:
  - split: train
    path:
    - Tamil/Bonafide-data/train-*.parquet
    - Tamil/DAC_44khz/train-*.parquet
    - Tamil/Indic-Parler-TTS/train-*.parquet
    - Tamil/Omnivoice/train-*.parquet
    - Tamil/SeedVC/train-*.parquet
  - split: test
    path:
    - Tamil/Bonafide-data/test-*.parquet
    - Tamil/DAC_44khz/test-*.parquet
    - Tamil/Indic-Parler-TTS/test-*.parquet
    - Tamil/Omnivoice/test-*.parquet
    - Tamil/SeedVC/test-*.parquet
- config_name: Urdu
  data_files:
  - split: train
    path:
    - Urdu/Bonafide-data/train-*.parquet
    - Urdu/DAC_44khz/train-*.parquet
    - Urdu/Indic-Parler-TTS/train-*.parquet
    - Urdu/Omnivoice/train-*.parquet
    - Urdu/SeedVC/train-*.parquet
  - split: test
    path:
    - Urdu/Bonafide-data/test-*.parquet
    - Urdu/DAC_44khz/test-*.parquet
    - Urdu/Indic-Parler-TTS/test-*.parquet
    - Urdu/Omnivoice/test-*.parquet
    - Urdu/SeedVC/test-*.parquet
task_categories:
- text-to-speech
- audio-to-audio
- automatic-speech-recognition
tags:
- Deepfakes
- indian languges
- audio deepfakes
- synthetic speech
---