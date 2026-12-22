---
license: other
license_name: openmdw-1.1
license_link: https://openmdw.ai/license/1-1/
base_model: nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16
base_model_relation: quantized
library_name: gguf
pipeline_tag: text-generation
tags:
- turintech
- artemis
- nemotron
- gguf
- llama.cpp
- quantized
- vision
---

<!-- v2-header:start -->
<div align="center">

<a href="https://www.turintech.ai"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/turintech-logo-v2.png" width="360" alt="TurinTech"></a>

<em>TurinTech models, built with Artemis</em>

### NVIDIA's Nemotron 3.5 Bolt E4B in nine GGUF sizes from 2.67 to 8.14 GB, for chat, tool calls and images, compressed with Artemis

<div style="display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 6px;">
<a href="https://www.turintech.ai"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/artemis.png" width="84" alt="Artemis"></a>
<a href="https://huggingface.co/turintech"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/other-models.png" width="122" alt="Other TurinTech models on Hugging Face"></a>
<a href="https://ollama.com/turintech/nemotron-3.5-bolt-e4b-artemis"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/ollama.png" width="78" alt="Run it with Ollama"></a>
<a href="https://lmstudio.ai/turintech/nemotron-3.5-bolt-e4b-artemis"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/lm-studio.png" width="99" alt="Run it in LM Studio"></a>
<a href="https://discord.gg/5mCDSyU9sT"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/discord.png" width="83" alt="TurinTech on Discord"></a>
<a href="https://www.linkedin.com/company/turintechai"><img src="https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/assets/buttons/turintech.png" width="98" alt="TurinTech on LinkedIn"></a>
</div>

| Download | GPU memory | Chat KL, lower is closer |
| :---: | :---: | :---: |
| **4.22 GB** | **3.76 GiB** | **0.0411** (Unsloth UD-Q3_K_XL 0.0623) |

</div>
<!-- v2-header:end -->

## Run it

```bash
llama-server -hf turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF:Q3_K_XL --no-mmproj --port 8080 -c 8192 --jinja --reasoning off
```

