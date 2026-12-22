---
language:
- ja
task_categories:
- text-generation
- fill-mask
tags:
- japanese
- dialogue
- subtitles
- anime
- drama
configs:
- config_name: default
  data_files:
  - split: anime_tv
    path: "data/anime_tv-*.parquet"
  - split: anime_movie
    path: "data/anime_movie-*.parquet"
  - split: drama_tv
    path: "data/drama_tv-*.parquet"
  - split: drama_movie
    path: "data/drama_movie-*.parquet"
  - split: unsorted
    path: "data/unsorted-*.parquet"
pretty_name: Japanese Dialogue Dataset
---
# Japanese Dialogue Dataset

Deduplicated single-line Japanese **dialogue only**, mined from the community subtitle corpus
[`Ajatt-Tools/kitsunekko-mirror`](https://github.com/Ajatt-Tools/kitsunekko-mirror)
(mirror of `kitsunekko.net/subtitles/japanese/`). Subtitle texts belong to their respective
authors / rights holders; no license is granted over them. Provided for research / language learning.

## Cleaning

- Closed-caption / SDH / foreign-language / sign-only files are skipped.
- SRT/VTT: timestamp-validated block parser. ASS/SSA: only `Dialogue:` events, Format-aware; karaoke,
  furigana/ruby layers, drawings, moving/clipped typesetting, and sign/song/OP/ED/credit/note styles are skipped.
- HTML `<rt>`/`<rp>` and `《…》` furigana readings are stripped before tag removal so base Kanji are preserved without duplication.
- Every bracketed group (`（…）` `(…)` `[…]` `【…】` `《…》` `≪…≫` `＜…＞` `{…}`), `*sound effects*`,
  unbracketed sound effects/stage directions (`笑い声`, `拍手`, `ドアが開く音`), speaker labels (`島田：`, `島田「…`),
  arrows, `※` notes, song lyrics (♪ ♬ …), TV sponsor/disclaimer messages, URLs, credits, signboards, and title cards are removed.
- English / Chinese / symbol-only lines, vertical 1-character sign typesetting, emoji, and invisible/bidi controls are removed
  (hearts `♡ ♥ ❤` and stars `★ ☆` are kept).
- One utterance per row; exact-match dedup per split (first-seen provenance kept).

## Columns

`dialogue` (clean line) | `source` (show/film folder) | `category` | `source_file` (original file name)

```python
from datasets import load_dataset
ds = load_dataset(".")            # or the Hub repo id
print(ds["anime_tv"][0])
```
