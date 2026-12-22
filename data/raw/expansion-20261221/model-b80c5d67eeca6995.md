---
license: apache-2.0
language:
- en
base_model: Qwen/Qwen3-4B-Instruct-2507
base_model_relation: finetune
datasets:
- thunlp/docred
pipeline_tag: text-generation
library_name: gguf
tags:
- large-overview-model
- knowledge-graph
- relation-extraction
- mind-map
- summarization
- charts
- convergent
---
# Hyperion v0

Hyperion v0 is a **Large Overview Model (LOM)**: you give it documents, and it gives you an overview. It reads text
piece by piece, pulls out the facts and joins them into one **Data-Net**: people, places, organisations, works and
dates as points, and labelled links between them. Every link keeps the sentences it came from.

The result is one self-contained HTML file with the Data-Net, a mind map, a summary, search, editing and PNG export.
A second, tiny model picks a chart for a table.

![A Data-Net made from three Wikipedia articles](data-net.png)

*Data-Net made from the openings of three Wikipedia articles (Albert Einstein, ETH Zurich, Zurich; CC BY-SA 4.0): 122 points,
176 links.*

## What is in this repository

| File | What it is |
|---|---|
| `hyperion-v0.gguf` | The 4B model, merged, Q8_0 |
| `adapter/` | The LoRA adapter for Qwen3-4B-Instruct-2507 |
| `chart/model.safetensors` | Hyperion v0 Chart, 3.3M parameters, trained from scratch |
| `hyperion.py`, `chart.py`, `viewer.html` | The program that builds the overview, and its viewer |
| `Modelfile` | For Ollama |

## Run it

You need Python 3.10+ and Ollama. Charts also need `torch` and `safetensors`.

```sh
ollama create hyperion-v0 -f Modelfile
python hyperion.py net notes.txt report.md --title "My topic" --out topic.html
python hyperion.py add more.txt --into topic.html
python hyperion.py chart sales.csv --ask "trend over time" --out sales.html
```

Open the HTML file in a browser. `Save` in the viewer writes your edits back into a file of the same kind. In this
version, documents are `.txt` and `.md` files.

## How it works

1. **Split.** The text is cut into pieces of 12 sentences, so the length of a document is not limited by the context
   window.
2. **Read.** For each piece the model writes a small net as JSON: points with a type and other names, links with a
   relation and the numbers of the sentences that support it.
3. **Join.** Points with the same name, or a known other name, become one point. Double links are removed.
4. **Summarise.** Every piece is summarised, then the summaries are summarised again.
5. **Show.** The viewer groups the points into topics and draws one connected layout.

## Results

60 documents from the DocRED development set, which was never used for training. Both models run in Ollama at Q8_0
with temperature 0 and JSON output. The base model also gets a description of the format with an example; Hyperion
does not.

| | Hyperion v0 | Qwen3-4B-Instruct-2507 |
|---|---:|---:|
| Points, F1 | **0.733** | 0.478 |
| Links (which two points are connected), F1 | **0.438** | 0.130 |
| Facts (points and exact relation), F1 | **0.410** | 0.018 |
| Valid JSON | 60/60 | 60/60 |
| Seconds per document (RTX 3060 Ti) | **5.6** | 11.9 |

The fact score is strict: the relation name has to match DocRED's wording, which Hyperion learned and the base model
did not. The link score is the fairer comparison. An F1 of 0.438 also means that many links are missing or wrong.

**Hyperion v0 Chart**, 300 generated tables per row, the whole chart specification has to be right:

| | Right chart type | Everything right |
|---|---:|---:|
| Column names like those in training | 300/300 | 293/300 |
| Column names never seen in training | 278/300 | 262/300 |

These figures include a step that replaces a misspelled column name with the closest real one. Without it, the model
gets 12 of 300 tables with new names completely right.

## Training

LoRA (rank 32) on the 4-bit base model, one epoch, 2,685 documents from DocRED (MIT license) with people-checked
entities and relations, 1.92M tokens. The loss counts only the JSON answer. Validation loss 1.336 → 0.103.

## Limits

- It misses facts and sometimes invents links. Check the source sentence of a link before you rely on it.
- It was trained on introductions of English Wikipedia articles. Other kinds of text and other languages were not
  measured.
- Very short texts can give an empty net.
- Two names for the same thing become one point only if the model notices that they belong together.
- The chart model often draws only one column when a table has several number columns.
- Do not use it for medical, legal, financial or safety decisions.

## License

Apache 2.0, like the base model [Qwen3-4B-Instruct-2507](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) by the
Qwen team (Alibaba Cloud). Training data: [DocRED](https://github.com/thunlp/DocRED) (MIT).

Made by [Convergent](https://convergent-web.vercel.app).