<!-- v2-apps:start -->
Ollama: `ollama run turintech/nemotron-3.5-bolt-e4b-artemis --think=false` &nbsp;·&nbsp; LM Studio: [`turintech/nemotron-3.5-bolt-e4b-artemis`](https://lmstudio.ai/turintech/nemotron-3.5-bolt-e4b-artemis)
<!-- v2-apps:end -->

Needs llama.cpp b11960 or newer (every result below was measured with b11960). Change the tag for another size, for
example `:IQ2_XXS` or `:Q6_K_XL`. Every result was measured with thinking off, which `--reasoning off` keeps; drop it
to let the model think, and allow about 1k extra tokens per answer. `--no-mmproj` keeps the server to text: without
it, `-hf` also downloads the image and audio projector.

<details>
<summary>Request example, images and audio, the drafter, Ollama and LM Studio</summary>

```bash
curl http://localhost:8080/v1/chat/completions -H 'Content-Type: application/json' -d '{
  "messages": [{"role": "user", "content": "In two sentences, why is the sky blue?"}],
  "max_tokens": 256
}'
```

The reply is in `choices[0].message.content`. Tool calls use the same endpoint with a `tools` list and come back in
`choices[0].message.tool_calls`.

Images and audio need a projector file next to the main file:

```bash
hf download turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf mmproj-Q8_0.gguf --local-dir .
llama-server -m Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf --mmproj mmproj-Q8_0.gguf -ngl 99 -c 8192 --jinja --reasoning off --port 8080
```

Audio input is experimental in llama.cpp. The drafter speeds up generation; `-hf` does not fetch it from the `MTP/`
folder, so download it by name. With it, greedy output is not always word for word the same.

```bash
hf download turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf MTP/dflash-Nemotron-3.5-Bolt-E4B-Q8_0.gguf --local-dir .
llama-server -m Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf --spec-type draft-dflash --spec-draft-model MTP/dflash-Nemotron-3.5-Bolt-E4B-Q8_0.gguf --spec-draft-ngl all -ngl 99 --port 8080 -c 8192 --jinja --reasoning off
```

Ollama: the package `turintech/nemotron-3.5-bolt-e4b-artemis` is text only, and the Files table gives the Ollama tag
of each file it holds; `latest` is Q3_K_XL. Ollama turns thinking on for this model unless told otherwise, so keep
`--think=false`, or send `"think": false` to `/api/chat`.

```bash
ollama run turintech/nemotron-3.5-bolt-e4b-artemis:q3_k_xl --think=false
```

LM Studio: the Hub entry `turintech/nemotron-3.5-bolt-e4b-artemis` is text only and starts with an 8,192-token
context and thinking off; keep the file's label in `lms get`, for example `@q3_k_xl`.

```bash
lms get turintech/nemotron-3.5-bolt-e4b-artemis@q3_k_xl --gguf
```

</details>

<!-- v2-results:start -->
## Results

![KL from the BF16 original on chat text for our nine files and Unsloth's seven files of the same sizes, with download sizes; shorter bars are closer to the original.](assets/comparison.png)

| File | Size | KL wiki (lower is closer) | KL chat (lower is closer) | KL code (lower is closer) |
| --- | --- | --- | --- | --- |
| **TurinTech Q3_K_XL** | 4.22 GB | **0.0569** | **0.0411** | **0.0380** |
| Unsloth UD-Q3_K_XL | 4.22 GB | 0.0751 | 0.0623 | 0.0506 |
| BF16 original | 15.05 GB | reference | reference | reference |

Bold marks the closest file in each column. This table shows the default; the chart and the results page compare every size with the public file of the same size. These texts also helped choose the files at every size except Q3_K_XL and Q4_K_XL. In the CPU task suite the two were level: 372 of 400 tool calls and 228 of 250 GSM8K problems each. [Full results, memory and method](RESULTS.md).
<!-- v2-results:end -->

<!-- v2-files:start -->
## Files

| File | Size | Peak GPU memory | Use it for |
| --- | --- | --- | --- |
| [`Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf) | 2.67 GB | 2.88 GiB | Smaller: the smallest file, for text: Unsloth has no file this small, so it is compared with bartowski's IQ2_M (18% larger), Ollama tag `iq1_m` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf) | 3.06 GB | 2.96 GiB | Smaller: a small file that still reads images; compared with bartowski's IQ2_M (2.5% larger), Ollama tag `iq2_xxs` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf) | 3.48 GB | 3.34 GiB | Smaller: the size of Unsloth's UD-IQ2_M, Ollama tag `iq2_m` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf) | 3.70 GB | 3.28 GiB | Smaller: the size of Unsloth's UD-IQ3_XXS, Ollama tag `iq3_xxs` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf) | 4.22 GB | 3.76 GiB | The default; the size of Unsloth's UD-Q3_K_XL, Ollama tag `q3_k_xl` (latest) |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf) | 5.06 GB | 4.28 GiB | Larger: the size of Unsloth's UD-Q4_K_XL, Ollama tag `q4_k_xl` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf) | 5.81 GB | 4.89 GiB | Larger: the size of Unsloth's UD-Q5_K_XL, Ollama tag `q5_k_xl` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf) | 7.21 GB | 5.52 GiB | Larger: the size of Unsloth's UD-Q6_K_XL, Ollama tag `q6_k_xl` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf) | 8.14 GB | 6.39 GiB | Larger: the largest file; the size of Unsloth's UD-Q8_K_XL, Ollama tag `q8_k_xl` |
| [`mmproj-Q8_0.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/mmproj-Q8_0.gguf) | 560 MB |  | Image and audio input, with `--mmproj`; the projector the results used |
| [`mmproj-F16.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/mmproj-F16.gguf) | 990 MB |  | Image and audio input, with `--mmproj`; larger, same encoders |
| [`MTP/dflash-Nemotron-3.5-Bolt-E4B-Q8_0.gguf`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/MTP/dflash-Nemotron-3.5-Bolt-E4B-Q8_0.gguf) | 399 MB |  | Faster generation (DFlash drafter), with `--spec-type draft-dflash` |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL-imatrix.gguf_file`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL-imatrix.gguf_file) | 9 MB |  | Importance matrix, for reference |
| [`Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL-imatrix.gguf_file`](https://huggingface.co/turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF/resolve/main/Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL-imatrix.gguf_file) | 9 MB |  | Importance matrix, for reference |

The projectors (images and audio) and the drafter load next to a main file and do not run on their own. IQ3_XXS was replaced on 6 November 2026 under the same name; the earlier file and the IQ2_S, Q2_K, Q5_K_M, Q6_K and Q8_0 files removed that day stay under the Hub tag `before-20261106-release`. Peak GPU memory measured on one NVIDIA RTX 5090 with llama.cpp b11960 (8642541) at an 8,192-token context, no projector or drafter: the server's peak in nvidia-smi over 25 BFCL and 25 GSM8K requests, MiB divided by 1,024; CPU only on an AMD EPYC 7V13 at the same context (peak resident memory), as on the results page. Without a tag, `-hf` and `hf.co` fetch `Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf`, not the default file, so always add the tag.
<!-- v2-files:end -->

<!-- v2-pick:start -->
## Pick this model

- **Good for** local chat, tool calls, maths and image questions with thinking off, in a 4.22 GB download with 3.76 GiB of GPU memory, or any size from 2.67 to 8.14 GB.
- **Pick another file** when images matter at the smallest size: IQ1_M reads charts and text in photos 8 to 9 points worse than the original, so use IQ2_XXS or larger. Also when tool calls matter at IQ2_M, which made 1.75 points fewer correct calls than UD-IQ2_M on a further 858 BFCL cases; when reading images matters at Q3_K_XL, which is 2 to 3 points behind UD-Q3_K_XL on charts and up to 2.6 on text in photos, or at Q4_K_XL, which is 1.6 points behind UD-Q4_K_XL on text in photos (charts level); or when decode speed matters most: Unsloth's files of the same size decode faster at every size where both exist, 0.5 to 12% from IQ2_M to Q8_K_XL. Treat Q8_K_XL as level with UD-Q8_K_XL.
<!-- v2-pick:end -->

## How it was made

Nemotron 3.5 Bolt E4B is NVIDIA's small chat model for text, images and audio, post-trained by NVIDIA from Google's
Gemma 4 E4B. Each main file was built with [Artemis](https://www.turintech.ai/product/overview), TurinTech's
optimisation platform, from a BF16 GGUF conversion of the text weights of NVIDIA's checkpoint
([nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16), revision
`49843ee`). Each is a per-tensor mix of standard llama.cpp quant types, so stock llama.cpp, Ollama and LM Studio run
them. From IQ2_M to Q8_K_XL each file was built to the size of one of Unsloth's files of this model and carries its
label without the `UD-` prefix; the labels are not the files' tensor types, which the [results page](RESULTS.md)
lists with each file's bits per weight. The importance data came from public text: WikiText-2 train, OpenAssistant
train conversations and the CPython standard library. The importance matrices of the Q3_K_XL and Q4_K_XL files are
published beside them. The two projector files hold NVIDIA's vision and audio encoders, converted with llama.cpp, and
the drafter is a Q8_0 conversion of NVIDIA's DFlash drafter for this model
([nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB-DFlash](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB-DFlash),
revision `0949a2e`).

## How it was tested

Every file of ours and every public file it is compared with ran with the same llama.cpp build, chat template, greedy
decoding and thinking off, on one NVIDIA RTX 5090 unless the results page says otherwise. Closeness to the original
is the KL divergence from the BF16 original on wiki, chat and code text. Those texts also helped choose the final
files at every size except Q3_K_XL and Q4_K_XL, so a further set of new documents was used to confirm the direction
at most sizes. Tasks are 400 BFCL simple tool calls, GSM8K, and for six sizes the full BFCL-v3 and all 1,319 GSM8K
problems; images are 900 AI2D, ChartQA and TextVQA questions. Differences of a few items are within the noise of
these tests. The [results page](RESULTS.md) has every table, speed, memory, the drafter and the file types.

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

### Protocol `rtx5090-2026-11-05`

One NVIDIA RTX 5090, three texts, 5 and 6 November 2026.

- Reference: BF16 GGUF conversion of nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16 revision 49843eed8db1f1c616c47af75cfd36e07aec0667 (text weights), converted with llama.cpp b11960, 15,053,100,000 bytes, SHA-256 6f3df1e554d73dce627ad09e6ce113fe950b2e55603d5ee83fcac925ab77d6e9; its saved log-probabilities for each text are the reference for every file
- Text `wiki`: WikiText-2 test after the part that the earlier selection and the task suite score; dataset: Salesforce/wikitext at `b08601e04326c79dfdd32d625aee71d232d685c3`; config: wikitext-2-raw-v1; split: test, from the first article after the scored part; chunks: 60; context (tokens): 512; scored tokens: 15,300 per text (the second half of each 512-token chunk); text SHA-256: 20b1259fcda71ded703f17a8db065804102e0b604b8ddf0fbfb789ae80f176e5
- Text `chat`: OpenAssistant validation conversations after the part that the earlier selection and the task suite score (English threads as User/Assistant text); dataset: OpenAssistant/oasst1 at `fdf72ae0827c1cda404aff25b6603abec9e3399b`; split: validation, 89 threads after the scored part (6 that share text with OASST1 train removed); chunks: 60; context (tokens): 512; scored tokens: 15,300 per text (the second half of each 512-token chunk); text SHA-256: 8e1d300df46318e47c1c961b931762fcd6023dea6e2d45b15c0182e734bf5425
- Text `code`: Python from psf/requests (half of the tokens), JavaScript from expressjs/express and Go from spf13/cobra (a quarter each); dataset: GitHub source: psf/requests v2.34.2 (commit 6e83187b), expressjs/express v5.3.0 (commit cf6722bf), spf13/cobra v1.10.2 (commit 88b30ab8); config: whole files in path order, each opened by a comment line with its path, licence comment blocks removed; split: requests/src/requests/*.py, then express index.js and lib/**/*.js, then cobra's top-level *.go files without tests; chunks: 60; context (tokens): 512; scored tokens: 15,300 per text (the second half of each 512-token chunk); text SHA-256: 1c6b254f1a096d791731064ef67e8d1782e6cbc4ca1a107b978c1c32620df0e1
- Tool: `llama-perplexity --kl-divergence` against the reference's saved log-probabilities, chunks of 512 tokens with the second half of each chunk scored; Mean KLD is llama.cpp's own summary line
- llama.cpp build: b11960 (commit 8642541b255bfb5dc39cd351a178be09013a55d6), CUDA build
- Command: `llama-perplexity -m <file.gguf> --kl-divergence-base <reference-text.kld> --kl-divergence -c 512 --chunks 60 -ngl 99`, BOS forced; the reference logs were written by the BF16 file with the same settings at `-ngl 99` (reconstructed from the run notes, not the copy that ran)
- Hardware: one NVIDIA RTX 5090 in an AMD EPYC 7V13 host, every layer on the GPU
- Settings: BOS added, 512-token chunks, the second half of each chunk scored; flash attention and KV cache at llama-perplexity's defaults
- KL unit: nats (natural log)
- Measured by: TurinTech downloaded the Unsloth and bartowski files at the revisions below, checked each by SHA-256 and measured every file in this table with the same reference, build and protocol
- Selection: used to choose between the final candidates at every size except Q3_K_XL and Q4_K_XL, so for those seven sizes these columns are not independent tests; a further set of new documents confirmed the direction against the compared file for IQ1_M, IQ2_XXS, IQ2_M, IQ3_XXS, Q3_K_XL and Q5_K_XL
- Source, on the results page: the table columns "KL wiki", "KL chat", "KL code"
- Notes: The IQ1_M, IQ2_XXS, IQ2_M, Q5_K_XL, Q6_K_XL and Q8_K_XL values were measured on builds whose tensors are byte for byte the published files'; the published files differ only in metadata (two path strings removed and the model name set), which changed their SHA-256 and added 32 bytes. Unsloth publishes no IQ1_M or IQ2_XXS file of this model; bartowski's IQ2_M is the compared file for those two sizes.
- Comparison files: Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ2_M.gguf`, SHA-256 070456a111a8431a32ba72a506f76e71f5ada7c684371fd63cf9083b24551795; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ3_XXS.gguf`, SHA-256 e678b2bdc79a31a6f954062fedeb43b41e5bab105c3743a4d1a1926f2a9be173; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q3_K_XL.gguf`, SHA-256 3f8032b9d2c18536c4ac51b97959a563cc27434de99823640c98147edc62ce9b; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q4_K_XL.gguf`, SHA-256 84ff34f5834b929043f5ae74799e8d562d4056998f6a5923ceb44831e8ad84d6; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q5_K_XL.gguf`, SHA-256 e79fc43c104cd127626b5ed6b4a6d9a3ac108518bb3842c580d399a849cd0cb6; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q6_K_XL.gguf`, SHA-256 dfb738c25ba41219bd51ae4aa07c3f86f8e6e76d7acd918d0502113cb206d548; Unsloth: `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3`, `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q8_K_XL.gguf`, SHA-256 6176bd788769bd58042c165d3dc8e8c86a8ca5c90d5de188a364b31dc9560810; bartowski: `bartowski/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `7a243bc11b80`, `NVIDIA-Nemotron-3.5-Bolt-E4B-IQ2_M.gguf`, SHA-256 400f845a8c229b7b9772b3bedb68b88a8e63e3e9c8a375861f010119e4346b5d

Protocol `rtx5090-2026-11-05`, text `wiki` (WikiText-2 test after the part that the earlier selection and the task suite score):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) |
| --- | --- | --- | --- | --- | --- |
| `Nemotron-3.5-Bolt-E4B-BF16.gguf` | `nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16` at `49843eed8db1` | reference | 15.05 | 15053100000 | reference |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 2.67 | 2666394944 | 0.3856 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.06 | 3059094848 | 0.2643 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.48 | 3480122688 | 0.1384 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.70 | 3699301376 | 0.1162 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 4.22 | 4218776576 | 0.0569 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.06 | 5059042304 | 0.0272 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.81 | 5810050368 | 0.0098 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 7.21 | 7209512256 | 0.0048 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 8.14 | 8143809856 | 0.0033 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ2_M.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.53 | 3531578560 | 0.2769 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ3_XXS.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.70 | 3703968960 | 0.1983 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q3_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 4.22 | 4219133120 | 0.0751 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q4_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.06 | 5060482240 | 0.0280 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q5_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.83 | 5832930496 | 0.0115 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q6_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 7.26 | 7258879168 | 0.0064 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q8_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 8.19 | 8192955584 | 0.0041 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-IQ2_M.gguf` | `bartowski/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `7a243bc11b80` | TurinTech | 3.14 | 3136828768 | 0.9543 |

Protocol `rtx5090-2026-11-05`, text `chat` (OpenAssistant validation conversations after the part that the earlier selection and the task suite score (English threads as User/Assistant text)):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) |
| --- | --- | --- | --- | --- | --- |
| `Nemotron-3.5-Bolt-E4B-BF16.gguf` | `nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16` at `49843eed8db1` | reference | 15.05 | 15053100000 | reference |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 2.67 | 2666394944 | 0.2755 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.06 | 3059094848 | 0.1942 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.48 | 3480122688 | 0.0995 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.70 | 3699301376 | 0.0917 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 4.22 | 4218776576 | 0.0411 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.06 | 5059042304 | 0.0182 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.81 | 5810050368 | 0.0074 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 7.21 | 7209512256 | 0.0034 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 8.14 | 8143809856 | 0.0024 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ2_M.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.53 | 3531578560 | 0.2293 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ3_XXS.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.70 | 3703968960 | 0.1586 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q3_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 4.22 | 4219133120 | 0.0623 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q4_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.06 | 5060482240 | 0.0211 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q5_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.83 | 5832930496 | 0.0085 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q6_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 7.26 | 7258879168 | 0.0051 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q8_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 8.19 | 8192955584 | 0.0036 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-IQ2_M.gguf` | `bartowski/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `7a243bc11b80` | TurinTech | 3.14 | 3136828768 | 0.7368 |

Protocol `rtx5090-2026-11-05`, text `code` (Python from psf/requests (half of the tokens), JavaScript from expressjs/express and Go from spf13/cobra (a quarter each)):

| File | Repository | Measured by | Size (GB) | Size (bytes) | Mean KLD (nats) |
| --- | --- | --- | --- | --- | --- |
| `Nemotron-3.5-Bolt-E4B-BF16.gguf` | `nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16` at `49843eed8db1` | reference | 15.05 | 15053100000 | reference |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 2.67 | 2666394944 | 0.2269 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.06 | 3059094848 | 0.1516 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.48 | 3480122688 | 0.0903 |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 3.70 | 3699301376 | 0.0784 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 4.22 | 4218776576 | 0.0380 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.06 | 5059042304 | 0.0189 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 5.81 | 5810050368 | 0.0068 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 7.21 | 7209512256 | 0.0032 |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf` | `turintech/Nemotron-3.5-Bolt-E4B-Artemis-GGUF` at `b5451dd4c6bf` | TurinTech | 8.14 | 8143809856 | 0.0023 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ2_M.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.53 | 3531578560 | 0.1796 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-IQ3_XXS.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 3.70 | 3703968960 | 0.1284 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q3_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 4.22 | 4219133120 | 0.0506 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q4_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.06 | 5060482240 | 0.0199 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q5_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 5.83 | 5832930496 | 0.0094 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q6_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 7.26 | 7258879168 | 0.0045 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-UD-Q8_K_XL.gguf` | `unsloth/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `b738967d6da3` | TurinTech | 8.19 | 8192955584 | 0.0022 |
| `NVIDIA-Nemotron-3.5-Bolt-E4B-IQ2_M.gguf` | `bartowski/NVIDIA-Nemotron-3.5-Bolt-E4B-GGUF` at `7a243bc11b80` | TurinTech | 3.14 | 3136828768 | 0.5199 |

</details>
<!-- closeness:end -->

<!-- v2-checksums:start -->
<details>
<summary>File checksums</summary>

| File | Bytes | sha256 |
| --- | --- | --- |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ1_M.gguf` | 2,666,394,944 | `28927e836abbd46efc8815e93f680da4a7194600bf2c5087532a38a65c3a60fd` |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_XXS.gguf` | 3,059,094,848 | `be19850c42ade881e1899a561ca26de80dbe46bc44962652adab8b8c66ff3109` |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ2_M.gguf` | 3,480,122,688 | `6afb7f5a2b1c9f00a9c04de930ccebfbcfb6458fdea989741696ab5474bd8a3c` |
| `Nemotron-3.5-Bolt-E4B-Artemis-IQ3_XXS.gguf` | 3,699,301,376 | `a92891d51c8c3c0118abb950f4bc5baa8950b6de0bb363561508dea1d3127851` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL.gguf` | 4,218,776,576 | `2f6b97cae43c795d95b2047f1963f536cba332bf17a3ff384c994206aa0b4bd7` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL.gguf` | 5,059,042,304 | `55ab544324a4958a18e66cf6f7414adfceeab22bddbd07ac48d7c7229d813313` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q5_K_XL.gguf` | 5,810,050,368 | `4001b00f642eb6e44e565d04290990129e55a86b8093d7a953dfb8fa4ea419e5` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q6_K_XL.gguf` | 7,209,512,256 | `3e8c514e26db6ee8543d62a3102366da796dc3549e9f301e3ae4e3818305193f` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q8_K_XL.gguf` | 8,143,809,856 | `7bec0fb40a7b441f089a158441351c7e7e4747ba9c15dc90aa4def65e978d8f8` |
| `mmproj-Q8_0.gguf` | 559,875,872 | `75138529ded13b6b3ff0844005f99aecc6f37342a12f97903abae1fa9d98b45b` |
| `mmproj-F16.gguf` | 990,373,664 | `f5bd27685711d5135a2f9336bd2323ed1d2cb96c813e213e41d1abcdf584ba7c` |
| `MTP/dflash-Nemotron-3.5-Bolt-E4B-Q8_0.gguf` | 398,892,032 | `39fe8888cbc870dfd32ba658673411f5d6ab7cd35ad0bab1adcb20680605a6ed` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q3_K_XL-imatrix.gguf_file` (importance matrix, not a model) | 8,932,384 | `6b13c4d6330f1eb8a9881455cd51a885f42f4c7bf37f74a581c9852b8198af84` |
| `Nemotron-3.5-Bolt-E4B-Artemis-Q4_K_XL-imatrix.gguf_file` (importance matrix, not a model) | 8,932,384 | `6b13c4d6330f1eb8a9881455cd51a885f42f4c7bf37f74a581c9852b8198af84` |

</details>
<!-- v2-checksums:end -->

## Demo recordings

![Terminal recording of the default Q3_K_XL file in llama-server: a chat reply, then a get_weather tool call answered from the tool's result](assets/q3_k_xl-chat-tool-call.gif)

On a DGX Spark, the original (left) and IQ2_XXS (right) side by side, with live memory and generation speed. Reading
a chart:

![Side by side on a DGX Spark: the BF16 original and IQ2_XXS answer the same question about a bar chart of electricity bills, with memory in use plotted from launch](assets/demo-chart.gif)

A receipt photo turned into an `add_expense` tool call (asked which item cost most, IQ2_XXS named the wrong one; see
the [results page](RESULTS.md)):

![Side by side on a DGX Spark: the BF16 original and IQ2_XXS read a cafe receipt photo and each return an add_expense tool call with the merchant, date and total](assets/demo-receipt.gif)

A voice note turned into a `create_reminder` tool call:

![Side by side on a DGX Spark: the BF16 original and IQ2_XXS hear a short voice note and each return a create_reminder tool call for Friday](assets/demo-voice.gif)

## Thanks and feedback

Thanks to the open-source community, including Unsloth and bartowski, for pushing the limits of running models on
everyday devices, and to the llama.cpp project. Their files were our reference throughout, and this work builds on
theirs.

These sizes are new for us, and feedback is welcome: whether a size is useful on a given machine, anything that did
not work, or a benchmark that should be measured differently. Please open a discussion on this page.

<!-- v2-footer:start -->
---

<div align="center">

[Artemis](https://www.turintech.ai/product/overview) is TurinTech's optimisation platform: teams use it to make their own models smaller and faster, or to optimise their code.

[All our models](https://www.turintech.ai/models) · [LinkedIn](https://www.linkedin.com/company/turintechai) · [Questions and requests](https://huggingface.co/spaces/turintech/README/discussions/1)

<sub>OpenMDW-1.1, as released by NVIDIA ([licence](https://openmdw.ai/license/1-1/)); see `LICENSE` and `NOTICE`. An independent TurinTech release, not affiliated with or endorsed by NVIDIA. When serving these files to others, for example through an API, an inference provider or OpenRouter, we'd appreciate a mention of TurinTech (turintech.ai) as the source of the quantization.</sub>

These files keep improving.

</div>
<!-- v2-footer:end -->
