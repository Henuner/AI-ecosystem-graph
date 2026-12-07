---
license: cc-by-4.0
dataset_info:
  features:
  - name: version
    dtype: string
  - name: id
    dtype: string
  - name: category
    dtype: string
  - name: is_featured
    dtype: bool
  - name: date
    dtype: string
  - name: slug
    dtype: string
  - name: model_info
    struct:
    - name: name
      dtype: string
    - name: version
      dtype: string
  - name: raw_p
    dtype: string
  - name: media
    struct:
    - name: images
      sequence: string
  - name: spec
    struct:
    - name: width
      dtype: int64
    - name: height
      dtype: int64
    - name: ratio
      dtype: float64
    - name: duration
      dtype: float64
    - name: safety_rating
      dtype: string
  - name: i18n
    struct:
    - name: en
      struct:
      - name: p
        dtype: string
      - name: t
        dtype: string
      - name: tags
        sequence: string
    - name: zh
      struct:
      - name: p
        dtype: string
      - name: t
        dtype: string
      - name: tags
        sequence: string
  - name: platform
    dtype: string
  - name: sourceLink
    dtype: string
  - name: file_name
    dtype: string
configs:
- config_name: default
  data_files:
  - split: train
    path: metadata.jsonl
task_categories:
- text-to-image
language:
- en
- zh
tags:
- image-prompt
- gpt-image-2
- openai
- prompt-engineering
- prompt-dataset
- image-generation
pretty_name: Goku GPT Image 2 Prompts Dataset
size_categories:
- 10K<n<100K
---

# 🖼️ GPT Image 2 Prompt Dataset

[![Hugging Face Dataset](https://img.shields.io/badge/%F0%9F%A4%97-Hugging%20Face-yellow)](https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets) [![License: CC BY 4.0](https://img.shields.io/badge/License-CC_BY_4.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/) [![Dataset Size](https://img.shields.io/badge/Size-5GB%2B-blue)](https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets) [![Format](https://img.shields.io/badge/Format-JSONL%20%2F%20Images-green)](https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets)

> 🖼️ The ultimate GPT Image 2 prompt dataset (5GB+). 15,000+ image generation prompts with full metadata and preview images. Truly open source: No login, no ads, no redirection. Just pure data for AI image creators.

This project is a massive collection of prompts used for OpenAI's GPT Image 2 model and the resulting generated images. The entire dataset exceeds **5GB** and contains **15,000+ images**, all structured into a comprehensive dataset.

Due to GitHub's limitations with large file storage, the full dataset is hosted on Hugging Face. The Hugging Face repository contains the generated **images (.jpg)** and a highly structured **.jsonl file** that holds all prompt metadata.

**Download the full dataset here:**  
[https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets](https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets)

## 🌐 Online Viewer

No login required, lighting-fast response.  
👉 **[View Online](https://prompthub.gokuscraper.com/)**

## 📖 Introduction

Launched by **GokuOpenLab**, **gpt-image-2-prompts-datasets** is a prompt data infrastructure project created for developers and researchers.

In the current AI ecosystem, prompts are the new "productivity interface". However, reality reveals several issues:

- Prompt data is highly fragmented.
- There is a lack of unified structural standards.
- Retrieving and reusing prompts is difficult.
- They are not suitable for engineering and systematic utilization.

This project's goal is NOT just to "display prompts", but to:

> Transform internet prompts into **structured, calculable, and redistributable data assets.**

## 🚫 Our Manifesto

Before building this project, we analyzed the absolute chaos in the open-source community and decided to firmly say "NO":

- **NO to black-box prompt distribution:** Closed systems that don't provide structured data and forbid secondary usage.
- **NO to traffic-driven pseudo-open source:** Repositories using GitHub as clickbait while hiding core data behind private platforms or logins.
- **NO to uncomputable data formats:** Simple text displays that cannot be parsed by programs or used for model training.

## ✨ Why Goku Prompt Hub?

### 1️⃣ 100% Open Data

All collected data is fully accessible. There are no "preview versions" or locked contents.

- Direct download via Hugging Face.
- Seamless online browsing.

### 2️⃣ Structured Data System (.jsonl)

Our prompt data is stored in a structured JSONL format. Every single prompt undergoes unified parsing and standardization, connecting the image assets to their exact configurations.

*Example entry from our JSONL records:*

```json
{
  "version": "1.0",
  "id": "GI2_16591",
  "category": "Content Creation",
  "is_featured": false,
  "date": "",
  "slug": "chatgpt-japanese-app-tokyo-influencer",
  "model_info": { "name": "gpt-image-2", "version": "1.0" },
  "raw_p": "A realistic screenshot of the ChatGPT mobile app...",
  "media": {
    "images": ["gpt-image-2/images/3/GI2_16591_0.jpg", "gpt-image-2/images/3/GI2_16591_1.jpg"]
  },
  "spec": { "width": 514, "height": 1200, "ratio": 0.43, "safety_rating": "Safe for Work" },
  "i18n": {
    "zh": {
      "t": "ChatGPT日语版生成港区名媛",
      "p": "一张逼真的 Android 设备 ChatGPT 移动应用日语版手机截图...",
      "tags": ["ChatGPT", "AI绘画", "移动应用"]
    },
    "en": {
      "t": "ChatGPT Japanese App Generates Tokyo Influencer",
      "p": "A realistic screenshot of the ChatGPT mobile app...",
      "tags": ["ChatGPT", "AI Image", "Mobile App"]
    }
  },
  "platform": "atlascloud",
  "sourceLink": "https://static.atlascloud.ai/prompt/gpt-image2/images/14501_1.jpg",
  "file_name": "gpt-image-2/images/3/GI2_16591_0.jpg"
}
```

### 3️⃣ Developer Friendly

- **Unified JSON Schema**: JSONL perfectly formats logs into lines of JSON objects.
- **Database Ready**: Seamlessly import into SQLite, Supabase, or your local AI toolchains.
- **One-line Python Integration**: Load the dataset directly into a Pandas DataFrame in 1 second:

```python
import pandas as pd

# Load Goku's dataset instantly!
url = "https://huggingface.co/datasets/Goku-OpenLab/gpt-image-2-prompts-datasets/raw/main/metadata.jsonl"
df = pd.read_json(url, lines=True)
print(f"✅ Loaded {len(df)} structured image prompts!")
```


### 4️⃣ Open License (CC BY 4.0)

All data operates under the **CC BY 4.0 License**:

- ✔ Free to use
- ✔ Commercial use allowed
- ✔ Modification allowed
- ✔ Redistribution allowed
- ❗ **Attribute original source required**

## 📊 Data Overview

- **Total Prompts:** 15,600+
- **Languages:** English / Chinese
- **Target Models:** OpenAI GPT Image 2
- **Update Frequency:** Continuous automated syncs.

## 🛡️ Disclaimer

The prompts and metadata in this repository are sourced from public internet communities and are strictly intended for learning, research, and data structuring purposes.  
The copyright of the original generated content belongs to the original creators. This project only provides data curation, structured processing, classification, and indexing; it does not claim copyright over the original context.

If you are a copyright holder and believe there is an issue, please contact us via GitHub Issues or email. This project is not affiliated with Bytedance, OpenAI, Google, Anthropic, Midjourney, or any other specific model/platform.

## 🤝 Contributing

Welcome to Goku Prompt Hub!

- **Submit an Issue:** Report bad quality or broken prompts.
- **Submit a PR:** Contribute your high-quality prompt data.
- **Star the repo:** Show your support and push prompt data infrastructure forward!

---

*Happy Prompting!*
