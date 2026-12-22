---
license: apache-2.0
license_link: https://huggingface.co/Qwen/Qwen3.5-9B/blob/main/LICENSE
base_model: Qwen/Qwen3.5-9B
base_model_relation: quantized
library_name: gguf
pipeline_tag: image-text-to-text
tags:
- qwen
- qwen3.5
- gguf
- llama.cpp
- function-calling
- vision
model-index:
- name: Qwen3.5-9B-Artemis-GGUF
  results:
  - task:
      type: text-generation
      name: Text generation
    dataset:
      type: gorilla-llm/Berkeley-Function-Calling-Leaderboard
      name: BFCL live
    metrics:
    - type: tool_calls_right
      value: 221
      name: Tool calls (of 258)
    source:
      name: TurinTech
      url: https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF#results
  - task:
      type: text-generation
      name: Text generation
    dataset:
      type: openai/gsm8k
      name: GSM8K, last 250
    metrics:
    - type: gsm8k_right
      value: 238
      name: Correct (of 250)
    source:
      name: TurinTech
      url: https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF#results
  - task:
      type: text-generation
      name: Text generation
    dataset:
      type: TIGER-Lab/MMLU-Pro
      name: MMLU-Pro sample
    metrics:
    - type: mmlu_pro_right
      value: 147
      name: Correct (of 280)
    source:
      name: TurinTech
      url: https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF#results
  - task:
      type: text-generation
      name: Text generation
    dataset:
      type: google/IFEval
      name: IFEval
    metrics:
    - type: ifeval_followed
      value: 454
      name: Followed (of 539)
    source:
      name: TurinTech
      url: https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF#results
---

<!-- v2-header:start -->
<div align="center">

<a href="https://www.turintech.ai"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/turintech-logo-v2.png" width="360" alt="TurinTech"></a>

<em>TurinTech models, built with Artemis</em>

<h3 align="center" style="justify-content: center;">Qwen3.5 9B for local chat and tool calls on a GPU with room for a 5.7 GiB peak</h3>

<div style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px;">
<a href="https://www.turintech.ai"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/artemis.png" width="84" alt="Artemis"></a>
<a href="https://huggingface.co/turintech"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/other-models.png" width="122" alt="Other TurinTech models on Hugging Face"></a>
<a href="https://ollama.com/turintech/qwen3.5-9b-artemis"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/ollama.png" width="78" alt="Run it with Ollama"></a>
<a href="https://lmstudio.ai/turintech/qwen3.5-9b-artemis"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/lm-studio.png" width="99" alt="Run it in LM Studio"></a>
<a href="https://discord.gg/5mCDSyU9sT"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/discord.png" width="83" alt="TurinTech on Discord"></a>
<a href="https://www.linkedin.com/company/turintechai"><img src="https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/assets/buttons/turintech.png" width="98" alt="TurinTech on LinkedIn"></a>
</div>

| Download | GPU memory | Tool calls right, BFCL live |
| :---: | :---: | :---: |
| **5.661 GB** | **5.7 GiB** (original 15.9 GiB) | **221 of 258** (original 216) |

</div>
<!-- v2-header:end -->

## Run it

```bash
llama-server -hf turintech/Qwen3.5-9B-Artemis-GGUF:Q4_K_M --no-mmproj -np 1 --port 8080 -c 8192 --jinja
```

