---
license: apache-2.0
language:
- en
- de
base_model: Qwen/Qwen3-4B-Instruct-2507
base_model_relation: finetune
datasets:
- tonytan48/Re-DocRED
- Babelscape/REDFM
- HuggingFaceTB/smoltalk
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
# Hyperion v1

Hyperion v1 is the second version of our **Large Overview Model (LOM)**: you give it documents, and it gives you an
overview. It reads text piece by piece, pulls out the facts and joins them into one **Data-Net**: people, places,
organisations, works and dates as points, and labelled links between them. Every link keeps the sentences it came from.

The result is one self-contained HTML file with the Data-Net, a mind map, a summary, search, editing and PNG export.
A second, tiny model picks a chart for a table.

![A Data-Net made from three Wikipedia articles](data-net.png)

*Data-Net made by Hyperion v1 from the openings of three Wikipedia articles (Albert Einstein, ETH Zurich, Zurich;
CC BY-SA 4.0): 145 points, 233 links. Hyperion v0 found 122 points and 176 links in the same text.*

## What is new in v1

- **German.** v1 also learned from German Wikipedia texts.
- **More complete nets.** v0 learned from DocRED, whose labels leave out many true relations, so it learned to leave
  facts out as well. v1 learned from Re-DocRED, where the missing relations were added.
- **Cleaner links.** One link per pair: "has part" and "part of" for the same two points are not both kept, and
  places are linked step by step ("Zurich - Switzerland - Europe") instead of also "Zurich - Europe".
- **Short pieces and real titles.** v1 also learned from pieces of 2 to 7 sentences and from titles as they come from
  files and notes.

## What is in this repository

| File | What it is |
|---|---|
| `hyperion-v1.gguf` | The 4B model, merged, Q8_0 |
| `adapter/` | The LoRA adapter for Qwen3-4B-Instruct-2507 |
| `chart/model.safetensors` | Hyperion v0 Chart, 3.3M parameters, trained from scratch (unchanged from v0) |
| `hyperion.py`, `chart.py`, `viewer.html` | The program that builds the overview, and its viewer |
| `Modelfile` | For Ollama |

## Run it

You need Python 3.10+ and Ollama. Charts also need `torch` and `safetensors`.

```sh
ollama create hyperion-v1 -f Modelfile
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

Hyperion v1 against Hyperion v0, both at Q8_0 in Ollama, temperature 0, JSON output. F1 scores; none of these texts
was used for training.

| Test | | Hyperion v1 | Hyperion v0 |
|---|---|---:|---:|
| **Re-DocRED**: 60 English documents, complete labels | Points | **0.833** | 0.824 |
| | Links | **0.558** | 0.493 |
| | Facts | **0.472** | 0.390 |
| **RED-FM German**: 100 German Wikipedia texts | Points | **0.726** | 0.570 |
| | Links | **0.530** | 0.327 |
| | Facts | **0.449** | 0.239 |
| **DocRED**: the same 60 documents, original labels | Points | 0.709 | **0.740** |
| | Links | 0.377 | **0.438** |
| | Facts | 0.334 | **0.412** |
| Valid JSON | | every answer | every answer |
| Seconds per English document (RTX 3060 Ti) | | 7.1 | 5.9 |

v1 finds more links: 1,000 against 684 on the 60 English documents. Many of the extra links are true but missing from
the original DocRED labels, which is why v1 scores lower there and higher against the complete Re-DocRED labels. On
Re-DocRED, a link counts as right if it is any true relation, and recall is measured against the cleaned labels (no
inverse or transitive duplicates). Because it writes more, v1 is about 20 % slower per document.

We decided the rule before the first measurement: v1 replaces v0 only if it is not worse on the DocRED links. By that
rule it would not have replaced v0. We chose v1 anyway, because the complete labels and the German texts are closer to
what people use it for. v0 stays available at
[Convergent-ch/Hyperion-v0](https://huggingface.co/Convergent-ch/Hyperion-v0).

The chart model is the same as in v0; its results are in the v0 model card.

## Training

LoRA (rank 32, alpha 64, 66M trainable weights) on the 4-bit base model, one epoch, 6,515 examples with 3.51M tokens.
The loss counts only the answer. Validation loss 1.119 → 0.0995.

- [Re-DocRED](https://github.com/tonytan48/Re-DocRED) (MIT): the DocRED documents with the missing relations added,
  as whole documents and as pieces of 2 to 7 sentences.
- [RED-FM](https://huggingface.co/datasets/Babelscape/REDFM) (CC BY-SA 4.0): English and German Wikipedia texts with
  people-checked relations, train split only.
- 350 short summaries from [SmolTalk](https://huggingface.co/datasets/HuggingFaceTB/smoltalk) (Apache 2.0).

The 150 test documents of v0, and every text with one of their titles, were kept out of the training data.

## Limits

- It misses facts and sometimes invents links. Check the source sentence of a link before you rely on it.
- It learned from Wikipedia texts in English and German. Other kinds of text and other languages were not measured.
- Very short texts can give an empty net.
- Two names for the same thing become one point only if the model notices that they belong together.
- The chart model often draws only one column when a table has several number columns.
- Do not use it for medical, legal, financial or safety decisions.

## License

Apache 2.0, like the base model [Qwen3-4B-Instruct-2507](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) by the
Qwen team (Alibaba Cloud). Training data: Re-DocRED (MIT), RED-FM (CC BY-SA 4.0), SmolTalk (Apache 2.0).

Made by [Convergent](https://convergent-web.vercel.app).
