---
base_model: yasserrmd/GeoScholar-QA-1.2B
datasets:
- GeoGPT-Research-Project/GeoGPT-QA
language:
- en
library_name: transformers
license: cc-by-4.0
mradermacher:
  readme_rev: 1
quantized_by: mradermacher
tags:
- geoscience
- question-answering
- supervised-fine-tuning
- academic
- earth-sciences
- remote-sensing
- gis
- text-generation-inference
- transformers
- unsloth
- lfm2
---
## About

<!-- ### quantize_version: 2 -->
<!-- ### output_tensor_quantised: 1 -->
<!-- ### convert_type: hf -->
<!-- ### vocab_type:  -->
<!-- ### tags:  -->
<!-- ### quants:   -->
<!-- ### quants_skip:  -->
<!-- ### skip_mmproj:  -->
static quants of https://huggingface.co/yasserrmd/GeoScholar-QA-1.2B

<!-- provided-files -->

***For a convenient overview and download list, visit our [model page for this model](https://hf.tst.eu/model#GeoScholar-QA-1.2B-GGUF).***

weighted/imatrix quants seem not to be available (by me) at this time. If they do not show up a week or so after the static ones, I have probably not planned for them. Feel free to request them by opening a Community Discussion.
## Usage

If you are unsure how to use GGUF files, refer to one of [TheBloke's
READMEs](https://huggingface.co/TheBloke/KafkaLM-70B-German-V0.1-GGUF) for
more details, including on how to concatenate multi-part files.

## Provided Quants

(sorted by size, not necessarily quality. IQ-quants are often preferable over similar sized non-IQ quants)

| Link | Type | Size/GB | Notes |
|:-----|:-----|--------:|:------|
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q2_K.gguf) | Q2_K | 0.6 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q3_K_S.gguf) | Q3_K_S | 0.7 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q3_K_M.gguf) | Q3_K_M | 0.7 | lower quality |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q3_K_L.gguf) | Q3_K_L | 0.7 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.IQ4_XS.gguf) | IQ4_XS | 0.8 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q4_K_S.gguf) | Q4_K_S | 0.8 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q4_K_M.gguf) | Q4_K_M | 0.8 | fast, recommended |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q5_K_S.gguf) | Q5_K_S | 0.9 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q5_K_M.gguf) | Q5_K_M | 0.9 |  |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q6_K.gguf) | Q6_K | 1.1 | very good quality |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.Q8_0.gguf) | Q8_0 | 1.3 | fast, best quality |
| [GGUF](https://huggingface.co/mradermacher/GeoScholar-QA-1.2B-GGUF/resolve/main/GeoScholar-QA-1.2B.f16.gguf) | f16 | 2.4 | 16 bpw, overkill |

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
this work in my free time. Additional thanks to [@nicoboss](https://huggingface.co/nicoboss) for giving me access to his private supercomputer, enabling me to provide many more imatrix quants, at much higher quality, than I would otherwise be able to.

<!-- end -->