<!-- v2-apps:start -->
Ollama: `ollama run turintech/qwen3.5-9b-artemis` &nbsp;·&nbsp; LM Studio: [`turintech/qwen3.5-9b-artemis`](https://lmstudio.ai/turintech/qwen3.5-9b-artemis)
<!-- v2-apps:end -->

Needs llama.cpp with Qwen3.5 support and HTTPS for `-hf` (the Results table and the memory figures were measured with
b11617; the projector was converted and checked with b11889). Without `--no-mmproj`, `-hf` also downloads the
918 MB vision projector and loads it (images, below); `-np 1` keeps one slot. The 5.7 GiB of GPU
memory on this card was measured that way, text only with one slot. Every result below was measured with thinking off,
so send `"chat_template_kwargs": {"enable_thinking": false}` in the request, as in the example below.

<details>
<summary>Request example, images, settings and Ollama</summary>

The tool-calling results use greedy decoding with thinking off. The llama-server commands here and the Ollama packages set neither; send `chat_template_kwargs.enable_thinking` explicitly, as the request example does (with Ollama, `think: false`).

To run a downloaded file (`pip install -U huggingface_hub` for the `hf` command):

```bash
hf download turintech/Qwen3.5-9B-Artemis-GGUF Qwen3.5-9B-Artemis-Q4_K_M.gguf --local-dir .
llama-server -m Qwen3.5-9B-Artemis-Q4_K_M.gguf --port 8080 -c 8192 --jinja
```

`-c 8192` sets an 8,192-token context and `--jinja` uses the chat template stored in the file. In another terminal, wait for `curl -s http://localhost:8080/health` to return `{"status":"ok"}`, then send a tool request with thinking off:

```bash
curl http://localhost:8080/v1/chat/completions -H 'Content-Type: application/json' -d '{
  "messages": [{"role": "user", "content": "What is the weather in Paris right now, in celsius?"}],
  "tools": [{"type": "function", "function": {"name": "get_weather", "description": "Current weather for a city",
    "parameters": {"type": "object", "properties": {"city": {"type": "string"},
      "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]}
    }, "required": ["city"]}
  }
  }],
  "chat_template_kwargs": {"enable_thinking": false}
}'
```

In our test run (Q4_K_M file downloaded from this repository, CPU, llama.cpp b11617) the reply's `tool_calls` held `get_weather` with `{"city":"Paris","unit":"celsius"}`.

### Images

The vision projector is a separate file, converted from the original weights. `mmproj-F16.gguf` is the same
projector in F16.

```bash
hf download turintech/Qwen3.5-9B-Artemis-GGUF mmproj-BF16.gguf --local-dir .
llama-server -m Qwen3.5-9B-Artemis-Q4_K_M.gguf --mmproj mmproj-BF16.gguf --port 8080 -c 8192 --jinja
```

Send the image as a data URL in an `image_url` part of the user message. On 20 chart questions this file with the BF16
projector got 16 right (16 with the F16 one), against 14 for Unsloth's Q4_K_M with Unsloth's projector ([results page](RESULTS.md), Image questions).

### Ollama

Read-only registry checks on 16 October 2026 confirmed the tag aliases, model-layer SHA-256 hashes and package settings below against the files in this repository. This was not a fresh registry pull or inference test.

```bash
ollama run turintech/qwen3.5-9b-artemis:q4_k_m
```

`latest` selects `q4_k_m`. The explicit tags below use the same model bytes as the corresponding Hugging Face files.

| Tag | Hugging Face file | Size |
| --- | --- | --- |
| `iq4_xs` | `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | **5.167 GB** |
| `q4_k_m` (default) | `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | 5.661 GB |
| `q5_k_s` | `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | 6.155 GB |

GB is download size, not runtime memory. Packages use Ollama's Qwen3.5 renderer and tool parser, with temperature 1, top_k 20, top_p 0.95 and presence_penalty 1.5. The comparison benchmarks used llama.cpp with different sampling settings; these packages do not establish the same benchmark results in Ollama.

A separate Ollama 0.40.4 local-import smoke test covered our audited files with one tool prompt, greedy decoding, seed 20261015 and a 256-token output cap. In this test, omitting `think` enabled reasoning; `think:false` disabled it. This checks import and parser behavior on one prompt, not task accuracy or a fresh registry pull.

The packages hold the main file only. For images, use Ollama 0.40.11 or newer and pull from Hugging Face, which
brings the repository's projector along:

```bash
ollama run hf.co/turintech/Qwen3.5-9B-Artemis-GGUF:Q4_K_M
```

With Ollama 0.40.11 on 26 October, the same pull from Unsloth's repository of this model brought its projector
along and `ollama show` listed vision. A local package of our Q4_K_M file and `mmproj-F16.gguf` also listed vision,
answered 16 of the 20 chart questions and returned `get_weather` with Paris and celsius for the tool request
above. To build that package, put both files next to a Modelfile with two `FROM` lines:

```
FROM ./Qwen3.5-9B-Artemis-Q4_K_M.gguf
FROM ./mmproj-F16.gguf
RENDERER qwen3.5
PARSER qwen3.5
PARAMETER num_ctx 8192
```

</details>

<!-- v2-results:start -->
## Results

![Tool calls right on 258 BFCL live_simple tasks for our three files, the original and seven public files of the same model, with download sizes.](assets/comparison.png)

| File | Size | Tool calls (of 258) | GSM8K (of 250) | MMLU-Pro (of 280) | IFEval (of 539) |
| --- | --- | --- | --- | --- | --- |
| [**TurinTech Q4_K_M**](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-Q4_K_M.gguf) | 5.661 GB | **221** | 238 | 147 | 454 |
| [**TurinTech IQ4_XS**](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-IQ4_XS.gguf) | 5.167 GB | 218 | 239 | 148 | 454 |
| [**TurinTech Q5_K_S**](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-Q5_K_S.gguf) | 6.155 GB | 215 | 241 | 149 | **457** |
| Unsloth Q4_K_M | 5.681 GB | 213 | 241 | 151 | 445 |
| Unsloth IQ4_XS | 5.169 GB | 213 | 237 | 148 | 454 |
| bartowski Q4_K_M | 6.169 GB | 213 | 240 | **157** | 456 |
| Unsloth Q5_K_S | 6.361 GB | 212 | **243** | 148 | 453 |
| BF16 original | 17.92 GB | 216 | 242 | 149 | **457** |

The records of how the files were chosen do not mention these item sets; they also do not name the questions of an MMLU-Pro sample measured before the choice, so a chance overlap with it cannot be ruled out ([How it was tested](#how-it-was-tested)). Bold marks the best in each column. After correcting for 28 comparisons named before the run, no test separated any of our three files from the original or from the public files of matching size, so the card claims no task difference; the closest case is tool calls against Unsloth's Q4_K_M (221 against 213, p 0.039 before the correction). bartowski's Q4_K_M got the most MMLU-Pro questions right, 157 against 147 for our Q4_K_M and 149 for the original, comparisons outside the planned tests; the planned test against our Q5_K_S (149) did not separate the two. MMLU-Pro allowed 8 output tokens for the answer letter and counts a reply with no letter as wrong; at most one of the 280 replies per file had none. [Full results, memory and method](RESULTS.md).
<!-- v2-results:end -->

<!-- v2-files:start -->
## Files

| File | Size | Peak GPU memory | Use it for |
| --- | --- | --- | --- |
| [`Qwen3.5-9B-Artemis-Q4_K_M.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-Q4_K_M.gguf) | 5.66 GB | 5.7 GiB | Default, Ollama tag `q4_k_m` (latest) |
| [`Qwen3.5-9B-Artemis-Q5_K_S.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-Q5_K_S.gguf) | 6.16 GB | 6.2 GiB | Larger alternative, Ollama tag `q5_k_s` |
| [`Qwen3.5-9B-Artemis-IQ4_XS.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-IQ4_XS.gguf) | 5.17 GB | 5.4 GiB | Smaller download, Ollama tag `iq4_xs` |
| [`Qwen3.5-9B-Artemis-imatrix.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/Qwen3.5-9B-Artemis-imatrix.gguf) | 10 MB |  | Importance matrix, for reference |
| [`mmproj-BF16.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/mmproj-BF16.gguf) | 922 MB |  | Image input, with `--mmproj` |
| [`mmproj-F16.gguf`](https://huggingface.co/turintech/Qwen3.5-9B-Artemis-GGUF/resolve/main/mmproj-F16.gguf) | 918 MB |  | Image input, with `--mmproj` |

The vision projector is optional; `-hf` downloads `mmproj-F16.gguf` unless `--no-mmproj` is given. Peak GPU memory measured on NVIDIA RTX 5090 (AMD EPYC 7V13 host), llama.cpp b11617, all layers on the GPU, 8,192-token context, one slot (-np 1), prompt cache off (--cache-ram 0), first 25 items of each task, without the projector; the host RAM figure is the peak over the full task suite with llama-server's default 8 GiB prompt cache. CPU only: AMD Ryzen 9 5900X, 12 threads, llama.cpp b11617 CPU build (g++ 9.4.0), -c 8192 --jinja --cache-ram 0 with llama-server's default slots, peak resident memory over three 200-token chat completions, the memory-mapped file included.
<!-- v2-files:end -->

<!-- v2-pick:start -->
## Pick this model

- **Good for** chat and tool calls with thinking off, with all layers on a GPU, in a 5.661 GB download that peaked at 5.7 GiB of GPU memory with the Run it command's settings; image input through the projector was checked on 20 chart questions.
- **Pick another file** when closeness to the original matters most: Unsloth's UD-Q4_K_XL (5.966 GB) is closer than our Q4_K_M (KL .0135 against .0145 on WikiText-2), Unsloth's Q5_K_S (6.361 GB) closer than our Q5_K_S (.0084 against .0095), and Unsloth's Q8_0 (9.528 GB) far closer (.0015). bartowski's Q4_K_M (6.169 GB) got the most MMLU-Pro questions, 157 of 280 against 147, a comparison outside the planned tests. For a smaller download, our IQ4_XS (5.167 GB) got 218 of 258 tool calls and followed 454 of 539 IFEval prompts, as many as the default; the planned tests did not compare our files with each other.
<!-- v2-pick:end -->

## How it was made

Made by TurinTech from a BF16 conversion of [Qwen/Qwen3.5-9B](https://huggingface.co/Qwen/Qwen3.5-9B) without the
multi-token prediction (MTP) layer. Each file is a per-tensor mix of standard llama.cpp quant types, quantized with an
importance matrix computed from human-written text (WikiText-2), so its label is a size class; the tensor types, the naming rule
and the calibration sources are on the [results page](RESULTS.md). Stock llama.cpp, Ollama and LM Studio run the files.
The vision encoder is a separate projector file, converted from the original weights.

## How it was tested

Every file in the Results table ran on one NVIDIA RTX 5090 with llama.cpp b11617, Qwen's original chat template,
greedy decoding, thinking off and one slot. The files were chosen on closeness to the original over two texts
(WikiText-2 and OpenAssistant chat), with BFCL simple tool calls, GSM8K problems and an MMLU-Pro sample measured before
the choice. The Results table uses other item sets, which the records of that choice do not mention: GSM8K test problems
1069 to 1318, a new MMLU-Pro sample, BFCL live_simple (60 of its 258 tasks ran in a check after the files were chosen)
and IFEval. The records do not name the questions of the earlier MMLU-Pro sample, so a chance overlap with the new one cannot be ruled out.
IFEval is scored on 539 of its 541 prompts because two ask for a count of a punctuation mark that the upstream checker
scores at random. The [results page](RESULTS.md) has the method, the full tables with the tasks the files were chosen
on, memory on a GPU and on a CPU alone, the image check and the earlier runs on other machines.

<!-- closeness:start -->
## Closeness to the original

The closeness numbers from the tables on the [results page](RESULTS.md), in one fixed layout with the protocol behind each table.

<details>
<summary>Protocols and standard tables</summary>

- Mean KLD: the mean KL divergence between the reference's and the file's next-token distributions, computed and averaged as each protocol's Tool line says. Lower is closer.
- 99th-percentile KLD: the 99th percentile of the per-token values. Lower is closer.
- Same top p: llama.cpp's name for top-1 agreement, the share of scored tokens where the file and the reference pick the same most likely token. Higher is closer.
- PPL and PPL ratio: the file's perplexity on the text, and that perplexity divided by the reference's (1 means the same). They measure prediction of the text, not closeness.

n/a means the card's tables or our run records do not have that value.

### Protocol `rtx5090-2026-10-23`

One NVIDIA RTX 5090, October 2026.

- Reference: BF16 GGUF conversion of Qwen/Qwen3.5-9B revision c202236235762e1c871ad0ccb60c8ee5ba337b9a, without the MTP layer, made with llama.cpp b11617 (17,920,697,248 bytes, SHA-256 91a808eea0f2131fed6f318732fced8db46f8eadc6b0a6531209e3de435f2b91)
- Text `wiki`: WikiText-2 test; dataset: Salesforce/wikitext at `b08601e04326c79dfdd32d625aee71d232d685c3`; config: wikitext-2-raw-v1; split: test; chunks: 60; context (tokens): 512; text SHA-256: bbf94c53a05abe9ee670d3b6343608095822c85e26de37c70b24fc571964574a
- Text `chat`: OpenAssistant validation conversations (English threads as User/Assistant text); dataset: OpenAssistant/oasst1 at `fdf72ae0827c1cda404aff25b6603abec9e3399b`; split: validation; chunks: 60; context (tokens): 512; text SHA-256: 0a3499a7eaead8f4a40655a868e7faee1ee664e258d09a77cd8f3d97216fc8b7
- Tool: `llama-perplexity --kl-divergence` against the reference's saved log-probabilities, chunks of 512 tokens; Mean KLD, 99th-percentile KLD (llama.cpp's 99.0% KLD), Same top p and PPL ratio (Mean PPL(Q)/PPL(base)) are llama.cpp's own summary lines
- llama.cpp build: b11617 (commit 14310190cd0a0c831fe949ac8cbedd8abdc90695)
- Command: `llama-perplexity -m <file.gguf> -f <text> --kl-divergence-base <reference-text.kld> --kl-divergence -c 512 --chunks 60 -t 16 -ngl 99`; the reference logs were written with the same command without `--kl-divergence`. Taken from the committed scoring script with the chunks, threads and GPU layers recorded for each run
- Hardware: one NVIDIA RTX 5090 (AMD EPYC 7V13 host)
- Settings: 16 threads, all layers on the GPU; the KL command sets no flash attention or KV cache flags, so llama-perplexity's defaults applied (the flash attention and F16 KV settings on the card are for the task runs)
- KL unit: nats (natural log)
- Measured by: TurinTech downloaded the Unsloth and bartowski files at the revisions below, checked each by SHA-256 and measured every file in this table with the same reference, binary and machine
- Selection: the files were chosen on size and on KL over the same two texts, so these columns are not independent tests
- Source, on the results page: the table columns "KL chat", "Same next token, chat", "KL wiki", "Same next token, wiki"
- Comparison files: Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-IQ4_XS.gguf`, SHA-256 7e918aeca06c52bcb528ea6b04b4ec957e75ee8c0a73138854c0dfcf371ea429; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-UD-Q4_K_XL.gguf`, SHA-256 6f5d30666c2d8ae16a306e616d95341dcf3cc46810df84d7e6f5a7d1e4c1b293; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q5_K_S.gguf`, SHA-256 be88613a50ba792bd5a2bc07b74bcd97c9ed9dbac028d27a44c6888e712323c3; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q8_0.gguf`, SHA-256 809626574d0cb43d4becfa56169980da2bb448f2299270f7be443cb89d0a6ae4; bartowski: `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b`, `Qwen_Qwen3.5-9B-IQ4_XS.gguf`, SHA-256 7d977cc96c2e08616016d967f232083e354691a8a16f345b26f7d782ee5c9601; bartowski: `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b`, `Qwen_Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 d784ce9eda1a5a7b51e8f705a9e6310844bf4f173654d115823c775fdea56d43

Protocol `rtx5090-2026-10-23`, text `wiki` (WikiText-2 test):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) | Same top p (top-1 agreement, %) |
| --- | --- | --- | --- | --- | --- | --- |
| BF16 GGUF of Qwen/Qwen3.5-9B without MTP | `Qwen/Qwen3.5-9B` at `c20223623576` | reference | 17.92 | 17920697248 | reference | reference |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 5.167 | 5167440736 | 0.0211 | 93.2 |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 5.661 | 5661139808 | 0.0145 | 94.0 |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 6.155 | 6155019104 | 0.0095 | 95.3 |
| `Qwen3.5-9B-IQ4_XS.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.169 | 5168653536 | 0.0334 | 92.0 |
| `Qwen3.5-9B-Q4_K_M.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.681 | 5680522464 | 0.0275 | 92.9 |
| `Qwen3.5-9B-UD-Q4_K_XL.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.966 | 5966095584 | 0.0135 | 94.6 |
| `Qwen3.5-9B-Q5_K_S.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 6.361 | 6361146592 | 0.0084 | 95.6 |
| `Qwen3.5-9B-Q8_0.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 9.528 | 9527502048 | 0.0015 | 98.6 |
| `Qwen_Qwen3.5-9B-IQ4_XS.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 5.501 | 5501202464 | 0.0229 | 93.1 |
| `Qwen_Qwen3.5-9B-Q4_K_M.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 6.169 | 6169341984 | 0.0161 | 94.1 |

Protocol `rtx5090-2026-10-23`, text `chat` (OpenAssistant validation conversations (English threads as User/Assistant text)):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) | Same top p (top-1 agreement, %) |
| --- | --- | --- | --- | --- | --- | --- |
| BF16 GGUF of Qwen/Qwen3.5-9B without MTP | `Qwen/Qwen3.5-9B` at `c20223623576` | reference | 17.92 | 17920697248 | reference | reference |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 5.167 | 5167440736 | 0.0138 | 94.8 |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 5.661 | 5661139808 | 0.0088 | 96.1 |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `7416a4d788b1` | TurinTech | 6.155 | 6155019104 | 0.0059 | 96.6 |
| `Qwen3.5-9B-IQ4_XS.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.169 | 5168653536 | 0.0205 | 94.2 |
| `Qwen3.5-9B-Q4_K_M.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.681 | 5680522464 | 0.0178 | 94.9 |
| `Qwen3.5-9B-UD-Q4_K_XL.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.966 | 5966095584 | 0.0081 | 96.4 |
| `Qwen3.5-9B-Q5_K_S.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 6.361 | 6361146592 | 0.0049 | 97.0 |
| `Qwen3.5-9B-Q8_0.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 9.528 | 9527502048 | 0.0007 | 99.0 |
| `Qwen_Qwen3.5-9B-IQ4_XS.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 5.501 | 5501202464 | 0.0140 | 95.3 |
| `Qwen_Qwen3.5-9B-Q4_K_M.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 6.169 | 6169341984 | 0.0093 | 96.1 |

### Protocol `gb10-replay-2026-10-15`

NVIDIA GB10, 15 October 2026.

- Reference: the original producer BF16 GGUF conversion of Qwen/Qwen3.5-9B revision c202236235762e1c871ad0ccb60c8ee5ba337b9a, without the MTP layer (17,920,696,800 bytes, SHA-256 0afeac18c93f0814bf30613e6d1b4835fff4d7c69bf1ff31fc12e1486924c6b6); a different conversion from the RTX 5090 table's reference
- Text `wiki`: WikiText-2 test; dataset: Salesforce/wikitext at `b08601e04326c79dfdd32d625aee71d232d685c3`; config: wikitext-2-raw-v1; split: test; chunks: 60; context (tokens): 512; text SHA-256: bbf94c53a05abe9ee670d3b6343608095822c85e26de37c70b24fc571964574a
- Text `chat`: OpenAssistant validation conversations (English threads as User/Assistant text); dataset: OpenAssistant/oasst1 at `fdf72ae0827c1cda404aff25b6603abec9e3399b`; split: validation; chunks: 60; context (tokens): 512; text SHA-256: 0a3499a7eaead8f4a40655a868e7faee1ee664e258d09a77cd8f3d97216fc8b7
- Tool: `llama-perplexity --kl-divergence` against the reference's saved log-probabilities, chunks of 512 tokens; Mean KLD, 99th-percentile KLD (llama.cpp's 99.0% KLD), Same top p and PPL ratio (Mean PPL(Q)/PPL(base)) are llama.cpp's own summary lines
- llama.cpp build: b11617; llama-perplexity SHA-256 7daec014799eae1aefe2b114729a255cc439f4fcb1870ab7b5fa41eed964602c
- Command: `llama-perplexity -m <file.gguf> --kl-divergence-base <reference-text.kld> --kl-divergence -c 512 --chunks 60 -ngl 99 -fa on`; the reference logs were written with `llama-perplexity -m <BF16.gguf> -f <text> --save-all-logits <reference-text.kld> -c 512 --chunks 60 -ngl 99 -fa on`
- Hardware: NVIDIA GB10
- Settings: flash attention on, all layers on the GPU; KV cache type not set (llama.cpp default)
- KL unit: nats (natural log)
- Measured by: TurinTech downloaded the Unsloth and bartowski files at the revisions below, checked each by SHA-256 and measured every file in this table with the same reference, binary and machine
- Selection: these are reused evaluation texts, not a fresh independent test; this replay does not establish the historical IQ4_XS tensor identity
- Source, on the results page: the table columns "99th pct KL wiki / chat", "KL wiki / chat", "PPL ratio wiki / chat (lower is better)", "Same top token wiki / chat %"
- Comparison files: Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-IQ4_XS.gguf`, SHA-256 7e918aeca06c52bcb528ea6b04b4ec957e75ee8c0a73138854c0dfcf371ea429; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-UD-Q4_K_XL.gguf`, SHA-256 6f5d30666c2d8ae16a306e616d95341dcf3cc46810df84d7e6f5a7d1e4c1b293; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q5_K_S.gguf`, SHA-256 be88613a50ba792bd5a2bc07b74bcd97c9ed9dbac028d27a44c6888e712323c3; bartowski: `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b`, `Qwen_Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 d784ce9eda1a5a7b51e8f705a9e6310844bf4f173654d115823c775fdea56d43

Protocol `gb10-replay-2026-10-15`, text `wiki` (WikiText-2 test):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) | 99th-percentile KLD (nats) | Same top p (top-1 agreement, %) | PPL ratio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Producer BF16 GGUF of Qwen/Qwen3.5-9B without MTP | `Qwen/Qwen3.5-9B` at `c20223623576` | reference | n/a | 17920696800 | reference | reference | reference | reference |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.167 | 5167440736 | 0.0207 | 0.170 | 93.3 | 1.007853 |
| `Qwen3.5-9B-IQ4_XS.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.169 | 5168653536 | 0.0336 | 0.282 | 92.0 | 1.008294 |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.661 | 5661139808 | 0.0149 | 0.115 | 94.1 | 1.012493 |
| `Qwen3.5-9B-Q4_K_M.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.681 | 5680522464 | 0.0277 | 0.228 | 93.0 | 1.005114 |
| `Qwen3.5-9B-UD-Q4_K_XL.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.966 | 5966095584 | 0.0139 | 0.107 | 94.8 | 1.010200 |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 6.155 | 6155019104 | 0.0093 | 0.062 | 95.1 | 1.011519 |
| `Qwen3.5-9B-Q5_K_S.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 6.361 | 6361146592 | 0.0095 | 0.061 | 95.4 | 1.000858 |
| `Qwen_Qwen3.5-9B-Q4_K_M.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 6.169 | 6169341984 | 0.0165 | 0.133 | 94.0 | 1.015557 |

