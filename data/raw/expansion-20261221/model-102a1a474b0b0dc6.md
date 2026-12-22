---
quantized_by: bartowski
pipeline_tag: text-generation
language:
- tr
license_name: llama3
tags:
- medical
- turkish
- unsloth
- doctor
- question-answering
base_model_relation: quantized
base_model: kayrab/Turkish-Llama-8b-Doktor
datasets:
- kayrab/patient-doctor-qa-tr-297929
license: other
---

## Llamacpp imatrix Quantizations of Turkish-Llama-8b-Doktor by kayrab

Using <a href="https://github.com/ggml-org/llama.cpp/">llama.cpp</a> release <a href="https://github.com/ggml-org/llama.cpp/releases/tag/b12951">b12951</a> for quantization.

Original model: https://huggingface.co/kayrab/Turkish-Llama-8b-Doktor

<p>A Turkish-language chat model fine-tuned from the Turkish-Llama-8b-Instruct model, a Llama 3 derivative, on a Turkish patient-doctor question-and-answer dataset. It is built to answer patients' health questions in Turkish in a doctor's style. <em>(AI generated)</em></p>

**Model details:**
- Parameter count: 8B (source checkpoint)
- Input support: text
- Speculative decoding: no
- imatrix: yes - [details](#imatrix)

[How to run](#how-to-run)

## Prompt format

```
<|begin_of_text|><|start_header_id|>system<|end_header_id|>

{system_prompt}<|eot_id|><|start_header_id|>user<|end_header_id|>

{prompt}<|eot_id|><|start_header_id|>assistant<|end_header_id|>
```

**Don't know which to choose?** Grab [Q4_K_M](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_K_M.gguf) (5.10GB) - usually a good mix of size and performance. Download instructions available [here](#downloading-using-the-hugging-face-cli)

## Available files:

| Filename | Quant type | File Size | Split | Description |
| -------- | ---------- | --------- | ----- | ----------- |
| [kayrab_Turkish-Llama-8b-Doktor-bf16.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-bf16.gguf) | bf16 | 16.07GB | false | Full BF16 weights. |
| [kayrab_Turkish-Llama-8b-Doktor-Q8_0.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q8_0.gguf) | Q8_0 | 8.54GB | false | Extremely high quality, generally unneeded but max available quant. |
| [kayrab_Turkish-Llama-8b-Doktor-Q6_K_L.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q6_K_L.gguf) | Q6_K_L | 7.33GB | false | The large size of Q6_K, about halfway to Q8_0 in size. Very high quality, near perfect, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q6_K.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q6_K.gguf) | Q6_K | 7.01GB | false | Very high quality, near perfect, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q6_K_S.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q6_K_S.gguf) | Q6_K_S | 6.73GB | false | Very high quality, near perfect, a little smaller than Q6_K with almost all of the model at Q6_K precision, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q5_K_M.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q5_K_M.gguf) | Q5_K_M | 6.10GB | false | High quality, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q5_K_S.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q5_K_S.gguf) | Q5_K_S | 5.76GB | false | High quality, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q4_K_L.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_K_L.gguf) | Q4_K_L | 5.46GB | false | The large size of Q4_K, between Q4_K_M and Q5_K_S: more of the most sensitive weights kept at higher precision, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q4_1.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_1.gguf) | Q4_1 | 5.18GB | false | Legacy format, similar performance to Q4_K_S but with improved tokens/watt on Apple silicon. |
| [kayrab_Turkish-Llama-8b-Doktor-Q4_K_M.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_K_M.gguf) | Q4_K_M | 5.10GB | false | Good quality, default size for most use cases, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ4_NL.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ4_NL.gguf) | IQ4_NL | 5.06GB | false | Similar to IQ4_XS, but slightly larger. |
| [kayrab_Turkish-Llama-8b-Doktor-Q4_K_S.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_K_S.gguf) | Q4_K_S | 4.83GB | false | Slightly lower quality with more space savings, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-Q4_0.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q4_0.gguf) | Q4_0 | 4.75GB | false | Legacy format, kept for compatibility with older tools. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ4_XS.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ4_XS.gguf) | IQ4_XS | 4.57GB | false | Decent quality, smaller than Q4_K_S with similar performance, *recommended*. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ3_M.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ3_M.gguf) | IQ3_M | 4.36GB | false | Medium-low quality, new method with decent performance comparable to Q3_K_M. |
| [kayrab_Turkish-Llama-8b-Doktor-Q3_K_L.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q3_K_L.gguf) | Q3_K_L | 4.15GB | false | Lower quality but usable, good for low RAM availability. |
| [kayrab_Turkish-Llama-8b-Doktor-Q3_K_M.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q3_K_M.gguf) | Q3_K_M | 3.94GB | false | Low quality. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ3_XS.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ3_XS.gguf) | IQ3_XS | 3.79GB | false | Lower quality, new method with decent performance, slightly better than Q3_K_S. |
| [kayrab_Turkish-Llama-8b-Doktor-Q3_K_S.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q3_K_S.gguf) | Q3_K_S | 3.77GB | false | Low quality, *not* recommended. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ3_XXS.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ3_XXS.gguf) | IQ3_XXS | 3.58GB | false | Lower quality, new method with decent performance, comparable to Q3 quants. |
| [kayrab_Turkish-Llama-8b-Doktor-Q2_K.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-Q2_K.gguf) | Q2_K | 3.19GB | false | Very low quality but surprisingly usable. |
| [kayrab_Turkish-Llama-8b-Doktor-IQ2_M.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-IQ2_M.gguf) | IQ2_M | 3.07GB | false | Relatively low quality, uses SOTA techniques to be surprisingly usable. |

