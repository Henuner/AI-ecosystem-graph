---
license: apache-2.0
base_model: wiklif/Bielik-Minitron-7B-RAG
base_model_relation: quantized
language:
  - pl
pipeline_tag: text-generation
library_name: gguf
datasets:
  - wiklif/wawelsky-dragon-rag-pl
tags:
  - gguf
  - llama-cpp
  - rag
  - bielik
  - polish
  - question-answering
  - citations
  - on-premise
---

# Bielik-Minitron-7B-RAG — GGUF

GGUF quantizations of [wiklif/Bielik-Minitron-7B-RAG](https://huggingface.co/wiklif/Bielik-Minitron-7B-RAG): Bielik 7B
fine-tuned to answer questions in Polish from document chunks supplied by a retriever, with `[ID:n]` source citations
and an explicit refusal when the documents do not contain the answer. Built for the open-source RAG system
[Wawelsky Dragon](https://github.com/lrozewicz/wawelsky-dragon).

**The 4-bit file (4.5 GB) answers as well as the full-precision model (15 GB)** on the 462-question benchmark from the
main model card: 366 correct answers against 367.

> [!NOTE]
> This is an independent community fine-tune. It is not an official SpeakLeash release and is not endorsed by
> SpeakLeash. All measurements were made by the author of this repository.

## Files and results

Measured exactly like the full-precision model: each question goes to the Wawelsky Dragon chat, the retriever
([OPI-PIB/PolDense-400M](https://huggingface.co/OPI-PIB/PolDense-400M), 10 chunks) builds the context, the model answers
once at temperature 0, and a judge model (DeepSeek V4.1 Flash) grades the answer against a reference. 462 questions about
Polish documents; for questions with no answer in the documents, a refusal is the correct answer.

| file | size | correct of 462 | number from a table (208) | several values (95) | fact from text (116) | no answer → refusal (43) |
|---|---|---|---|---|---|---|
| full precision, bf16 (vLLM) | 15.0 GB | 367 (79.4%) | 143 | 76 | 109 | 39 |
| `Bielik-Minitron-7B-RAG.Q8_0.gguf` | 7.9 GB | 367 (79.4%) | 145 | 74 | 109 | 39 |
| `Bielik-Minitron-7B-RAG.Q6_K.gguf` | 6.1 GB | not measured | | | | |
| `Bielik-Minitron-7B-RAG.Q5_K_M.gguf` | 5.3 GB | not measured | | | | |
| `Bielik-Minitron-7B-RAG.Q4_K_M.gguf` | 4.5 GB | 366 (79.2%) | 143 | 76 | 110 | 37 |
| gpt-4.1-mini, for reference | — | 374 (81.0%) | 146 | 82 | 111 | 35 |

Neither quantization differs measurably from full precision: Q4_K_M loses 6 questions and gains 5 (McNemar p = 1.0),
Q8_0 loses 2 and gains 2. Q5_K_M and Q6_K lie between the two measured points and were not run through the benchmark.

The GGUF files were served with llama.cpp (`llama-server`), the full-precision model with vLLM. Both tokenize the
benchmark prompt identically (checked on a captured request: 7,696 prompt tokens in each).

## The whole RAG stack on one 16 GB consumer GPU

All three models Wawelsky Dragon needs were run **at the same time on a single RTX 4070 Ti Super (16 GB)**, a desktop
card that was also driving the desktop session (1.75 GB): this model for answers, PolDense-400M for retrieval and
[Xiaomi-OCR-0](https://huggingface.co/SeerRay-Lab/Xiaomi-OCR-0) for reading scans and tables. While the chat answered 61
benchmark questions one after another, the OCR model was converting pages and the embedding model was encoding batches
in parallel.

| answer model | peak GPU memory, all three models + desktop | median answer time | correct of 61 |
|---|---|---|---|
| `Q4_K_M` | 13.5 GB of 16.4 GB | 5.5 s (90% under 7.2 s) | 44 |
| `Q8_0` | 15.8 GB of 16.4 GB | 5.7 s (90% under 7.7 s) | 43 |

Meanwhile: OCR took about 6 s per page (a statistical table, 1,200–1,450 output tokens), embedding 0.24 s per batch of
16 texts; no request failed. The same 61 questions on the full-precision model: 43 correct.

Setup: `llama-server -c 16384 -np 1` for this model; vLLM 0.30 for the other two with `--gpu-memory-utilization 0.28`
(Xiaomi-OCR-0, bf16) and `0.10` (PolDense-400M, bf16). This is a single-user measurement: one chat question at a time.
`Q4_K_M` leaves about 3 GB free; `Q8_0` fits with little to spare.

## Usage

```bash
llama-server -m Bielik-Minitron-7B-RAG.Q4_K_M.gguf -ngl 99 -c 16384 --jinja --port 8000
```

The server exposes an OpenAI-compatible API; in Wawelsky Dragon add it as an `OpenAI-API-Compatible` provider. A real
request with retrieved chunks is 5–8 thousand tokens, so keep at least 16k of context per slot (`-c` is divided by
`-np`).

The model is tuned to **one specific prompt format**: a Polish system prompt with the retrieved chunks, tables as HTML.
With a different layout it behaves like plain Bielik-Minitron, or worse. The format, a complete example request and the
recommended sampling settings (temperature 0, top_p 1) are described in the
[main model card](https://huggingface.co/wiklif/Bielik-Minitron-7B-RAG#input-format).

## How the files were made

`convert_hf_to_gguf.py` (llama.cpp, f16) from the merged safetensors weights, then `llama-quantize` without an importance
matrix. Chat template: ChatML, embedded in the files.

## License

Apache-2.0, as the base model
[speakleash/Bielik-Minitron-7B-v3.0-Instruct](https://huggingface.co/speakleash/Bielik-Minitron-7B-v3.0-Instruct).