Protocol `gb10-replay-2026-10-15`, text `chat` (OpenAssistant validation conversations (English threads as User/Assistant text)):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) | 99th-percentile KLD (nats) | Same top p (top-1 agreement, %) | PPL ratio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Producer BF16 GGUF of Qwen/Qwen3.5-9B without MTP | `Qwen/Qwen3.5-9B` at `c20223623576` | reference | n/a | 17920696800 | reference | reference | reference | reference |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.167 | 5167440736 | 0.0137 | 0.098 | 95.0 | 1.006549 |
| `Qwen3.5-9B-IQ4_XS.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.169 | 5168653536 | 0.0206 | 0.151 | 94.1 | 1.009433 |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.661 | 5661139808 | 0.0089 | 0.063 | 96.0 | 1.005059 |
| `Qwen3.5-9B-Q4_K_M.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.681 | 5680522464 | 0.0176 | 0.126 | 94.8 | 1.009451 |
| `Qwen3.5-9B-UD-Q4_K_XL.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.966 | 5966095584 | 0.00815 | 0.060 | 96.3 | 1.004317 |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 6.155 | 6155019104 | 0.0058 | 0.036 | 96.7 | 1.004657 |
| `Qwen3.5-9B-Q5_K_S.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 6.361 | 6361146592 | 0.0050 | 0.036 | 96.9 | 1.004053 |
| `Qwen_Qwen3.5-9B-Q4_K_M.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 6.169 | 6169341984 | 0.0089 | 0.070 | 95.9 | 1.006635 |

### Protocol `gb10-probe-2026-10-15`

Fresh probe, 15 October 2026 (NVIDIA GB10, all layers on the GPU).

- Reference: Unsloth's public BF16 GGUF of Qwen/Qwen3.5-9B, `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810b007914f3a7950a8d1b469d598a5`, file `Qwen3.5-9B-BF16.gguf` (17,920,697,312 bytes, SHA-256 daebe40eeea7057c1cdf35ac56d13f507d8bf12171bbb7a6b6b0d3f05439159a)
- Text `probe6`: Six fixed documents: two recent Wikipedia extracts, two authored code files and two authored chats; chunks: 2 per document; context (tokens): 256; text SHA-256: prose-literature 328e88173fa5ef54cdd72c74ded2968182b4d1e79e89f7dc5ef991c2311740f2; prose-space 872a3d009605ccf22deed05eb9d8eb378d6aad129cd1d26c609f983bdf2a3a53; code-panel 8a86fcd63e889dfffa87a6b5edfe7525f54ea2c2063bb653992e6299e1becd8e; code-runner 41c5af961875d9b5c3e91b82aa3e89c5808408c39293259ee4b402eda07585e1; chat-debug e490eafde70ac0aa94c71bb4b28bc3efaa344d33b4e68becafaf9f022e2eb724; chat-travel 80fbaecbad00bee59eaa569a21d12deea7d6db4635b3e1e887a2e0633ae5102e
- Tool: `llama-perplexity --kl-divergence` on each of six documents, two chunks of 256 tokens each, against the reference's saved log-probabilities; the value is the plain mean of the six documents' Mean KLD values
- llama.cpp build: b11617 (commit prefix 1431019 from the server fingerprint)
- Command: `llama-perplexity -m <file.gguf> --kl-divergence-base <reference-document.kld> --kl-divergence -c 256 --chunks 2 -ngl 99 -fa on` for each document; the reference logs were written with `llama-perplexity -m <BF16.gguf> -f <document> --save-all-logits <reference-document.kld> -c 256 --chunks 2 -ngl 99 -fa on`
- Hardware: NVIDIA GB10, all layers on the GPU
- Settings: llama-perplexity defaults otherwise
- KL unit: nats (natural log)
- Measured by: TurinTech downloaded the Unsloth and bartowski files at the revisions below, checked each by SHA-256 and measured every file in this table with the same reference, binary and machine
- Source, on the results page: the table column "Mean KL ours / public"
- Comparison files: Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-IQ4_XS.gguf`, SHA-256 7e918aeca06c52bcb528ea6b04b4ec957e75ee8c0a73138854c0dfcf371ea429; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 03b74727a860a56338e042c4420bb3f04b2fec5734175f4cb9fa853daf52b7e8; bartowski: `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b`, `Qwen_Qwen3.5-9B-Q4_K_M.gguf`, SHA-256 d784ce9eda1a5a7b51e8f705a9e6310844bf4f173654d115823c775fdea56d43; Unsloth: `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810`, `Qwen3.5-9B-Q5_K_S.gguf`, SHA-256 be88613a50ba792bd5a2bc07b74bcd97c9ed9dbac028d27a44c6888e712323c3

