---
pretty_name: pinterest
license: other
license_name: tiago-zip-dataset-license-1.2
license_link: https://tiago.zip/license
extra_gated_prompt: "by downloading this dataset, you agree with the [dataset license](https://tiago.zip/license/)"
extra_gated_fields:
  What will you use it for: text
  I agree to the license terms: checkbox
size_categories:
  - 100M<n<1B
task_categories:
  - image-classification
  - text-classification
tags:
  - social-media
  - images
  - pinterest
configs:
  - config_name: pins
    default: true
    data_files:
      - split: train
        path: data/pins/*.parquet
  - config_name: comments
    data_files:
      - split: train
        path: data/comments/*.parquet
  - config_name: boards
    data_files:
      - split: train
        path: data/boards.parquet
  - config_name: users
    data_files:
      - split: train
        path: data/users.parquet
---

# Pinterest scrape

public pins, boards, profiles and comments from [Pinterest](https://www.pinterest.com). exported every 15th of each month. [tiago.zip/datasets](https://tiago.zip/datasets)

```python
from datasets import load_dataset

pins = load_dataset("tiagozip/pinterest", "pins", split="train", streaming=True)
boards = load_dataset("tiagozip/pinterest", "boards", split="train")
```

## format

| config   | rows | first to last month | notes |
| -------- | ---- | ------------------- | ----- |
| pins     | 861,107,050 |  | 64 files by id range, `data/pins/shard-NN.parquet` |
| comments | 101,386,980 | 2014-11 to 2026-12 | by month posted |
| boards   | 133,359,000 |  | one row per public board |
| users    | 102,145,711 |  | one row per profile |

the row counts and months above are filled in from the export itself, after the filters below. configs split by month keep a busy month in its own file, `YYYY-MM.parquet`, and merge quieter months so each file is roughly 256MB to 1GB. a merged file is named after its first and last month, like `2003-06_2010-04.parquet`.

### pins

`id`, `created_at` (null when Pinterest didn't return it, which is most pins), `title`, `description`, `link`, `domain`,
`board_id`, `pinner_id`, `native_creator_id`, `origin_pinner_id`, `via_pinner_id`, `is_repin`, `is_video`, `saves`,
`done`, `repin_count`, `comment_count`, `share_count`, `reactions`, `reaction_total`, `aggregated_pin_id`,
`dominant_color`, `image_urls`, `image_widths`, `image_heights`, `video_url`, `video_duration_ms`, `story_pages`,
`scraped_at`.

most pins have no creation date, so pins are split by id instead of by month. a pin id is `shard << 46 | 1 << 36 | local`, and `shard-NN` holds shards `NN * 256` to `NN * 256 + 255`.

### comments

`id`, `aggregated_pin_id`, `pin_id`, `user_hash`, `parent_comment_id`, `text`, `created_at`, `reply_count`,
`helpful_count`, `reactions`, `comment_type`, `scraped_at`.

### boards and users

`boards` has `id`, `owner_id`, `name`, `url`, `description`, `category`, `created_at`, and the pin, follower and collaborator counts. `users` has `id`, `username`, `full_name`, `about`, `created_at`, the follower, following, pin and board counts, `website_url` and `image_url`.

### what was removed

commenters are a keyed hash in `user_hash`, not their Pinterest ids. secret and protected boards and pins are left out, and so is the country field on profiles. accounts with "noindex" in their bio, and everything they posted, are left out.

## what this is not

- **not complete.** Pinterest has hundreds of billions of pins, so this is a sample spread across all shards.

- **counters are snapshots.** saves, reactions and follower counts are whatever Pinterest reported at `scraped_at`.

## license

[tiago.zip/license](https://tiago.zip/license/), version 1.2. in short:

- research, publishing, and training or evaluating ML models are all fine, and none of it needs approval.
- commercial use is fine too, but email [hi@tiago.zip](mailto:hi@tiago.zip) first saying who you are, which dataset you're using and what for.
- credit "Data from tiago.zip/datasets" wherever people see your work, whether that's a paper, a post, an app or a model card.
- don't republish, sell, mirror or rehost the data. link to [tiago.zip/datasets](https://tiago.zip/datasets) instead.
- don't use it to identify, track, profile or harass anyone.
- when you get a removal notice, delete those records from your copies within seven days.

### disclaimers

access can be revoked at any time and all data is provided as-is. this dataset
contains personal information about real people, a lot of whom are not public
figures. this dataset is not a reflection of the views of
the author or the institutions they are affiliated with. please be respectful. every pin in this dataset was publicly readable at the time it was fetched, and all scraping was done unauthenticated.

Pinterest and associated marks are trademarks of their respective owners. this dataset is independent and unaffiliated.

### opting out

you may opt out at [optout.tiago.zip](https://optout.tiago.zip/) or by adding "#noindex" to your Pinterest profile's about text.

## citation

```bibtex
@misc{pinterest,
  title  = {pinterest: a corpus of public Pinterest pins},
  author = {tiagozip},
  year   = {2026},
  url    = {https://huggingface.co/datasets/tiagozip/pinterest}
}
```
