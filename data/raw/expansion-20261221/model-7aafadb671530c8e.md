---
base_model: behbudiy/Llama-3.1-8B-Instruct-Uz
datasets:
- yahma/alpaca-cleaned
- behbudiy/alpaca-cleaned-uz
- behbudiy/translation-instruction
language:
- uz
- en
library_name: transformers
license: llama3.1
mradermacher:
  readme_rev: 1
quantized_by: mradermacher
tags:
- llama
- text-generation-inference
- summarization
- translation
- question-answering
---
## About

<!-- ### quantize_version: 2 -->
<!-- ### output_tensor_quantised: 1 -->
<!-- ### convert_type: hf -->
<!-- ### vocab_type:  -->
<!-- ### tags:  -->
static quants of https://huggingface.co/behbudiy/Llama-3.1-8B-Instruct-Uz

<!-- provided-files -->

***For a convenient overview and download list, visit our [model page for this model](https://hf.tst.eu/model#Llama-3.1-8B-Instuct-Uz-GGUF).***

weighted/imatrix quants seem not to be available (by me) at this time. If they do not show up a week or so after the static ones, I have probably not planned for them. Feel free to request them by opening a Community Discussion.
## Usage

If you are unsure how to use GGUF files, refer to one of [TheBloke's
READMEs](https://huggingface.co/TheBloke/KafkaLM-70B-German-V0.1-GGUF) for
more details, including on how to concatenate multi-part files.

## Provided Quants

(sorted by size, not necessarily quality. IQ-quants are often preferable over similar sized non-IQ quants)

| Link | Type | Size/GB | Notes |
|:-----|:-----|--------:|:------|
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q2_K.gguf) | Q2_K | 3.3 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.IQ3_XS.gguf) | IQ3_XS | 3.6 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q3_K_S.gguf) | Q3_K_S | 3.8 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.IQ3_S.gguf) | IQ3_S | 3.8 | beats Q3_K* |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.IQ3_M.gguf) | IQ3_M | 3.9 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q3_K_M.gguf) | Q3_K_M | 4.1 | lower quality |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q3_K_L.gguf) | Q3_K_L | 4.4 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.IQ4_XS.gguf) | IQ4_XS | 4.6 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q4_K_S.gguf) | Q4_K_S | 4.8 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q4_K_M.gguf) | Q4_K_M | 5.0 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q5_K_S.gguf) | Q5_K_S | 5.7 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q5_K_M.gguf) | Q5_K_M | 5.8 |  |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q6_K.gguf) | Q6_K | 6.7 | very good quality |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.Q8_0.gguf) | Q8_0 | 8.6 | fast, best quality |
| [GGUF](https://huggingface.co/mradermacher/Llama-3.1-8B-Instuct-Uz-GGUF/resolve/main/Llama-3.1-8B-Instuct-Uz.f16.gguf) | f16 | 16.2 | 16 bpw, overkill |

Here is a handy graph by ikawrakow comparing some lower-quality quant
types (lower is better):

![image.png](https://www.nethype.de/huggingface_embed/quantpplgraph.png)

And here are Artefact2's thoughts on the matter:
https://gist.github.com/Artefact2/b5f810600771265fc1e39442288e8ec9

## FAQ / Model Request

See https://huggingface.co/mradermacher/model_requests for some answers to
questions you might have and/or if you want some other model quantized.

## Thanks

I thank my company, [nethype GmbH](https://www.nethype.de/), for letting
me use its servers and providing upgrades to my workstation to enable
this work in my free time.

<!-- end -->
