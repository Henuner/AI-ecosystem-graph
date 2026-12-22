---
base_model: drwlf/Medra4b-abliterated
datasets:
- drwlf/medra-thinking-768
language:
- en
- ro
library_name: transformers
license: apache-2.0
mradermacher:
  readme_rev: 1
quantized_by: mradermacher
tags:
- text-generation
- medical-ai
- summarization
- diagnostic-reasoning
- gemma-3
- fine-tuned
---
## About

<!-- ### quantize_version: 2 -->
<!-- ### output_tensor_quantised: 1 -->
<!-- ### convert_type: hf -->
<!-- ### vocab_type:  -->
<!-- ### tags:  -->
static quants of https://huggingface.co/drwlf/Medra4b-abliterated

<!-- provided-files -->

***For a convenient overview and download list, visit our [model page for this model](https://hf.tst.eu/model#Medra4b-abliterated-GGUF).***

weighted/imatrix quants are available at https://huggingface.co/mradermacher/Medra4b-abliterated-i1-GGUF
## Usage

If you are unsure how to use GGUF files, refer to one of [TheBloke's
READMEs](https://huggingface.co/TheBloke/KafkaLM-70B-German-V0.1-GGUF) for
more details, including on how to concatenate multi-part files.

## Provided Quants

(sorted by size, not necessarily quality. IQ-quants are often preferable over similar sized non-IQ quants)

| Link | Type | Size/GB | Notes |
|:-----|:-----|--------:|:------|
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.mmproj-Q8_0.gguf) | mmproj-Q8_0 | 0.7 | multi-modal supplement |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.mmproj-f16.gguf) | mmproj-f16 | 1.0 | multi-modal supplement |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q2_K.gguf) | Q2_K | 2.0 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q3_K_S.gguf) | Q3_K_S | 2.3 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q3_K_M.gguf) | Q3_K_M | 2.5 | lower quality |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q3_K_L.gguf) | Q3_K_L | 2.6 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.IQ4_XS.gguf) | IQ4_XS | 2.7 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q4_K_S.gguf) | Q4_K_S | 2.9 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q4_K_M.gguf) | Q4_K_M | 3.0 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q5_K_S.gguf) | Q5_K_S | 3.3 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q5_K_M.gguf) | Q5_K_M | 3.4 |  |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q6_K.gguf) | Q6_K | 3.8 | very good quality |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.Q8_0.gguf) | Q8_0 | 4.9 | fast, best quality |
| [GGUF](https://huggingface.co/mradermacher/Medra4b-abliterated-GGUF/resolve/main/Medra4b-abliterated.f16.gguf) | f16 | 9.2 | 16 bpw, overkill |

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
