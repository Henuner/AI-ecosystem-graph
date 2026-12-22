---
license: apache-2.0
language:
  - en
base_model: Qwen/Qwen3-ASR-0.6B
base_model_relation: finetune
pipeline_tag: audio-classification
tags:
  - turn-taking
  - end-of-turn
  - endpointing
  - barge-in
  - backchannel
  - interruption
  - voice-agent
  - full-duplex
  - voice-activity-projection
  - speech
  - srota
datasets:
  - otoearth/otoSpeech-full-duplex-280h
  - otoearth/otoSpeech-full-duplex-processed-141h
  - otoearth/otoSpeech-full-duplex-task-oriented-20h
  - otoearth/otoSpeech-full-duplex-task-oriented-v2
metrics:
  - roc_auc
model-index:
  - name: Srota-Turn
    results:
      - task:
          type: audio-classification
          name: End of turn (shift vs hold), AUC at +200 ms
        dataset:
          type: mundo-ai/turn-benchmark-dev
          name: TurnBench v2 (dev)
        metrics:
          - type: roc_auc
            value: 0.866
            name: EOT AUC @ 200 ms
      - task:
          type: audio-classification
          name: Interruption vs backchannel, AUC at +200 ms
        dataset:
          type: mundo-ai/turn-benchmark-dev
          name: TurnBench v2 (dev)
        metrics:
          - type: roc_auc
            value: 0.806
            name: INT AUC @ 200 ms
---

<img src="https://huggingface.co/Suraj527/srota-turn/resolve/main/assets/srota_turn_bird.png" width="56" align="left" alt="Srota-Turn bird" />

<h1>&nbsp;Srota-Turn: knows when to talk, and when to wait</h1>
<br clear="left"/>

**[TurnBench v2](https://turnbench.sesame.com/) · End-of-turn detection**

**#1 among models with openly licensed weights · #3 overall** (0.894 AUC at +200 ms). [How we compared licenses](https://huggingface.co/Suraj527/srota-turn/blob/main/TECHNICAL.md#turnbench-v2-ranking) · December 16, 2026

You pause to find the right word, and the voice agent starts talking over you. You say "mm-hm" to show you're listening, and it stops mid-sentence. Most voice agents decide when to speak by waiting for silence, or by reacting to any sound at all. Silence can't tell a pause from a finished thought, and sound can't tell a nod from someone who wants to speak.

Srota-Turn listens for what the speaker intends. It hears both sides of the call, caller and agent, and every 80 milliseconds it answers two questions:

- Is this person done talking, or still thinking?
- When they talk over the agent, do they want the floor, or are they just saying "mm-hm"?

The second question is where barge-in goes wrong today. An agent that stops for every sound keeps breaking off; one that ignores sound talks over people who are trying to interrupt.

## See it on a real call

<video controls width="100%" poster="https://huggingface.co/Suraj527/srota-turn/resolve/main/assets/srota_turn_poster.jpg" src="https://huggingface.co/Suraj527/srota-turn/resolve/main/assets/srota_turn_launch.mp4"></video>

## How well it works

We tested it on 17 recorded conversations with speakers it never heard in training, against a baseline that only uses voice activity (who is making sound, and when):

| Question | Srota-Turn | Voice activity alone |
|---|---:|---:|
| Done, or just pausing? | 0.825 | 0.575 |
| Real interruption, or "mm-hm"? | 0.808 | 0.533 |

We report AUC, where 1.0 means perfect separation and 0.5 is chance. On the [TurnBench v2](https://turnbench.sesame.com/) hidden test set, Srota-Turn scored **0.894** for end-of-turn detection and **0.831** for distinguishing interruptions from backchannels. Both scores are measured at +200 ms.

## What you get

- Open weights under Apache-2.0, free for commercial use.
- About 200M parameters, small enough to run on a CPU.
- Live decisions: each one uses only the audio heard so far.
- Streaming: push call audio as it arrives; each step costs about 65 ms on an Apple M1 CPU (30–40 ms with int8 weights), with the same scores as the benchmark runs.
- Two channels in (caller and agent) and two scores out for each speaker.

## Try it

```bash
pip install srota-turn soundfile      # Pipecat: pip install pipecat-srota-turn
```

```python
import soundfile as sf
from srota_turn import SrotaTurn

model = SrotaTurn.from_pretrained("Suraj527/srota-turn")    # GPU if available, else CPU
audio, sr = sf.read("call.wav", dtype="float32", always_2d=True)   # left = caller, right = agent
out = model.predict(audio[:, 0], audio[:, 1], sample_rate=sr)

out.user_eot   # per 80 ms frame: is the caller done talking?
out.user_int   # per 80 ms frame: is the caller's overlap a real interruption?
```

In an agent, read the caller's end-of-turn score about 200 ms after they stop, and reply once it passes 0.31. While the agent is speaking, read the caller's interruption score: above 0.22, stop and listen; below it, keep talking. Tune both numbers on a few of your own calls.

## Srota model family

| Model | Best for | What it does |
|---|---|---|
| **Srota-Turn** (this model) | Two-channel English calls | Tells a pause from a finished turn and a listening cue from an interruption. |
| **[Srota](https://huggingface.co/moorlee/qwen3-asr-0.6b-hinglish)** | General Hinglish speech recognition | Transcribes both conversations and technical tutorials. |
| **[Srota-Conv](https://huggingface.co/moorlee/qwen3-asr-0.6b-hinglish-hiacc-v1)** | Conversational Hinglish | Transcribes everyday conversations. Fine-tuned on HiACC. |
| **[Srota-Tutorial](https://huggingface.co/moorlee/qwen3-asr-0.6b-hinglish-openslr104-v2)** | Technical Hinglish tutorials | Transcribes instructional speech. Fine-tuned on OpenSLR-104. |

**[Srota — voice dictation for Mac](https://susrota.com/)** lets you dictate directly into any app. Transcription runs entirely on your Mac.

## Tell us what you're building

If you try Srota-Turn, or are thinking about it, tell us about your use case in [this thread](https://huggingface.co/Suraj527/srota-turn/discussions/1): what you're building, which stack you use, and what breaks today. It's optional and takes two minutes. For help tuning it to your calls, email surajprasad8977@gmail.com.

## Limits

- English only, with two speakers on separate channels.
- A research release: tested on recorded calls, not yet in a live product.
- On a CPU each decision takes about 0.1 to 0.25 seconds today. We're working on making it faster.

## More

Training, data, full benchmark tables and figures are in [TECHNICAL.md](https://huggingface.co/Suraj527/srota-turn/blob/main/TECHNICAL.md). The encoder comes from Qwen3-ASR-0.6B (Apache-2.0). Training data: otoSpeech full-duplex corpora (otoearth, CC BY 4.0) and Open Yap 1K, used under its data use agreement. Built by [Srota](https://www.susrota.com/).
