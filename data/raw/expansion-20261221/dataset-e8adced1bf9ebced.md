---
license: other
task_categories:
- text-generation
- summarization
- translation
language:
- en
- ja
- zh
- hi
- es
tags:
- news
- tech
- ai
- articles
- journalism
size_categories:
- 10K<n<100K
---

# Android Times — Articles Dataset Archive

Private dataset containing synthesized and processed article archives, multi-language transcripts, metadata, and editorial assets for **Android Times**.

## Dataset Structure

```
articles/
├── en-US/              # English (United States) localized articles & scripts
├── ja-JP/              # Japanese localized articles & scripts
├── en-AU/              # Australian localized articles
├── en-CN/              # China localized English articles
├── en-EU/              # European localized articles
├── en-IN/              # Indian localized articles
├── en-ME/              # Middle East localized articles
├── en-PK/              # Pakistan localized articles
├── en-RU/              # Russia localized English articles
├── en-UA/              # Ukraine localized articles
├── en-ZA/              # South Africa localized articles
└── docs/               # System documentation & pipeline metadata
```

## Content per Article Entry

Each article folder typically contains:
- `script_long.md` / `script_long.json`: Full-length broadcast script and structured content.
- `script_middle.md`: Medium-length video script for YouTube broadcasts.
- `script_short.md`: Short-form script for TikTok / YouTube Shorts / Reels.
- Clean text extracts and metadata records.

## Usage & Access

This repository is **Private** and proprietary to Android Times.
