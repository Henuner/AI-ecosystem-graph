---
pretty_name: HF Training Corpus
license: other
task_categories:
- text-generation
- image-to-text
- automatic-speech-recognition
language:
- en
tags:
- training-corpus
- chatml
- sharegpt
- alpaca
- dpo
- multimodal
- vision
- audio
- video
size_categories:
- 1M<n<10M
---

# HF Training Corpus

Bulk-scraped multimodal training corpus: ~92,000 Hugging Face datasets streamed,
normalized and stored as per-dataset Parquet files under `data/`.
Every modality is captured: text, images (PNG bytes), audio (mono 16-bit WAV bytes),
video (bytes, capped) and tabular/timeseries (serialized to text).

## Pipeline

- Live crawl from a 92,458-ID corpus list (see
  https://github.com/shadyuwugurl/hf-datasets-trees/blob/main/datasets.txt)
- `streaming=True` reads via `datasets.load_dataset`; split fallback
  (train -> test -> validation -> first available) and per-row format auto-detect
  (dpo / video / vision / speech / chatml / sharegpt / alpaca / raw_text)
- English filter (ASCII >= 60%) for text-only rows; media rows are always kept
- Text truncated at 30k chars; images capped at 10MB (PNG), audio at 20MB (WAV),
  video at 25MB; 8 workers / 5 concurrent streams, background push every 6 min
- Resume matches filenames already in `data/`; transient failures only log
  (no 0-row placeholders), so re-runs retry them

## Schema

Every `data/*.parquet`:

- `text: string` — normalized text (chatml/sharegpt/alpaca/dpo/raw/captions/transcripts)
- `source: string` — handler tag (text/chatml/sharegpt/alpaca/dpo/raw_text/vision/speech/video)
- `image_bytes: binary` + `image_format: string` — PNG bytes or null
- `audio_bytes: binary` + `audio_format: string` + `audio_rate: int32` — WAV bytes or null
- `video_bytes: binary` + `video_format: string` — capped video bytes or null

## Files

- `data/<owner>__<dataset>.parquet` — one file per source dataset
- `data/dataset-metadata.json` — crawl metadata

## Source code

Crawler notebook: https://www.kaggle.com/code/MC7ever/hf-training-corpus
