---
language: fa
license: apache-2.0
library_name: onnx
pipeline_tag: image-to-text
tags: [ocr, persian, farsi, persian-ocr, text-recognition, layout-analysis, epub, onnx, ketab-ocr]
---

# Ketab OCR – Persian OCR for printed books

**Code:** [github.com/iw4p/ketab-ocr](https://github.com/iw4p/ketab-ocr) · **Package:** [pypi.org/project/ketab-ocr](https://pypi.org/project/ketab-ocr/) (`pip install ketab-ocr`)

**The most accurate open-source Persian OCR model, measured against the printed page.** The reader has 5.6 M
parameters and runs on a laptop CPU, about 50 lines per second. With the book models in this repo it turns
a scanned Persian book into an EPUB and a searchable PDF.

**New in 1.7.0:** a new default reader, `v10`, same size and speed as `v9`. On our held-out test lines (fonts never
seen in training) it cuts errors on browser text from 3.1% to 2.0%, small screen text from 4.1% to 2.4%, thin web
fonts from 4.5% to 2.1%, shrunk screenshots from 2.3% to 1.2% and phone photos from 2.4% to 1.5%. IDPL-PFOD falls from
3.65% to 3.39%; Arshasb, OpenITI and scanned books stay level. One known step back: in tightly printed vowelled verse
it sometimes joins two words where the printed gap is very narrow.

**1.4.0** made `v9` the default, much better at small print: at a text height of 12 pixels its error
falls from 12.4% (`v8`) to 9.0%. The package now also reads screenshots, forms, phone photos, white text on a dark
background and images with several lines (each line read in turn, joined with a line break). On our own held-out set
of 1,200 such lines `v8` goes from 7.6% (1.3.0) to 2.8% error with the new package alone. **1.3.0** made `v8` much
better at numbers: dates, decimals, percents, phone numbers, thousands separators and zeros printed as a ring.
**1.2.0** added whole books: text-line and layout detection,
reading order, headings, footnotes, couplets, tables, pictures with captions and a table of contents, with EPUB,
HTML and searchable PDF output. `v7` keeps the word gaps of tight print and the small raised footnote numbers that
`v6` dropped. All models are ONNX.

## Use

```bash
pip install -U ketab-ocr
ketab-ocr book.pdf -o out/            # out/book.epub, out/book.html, out/searchable.pdf
ketab-ocr line.png                    # one text line -> text
```

```python
from ketab_ocr import KetabOCR
from ketab_ocr.book import convert

convert("book.pdf", "out/")                      # whole book
print(KetabOCR.from_hub().read("line.png"))     # one line (v10, default)
```

## Files

| file | what | licence |
|---|---|---|
| `models/v10.onnx` (default), `v9`, `v8`, `v7`, `v6`, `v5`, `v3`, `v4` | the Ketab OCR reader: one text line in, Unicode text out | Apache-2.0 |
| `pytorch/<version>.safetensors` | the same readers, for fine-tuning | Apache-2.0 |
| `book/lines.onnx` | text lines: PaddleOCR PP-OCRv5 mobile detector, exported to ONNX | Apache-2.0 |
| `book/layout.onnx` | page regions (text, heading, footnote, picture, table, …): our fine-tune of Docling's Heron (RT-DETRv2) | Apache-2.0 |
| `book/english.onnx` | second reader for tiny or blurry English lines: PaddleOCR PP-OCRv5 English recognizer | Apache-2.0 |
| `book/couplets.onnx` | which line is the other half of a couplet: a small transformer over a page's lines | Apache-2.0 |
| `book/tables.onnx` | table grid (cells, rows, columns, merged cells) from the table's image: PaddleOCR SLANet+, in the ONNX export of RapidAI's rapid-table, unchanged | Apache-2.0 |

Every reader version stays here, so you can pin one.

| version | note |
|---|---|
| `v10` | default; best on IDPL-PFOD, screens, phone photos and small print |
| `v9` | default in 1.4.0 – 1.6.2 |
| `v8` | default in 1.3.0; best on classical text against the printed page |
| `v7` | default in 1.2.0; best on scanned books |
| `v6` | default in 1.1.0 |
| `v5` | first version trained on real scanned book pages; close to `v6` |
| `v3` | best on Arshasb |
| `v4` | older; a zero drawn as a small circle can be read as ۵ |

## Core ML (Apple)

All of the models above, for apps on Apple devices (macOS 13+, iOS 16+), converted from the ONNX files. They're full
precision (FP32), like the ONNX files: half precision changed the reader's text on 13 of 200 lines and broke the layout
model, so we don't ship it. Each file was checked against its ONNX original on real pages.

| file | input | output | check against ONNX |
|---|---|---|---|
| `coreml/v10.mlpackage` (default), `coreml/v9.mlpackage` | `image` [1,1,48,W], ink = 1 on 0, W one of 128, 256, 384, 512, 768, 1024, 1280, 1600 (pad the line on the right); `widths` [1], the line's real width in pixels before padding | `logprobs` [1,W/4,182], CTC, visual order: keep the first ceil(widths/4) steps; index 0 is the blank, index k is `coreml/v10_alphabet.json`[k-1] (the same list for both) | same text on 300 of 300 lines at their real widths |
| `coreml/book/lines.mlpackage` | `x` [1,3,H,W], H and W multiples of 32 up to 2048, ImageNet-normalised RGB | `prob`: text-line probability map [1,1,H,W] | max difference 1e-7 |
| `coreml/book/layout.mlpackage` | `image` [1,3,640,640], RGB scaled to 0..1 | `logits` [1,300,17], `boxes` [1,300,4] (cx, cy, w, h, relative) | same 82 of 82 regions on 8 pages |
| `coreml/book/couplets.mlpackage` | `lines` [1,n,59], `pairwise` [1,n,n,10], n = 2…256 | `pairs`: pair scores [1,n,n+1] | same partner on 179 of 179 lines |
| `coreml/book/english.mlpackage` | `x` [1,3,48,W], W = 320…3200, RGB scaled to -1..1, padded on the right | `probs` [1,W/8,438], CTC: labels in `coreml/book/english_characters.json` (index 0 is the blank) | same text on 90 of 90 lines |
| `coreml/book/tables_encoder.mlpackage` + `tables_step.mlpackage` | encoder: `x` [1,3,488,488], ImageNet-normalised RGB | encoder: `features` [1,256,96] | same structure on 10 of 10 tables, box difference 3e-6 |

**Tables** run as a loop in your app (the ONNX version has the loop inside, which Core ML can't hold): run the encoder
once, then call `tables_step` with `features`, `hidden` (zeros [1,256] at first) and `prev_token` (one-hot [1,50], start
with index 0 = `sos`). Each step returns `hidden_out` (feed it back), `logits` [1,50] (the next token: argmax, labels in
`coreml/book/tables_tokens.json`) and `box` [1,8] (the cell's four corners, as fractions of the 488 px input). Stop at
`eos` (index 49) or after 501 steps.

**Run the English reader and the table models on the CPU** (`MLComputeUnits.cpuOnly`) for results identical to ONNX:
Apple's GPU uses lower-precision arithmetic, which changed 2 of 90 English lines and 3 of 10 tables in our tests. The
other four models gave the same results on the GPU.

The pre- and post-processing (line crops, reading order, layout rules, table cells) is in the
[Python package](https://github.com/iw4p/ketab-ocr); the Core ML files are the models only.

## Our source of truth: the printed page

We score against **what is printed in the book**. The output copies the page: its spacing, joined words and the
vowel marks it prints. We do not "fix" the text to a dictionary spelling.

Some test-set labels follow an edited text instead of the page. OpenITI's labels often drop printed marks and split
words that the page prints joined:

| printed on the page | OpenITI label |
|---|---|
| همّت (with the mark) | همت |
| وسربرنمی‌داشت (one word) | و سر بر نمی‌داشت |

We re-typed 39 random lines of one OpenITI book (*Fihi ma fihi*) exactly as the image shows them, without looking at
any system's output. **31 of the 39 labels differ from the page.**

## Benchmarks

Character error rate in %; lower is better, and bold marks the best. Every system's output and the truth go through
the same text clean-up before scoring. No image or label from these test sets was used for training.

### OCR models

| | Arshasb | IDPL-PFOD | scanned books | OpenITI, against the page |
|---|---:|---:|---:|---:|
| **Ketab OCR** | **0.08** (`v3`) · 0.10 (`v10`) | **3.39** (`v10`) | **0.65** (`v7`) · 0.67 (`v10`) | **3.98** (`v8`) · 4.10 (`v10`) |
| ParisaOCR | 0.48 | 5.47 | – | 5.27 |
| Microscopy | 0.38 | 5.26 | 1.88 | 6.07 |
| Surya 2 | – | – | – | 6.15 |
| Tesseract (fas) | 1.36 | 16.22 | – | – |

- **Arshasb**: 5,382 lines; lines with only a page number are left out.
- **IDPL-PFOD**: 5,799 lines; lines marked "cut at edge" are left out.
- **Scanned books**: 810 lines from two scanned books held out from all training, scored against the same book's EPUB
  edition (letters only).
- **OpenITI, against the page**: the 39 re-typed lines above.

### Large vision-language models

They have billions of parameters and run on a GPU; Ketab OCR has 5.6 M parameters and runs on a CPU.

| | scanned books | whole pages | OpenITI, against the page |
|---|---:|---:|---:|
| **Ketab OCR** | **0.67** (`v10`) | **7.0** | **4.10** (`v10`) |
| Qwen3-VL Persian OCR (2 B) | 1.91 | – | 4.78 |
| PaddleOCR-VL 1.6 (0.9 B reader) | – | 20.7 | – |

Qwen3-VL read only a fixed sample of each set (466, 486 and 404 lines). On that sample Ketab OCR (`v10`) leads on
Arshasb (0.10 vs 1.24) and IDPL-PFOD (4.04 vs 7.22). Against OpenITI's own labels Qwen3-VL leads on classical text
(2.87 vs 5.43); against the printed page Ketab OCR leads (4.10 vs 4.78, the 39 lines above; `v8` 3.98).

### Whole pages

The whole-pages test uses 200 scanned pages from 25 books that have an EPUB edition; no scan of these books was used in training. Each page is scored against the part of the book's EPUB
text that it holds. **Page error** is the letter edit distance of the whole output, in the tool's reading order,
divided by the page's letters. It counts both reading and order.

| | page error % (39-page sample) | page error % (all 194 scored pages) |
|---|---:|---:|
| **Ketab OCR** | **6.95** | **5.76** |
| Tesseract (fas) | 11.57 | 11.39 |
| PaddleOCR-VL 1.6 | 20.66 | – |
| Docling + EasyOCR | 71.66 | – |

### Page structure

The test set is 120 hand-labelled pages from 104 Persian books (48 scanned, 72 born-digital): novels, poetry,
textbooks, a dictionary and technical books. 80 of the pages were never used to tune the rules.

| | all 120 pages | 80 held-out pages |
|---|---:|---:|
| line roles right | 91.7 | 92.3 |
| reading order right | 94.5 | 93.0 |
| couplet pairs (F1) | 98.4 | 97.7 |

### Official OpenITI labels (for reference)

Scored against OpenITI's own labels (2,258 lines), the order changes because of the label differences above:
ParisaOCR 4.77, `v8` 5.78, `v10` 5.84, `v9` 5.84, `v3` 6.07, Microscopy 6.45, `v6` 6.66, Tesseract 11.24, EasyOCR 12.25, PaddleOCR v5 13.96.
196 line images are cut off and 62 labels have two letters swapped, so those lines are left out for every system;
the list is in `benchmarks.json`. Kraken's Persian model is not listed because it was trained on OpenITI.

## Limits

- Printed text only: no handwriting.
- Formulas come out as pictures. Tables are read into rows and cells; merged cells can split wrongly.
- Decorative headings and calligraphy are not part of the benchmarks.
- Some fonts print the zero as a ring nearly as big as the other digits. Ketab OCR sometimes reads that ring as ۵
  (in such a font in Arshasb: 1% of zeros with `v10`, 4% with `v9`, 9% with `v8`, 14% with `v7`; `v3` almost never).
- Very small print is still hard: at 9 pixels of text height `v10` gets about 25% of letters wrong. Scan at 300 dpi
  or more.
