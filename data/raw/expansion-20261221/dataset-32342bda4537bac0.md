---
pretty_name: discourse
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
  - text-classification
  - text-generation
tags:
  - social-media
  - forums
  - discourse
configs:
  - config_name: posts
    default: true
    data_files:
      - split: train
        path: data/posts/*.parquet
  - config_name: topics
    data_files:
      - split: train
        path: data/topics/*.parquet
  - config_name: users
    data_files:
      - split: train
        path: data/users.parquet
  - config_name: categories
    data_files:
      - split: train
        path: data/categories.parquet
  - config_name: sites
    data_files:
      - split: train
        path: data/sites.parquet
---

# Discourse forums scrape

public topics and posts from thousands of self-hosted [Discourse](https://www.discourse.org) forums. exported every 8th of each month. [tiago.zip/datasets](https://tiago.zip/datasets)

```python
from datasets import load_dataset

posts = load_dataset("tiagozip/discourse", "posts", split="train", streaming=True)
users = load_dataset("tiagozip/discourse", "users", split="train")
```

## format

| config     | rows | first to last month | notes |
| ---------- | ---- | ------------------- | ----- |
| posts      | 716,409,100 | 1990-01 to 2026-12 | by month the post was written |
| topics     | 34,688,119 | 1990-01 to 2026-12 | by month the topic was created |
| users      | 6,513,786 |  | one row per user per forum |
| categories | 132,267 |  | one row per category per forum |
| sites      | 6,758 |  | one row per forum |

the row counts and months above are filled in from the export itself, after the filters below. configs split by month keep a busy month in its own file, `YYYY-MM.parquet`, and merge quieter months so each file is roughly 256MB to 1GB. a merged file is named after its first and last month, like `2003-06_2010-04.parquet`.

### posts

`site` (forum hostname), `id`, `topic_id`, `post_number`, `reply_to_post_number`, `category_id`, `topic_title`,
`user_id`, `username`, `name`, `created_at`, `updated_at`, `raw` (the post's markdown source), `reply_count`,
`quote_count`, `reads`, `likes`, `score`, `seen` (when it was fetched).

ids are only unique within one forum, so join on `(site, id)`.

### topics

`site`, `id`, `title`, `slug`, `category_id`, `tags`, `archetype`, `created_at`, `last_posted_at`, `posts_count`,
`reply_count`, `views`, `like_count`, `closed`, `pinned`, `has_accepted_answer`, `excerpt`, `seen`.

### users, categories and sites

`users` has `site`, `id`, `username`, `name`, `title`, `post_count`, `topic_count`, `likes_received` and `seen`.
`sites` has each forum's title, description, Discourse version, locale and the totals the forum reports about itself.

### what was removed

forums that require a login to read are left out completely. `users` leaves out read time, days visited and likes given.

## what this is not

- **not complete.** forums were found by crawling links between them and public lists, so plenty of Discourse forums are missing, and older posts on large forums may not have been reached yet.

- **counters are snapshots.** `reads`, `likes`, `views` and the other counters are whatever the forum reported at `seen`.

- **`unknown.parquet`** holds the rows whose date is missing or impossible, such as year 1 or year 4311.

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
the author or the institutions they are affiliated with. please be respectful. every post in this dataset was publicly readable at the time it was fetched, and all scraping was done unauthenticated.

Discourse and associated marks are trademarks of their respective owners. this dataset is independent and unaffiliated.

### opting out

you may opt out at [optout.tiago.zip](https://optout.tiago.zip/).

## citation

```bibtex
@misc{discourse,
  title  = {discourse: a corpus of public Discourse forum posts},
  author = {tiagozip},
  year   = {2026},
  url    = {https://huggingface.co/datasets/tiagozip/discourse}
}
```
