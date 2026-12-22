---
pretty_name: "ArXivSignals DeepSummaries — Agent-Built Visual Paper Explainers"
license: other
license_name: mixed-see-description
language:
  - en
tags:
  - arxiv
  - scientific-papers
  - summarization
  - multimodal
  - figures
  - document-understanding
task_categories:
  - summarization
  - image-to-text
  - text-generation
size_categories:
  - n<1K
configs:
  - config_name: summaries
    default: true
    data_files:
      - split: corpus
        path: data/summaries/**/*.parquet
---

# ArXivSignals DeepSummaries — Agent-Built Visual Paper Explainers

A continuously-updated, day-partitioned dataset of **deep, visual summaries of
arXiv papers**, each built by a coding agent working inside the paper's own
LaTeX source: the agent reads the full text, authors an editorial narrative as
a structured **content spec**, and the paper's real **figures and tables**
(extracted and rendered from the LaTeX, web-optimized) ride along as an
embedded, variable-length image array. The deep-summary companion to
[`taesiri/ArXivSignals`](https://huggingface.co/datasets/taesiri/ArXivSignals)
(catalog: metadata + signals) and
[`taesiri/ArXivSignals-FullText`](https://huggingface.co/datasets/taesiri/ArXivSignals-FullText)
(OCR full text) — all three join on `paper_id`.

**See one live:** every row is rendered on the ArXivSignals site at
`https://arxivsignals.io/papers/<paper_id>` — for example
[2607.08741 · ARDY: Autoregressive Diffusion with Hybrid Representation for
Interactive Human Motion Generation](https://arxivsignals.io/papers/2607.08741)
is the row with `paper_id = "2607.08741"` here (11 embedded figures).

## What's in a row (`summaries` config)

- **arXiv metadata** — `paper_id`, `announce_date`, `title`, `abstract`,
  `author_names` (+ `authors_json` with affiliations where known),
  `categories`, `primary_category`, `page_count`
- **Tags** — `keyword_slugs`/`keyword_labels` (topic taxonomy) and
  `lab_slugs`/`lab_labels` (research-lab attribution)
- **The summary** — `spec_json`: the full Tier-1 content spec (JSON): editorial
  title/subtitle, tl;dr, stat band, and typed sections (`heading`, `prose`
  with `$math$`, `figure`/`figrow`, `table`, `callout`, `stat`). Figure/table
  references inside it are relative filenames that match `figures[].file`.
- **`figures`** — `list<struct{file, width, height, image}>`: the paper's
  figures/tables used by the summary, bytes embedded (JPEG/PNG, ≤1500 px wide).
  Variable length per row (0–~40).
- **Build provenance** — `backend` (codex/claude), `model`, `tokens_in`,
  `tokens_out`, `duration_s`, `built_at`
- **`html_path`** — repo path of this paper's **self-contained archival page**
  under `pages/YYYY/MM/DD/<id>.html` (all images inlined; open in any browser)

## Loading

```python
from datasets import load_dataset, Features, Value, Image, Sequence

ds = load_dataset("taesiri/ArXivSignals-DeepSummaries", "summaries", split="corpus")

# Decode the embedded figure bytes to PIL images:
ds = ds.cast_column(
    "figures",
    [{"file": Value("string"), "width": Value("int32"),
      "height": Value("int32"), "image": Image()}],
)

row = ds[0]
print(row["title"], row["model"], len(row["figures"]))
spec = __import__("json").loads(row["spec_json"])   # the structured narrative
row["figures"][0]["image"]                            # PIL.Image
```

## Viewing & rendering

**Live reference rendering** — each summary is served at
`https://arxivsignals.io/papers/<paper_id>`
([example](https://arxivsignals.io/papers/2607.08741)). That page is what the
data in this dataset looks like fully rendered.

**Ready-made offline rendering** — each row's `html_path` points at that
paper's self-contained archival page inside this repo: every image is inlined
as a data URI and all math is pre-typeset to inline SVG, so it opens in any
browser with **no network and no JavaScript** (the single external reference
is Google Fonts, which degrades gracefully offline):

```python
import webbrowser
from huggingface_hub import hf_hub_download

page = hf_hub_download("taesiri/ArXivSignals-DeepSummaries", row["html_path"], repo_type="dataset")
webbrowser.open(f"file://{page}")
```

You can also browse the pages straight on the Hub under
[`pages/`](https://huggingface.co/datasets/taesiri/ArXivSignals-DeepSummaries/tree/main/pages)
(organized `pages/YYYY/MM/DD/<paper_id>.html` by announce date).

**Extract the images to files** — after the `cast_column` above each figure is
a PIL image, and its `file` name is exactly how `spec_json` refers to it:

```python
from pathlib import Path

out = Path(row["paper_id"]); out.mkdir(exist_ok=True)
for fig in row["figures"]:
    fig["image"].save(out / fig["file"])   # e.g. fig3-a1b2c3d4e5.jpg
```

**Roll your own rendering** — `spec_json` is the machine-readable source of
truth the archival page is deterministically assembled from: editorial
title/subtitle, tl;dr, a stat band, then an ordered list of typed sections
(`heading`, `prose` with `$math$` TeX, `figure`/`figrow`, `table`, `callout`,
`stat`). Asset references inside it are exactly the `file` values in
`figures`, so resolving spec → embedded image is a dict lookup; run prose
through any Markdown + TeX renderer (MathJax/KaTeX) and you can re-render the
summaries in your own layout. The live site above is the reference
implementation of that pipeline.

## How it's made

- **Narrative**: an agent (default: Codex / GPT 6 Luna, low reasoning; some
  rows Claude) works in a per-paper workspace with the paper's LaTeX source and
  PDF, authors the spec, and passes a deterministic layout/faithfulness audit.
- **Images**: extracted from the paper's own LaTeX graphics; tables are the
  paper's own typesetting rendered to PNG. Deterministically post-processed
  (content-hashed, downscaled to ≤1500 px, JPEG-re-encoded when large).
- **Assembly is deterministic** — the agent never writes HTML; `spec_json` is
  the source of truth and the archival page is rendered from it.

Day-partitioned by `announce_date` (Hive `date=` folders); refreshed daily —
a rebuilt summary re-ships exactly its own day.

## Provenance, licensing & takedown

Summary text is machine-generated analysis produced by ArXivSignals; verify
important claims against the paper. Figures and tables are **extracted from
the underlying arXiv papers**, whose individual licenses vary — they are
redistributed here for research/indexing purposes with full attribution via
`paper_id` (`https://arxiv.org/abs/<paper_id>`). If you are an author and want
a paper's summary or figures removed, open a discussion on this dataset and it
will be handled promptly.
