---
language:
- ru
license: apache-2.0
tags:
- not-for-all-audiences
- art
- humour
- fun
- jokes
- 2ch
- imageboard
- discussion
- forum
- natural-language-understanding
- dialogue
annotation_creators:
- crowdsourced
- original
language_creators:
- crowdsourced
- original
language_details: ru-RU
pretty_name: branch
size_categories:
- 1M<n<10M
task_categories:
- text-generation
- feature-extraction
- text-retrieval
task_ids:
- dialogue-modeling
- dialogue-generation
- language-modeling
- conversational
configs:
- config_name: default
  data_files:
  - split: main
    path: index.tsv
dataset_info:
  features:
    - name: thread
      dtype: int32
    - name: title
      dtype: string
    - name: date
      dtype: string
    - name: board
      dtype: string
    - name: stars
      dtype: int32
    - name: folder
      dtype: string
  config_name: default
  splits:
    - name: main
      num_bytes: 895005781
      num_examples: 1246296
  download_size: 65657828139
  dataset_size: 65657828139
---

# Dataset card for branch

## Table of contents

- [Dataset description](#dataset-description)
    - [Dataset summary](#dataset-summary)
- [Dataset structure](#dataset-structure)
    - [Dataset instance](#dataset-instance)
    - [Dataset fields](#dataset-fields)
- [Contribution](#contribution)

## Dataset description

- **Homepage:** [branch homepage](https://huggingface.co/datasets/zeio/branch)
- **Repository:** [branch repository](https://huggingface.co/datasets/zeio/branch)
- **Point of contact:** [Zeio Nara](mailto:zeionara@gmail.com)
- **Dataset version:** `31.12.2025`

### Dataset summary

This dataset contains threads parsed from `/b/` board of [arhivach][arhivach], which in turn pulls data from [2ch][2ch]. The dataset is regularly updated.

The dataset consists of two parts:

- **index.tsv** - a registry, which lists all pulled threads;
- **threads** - files with threads content, threads are grouped into batches, each batch contains 10000 elements (maximum number of files in a directory allowed by `git`). Since `huggingface` doesn't allow to store more than 1000000 files in a single repo, there is [the other repo](https://huggingface.co/datasets/zeio/branch2), which contains threads violating this requirement.

## Dataset structure

### Data instance

An example of an entry from the dataset is given below:

```json
{
  "thread": 47,
  "title": "- Сап, Антоны, на связи мудило ОП треда нищебродских наушников. Купил всё-таки эти Sennheiser HD 201 (вместе с ними бесплатно по акции был китайский портативный усилок FiiO e3 не ожидал от него ничего необычного, просто интересно было. Сегодня привезли, сперва пробую подключить без усилка к китайской балалайке Texet T-479. Послушал, вполне годно. Подключил усилок — вообще заебца! Громкости хватает с головой, звук отличный, басы присутствуют, верха прозрачные. Тест"
  "date": "04-12-2012",
  "board": "/b/",
  "stars": 315,
  "folder": 00000000-00009999
}
```

### Data fields

Each dataset entry therefore consists of the following fields:

- `thread` - thread id, which can be used to access thread on [arhivach][arhivach] by navigating to `/thread/{thread}/`;
- `title` - the beginning of oppost in the thread, which is displayed in board catalog;
- `date` - oppost publication date, in format `DD-MM-YYY`;
- `board` - board identifier, on which the thread was created;
- `stars` - number of stars assigned to thread by viewers;
- `folder` - folder in the `threads` directory, in which the thread is stored.

## Contribution

You can contribute by pulling latest threads from [arhivach][arhivach] to update the dataset. For doing this, there is [another project][much]. After installation, perform the following actions from the dataset folder, which should have symbolic link to the [much][much] python module:

1. Identify id of the last downloaded thread:

```sh
tail -n 1 index.tsv | awk '{ print $1 }'
```

2. Open [arhivach][arhivach] and manually find offset to the thread with this id. Increasing offset involves moving farther to old threads, and decreasing the thread ids which appear on the page.

3. Update `index.tsv` by listing threads from this offset to the end:

```sh
python -m much filter -t 20 -i index.tsv -s $OFFSET
```

4. Pull threads content:

```sh
python -m much grab -n 20
```

5. Update `folder` column:

```sh
python -m much update-folder-column
```

[2ch]: https://2ch.org/b/
[arhivach]: https://arhivach.vc/
[much]: https://github.com/zeionara/much
