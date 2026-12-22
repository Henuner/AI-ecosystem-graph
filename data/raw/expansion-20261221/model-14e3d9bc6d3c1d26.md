---
license: cc-by-4.0
language:
  - en
  - es
  - fr
  - de
  - bg
  - hr
  - cs
  - da
  - nl
  - et
  - fi
  - el
  - hu
  - it
  - lv
  - lt
  - mt
  - pl
  - pt
  - ro
  - sk
  - sl
  - sv
  - ru
  - uk
base_model:
- nvidia/parakeet-tdt-0.6b-v3
library_name: onnx-asr
pipeline_tag: automatic-speech-recognition
tags:
- automatic-speech-recognition
- asr
- onnx
- onnx-asr
---

# Parakeet TDT 0.6B v3 ONNX

> [!NOTE]
> **December 20, 2026** · Improved transcription accuracy and INT8 quantization. Added mixed FP16 support. [Previous version](https://huggingface.co/istupakov/parakeet-tdt-0.6b-v3-onnx/tree/onnx-asr-v0.13)

ONNX export of [NVIDIA Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) for [onnx-asr](https://github.com/istupakov/onnx-asr). It transcribes 25 European languages with automatic punctuation and capitalization. The model does not support manual language selection.

## Quick start

```sh
pip install "onnx-asr[cpu,hub]"
```

This quick start uses CPU. See [Hardware acceleration](https://istupakov.github.io/onnx-asr/installation/#hardware-acceleration) for CUDA, TensorRT, WebGPU, MLX, and other options. Availability depends on the model and export variant.

```py
import onnx_asr

model = onnx_asr.load_model("nemo-parakeet-tdt-0.6b-v3")
print(model.recognize("test.wav"))
```

## Model precision

FP32 is the default. INT8 reduces model size and is recommended for CPU inference.

```py
model = onnx_asr.load_model("nemo-parakeet-tdt-0.6b-v3", quantization="int8")
```

### FP16

For CUDA inference, pass `quantization="fp16"` and `providers=["CUDAExecutionProvider"]` to `load_model()`. The mixed FP16 export keeps the model inputs and outputs in their original types.

See [Hardware acceleration](https://istupakov.github.io/onnx-asr/installation/#hardware-acceleration) for provider configuration.

## Long recordings

Each segment can be up to 399 seconds long.
Available memory may require shorter segments.

Attach a VAD model to transcribe speech segments and get their start and end times in seconds:

```py
vad = onnx_asr.load_vad("silero-vad")
for segment in model.with_vad(vad).recognize("long.wav"):
    print(segment.start, segment.end, segment.text)
```

See the [Usage guide](https://istupakov.github.io/onnx-asr/usage/) and [VAD options](https://istupakov.github.io/onnx-asr/usage/#vad-voice-activity-detection).

## Export to ONNX

Follow the [NeMo conversion guide](https://istupakov.github.io/onnx-asr/conversion/#nvidia-nemo-conformerfastconformerparakeet) with checkpoint `nvidia/parakeet-tdt-0.6b-v3`.
