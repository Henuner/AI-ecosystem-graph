---
language:
  - ru
license: other
license_name: scraped-from-web-for-research-use
pretty_name: Russian Audiobooks (chapter-level)
size_categories:
  - 1M<n<10M
task_categories:
  - automatic-speech-recognition
  - text-to-speech
  - audio-classification
tags:
  - audio
  - speech
  - russian
  - audiobooks
  - unlabeled
  - asr
  - self-supervised
dataset_info:
  features:
  - name: audio
    dtype: audio
  - name: id
    dtype: int64
  - name: book_id
    dtype: int64
  - name: chapter_order
    dtype: int32
  - name: chapter_title
    dtype: string
  - name: n_chapters
    dtype: int32
  - name: connected_book_id
    dtype: int64
  - name: name
    dtype: string
  - name: slug
    dtype: string
  - name: audio_type
    dtype: string
  - name: type
    dtype: string
  - name: lang
    dtype: string
  - name: duration_sec
    dtype: int32
  - name: audio_bytes
    dtype: int64
  - name: rating
    dtype: float32
  - name: rating_votes
    dtype: int32
  - name: rating_scores
    dtype: int32
  - name: read_count
    dtype: int64
  - name: reviews_count
    dtype: int32
  - name: citations_count
    dtype: int32
  - name: main_author_slug
    dtype: string
  - name: main_author_name
    dtype: string
  - name: main_actor_slug
    dtype: string
  - name: main_actor_name
    dtype: string
  - name: publisher_name
    dtype: string
  - name: genres_names
    dtype: string
  - name: tags_csv
    dtype: string
  - name: series_name
    dtype: string
  - name: subscription_id
    dtype: int32
  - name: is_purchased
    dtype: bool
  - name: adult
    dtype: int8
  - name: written_dt
    dtype: string
  - name: updated_at
    dtype: string
  - name: absolute_url
    dtype: string
  - name: share_url
    dtype: string
  - name: default_cover_path
    dtype: string
  - name: preview_audio_url
    dtype: string
  - name: annotation_plain
    dtype: string
  - name: annotation_html
    dtype: string
  - name: page_url
    dtype: string
  - name: raw_metadata_json
    dtype: string
configs:
- config_name: default
  data_files:
  - split: train
    path: data/*/train-*.parquet
---
# AudiobookRu

Russian-language audiobook audio (chapter-level), scraped from the web. Each row is one chapter: embedded MP3 bytes + book/chapter metadata (~96k available audiobooks, 892,699 chapters).

Chapter-level fields: `id` (audiofile id), `book_id` (parent book), `chapter_order`, `chapter_title`, `n_chapters`, `connected_book_id` (linked text edition when present). `main_actor_name` is the narrator.
