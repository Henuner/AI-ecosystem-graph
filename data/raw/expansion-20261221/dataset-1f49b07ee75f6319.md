---
license: other
language:
  - uk
  - ru
  - en
tags:
  - ocr
  - asr
  - video
  - short-video
  - subtitles
  - ukrainian
  - russian
  - annotation
  - pseudo-labeling
task_categories:
  - image-to-text
  - automatic-speech-recognition
pretty_name: Short Video OCR / ASR Dataset
size_categories:
  - 1K<n<10K
configs:
  - config_name: video_catalog
    data_files:
      - split: train
        path: viewer_preview.parquet
---

# Short Video OCR / ASR Dataset

An actively curated research dataset for building OCR, ASR, subtitle-alignment,
and video-transcript pipelines for short social videos. It combines source
videos and extracted frames with human review artifacts and model-generated
text candidates. The primary languages are Ukrainian and Russian; English or
mixed-language content may also occur.

> **Status: work in progress.** Model outputs and pseudo-label candidates are
> not ground truth. Only human-corrected records should be treated as validated
> text.

## Dataset snapshot

Published-state counts checked on **2026-07-23**:

| Artifact | Coverage |
| --- | ---: |
| Source videos | 1,000 |
| Extracted frames | 10,353 |
| Funnel classifications | 254 |
| Qwen2-VL frame-OCR predictions | 7,096 across 205 videos |
| Human frame-text corrections | 830 across 21 videos |
| Manual subtitle transcript drafts | 42 across 21 videos |
| Human-corrected final transcripts | 8 |