Download a specific file:

```
hf download bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF --include "kayrab_Turkish-Llama-8b-Doktor-Q4_K_M.gguf" --local-dir ./
```

## Downloading using the Hugging Face CLI

<details>
  <summary>Click to view download instructions</summary>

First, make sure you have the Hugging Face CLI installed:

```
pip install -U "huggingface_hub[cli]"
```

Download a specific file:

```
hf download bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF --include "kayrab_Turkish-Llama-8b-Doktor-Q4_K_M.gguf" --local-dir ./
```

</details>

## How to run

These quants run with [llama.cpp](https://github.com/ggml-org/llama.cpp) - installable in one line via [llama.app](https://llama.app/):

```
curl -LsSf https://llama.app/install.sh | sh
llama-server -hf bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF:Q4_K_M
```

llama-server includes a built-in chat web UI, served at http://localhost:8080 by default.

These quants were made with llama.cpp release b12951 - if this model's architecture is newly supported, you'll need that release or newer to run them.

They also work in: [LM Studio](https://lmstudio.ai/) · [koboldcpp](https://github.com/LostRuins/koboldcpp) · [ramalama](https://github.com/containers/ramalama) · [Jan AI](https://www.jan.ai/) · [Text Generation Web UI](https://github.com/oobabooga/text-generation-webui) · [LoLLMs](https://github.com/ParisNeo/lollms) · [Atomic Chat](https://atomic.chat/)

## Per-tensor layouts

Some of these files were built with a layout computed for this model instead of llama.cpp's standard one-size-fits-all rules. A Q4_K_M is still mostly Q4_K; the extra precision goes to the weights this particular model is most sensitive to. The S, M or L in a name says how much of the model stays at the base precision: about 90 % for S, 70 % for M and 50 % for L. An `_L` name is simply the large size of its family. Q4_K_L is to Q4_K_M what Q4_K_M is to Q4_K_S; Q6_K_S, Q6_K and Q6_K_L are the small, medium and large sizes of Q6_K, with Q6_K_L about halfway to Q8_0. In earlier releases an `_L` name meant the embedding and output weights were kept at Q8_0; in these files it means the larger size of the base type. There is no size target, so each file's bits per weight is reported rather than promised.

The layout each of these files was built with is published in the [`layouts/`](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/tree/main/layouts) folder: `<file>.tensor-types.txt` is the exact `--tensor-type-file` given to `llama-quantize`, and `<file>.layout.json` records how it was computed, including the generator version, the llama.cpp release and the commit, so any of them can be rebuilt. The code that computed them is public at [`quantization-config`](https://github.com/bartowski1182/quantization-config); its tag `key-e91381584eebe40f` is the exact snapshot these files record. The method is described in [this write-up](https://huggingface.co/blog/bartowski/per-tensor-layout-maps-for-gguf-quantization).

Checked on this model before any of these files were released: Q4_K_M reached 0.82×, Q3_K_M 0.83× and IQ2_M 0.68× the KL divergence of the standard layout at the same file size.

<details>
<summary>Layout details</summary>

Files built from a computed layout:

| Quant | Size | Body bits/weight | File bits/weight | Body kept at base type |
| ----- | ---- | ---------------- | ---------------- | ---------------------- |
| Q6_K_L | 7.33GB | 7.41 | 7.30 | 50 % |
| Q6_K | 7.01GB | 7.04 | 6.99 | 70 % |
| Q6_K_S | 6.73GB | 6.71 | 6.70 | 90 % |
| Q5_K_M | 6.10GB | 6.07 | 6.07 | 70 % |
| Q5_K_S | 5.76GB | 5.69 | 5.74 | 90 % |
| Q4_K_L | 5.46GB | 5.42 | 5.44 | 50 % |
| Q4_K_M | 5.10GB | 5.00 | 5.08 | 70 % |
| IQ4_NL | 5.06GB | 4.96 | 5.04 | 70 % |
| Q4_K_S | 4.83GB | 4.70 | 4.81 | 90 % |
| IQ4_XS | 4.57GB | 4.42 | 4.56 | 90 % |
| IQ3_M | 4.36GB | 4.24 | 4.35 | 50 % |
| Q3_K_L | 4.15GB | 4.00 | 4.14 | 50 % |
| Q3_K_M | 3.94GB | 3.75 | 3.92 | 70 % |
| IQ3_XS | 3.79GB | 3.58 | 3.77 | 90 % |
| Q3_K_S | 3.77GB | 3.56 | 3.76 | 90 % |
| IQ3_XXS | 3.58GB | 3.34 | 3.57 | 70 % |
| Q2_K | 3.19GB | 2.98 | 3.18 | 70 % |
| IQ2_M | 3.07GB | 2.84 | 3.06 | 70 % |

Checked on this model: the computed layout against the standard one, measured by KL divergence against the unquantized model. The ratio compares each computed file with the standard ladder read at that file's own size, so it can differ from the two KLD columns when the two files differ in size.

| Quant | Computed layout KLD | Standard layout KLD | Ratio at equal size | Size vs standard file |
| ----- | ------------------- | ------------------- | ------------------- | --------------------- |
| Q4_K_M | 0.0163 ± 0.0002 | 0.0203 ± 0.0003 | 0.82× | equal |
| Q3_K_M | 0.0713 ± 0.0008 | 0.0628 ± 0.0007 | 0.83× | −4.7 % |
| IQ2_M | 0.2299 ± 0.0024 | 0.2525 ± 0.0026 | 0.68× | −5.7 % |

How it works: the base type is a floor for every body tensor and a fixed share of the body bytes stays at it (90 % for S, 70 % for M, 50 % for L); the remaining bytes go where a cross-model sensitivity prior, measured by KL divergence against the unquantized model, says they buy the most quality. The embedding and output tensors are sized by their share of the file: a small table is kept at Q8_0, a large one follows the file's bitrate. A K-quant and the IQ quant with the same base bitrate (Q3_K_S and IQ3_XS, Q3_K_M and IQ3_S, Q3_K_L and IQ3_M) come out at about the same size; the IQ file is the GPU-oriented twin.

</details>

## imatrix

All quants made using imatrix option, with a calibration corpus rendered through this model's own chat template. The corpus pairs plain prose with tool-calling and reasoning conversations ([corpus source data](https://gist.github.com/bartowski1182/e26453c0404e24eb317543ec5360f87a)), encoded exactly as this model sees them at inference and processed with `--parse-special`, so chat-format special tokens contribute to the importance matrix. The corpus rendered for this model is included in this repo: [kayrab_Turkish-Llama-8b-Doktor-calibration-v6.txt](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-calibration-v6.txt). The imatrix is available here: [kayrab_Turkish-Llama-8b-Doktor-imatrix.gguf](https://huggingface.co/bartowski/kayrab_Turkish-Llama-8b-Doktor-GGUF/blob/main/kayrab_Turkish-Llama-8b-Doktor-imatrix.gguf).

<details>
<summary>Calibration render details</summary>

```json
{
  "recipe": "calibration-v6",
  "encoder": "chat_template",
  "library_versions": {
    "transformers": "5.20.2",
    "tokenizers": "0.23.3",
    "tiktoken": "0.14.0",
    "blobfile": "3.3.0",
    "huggingface_hub": "1.31.0"
  },
  "chunk_size": 512,
  "prose_chunks": 216,
  "tool_chunks": 112,
  "total_chunks": 328,
  "n_conversations": 173,
  "conversation_token_lengths": [
    70,
    369,
    147,
    388,
    255,
    96,
    380,
    1101,
    803,
    111,
    65,
    255,
    22,
    74,
    264,
    286,
    1104,
    238,
    362,
    92,
    89,
    159,
    140,
    377,
    207,
    102,
    357,
    341,
    104,
    201,
    618,
    137,
    244,
    163,
    315,
    437,
    254,
    110,
    53,
    94,
    424,
    324,
    634,
    166,
    90,
    280,
    337,
    194,
    269,
    633,
    194,
    508,
    282,
    133,
    141,
    1263,
    1093,
    240,
    1593,
    204,
    258,
    186,
    300,
    127,
    1242,
    113,
    147,
    148,
    344,
    85,
    148,
    389,
    184,
    156,
    354,
    271,
    246,
    303,
    108,
    81,
    671,
    124,
    108,
    130,
    320,
    89,
    2338,
    1072,
    110,
    181,
    129,
    270,
    182,
    149,
    153,
    241,
    27,
    443,
    99,
    367,
    189,
    270,
    149,
    219,
    555,
    180,
    234,
    107,
    206,
    165,
    1167,
    1110,
    324,
    125,
    330,
    281,
    44,
    1094,
    806,
    269,
    34,
    359,
    1057,
    42,
    763,
    171,
    225,
    195,
    241,
    72,
    217,
    1011,
    117,
    648,
    105,
    181,
    443,
    682,
    83,
    564,
    132,
    92,
    147,
    110,
    121,
    31,
    1009,
    258,
    157,
    229,
    160,
    1067,
    402,
    1043,
    1085,
    151,
    32,
    264,
    124,
    160,
    154,
    178,
    126,
    383,
    105,
    219,
    78,
    105,
    609,
    26,
    72,
    311,
    525
  ]
}
```

</details>

## ARM/AVX information

llama.cpp automatically "repacks" weights into an interleaved layout at load time for faster inference on ARM and AVX machines - details in [this PR](https://github.com/ggml-org/llama.cpp/pull/9921). This once required downloading special Q4_0_4_4/4_8/8_8 files; those are long gone. Online repacking now covers Q4_0, IQ4_NL, and most K-quants, so no special quant choice is needed for CPU inference.

## Which file should I choose?

<details>
  <summary>Click here for details</summary>

An older (early 2024) but still useful write-up with charts comparing quant performances is provided by Artefact2 [here](https://gist.github.com/Artefact2/b5f810600771265fc1e39442288e8ec9)

The first thing to figure out is how big a model you can run. To do this, you'll need to figure out how much RAM and/or VRAM you have.

If you want your model running as FAST as possible, you'll want to fit the whole thing on your GPU's VRAM. Aim for a quant with a file size 1-2GB smaller than your GPU's total VRAM.

If you want the absolute maximum quality, add both your system RAM and your GPU's VRAM together, then similarly grab a quant with a file size 1-2GB Smaller than that total.

Hugging Face can also do this math for you: add your hardware in your [Local Apps settings](https://huggingface.co/settings/local-apps) and the model page will show which files fit.

Next, you'll need to decide if you want to use an 'I-quant' or a 'K-quant'.

If you don't want to think too much, grab one of the K-quants. These are in format 'QX_K_X', like Q5_K_M.

If you want to get more into the weeds, you can check out this extremely useful feature chart:

[llama.cpp feature matrix](https://github.com/ggml-org/llama.cpp/wiki/Feature-matrix)

But basically, if you're aiming for below Q4, and you're running cuBLAS (Nvidia) or rocBLAS (AMD), you should look towards the I-quants. These are in format IQX_X, like IQ3_M. These are newer and offer better performance for their size.

These I-quants can also be used on CPU, but will be slower than their K-quant equivalent, so speed vs performance is a tradeoff you'll have to decide.

</details>

## Credits

Thank you kalomaze and Dampf for assistance in creating the imatrix calibration dataset.

Want to support my work? Visit my ko-fi page here: https://ko-fi.com/bartowski
