---
datasets:
- amphion/Emilia-Dataset
- nvidia/hifitts-2
- sarulab-speech/commonvoice22_sidon
- ylacombe/cml-tts
- ai4bharat/indicvoices_r
- Aalto-Speech-Synthesis/Nord-Parl-TTS
- disco-eth/WorldSpeech
- disco-eth/EuroSpeech
- issai/KazakhTTS
- TeraTTS/webinars
- NCSpeech/YO-CPT-ru
- capleaf/viVoice
- ai4bharat/Rasa
- the-cramer-project/Akylai_voice_dataset_mk4_Base
- MBZUAI/ClArTTS
- voice-biomarkers/openslr-32-hq-SA-languages-Afrikaans
- CoRal-project/coral-tts
- google/WaxalNLP
- MahtaFetrat/Mana-TTS
- issai/TatarTTS
- langswap/dialogs-ru-emotional-conversations
- techiaith/bu-tts-cy-en
- k2speech/FeruzaSpeech
language:
- af
- am
- ar
- as
- az
- ba
- be
- bg
- bn
- bs
- ca
- cmn
- cs
- cy
- da
- de
- el
- en
- es
- et
- eu
- fa
- fi
- fr
- ga
- gn
- gu
- he
- hi
- hr
- hu
- hy
- id
- is
- it
- ja
- ka
- kk
- kn
- ko
- ku
- ky
- lt
- lv
- mi
- mk
- ml
- mn
- mr
- ms
- mt
- nb
- ne
- nl
- no
- om
- or
- pa
- pl
- pt
- ro
- ru
- sd
- sk
- sl
- sq
- sr
- sv
- sw
- ta
- te
- th
- ti
- tr
- tt
- ug
- uk
- ur
- uz
- vi
- yue
- zh
license: cc-by-nc-4.0
pipeline_tag: text-to-speech
library_name: voxtream
tags:
- text-to-speech
- zero-shot
- streaming
- multilingual
- gguf
---

# Model Card for VoXtream3