Protocol `gb10-probe-2026-10-15`, text `probe6` (Six fixed documents: two recent Wikipedia extracts, two authored code files and two authored chats):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) |
| --- | --- | --- | --- | --- | --- |
| `Qwen3.5-9B-BF16.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | reference | n/a | 17920697312 | reference |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.167 | 5167440736 | 0.022671 |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 5.661 | 5661139808 | 0.021976 |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | `turintech/Qwen3.5-9B-Artemis-GGUF` at `76ed6645b332` | TurinTech | 6.155 | 6155019104 | 0.009184 |
| `Qwen3.5-9B-IQ4_XS.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.169 | 5168653536 | 0.041234 |
| `Qwen3.5-9B-Q4_K_M.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 5.681 | 5680522464 | 0.032611 |
| `Qwen_Qwen3.5-9B-Q4_K_M.gguf` | `bartowski/Qwen_Qwen3.5-9B-GGUF` at `182be2fd6c7b` | TurinTech | 6.169 | 6169341984 | 0.019150 |
| `Qwen3.5-9B-Q5_K_S.gguf` | `unsloth/Qwen3.5-9B-GGUF` at `3885219b6810` | TurinTech | 6.361 | 6361146592 | 0.012905 |

</details>
<!-- closeness:end -->

<!-- v2-checksums:start -->
<details>
<summary>File checksums</summary>

| File | Bytes | sha256 |
| --- | --- | --- |
| `Qwen3.5-9B-Artemis-IQ4_XS.gguf` | 5,167,440,736 | `ccf73846d6c4fcfc0b947d25365dd6c5c8c9d9b436b5ad97903b9cceb3d6a242` |
| `Qwen3.5-9B-Artemis-Q4_K_M.gguf` | 5,661,139,808 | `afa19e164e16f3496d4bbf85b2129e6d98102f6c41e8dc1e8bcda1f6b2234665` |
| `Qwen3.5-9B-Artemis-Q5_K_S.gguf` | 6,155,019,104 | `c223fbf19c51805832e7bbb92537d17cfa70a26cdb4b816743ff311957264a06` |
| `Qwen3.5-9B-Artemis-imatrix.gguf` (importance matrix, not a model) | 10,307,840 | `fbacab357c8a03745033439ea03ca232fe4b42129f71091c3c06bf0ceb9ef0ca` |
| `mmproj-BF16.gguf` | 921,704,768 | `2af3f64fb404d2bcd4fde4152047347da7ddcbf736e1cb900e395927132a6526` |
| `mmproj-F16.gguf` | 918,165,824 | `67716b06c20a75f68f8d0057ed3718cd967bdd1f594df7ee057f4001299c6eae` |

</details>
<!-- v2-checksums:end -->

<!-- v2-footer:start -->
---

<div align="center">

[Artemis](https://www.turintech.ai/product/overview) is TurinTech's optimisation platform: teams use it to make their own models smaller and faster, or to optimise their code.

[All our models](https://www.turintech.ai/models) · [LinkedIn](https://www.linkedin.com/company/turintechai) · [Questions and requests](https://huggingface.co/spaces/turintech/README/discussions/1)

<sub>Apache-2.0, as released by Qwen (Alibaba Cloud) ([licence](https://huggingface.co/Qwen/Qwen3.5-9B/blob/main/LICENSE)); see `LICENSE` and `NOTICE`. An independent TurinTech release, not affiliated with or endorsed by Qwen (Alibaba Cloud). When serving these files to others, for example through an API, an inference provider or OpenRouter, we'd appreciate a mention of TurinTech (turintech.ai) as the source of the quantization.</sub>

These files keep improving.

</div>
<!-- v2-footer:end -->