The matching code, controlled notebooks, prompts, and operational notes live
in [the dataset tooling repository](https://github.com/ElectronicHug/short_video_ocr_dataset).
The annotation interface lives in
[the Streamlit application repository](https://github.com/ElectronicHug/short_video_annotaion_app).

## Dataset Viewer

The Dataset Viewer intentionally serves the lightweight `video_catalog` table
(`viewer_preview.parquet`). It provides one searchable row per source video
without forcing Viewer processing over the repository's video and frame media.
All source artifacts and annotation exports remain available in the **Files**
tab at their documented paths.

## Published artifact index

The paths below are the stable, machine-readable public interface of the
current dataset snapshot. The card deliberately does **not** enumerate every
individual video, frame, legacy archive, bucket export, or local experiment;
those are either media-heavy, derived views, or mutable research artifacts.

| Path | Contents | Use |
| --- | --- | --- |
| `manifest.jsonl` | One source-video record per row. | Join key and source metadata. |
| `frames_manifest.jsonl` | Extracted-frame records with timestamps and paths. | Frame-level OCR/review joins. |
| `viewer_preview.parquet` | Lightweight 1-row-per-video catalog. | Hugging Face Dataset Viewer only. |
| `annotations/funnel_export.jsonl` | Video-level human funnel decisions. | Primary classification export. |
| `annotations/funnel_state.json` | Current funnel annotation state. | Operational state/audit. |
| `annotations/text_frame_corrections.jsonl` | Human frame-text corrections. | Gold text and OCR evaluation. |
| `annotations/text_video_state.json` | Current frame-text annotation state. | Operational state/audit. |
| `ocr_predictions/qwen2_vl_2b_frame_ocr/qwen2_vl_2b_frame_ocr.jsonl` | Qwen2-VL frame OCR candidates. | OCR baseline/candidate source. |
| `ocr_predictions/qwen2_vl_2b_frame_ocr/qwen2_vl_2b_frame_ocr_summary.json` | OCR-run provenance and coverage. | Reproducibility metadata. |
| `transcripts/manual_frame_subtitle_transcript_drafts.jsonl` | Drafts joined from human frame subtitles. | Candidate transcripts; not final labels. |
| `transcripts/corrected_transcripts.jsonl` | Human-corrected video transcripts. | Validated-text subset. |
| `transcripts/transcript_video_state.json` | Current transcript annotation state. | Operational state/audit. |
| `dataset_info.json` | Dataset export metadata. | Snapshot/provenance metadata. |

## Data and annotation flow

```text
source video -> manifest / frames -> OCR and ASR candidates
                                      |
                                      v
Streamlit annotation app -> Firestore -> versioned exports in this dataset
```

Firestore is the live write log for annotation work. This Hugging Face dataset
is the shared, versioned artifact store: it holds the media, manifests,
predictions, and periodic Firestore exports.

## Funnel classification

`annotations/funnel_export.jsonl` contains video-level review decisions. The
current taxonomy distinguishes whether useful speech and subtitle-like text are
available and how well they align:

| Category | Meaning |
| --- | --- |
| `no_usable_speech` | No speech suitable for a transcript dataset (for example music, noise, silence, or very short interjections). |
| `speech_no_text` | Useful speech is present, but no visible text is available for OCR/subtitle comparison. |
| `text_without_subtitles` | Speech and visible text are present, but the text is not speech subtitles (for example a title, banner, UI, or text card). |
| `insufficient_subtitle_alignment` | Subtitle-like text exists but covers too little speech or diverges materially from it. |
| `partially_matched` | Subtitles are broadly correct but do not cover all useful speech. |
| `title_matched` | Subtitles match the speech well, with additional meaningful on-screen text to separate. |
| `matched` | Visible subtitles closely match useful speech, with no meaningful extra text. |
| `problem` | A technical or annotation-quality issue prevents reliable review. |

Older exports may also contain legacy categories: `ignore` and `unmatched`.
They are retained for provenance and should not be silently mapped to the new
taxonomy.

## Repository layout

### Media and manifests

```text
manifest.jsonl
videos/{video_id}/{video_id}.mp4
videos/{video_id}/{video_id}.info.json
frames_manifest.jsonl
frames/{video_id}/frame_*.png
frames/{video_id}/frames.json
```

`manifest.jsonl` has one row per video. Typical fields include `video_id`,
`title`, `uploader`, `duration_seconds`, `webpage_url`, `video_path`, and
`video_gcs_url`. `frames_manifest.jsonl` has one row per extracted frame, with
`video_id`, `frame_id`, `timestamp_seconds`, `frame_path`, and `frame_gcs_url`.

### Human annotation exports

```text
annotations/funnel_state.json
annotations/funnel_export.jsonl
annotations/text_frame_corrections.jsonl
annotations/text_video_state.json
transcripts/corrected_transcripts.jsonl
transcripts/transcript_video_state.json
```

Frame corrections separate `subtitle_text` (speech subtitles), `static_text`
(visible but not spoken text), and `other_text`. Final transcript records use
`transcript_text`, `status`, `candidate_label`, and annotation audit fields.

### Model candidates

```text
ocr_predictions/qwen2_vl_2b_frame_ocr/qwen2_vl_2b_frame_ocr.jsonl
ocr_predictions/qwen2_vl_2b_frame_ocr/qwen2_vl_2b_frame_ocr_summary.json
transcripts/manual_frame_subtitle_transcript_drafts.jsonl
```

The published frame-OCR predictions were generated with
`Qwen/Qwen2-VL-2B-Instruct`. Manual subtitle drafts are automatically joined
from frame-level human subtitle corrections; they remain candidates until a
human validates or edits the final transcript.

## Intended use

Use the dataset to research and evaluate:

- OCR of Cyrillic subtitles and visible short-video text;
- ASR/OCR fusion and transcript candidate generation;
- subtitle-to-speech alignment classification;
- annotation workflows, quality control, and pseudo-label selection.

Do not use unreviewed OCR, ASR, or LLM outputs as factual transcripts. For
evaluation, keep a human-validated split separate from pseudo-labeled data.

## Limitations and considerations

- Social-video media can contain watermarks, UI elements, usernames, titles,
  music, captions, and other text unrelated to spoken content.
- Speech may be Ukrainian, Russian, surzhyk, mixed-language, noisy, sung, or
  absent; language and transcript quality are not guaranteed.
- Funnel labels are human review decisions, not universal semantic classes.
- The dataset is actively updated; counts, coverage, and artifact schemas may
  change between revisions.
- Respect the provenance, platform terms, and privacy considerations associated
  with source videos. Do not treat this repository as a license grant beyond
  the applicable source-material rights.
