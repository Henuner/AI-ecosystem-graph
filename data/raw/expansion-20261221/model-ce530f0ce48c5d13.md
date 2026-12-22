---
language:
- en
- lir
tags:
- audio-classification
- speech
- wav2vec2
- xls-r
- kolokwa
- koloqua
- liberian-english
- african-languages
datasets:
- michsethowusu/kolokwa-speech-text
- michsethowusu/liberian-english-speech
pipeline_tag: audio-classification
library_name: transformers
license: mit
---

# Kolokwa vs. Formal Liberian English Audio Classifier

This model is a fine-tuned [`facebook/wav2vec2-xls-r-300m`](https://huggingface.co/facebook/wav2vec2-xls-r-300m) for **binary dialect classification and pairwise register ranking** between:
- **`pure_kolokwa` (Class 1):** Authentic Liberian Pidgin English (Kolokwa / Koloqua) as spoken natively across Liberia.
- **`formal_liberian_english` (Class 0):** Standard broadcast, academic, and formal Liberian English.

It operates **directly on raw audio waveforms (16 kHz mono)** with zero transcripts required.

---

## Model Details

- **Base Architecture:** `facebook/wav2vec2-xls-r-300m`
- **Training Strategy:** Frozen convolutional feature extractor (`model.freeze_feature_encoder()`), fine-tuned upper Transformer encoder layers + classification head with `classifier_proj_size=256`.
- **Audio Sample Rate:** 16,000 Hz mono (automatically resampled from any input format).
- **Target Classes:**
  - `0`: `formal_liberian_english`
  - `1`: `pure_kolokwa`

---

## Training & Evaluation Data

- **Total Audio:** **20.34 hours** (12,803 balanced utterances, 3–6s clips).
  - **Class 1 (Pure Kolokwa):** 333 native recorded audio programs from the *LIRNHGP1DA* Liberian Kolokwa corpus (~11.02 hours).
  - **Class 0 (Formal Liberian English):** Formal Liberian English speech from `michsethowusu/kolokwa-speech-text` (~11.02 hours).
- **Split:** 85% train (17.08 h / 10,739 clips), 15% validation (3.26 h / 2,064 clips).
- **Speaker Disjointness:** Partitioned strictly by recording and chapter to guarantee zero speaker/session leakage in evaluation.

### Evaluation Metrics (Unseen Validation Set)
- **Accuracy:** **100.0%**
- **F1 Score:** **1.0000**
- **ROC-AUC:** **1.0000**
- **Loss:** `0.0039`

---

## Quickstart

### 1. Using Hugging Face Transformers Pipeline

```python
from transformers import pipeline

classifier = pipeline(
    "audio-classification", 
    model="AfriSpeech/kolokwa-classifier"
)

# Score any audio file (WAV, MP3, FLAC, M4A)
result = classifier("audio_sample.mp3")
print(result)
# Output:
# [{label: pure_kolokwa, score: 0.9964}, {label: formal_liberian_english, score: 0.0036}]
```

### 2. Pairwise Audio Comparator (Pick Between Two Audios)

```python
import torch
import soundfile as sf
import numpy as np
from transformers import AutoFeatureExtractor, AutoModelForAudioClassification

model_id = "AfriSpeech/kolokwa-classifier"
feature_extractor = AutoFeatureExtractor.from_pretrained(model_id)
model = AutoModelForAudioClassification.from_pretrained(model_id)
model.eval()

def score_clip(path):
    speech, sr = sf.read(path)
    inputs = feature_extractor(speech, sampling_rate=16000, return_tensors="pt")
    with torch.no_grad():
        logits = model(**inputs).logits
        probs = torch.softmax(logits, dim=-1)[0]
    return float(probs[1]) # P(Kolokwa)

def pick_between_two_audios(audio_a, audio_b):
    p_a = score_clip(audio_a)
    p_b = score_clip(audio_b)
    winner = "Audio A" if p_a > p_b else "Audio B"
    return {
        "more_kolokwa": winner,
        "score_a": p_a,
        "score_b": p_b,
        "margin": abs(p_a - p_b)
    }

print(pick_between_two_audios("clip1.wav", "clip2.wav"))
```

---

## Citation & Acknowledgements

Developed under the **AfriSpeech** initiative for low-resource African language speech intelligence and speech recognition filtering.
