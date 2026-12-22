---
license: apache-2.0
language:
  - ar
size_categories:
  - 10K<n<100K
task_categories:
  - text-to-speech
tags:
  - egyptian-arabic
  - demucs
configs:
  - config_name: default
    data_files:
      - split: train
        path: manifests/dahih_train_cleaned.jsonl
      - split: validation
        path: manifests/dahih_val_cleaned.jsonl
---

# Dahih Egyptian Arabic Speech, Demucs-cleaned

This dataset pairs Egyptian Arabic speech from Al-Daheeh episodes with segment-level transcripts. Demucs source separation was used to isolate the vocal track and reduce background music. The cleaned corpus was used to fine-tune the [NAMAA Dahih Egyptian LoRA](https://huggingface.co/YomnaGharib/namaa-dahih-egyptian-lora) for educational narration in the AI Tutor project.

## Splits

| Split | Segments | Episodes | Audio hours |
| --- | ---: | ---: | ---: |
| Train | 13,022 | 81 | 41.43 |
| Validation | 1,577 | 9 | 5.00 |
| Total | 14,599 | 90 | 46.43 |

The cleaned splits hold out entire episodes for validation. Both splits share the `dahih` speaker label, so validation measures generalization across episodes for the same speaker. The original Vertex manifests contain 16,455 rows. The training preparation excluded 1,856 rows whose cleaned audio could not be resolved.

## Files and fields

- [`audio/`](https://huggingface.co/datasets/YomnaGharib/dahih-tts2-demucs-cleaned/tree/main/audio) contains individual WAV files grouped by episode.
- [`archives/`](https://huggingface.co/datasets/YomnaGharib/dahih-tts2-demucs-cleaned/tree/main/archives) contains per-episode ZIP archives for batch downloads.
- [`manifests/`](https://huggingface.co/datasets/YomnaGharib/dahih-tts2-demucs-cleaned/tree/main/manifests) contains the cleaned and original Vertex JSONL manifests. Use the cleaned manifests to reproduce the splits above.

| Field | Meaning |
| --- | --- |
| `audio_file` | Path recorded during training preparation. Use its filename with `episode` to locate the Hub WAV. |
| `text` | Segment transcript. |
| `speaker_name` | Speaker label, `dahih`. |
| `language` | Language code, `ar`. |
| `episode` | Episode identifier used to group audio and split the data. |
| `duration_sec` | Segment duration in seconds. |
| `source_audio_file` | Original source path retained for provenance. |

## Load a transcript and its WAV

Install `huggingface_hub`, then run:

```python
import json
from pathlib import Path, PurePosixPath

from huggingface_hub import hf_hub_download

repo_id = "YomnaGharib/dahih-tts2-demucs-cleaned"
manifest = hf_hub_download(
    repo_id=repo_id,
    repo_type="dataset",
    filename="manifests/dahih_val_cleaned.jsonl",
)
with Path(manifest).open(encoding="utf-8") as rows:
    row = json.loads(next(rows))
filename = PurePosixPath(row["audio_file"]).name
wav_path = hf_hub_download(
    repo_id=repo_id,
    repo_type="dataset",
    filename=f"audio/{row['episode']}/{filename}",
)
print(row["text"], wav_path)
```

## Limitations and source material

The corpus represents one labeled speaker and the topics and delivery of Al-Daheeh episodes. Transcripts can contain alignment or transcription errors, and source separation can leave residual background sounds or introduce artifacts.

The Hub repository lists Apache 2.0. The source recordings and transcripts are derived from Al-Daheeh episodes. Check the rights associated with the original material and any speaker permissions required for your use.
