---
pretty_name: threads
license: other
license_name: tiago-zip-dataset-license-1.2
license_link: https://tiago.zip/license
extra_gated_prompt: "by downloading this dataset, you agree with the [dataset license](https://tiago.zip/license/)"
extra_gated_fields:
  What will you use it for: text
  I agree to the license terms: checkbox
task_categories:
  - text-classification
tags:
  - social-media
  - threads
configs:
  - config_name: posts
    default: true
    data_files:
      - split: train
        path: data/posts/*/*.parquet
  - config_name: profiles
    data_files:
      - split: train
        path: data/profiles/*.parquet
---

# Threads scrape

public posts and profiles from [Threads](https://www.threads.net). new posts are exported every day. [tiago.zip/datasets](https://tiago.zip/datasets)

```python
from datasets import load_dataset

posts = load_dataset("tiagozip/threads", "posts", split="train", streaming=True)
```

## format

| config   | notes                                   |
| -------- | --------------------------------------- |
| posts    | see below                               |
| profiles | snapshot, one row per profile, 16 files |

posts scraped before 2026-11-03 are split by the month they were posted, in `data/posts/created=YYYY-MM/*.parquet`. posts scraped after that are split by scrape day, in `data/posts/fetched=YYYY-MM-DD/*.parquet`. a post that was scraped again shows up once per scrape, so dedupe on `pk` and keep the latest `fetched_at`.

| column       | type     | notes                                    |
| ------------ | -------- | ---------------------------------------- |
| `pk`         | uint64   | post id                                  |
| `code`       | string   | shortcode from the post url              |
| `taken_at`   | datetime | when it was posted, UTC                  |
| `user_pk`    | uint64   | author id, joins to `profiles.pk`        |
| `username`   | string   |                                          |
| `text`       | string   |                                          |
| `likes`      | uint32   | counter at fetch time                    |
| `replies`    | uint32   | same                                     |
| `reposts`    | uint32   | same                                     |
| `quotes`     | uint32   | same                                     |
| `reshares`   | uint32   | same                                     |
| `is_reply`   | uint8    | 1 for replies                            |
| `reply_to`   | string   |                                          |
| `media_type` | uint8    | Threads' own `media_type` value          |
| `image`      | string   |                                          |
| `video`      | string   |                                          |
| `carousel`   | uint16   |                                          |
| `source`     | string   |                                          |
| `fetched_at` | datetime | when it was scraped, UTC                 |

profiles have `pk`, `username`, `full_name`, `bio`, `followers`, `verified`, `private`, `links`, `pic` and `fetched_at`.

## what this is not

- **nothing was scraped from 2026-11-22 15:57 UTC to 2026-12-02.** the scraper was stopped, so there are no `fetched=` folders for 2026-11-23 to 2026-12-01.

## license

[tiago.zip/license](https://tiago.zip/license/), version 1.2. in short:

- research, publishing, and training or evaluating ML models are all fine, and none of it needs approval.
- commercial use is fine too, but email [hi@tiago.zip](mailto:hi@tiago.zip) first saying who you are, which dataset you're using and what for.
- credit "Data from tiago.zip/datasets" wherever people see your work, whether that's a paper, a post, an app or a model card.
- don't republish, sell, mirror or rehost the data. link to [tiago.zip/datasets](https://tiago.zip/datasets) instead.
- don't use it to identify, track, profile or harass anyone.
- when you get a removal notice, delete those records from your copies within seven days.

### disclaimers

access can be revoked at any time and all data is provided as-is. this dataset contains personal information about real people, a lot of whom are not public figures. this dataset is not a reflection of the views of the author or the institutions they are affiliated with. please be respectful. every post in this dataset was publicly readable at the time it was fetched.

Threads is a trademark of its respective owner. this dataset is independent and unaffiliated.

### opting out

you may opt out at [optout.tiago.zip](https://optout.tiago.zip/).
