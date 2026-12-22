---
dataset_info:
  features:
  - name: audio
    dtype:
      audio:
        sampling_rate: 16000
  - name: gender
    dtype: string
  - name: dialect
    dtype: string
  splits:
  - name: train
    num_bytes: 2402349239.0223513
    num_examples: 11752
  - name: validation
    num_bytes: 596955284.5559692
    num_examples: 2982
  - name: test
    num_bytes: 1012352875.5041667
    num_examples: 4978
  download_size: 3890798021
  dataset_size: 4011657399.082487
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: validation
    path: data/validation-*
  - split: test
    path: data/test-*
license: apache-2.0
task_categories:
- audio-classification
language:
- vi
---

```py
import datasets as hugDS
import pandas as pd
import os
os.environ["HF_HUB_ENABLE_HF_TRANSFER"] = "1"
from df.io import resample
from df.enhance import enhance, init_df
import torch
import warnings

df_model, df_state, _ = init_df()

SAMPLING_RATE = 16_000

def normalize_vietmed(example):
    global vietmed_info
    example["gender"] = vietmed_info[vietmed_info["Speaker ID"] == example["Speaker ID"]]["Gender"].values[0].lower()
    example["dialect"] = vietmed_info[vietmed_info["Speaker ID"] == example["Speaker ID"]]["Accent"].values[0]
    if "Central" in example["dialect"]:
        example["dialect"] = "highland central dialect" if example["dialect"] == "Central Highland" else "central dialect"
    else:
        example["dialect"] = "northern dialect" if "North" in example["dialect"] else "southern dialect"
    del example["transcription"]
    del example["Speaker ID"]
    
    audio = resample(torch.from_numpy(example["audio"]["array"]).unsqueeze(0).float(), example["audio"]["sampling_rate"], df_state.sr())
    enhanced = enhance(df_model, df_state, audio)
    enhanced = resample(enhanced, df_state.sr(), SAMPLING_RATE).squeeze().numpy()
    example["audio"]["array"] = enhanced
    example["audio"]["sampling_rate"] = SAMPLING_RATE

    return example

vietmed_info =  pd.read_csv("https://huggingface.co/datasets/doof-ferb/VietMed_labeled/raw/main/info.csv")
with warnings.catch_warnings():
    warnings.simplefilter("ignore")
    vietmed = hugDS.load_dataset("doof-ferb/VietMed_labeled").map(normalize_vietmed)
```

```py
vietmed = vietmed.cast_column("audio", hugDS.Audio(sampling_rate=SAMPLING_RATE))
dataset = hugDS.load_dataset("doof-ferb/LSVSC") \
    .cast_column("audio", hugDS.Audio(sampling_rate=SAMPLING_RATE)) \
    .select_columns(["audio", "gender", "dialect"])
north_subset = dataset["train"].filter(lambda example: example["dialect"] == "northern dialect").shuffle(seed=42)
central_south_subset = dataset["train"].filter(lambda example: example["dialect"] in ["central dialect", "highland central dialect", "southern dialect"])

male_secs, female_secs = 0, 0
north_secs = 6 * 3600
def male_subset_filter(example):
    global male_secs
    cond = example["gender"] == "male" and male_secs <= north_secs / 2
    male_secs += len(example["audio"])
    return cond

def female_subset_filter(example):
    global female_secs
    cond = example["gender"] == "female" and female_secs <= north_secs / 2
    female_secs += len(example["audio"])
    return cond

north_male_subset = north_subset.filter(male_subset_filter)
north_female_subset = north_subset.filter(female_subset_filter)

train_dataset = hugDS.concatenate_datasets([
    north_male_subset,
    north_female_subset,
    central_south_subset,
    vietmed["train"]
]).shuffle(seed=42)

validation_dataset = hugDS.concatenate_datasets([
    dataset["validation"].shuffle(seed=42).select(range(1500)),
    vietmed["validation"].shuffle(seed=42).select(range(1500))
])
test_dataset = hugDS.concatenate_datasets([
    dataset["test"].shuffle(seed=42).select(range(2500)),
    vietmed["test"].shuffle(seed=42).select(range(2500))
])

final_dataset = hugDS.DatasetDict({
    "train": train_dataset,
    "validation": validation_dataset,
    "test": test_dataset
}).filter(lambda example: example["gender"] is not None and example["dialect"] is not None)
```

```py
final_dataset.push_to_hub("hr16/ViSpeech-Gender-Dialect-Classification", max_shard_size="1GB")
```