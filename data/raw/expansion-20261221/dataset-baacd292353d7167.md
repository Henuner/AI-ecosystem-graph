---
license: cc-by-nc-4.0
task_categories:
  - image-classification
  - image-to-text
language:
  - zh
tags:
  - travel
  - photography
  - xiaohongshu
  - china
  - southeast-asia
size_categories:
  - 10K<n<100K
---

# XHS Travel Photos

Travel photography from Xiaohongshu (Little Red Book) across 19 destinations in China and Southeast Asia.

## Dataset Summary

| Metric | Count |
|--------|-------|
| Notes | 2,882 |
| Images | 28,005 |
| Total size | 7.3 GB |
| Keyword folders | 19 |

## Destinations

| Folder | Notes |
|--------|-------|
| bali | 190 |
| cambodia_angkor | 200 |
| chengdu | 20 |
| chiang_mai | 213 |
| chongqing | 194 |
| guilin | 225 |
| hainan_sanya | 212 |
| indonesia | 215 |
| laos | 209 |
| malaysia | 198 |
| myanmar | 122 |
| philippines | 210 |
| singapore | 51 |
| thailand | 115 |
| tibet | 231 |
| vietnam | 20 |
| xinjiang | 20 |
| xishuangbanna | 20 |
| yunnan | 217 |

## Files

- **`notes.jsonl`** — One row per note (post metadata, engagement counts, tags)
- **`images.jsonl`** — One row per image (dimensions, file size, HF URL, source URL)
- **`{folder}/{note_id}/{N}.jpg`** — Image files organized by destination and note

## Loading

```python
import json

# Load notes
notes = [json.loads(line) for line in open("notes.jsonl")]

# Load images
images = [json.loads(line) for line in open("images.jsonl")]

# Filter by destination
bali_notes = [n for n in notes if n["keyword_folder"] == "bali"]
```

## Fields

### notes.jsonl

| Field | Type | Description |
|-------|------|-------------|
| note_id | string | XHS note ID (primary key) |
| title | string | Post title |
| description | string | Full post text |
| note_url | string | Original XHS URL |
| source_keyword | string | Search query used to find this note |
| keyword_folder | string | Destination folder name |
| tags | string[] | Hashtags |
| user_id | string | Author's XHS user ID |
| user_nickname | string | Author's display name |
| liked_count | int | Likes |
| collected_count | int | Saves/bookmarks |
| comment_count | int | Comments |
| share_count | int | Shares |
| posted_at | string | ISO-8601 post date |
| total_images | int | Number of images in the note |

### images.jsonl

| Field | Type | Description |
|-------|------|-------------|
| note_id | string | Parent note ID |
| image_index | int | 0-based position within the note |
| filename | string | e.g. "0.jpg" |
| hf_url | string | Direct HuggingFace URL |
| hf_path | string | Path within this repo |
| width | int | Pixel width |
| height | int | Pixel height |
| file_size_bytes | int | File size |
