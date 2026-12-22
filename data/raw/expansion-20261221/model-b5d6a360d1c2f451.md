---
license: apache-2.0
language:
- multilingual
- en
- de
- fr
- es
- pt
- it
- nl
- pl
- ru
- uk
- cs
- sk
- ro
- bg
- hr
- sr
- sl
- sv
- da
- 'no'
- fi
- et
- lv
- lt
- hu
- el
- tr
- ar
- he
- fa
- ur
- hi
- mr
- bn
- ta
- te
- zh
- ja
- ko
- vi
- th
- id
- ms
- tl
- sw
- yo
- ca
library_name: transformers
pipeline_tag: text-ranking
base_model: jhu-clsp/mmBERT-small
datasets:
- HuggingFaceFW/fineweb-2
- HuggingFaceFW/fineweb
- Horizon-Labs/multilingual-rerank-distill
- miracl/miracl
- PaDaS-Lab/webfaq
tags:
- reranker
- cross-encoder
- text-ranking
- sentence-transformers
- multilingual
- modernbert
- mmbert
- onnx
- transformers.js
---

# Multilingual Reranker (small, 141M)

A cross-encoder reranker for search and RAG in 40+ languages, built on [mmBERT-small](https://huggingface.co/jhu-clsp/mmBERT-small).
Give it a query and candidate passages, for example the top 20-100 hits of a vector or keyword search. It scores each
pair, so you can re-sort the candidates and keep the best ones for your LLM. Queries and passages can be in different
languages. It is distilled from [Qwen3-Reranker-4B](https://huggingface.co/Qwen/Qwen3-Reranker-4B) into a model
about 28x smaller. Apache-2.0, trained on openly licensed web text. ONNX files
for CPU and the browser (transformers.js) are included.
A larger, more accurate version is available as [Horizon-Labs/multilingual-reranker-base](https://huggingface.co/Horizon-Labs/multilingual-reranker-base). [Try it in the browser](https://huggingface.co/spaces/Horizon-Labs/multilingual-reranker).

- One output logit per (query, passage) pair: higher = more relevant. `sigmoid(logit)` gives a 0-1 relevance score.
- Max length: trained with 384 tokens per pair. Longer passages are truncated; split long documents into chunks.
- `onnx/model_quantized.onnx` (int8 embeddings, 268 MB): scores differ from fp32 by 0.001 on average (sigmoid scale) over 1240 benchmark pairs.

## Usage

sentence-transformers:

```python
from sentence_transformers import CrossEncoder

model = CrossEncoder("Horizon-Labs/multilingual-reranker-small")
query = "How tall is the Eiffel Tower?"
passages = ["The Eiffel Tower is 330 metres tall.", "La tour Eiffel a été construite pour l'Exposition universelle de 1889.",
            "The Statue of Liberty is 93 metres tall."]
print(model.rank(query, passages))   # [{'corpus_id': 0, 'score': ...}, ...]
```

transformers:

```python
import torch
from transformers import AutoTokenizer, AutoModelForSequenceClassification

tok = AutoTokenizer.from_pretrained("Horizon-Labs/multilingual-reranker-small")
model = AutoModelForSequenceClassification.from_pretrained("Horizon-Labs/multilingual-reranker-small").eval()
enc = tok([query] * len(passages), passages, padding=True, truncation=True, max_length=512, return_tensors="pt")
with torch.no_grad():
    scores = model(**enc).logits[:, 0].sigmoid()
```

transformers.js:

```js
import { AutoTokenizer, AutoModelForSequenceClassification } from "@huggingface/transformers";
const tok = await AutoTokenizer.from_pretrained("Horizon-Labs/multilingual-reranker-small");
const model = await AutoModelForSequenceClassification.from_pretrained("Horizon-Labs/multilingual-reranker-small", { dtype: "q8" });
const enc = await tok(new Array(passages.length).fill(query), { text_pair: passages, padding: true, truncation: true });
const { logits } = await model(enc);
```

RAG frameworks (checked November 2026 with langchain 1.4, llama-index-core 0.14 and haystack-ai 3.3; all three load the model
through sentence-transformers' `CrossEncoder`):

```python
# LangChain: pip install langchain-community langchain-classic sentence-transformers
from langchain_community.cross_encoders import HuggingFaceCrossEncoder
from langchain_classic.retrievers.document_compressors import CrossEncoderReranker
reranker = CrossEncoderReranker(model=HuggingFaceCrossEncoder(model_name="Horizon-Labs/multilingual-reranker-small"), top_n=3)
top_docs = reranker.compress_documents(documents, query)   # use with ContextualCompressionRetriever

# LlamaIndex: pip install llama-index-core sentence-transformers
from llama_index.core.postprocessor import SentenceTransformerRerank
reranker = SentenceTransformerRerank(model="Horizon-Labs/multilingual-reranker-small", top_n=3)   # node_postprocessors=[reranker]

# Haystack 3: pip install haystack-ai sentence-transformers-haystack
from haystack_integrations.components.rankers.sentence_transformers import SentenceTransformersSimilarityRanker
ranker = SentenceTransformersSimilarityRanker(model="Horizon-Labs/multilingual-reranker-small", top_k=3)
```

## Evaluation

nDCG@10 for reranking the candidate lists of public reranking benchmarks (the MTEB versions). Since v1.1 the training data includes MIRACL's training split (real queries; different queries from the MIRACL dev queries tested here), so the MIRACL column is in-domain for this model, as it is for bge-reranker-v2-m3. The other benchmarks were used only for evaluation. Every model sees the same queries and candidates, through the same
script (`code/`). MIRACL: 60 queries per language with 100 candidates each. Wikipedia (WikipediaRerankingMultilingual):
60 queries per language with 9 candidates each. "Other" = ESCI (es, jp, us), RuBQ, T2Reranking, mMARCO-ja and AskUbuntu.

| model | licence | MIRACL (18 languages) | Wikipedia (16 languages) | other (6 sets) | mean | note |
|---|---|---|---|---|---|---|
| **this model** (141M) | Apache-2.0 | 0.779 | 0.969 | 0.793 | 0.847 | multilingual |
| [Horizon-Labs/multilingual-reranker-base](https://huggingface.co/Horizon-Labs/multilingual-reranker-base) (308M) | Apache-2.0 | 0.800 | 0.967 | 0.798 | 0.855 | multilingual |
| [cross-encoder/ms-marco-MiniLM-L6-v2](https://huggingface.co/cross-encoder/ms-marco-MiniLM-L6-v2) (22M) | Apache-2.0 | 0.322 | 0.842 | 0.648 | 0.604 | English |
| [BAAI/bge-reranker-base](https://huggingface.co/BAAI/bge-reranker-base) (278M) | MIT | 0.683 | 0.858 | 0.735 | 0.758 | Chinese/English |
| [Alibaba-NLP/gte-reranker-modernbert-base](https://huggingface.co/Alibaba-NLP/gte-reranker-modernbert-base) (149M) | Apache-2.0 | 0.473 | 0.898 | 0.755 | 0.709 | English |
| [BAAI/bge-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (568M) | Apache-2.0 | 0.825 | 0.958 | 0.814 | 0.866 | multilingual; trained on MIRACL train |
| [Qwen/Qwen3-Reranker-0.6B](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) (596M) | Apache-2.0 | 0.785 | 0.958 | 0.793 | 0.845 | multilingual LLM reranker |
| [Qwen/Qwen3-Reranker-4B](https://huggingface.co/Qwen/Qwen3-Reranker-4B) (4B) | Apache-2.0 | 0.833 | 0.971 | 0.822 | 0.875 | multilingual LLM reranker; **our teacher** |

- The table shows the released checkpoint. Means over 2 training seeds (mean nDCG@10 .843 / .847).
- For reference, ranking the same candidates by [bge-m3](https://huggingface.co/BAAI/bge-m3) dense-embedding similarity alone
  scores 0.797 / 0.927 / 0.788 (mean 0.837), so on this test a reranker adds most on top of a weaker first-stage
  retriever (BM25 or a small embedding model). Full comparison: [leaderboard](https://huggingface.co/spaces/Horizon-Labs/multilingual-retrieval-leaderboard).
- Models ahead of this one: MIRACL: bge-reranker-v2-m3, Qwen3-Reranker-0.6B, Qwen3-Reranker-4B; Wikipedia: Qwen3-Reranker-4B;
  other: bge-reranker-v2-m3, Qwen3-Reranker-0.6B, Qwen3-Reranker-4B. bge-reranker-v2-m3 and, since v1.1, this model were trained on MIRACL training queries (not the dev queries used here).

Per set (nDCG@10):

| set | this model | bge-reranker-v2-m3 | Qwen3-Reranker-4B (teacher) |
|---|---|---|---|
| AskUbuntu duplicate questions (English) | 0.637 | 0.679 | 0.700 |
| ESCI product search, Spanish | 0.851 | 0.846 | 0.872 |
| ESCI product search, Japanese | 0.856 | 0.861 | 0.869 |
| ESCI product search, English | 0.889 | 0.895 | 0.908 |
| MIRACL ar | 0.820 | 0.845 | 0.876 |
| MIRACL bn | 0.844 | 0.893 | 0.896 |
| MIRACL de | 0.669 | 0.748 | 0.791 |
| MIRACL en | 0.716 | 0.728 | 0.790 |
| MIRACL es | 0.739 | 0.781 | 0.767 |
| MIRACL fa | 0.744 | 0.803 | 0.821 |
| MIRACL fi | 0.799 | 0.838 | 0.856 |
| MIRACL fr | 0.693 | 0.751 | 0.760 |
| MIRACL hi | 0.692 | 0.743 | 0.781 |
| MIRACL id | 0.624 | 0.722 | 0.641 |
| MIRACL ja | 0.796 | 0.840 | 0.873 |
| MIRACL ko | 0.857 | 0.841 | 0.856 |
| MIRACL ru | 0.790 | 0.838 | 0.868 |
| MIRACL sw | 0.868 | 0.904 | 0.859 |
| MIRACL te | 0.866 | 0.961 | 0.912 |
| MIRACL th | 0.814 | 0.878 | 0.887 |
| MIRACL yo | 0.880 | 0.935 | 0.903 |
| MIRACL zh | 0.815 | 0.809 | 0.851 |
| mMARCO (Japanese) | 0.742 | 0.811 | 0.776 |
| RuBQ (Russian) | 0.826 | 0.861 | 0.874 |
| T2Reranking (Chinese) | 0.748 | 0.746 | 0.756 |
| Wikipedia bg | 0.960 | 0.956 | 0.967 |
| Wikipedia bn | 0.967 | 0.964 | 0.971 |
| Wikipedia cs | 1.000 | 0.983 | 0.992 |
| Wikipedia da | 0.979 | 0.955 | 0.988 |
| Wikipedia de | 0.961 | 0.963 | 0.988 |
| Wikipedia en | 0.986 | 0.983 | 0.986 |
| Wikipedia fa | 0.968 | 0.953 | 0.956 |
| Wikipedia fi | 0.971 | 0.973 | 0.988 |
| Wikipedia hi | 0.932 | 0.917 | 0.914 |
| Wikipedia it | 0.967 | 0.969 | 0.966 |
| Wikipedia nl | 0.967 | 0.961 | 0.968 |
| Wikipedia no | 0.932 | 0.931 | 0.945 |
| Wikipedia pt | 0.963 | 0.949 | 0.978 |
| Wikipedia ro | 0.988 | 0.942 | 0.982 |
| Wikipedia sr | 0.994 | 0.973 | 0.983 |
| Wikipedia sv | 0.967 | 0.962 | 0.969 |

### Independent claim set (November 2026)

The MIRACL rows above are in-domain (we train on MIRACL train since v1.1) and our other test sets were built by us. For a cleaner check we
built the [multilingual rerank claim set](https://huggingface.co/datasets/Horizon-Labs/multilingual-rerank-claim-set): search queries in
16 languages, each with 10 candidate passages (2 full answers, 2 partial, 3 hard negatives on the same topic with heavy word overlap, 3 easy
negatives), written by three model families we never used for training data (Claude, Gemini, DeepSeek), graded by a judge from another
family, and checked against our training queries and passages (1 overlapping item of 637). It was frozen before scoring; each model below
was scored **once**, as shipped. Main numbers are on the **sealed half** (294 queries, kept private); the public half (315) for reference.

| reranker | parameters | nDCG@10 (sealed) | MRR@10 (sealed) | nDCG@10 (public) |
|---|---|---|---|---|
| BAAI/bge-reranker-v2-m3 | 568M | 0.938 | 0.973 | 0.940 |
| Horizon-Labs base | 308M | 0.923 | 0.955 | 0.925 |
| Qwen/Qwen3-Reranker-0.6B | 596M | 0.920 | 0.959 | 0.918 |
| **Horizon-Labs small** | 141M | 0.919 | 0.952 | 0.929 |
| cross-encoder/mmarco-mMiniLMv2-L12-H384-v1 | 118M | 0.900 | 0.936 | 0.908 |

- bge-reranker-v2-m3 (568M) is the most accurate here, as on our other sets. This model is 4x smaller
  and scores 0.019 lower on the sealed half; it is on par with
  Qwen3-Reranker-0.6B and ahead of mmarco-mMiniLMv2.
- With 10 candidates per query, absolute nDCG is high for every model; the differences between models are what this set measures. Passages
  are synthetic (invented facts), so it tests answer recognition, not world knowledge.

### Train/test overlap audit (November 2026)

After an independent review of our evaluation practice we checked every evaluation set on this card against this model's training data:
for each item, the most similar training example (embedding search, confirmed by character-5-gram Jaccard similarity of normalised
text). Overlap means Jaccard ≥ 0.5, near-verbatim ≥ 0.8; our training data had been deduplicated against evaluation sets by exact match
only. Of 3,301 evaluation items, **82 (2.5%) overlap** with the training data (15 near-verbatim). Sets with at least 2% overlapping items:

| evaluation set | items | overlapping (near-verbatim) |
|---|---|---|
| `miracl_bn` | 60 | 13 (0) |
| `miracl_sw` | 60 | 13 (2) |
| `miracl_fr` | 60 | 9 (2) |
| `miracl_ru` | 60 | 8 (1) |
| `miracl_te` | 60 | 8 (3) |
| `miracl_th` | 60 | 4 (0) |
| `miracl_id` | 60 | 4 (2) |
| `miracl_ar` | 60 | 4 (1) |
| `miracl_en` | 60 | 3 (1) |
| `rubq` | 150 | 6 (1) |
| `miracl_fa` | 60 | 2 (1) |
| `miracl_hi` | 60 | 2 (0) |
| `miracl_zh` | 60 | 2 (1) |

Overlap is in MIRACL queries (training includes the MIRACL train split, which the card already marks as in-domain): short queries in Bengali, Swahili, French, Russian and Telugu have 13–22% overlapping items, mostly paraphrase-level rather than verbatim.


1 evaluation item is an exact duplicate of another item in the same set (most in `askubuntu` 1/361).

Audit code: `inj/contam_audit_all.py` in https://github.com/horizon-ai-labs/agent-io-guards.

## Training

- **Passages**: about 400k passages of 2-6 sentences from [FineWeb-2](https://huggingface.co/datasets/HuggingFaceFW/fineweb-2)
  and [FineWeb](https://huggingface.co/datasets/HuggingFaceFW/fineweb) (ODC-BY) in 47 languages.
- **Queries**: Qwen3.8-27B (Apache-2.0) wrote a natural question and a keyword query for each passage, in the passage's
  language, plus English questions for 15% of the non-English passages (cross-lingual search).
- **Real queries (since v1.1)**: 40,203 Wikipedia search queries in 16 languages from the [MIRACL](https://huggingface.co/datasets/miracl/miracl) training split (Apache-2.0), with their human-judged relevant and non-relevant passages (padded to 16 candidates with random passages of the same language), scored by the same teacher.
- **FAQ questions (since v1.2)**: 110,000 questions from [WebFAQ](https://huggingface.co/datasets/PaDaS-Lab/webfaq) (CC-BY-4.0; question/answer pairs that websites publish as FAQ markup), 2,500 in each of 44 languages, with the 15 most similar answers in the same language as hard negatives (bge-m3), scored by the same teacher. Spam, gambling and adult sites were filtered out and no site contributes more than 50 pairs.
- **Scale**: 334,400 synthetic queries with 16 candidates each (5.35M teacher-scored pairs), sampled evenly across languages (plus the 40,203 MIRACL queries and 110,000 WebFAQ questions). The
  synthetic data is published as [Horizon-Labs/multilingual-rerank-distill](https://huggingface.co/datasets/Horizon-Labs/multilingual-rerank-distill).
- **Schedule**: 1 epoch, learning rate 5e-5, 16 queries x 16 candidates per step, max 384 tokens per pair.
- **Candidates**: for each query, the 15 most similar passages in the same language by [bge-m3](https://huggingface.co/BAAI/bge-m3)
  dense retrieval (hard negatives) plus the source passage.
- **Labels**: [Qwen3-Reranker-4B](https://huggingface.co/Qwen/Qwen3-Reranker-4B) (Apache-2.0) scored every (query,
  candidate) pair. The student learns the teacher's ranking with a listwise KL loss over each query's 16 candidates, plus a
  pointwise loss on the teacher's relevance probability. The teacher's scores are soft labels, so the near-duplicate
  passages that dense retrieval finds are not wrongly treated as negatives.
- Code: `code/` in this repository.

## Changelog

- **2026-11-30** (card only): added the independent claim-set results.
- **2026-11-30** (card only): added the train/test overlap audit.
- **v1.2** (2026-10-20): added 110,000 real FAQ questions from WebFAQ (44 languages). 2-seed means v1.1 -> v1.2: MIRACL .772 -> .777, Wikipedia .962 -> .967, other .784 -> .790, mean .839 -> .845. v1.1 stays available under the tag `v1.1`.
- **v1.1** (2026-10-16): added 40,203 real search queries from the MIRACL training split (16 languages) to the distillation data. 2-seed means v1.0 -> v1.1: MIRACL .730 -> .772 (in-domain since v1.1), Wikipedia .959 -> .962, other .783 -> .784, mean .824 -> .839. v1.0 stays available under the tag `v1.0`.

## Limitations

- The model inherits the teacher's judgement, including its mistakes. It is weaker than the teacher, especially on
  long or technical passages.
- Training queries are mostly LLM-written questions and keyword queries over web text (plus real Wikipedia search queries since v1.1). Very domain-specific search (legal,
  medical, code) and conversational queries are less covered.
- Pairs are truncated at the max length. Rerank passage-sized chunks, not whole documents.