VoXtream3 is a zero-shot, full-stream text-to-speech model that speaks 80 languages in the voice of a short prompt recorded in any language. It starts speaking from the first words of a text that is still being written, its speaking rate can be changed while it speaks, and it runs in real time on a single CPU core. It was introduced in the paper [VoXtream3: Efficient Streaming Multilingual TTS](https://arxiv.org/pdf/2612.07804).

- **80 languages**, low-resource ones included: all but one of the 72 that FLEURS covers reach a CER below 10%. A voice prompt in one language can speak any other, and a text may switch language within an utterance.
- **Full streaming**: text goes in word by word and audio comes out frame by frame. The first audio packet comes after 20 ms, and generation runs more than 10x faster than real time on an RTX 3090 GPU.
- **Dynamic speaking-rate control**: duration distribution guidance follows a target rate in syllables per second, and the target can change mid-utterance.
- **CPU inference**: real-time streaming on a single CPU core with GGUF (q8_0) and llama.cpp.
- **Long-form generation**: up to 5 minutes of speech, with a WER below 2% on the LibriSpeech-Long benchmark.

**Developed by:** Nikita Torgashov, Gustav Eje Henter, Gabriel Skantze

### Model Sources

- **Repository:** [https://github.com/herimor/voxtream](https://github.com/herimor/voxtream)
- **Live demo:** [GPU](https://huggingface.co/spaces/herimor/voxtream3), [CPU](https://huggingface.co/spaces/herimor/voxtream3-q8)
- **Voice prompts:** [herimor/voxtream3-prompts](https://huggingface.co/datasets/herimor/voxtream3-prompts), a male and a female voice for each language
- **Paper:** [https://arxiv.org/pdf/2612.07804](https://arxiv.org/pdf/2612.07804) 

### Files

- `model.safetensors`, `config.json`: the model weights and config, with the codes of its languages.
- `phoneme_vocab.json`: the phoneme vocabulary the training data was built with.
- `*-q8_0.gguf`, `voxtream_gguf.json`: the temporal transformer, depth transformer, MoG head and Mimi decoder transformer for llama.cpp.
- `model_cpu.safetensors`: the rest of the model, which runs in PyTorch next to the GGUF files on a CPU.

## Get started

### Installation

The English text is phonemized by the espeak-ng of the system:

```bash
# Debian-like distributions (Ubuntu, Mint, ...)
apt-get install espeak-ng
# RedHat-like distributions (CentOS, Fedora, ...)
yum install espeak-ng
# macOS
brew install espeak-ng
```

Python 3.10 or newer:

```bash
pip install "voxtream>=0.3.0"
```

The package brings the text front ends of all the languages and the example voices; its default generator config (`configs/generator.json`) is VoXtream3.

### Usage

* Prompt audio: 3-15 seconds of the target voice, in any language. Up to 20 seconds is used; longer audio is trimmed.
* Text: what the model says.
* Language: the language of the text, by its code (`de`, `fr`, `cmn`, ...); English by default.
* Speaking rate (optional): the target rate in syllables per second.

#### Another language in the voice of an English prompt
```bash
voxtream \
    --prompt-audio assets/audio/english_male.flac \
    --language de \
    --text "Diese Stimme wurde auf Englisch aufgenommen und spricht jetzt Deutsch." \
    --output "output_de.wav"
```

#### Full streaming (slow speech, 2 syllables per second)
```bash
voxtream \
    --prompt-audio assets/audio/english_female.flac \
    --text "Staff do not always do enough to prevent violence." \
    --output "full_stream_2sps.wav" \
    --full-stream \
    --spk-rate 2.0
```

#### Python
```python
import json
from pathlib import Path

import numpy as np
import soundfile as sf

from voxtream.generator import SpeechGenerator, SpeechGeneratorConfig
from voxtream.resources import find_file

with open(find_file("configs/generator.json")) as f:
    config = SpeechGeneratorConfig(**json.load(f))
with open(find_file("configs/speaking_rate.json")) as f:
    spk_rate_config = json.load(f)
speech_generator = SpeechGenerator(config, spk_rate_config)

frames = [
    audio_frame
    for audio_frame, _ in speech_generator.generate_stream(
        prompt_audio_path=Path("assets/audio/english_male.flac"),
        text="Esta voz fue grabada en inglés y ahora habla español.",
        language="es",
    )
]
sf.write("output_es.wav", np.concatenate(frames), config.mimi_sr)
```

A text that switches language is given as `(language, text)` pairs, which `voxtream.utils.text.language_detection.LanguageDetector` finds in a plain text. The [repository](https://github.com/herimor/voxtream) shows code-switching, the speaking-rate iterator, prompt enhancement and the gradio demo.

#### CPU inference with llama.cpp (int8)

Without a GPU the same commands run the transformer stacks from the GGUF files through llama.cpp. The CPU threads are `cpu_threads` of the generator config.

* Note: the first run takes longer: it downloads the weights and warms up the model graph.

## Evaluation

Zero-shot TTS on the SEED test-en set:

| Model | WER (%) | SPK-SIM | UTMOS |
| :-: | :-: | :-: | :-: |
| [VoXtream2.5](https://huggingface.co/herimor/voxtream2.5) | 1.34 | 0.714 | 3.89 |
| VoXtream3 | 1.14 | 0.718 | 3.96 |

## Training Data

The model was trained from scratch on English ([Emilia](https://huggingface.co/datasets/amphion/Emilia-Dataset) and [HiFiTTS-2](https://huggingface.co/datasets/nvidia/hifitts-2), as VoXtream2.5) and on the multilingual corpora listed in the metadata of this card: Common Voice (restored with Sidon), the other languages of Emilia, CML-TTS, IndicVoices-R, Nord-Parl-TTS, WorldSpeech, EuroSpeech, KazakhTTS2, Webinars, YO-CPT-ru, viVoice, smaller single-language corpora from the Hub, and SASPEECH ([OpenSLR 134](https://openslr.org/134/)). The text of every language was phonemized by the front end the model reads it with at inference. Several of the corpora allow non-commercial use only.

### Out-of-Scope Use

Any organization or individual is prohibited from using this model to generate someone's speech without their consent, including but not limited to government leaders, political figures, and celebrities. If you do not comply with this item, you could be in violation of copyright laws.

## Citation

```bibtex
@article{torgashov2026voxtream3,
  author    = {Torgashov, Nikita and Henter, Gustav Eje and Skantze, Gabriel},
  title     = {Vo{X}tream3: {E}fficient {S}treaming {M}ultilingual {TTS}},
  journal   = {arXiv:2612.07804},
  year      = {2026}
}

@article{torgashov2026voxtream2,
  author    = {Torgashov, Nikita and Henter, Gustav Eje and Skantze, Gabriel},
  title     = {Vo{X}tream2: Full-stream TTS with dynamic speaking rate control},
  journal   = {arXiv:2603.13518},
  year      = {2026}
}

@inproceedings{torgashov2026voxtream,
  title={Vo{X}tream: Full-Stream Text-to-Speech with Extremely Low Latency},
  author={Torgashov, Nikita and Henter, Gustav Eje and Skantze, Gabriel},
  booktitle={Proc. IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  year={2026},
  url={https://arxiv.org/abs/2509.15969}
}
```
