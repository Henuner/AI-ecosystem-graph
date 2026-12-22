---
license: cc-by-sa-4.0
language:
- en
- zh
- es
- fr
- ja
- ko
task_categories:
- text-generation
- summarization
size_categories:
- 10K<n<100K
tags:
- tagging
- summarization
- synthetic
- meetings
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train.jsonl
  - split: validation
    path: data/validation.jsonl
  - split: test
    path: data/test/tags.jsonl
- config_name: more_tests
  data_files:
  - split: tags_parts_and_whole
    path: data/test/tags_parts_and_whole.jsonl
  - split: summaries
    path: data/test/summaries.jsonl
- config_name: long_recordings_answers
  data_files:
  - split: test
    path: data/test/long_recordings_answers.jsonl
- config_name: long_recordings_transcripts
  data_files:
  - split: test
    path: data/test/long_recordings_transcripts.jsonl
- config_name: summary_test_recordings
  data_files:
  - split: test
    path: data/test/summary_test_recordings.jsonl
---

# Tags, one-line gists and summaries for voice recordings (6 languages, made-up and real)

This is the data I used to fine-tune [alexc09/Qwen3.5-0.8B-Tags-Gist-Summary](https://huggingface.co/alexc09/Qwen3.5-0.8B-Tags-Gist-Summary) (phone file: [alexc09/Qwen3.5-0.8B-Tags-Gist-Summary-LiteRT](https://huggingface.co/alexc09/Qwen3.5-0.8B-Tags-Gist-Summary-LiteRT)), a small phone model for my local transcription app. Each row is one request exactly as the app sends it, and a reference answer. There are five kinds of row: tags and a gist for a whole recording, for one ~15-minute part, or merged from the part notes of a long recording; and key points for one part of a summary, or the summary's overview.

A gist is a one-sentence summary of at most 45 characters (about 22 Chinese, Japanese or Korean characters).

Most recordings are made up. 441 training recordings are real meetings from open corpora, with the participants' names replaced. The licence is CC BY-SA 4.0 because two of those corpora are CC BY-SA 4.0 (see Licence).

## Files

| Config | Split | File | Rows | What it is |
|---|---|---|---:|---|
| default | train | `data/train.jsonl` | 21,197 | training rows |
| default | validation | `data/validation.jsonl` | 842 | validation rows |
| default | test | `data/test/tags.jsonl` | 500 | the tag benchmark: short English, Chinese and mixed recordings, one tags + gist request each (see "The tag benchmark") |
| more_tests | tags_parts_and_whole | `data/test/tags_parts_and_whole.jsonl` | 635 | tags + gist on whole recordings and on ~15-minute parts: Spanish, Japanese, Korean and French made-up recordings, the held-out real meetings and the SUMM-RE test meetings |
| more_tests | summaries | `data/test/summaries.jsonl` | 1,269 | summary rows: key points for each part, then the overview, for held-out made-up recordings, real meetings and SUMM-RE meetings |
| long_recordings_answers | test | `data/test/long_recordings_answers.jsonl` | 520 | Sonnet's whole-recording tags + gist for the long test recordings, one per recording and tag setting (358 made-up, 60 real, 102 SUMM-RE). These are the references for the merge test. |
| long_recordings_transcripts | test | `data/test/long_recordings_transcripts.jsonl` | 178 | the transcripts of those 178 long test recordings, one row each, with the ~15-minute parts the app cuts them into. Use them with `long_recordings_answers` to rerun the merge test. |
| summary_test_recordings | test | `data/test/summary_test_recordings.jsonl` | 98 | the 98 recordings of the summary test, one row each, with speakers and times (`id`, `language`, `source`, `minutes`, `segments`). Use them to rerun the summary test. |

| | Rows | Recordings |
|---|---:|---:|
| train | 21,197 | 9,967 |
| validation | 842 | 392 |
| test (the rows with reference answers: `tags`, `tags_parts_and_whole`, `summaries` and `long_recordings_answers`) | 2,924 | 761 |

The model was trained on `train` and validated on 600 of the 842 `validation` rows. No recording is in more than one of train, validation and test. In every test row, `meta.source` says whether the recording is made up or real.

## What a row holds

Every file except `long_recordings_answers.jsonl`, `long_recordings_transcripts.jsonl` and `summary_test_recordings.jsonl` has one JSON object per line with two fields, `messages` and `meta`.

`messages` is a chat in three turns:

- `system`: always "You are a helpful assistant. Follow the user's instructions exactly."
- `user`: the app's exact request.
- `assistant`: the reference answer. For a tag row, a JSON array of tags, or a JSON object `{"tags": [...], "gist": "..."}` when the request asks for a gist. For a summary part, `- ` bullets, one per line. For an overview, an `Overview:` line and a `Gist:` line.

`meta` describes the row. Not every row has every field.

| Field | Meaning |
|---|---|
| `id` | recording id: `f…` and `r…` short made-up recordings, `F…` the other made-up recordings, `ami_…`, `icsi_…`, `aishell4_…`, `dipco_…`, `summre_…` real meetings. A long recording's rows share its id. |
| `kind` | `whole`, `part`, `merge`, `summary_part` or `summary_overview`. Missing on some short-recording rows; those are `whole`. |
| `language` | language of the recording: `en`, `zh`, `mixed` (Chinese-English), `es`, `fr`, `ja` or `ko` |
| `mode` | tag setting: `no_list` (make up tags), `list_suggest` (pick from the list, new tags allowed) or `list_only` (pick only from the list) |
| `with_gist` | whether the request asks for a gist |
| `gist_language` | tag rows: the language the user picked for the gist (`English`, `Simplified Chinese`, `Spanish`, `Japanese`, `Korean` or `French`), or `null` for the recording's own language. New tags follow it too. |
| `out_language` | summary rows: the language the user picked, or `null` for the recording's own language |
| `part`, `parts` | which part this is, and how many parts the recording has |
| `minutes` | made-up recordings: the length asked for, in minutes |
| `source` | where the text comes from: `transcript` or `summary` (short made-up recordings), `made` (the other made-up recordings), `real` (AMI, ICSI, AISHELL-4, DiPCo) or `summre` |
| `writer` | the other made-up recordings: `deepseek_hf` (DeepSeek V4.1 Flash), `terra` (GPT-6.1 Terra) or `luna` (GPT-6 Luna) |
| `notes_source` | merge rows: the model that wrote the part notes in the request |
| `slice` | the build step the row came from |
| `split` | `train` or `test` |
| `relabel` | short-recording rows whose new tags were redone in the gist language |
| `type`, `n_tags`, `length_bucket`, `messy`, `excerpt_cut`, `tag_fit`, `pilot` | short-recording rows only: recording type, tag list size, length group, raw speech recognition style, text cut to fit, how the tag list fits, pilot run |
| `new_tag_rule`, `ref` | `test/tags.jsonl` only: the new-tag line added to the request, and which reference the row has |

A `long_recordings_answers.jsonl` row has `id`, `variant` (the tag setting), `setting` (the tag list, whether new tags are allowed, the gist setting), `language`, `n_parts`, `minutes`, `tags`, `gist`, `raw` (Sonnet's reply), `source`, `writer` and `split`.

A `long_recordings_transcripts.jsonl` row has `id`, `language`, `source` (`made`, `real` or `summre`), `writer` (made-up recordings only), `minutes`, `transcript_text` (the plain text the tag requests use) and `parts`: the parts the app cuts the text into, each with `index`, `start_ms`, `end_ms`, `est_tokens` (the app's token estimate) and `text`. Rebuilding the part requests from these parts gives the eval's requests byte for byte.

A `summary_test_recordings.jsonl` row has `id`, `language`, `source` (`made`, `real` or `summre`), `minutes` (empty for 24 short made-up recordings) and `segments`: the turns, each with `speaker`, `text` and `start_ms`. The summary requests are built from these turns.

## Examples

A merge row, shortened. The part notes come from an earlier training checkpoint of this model, trained on the short recordings only:

```json
{"messages": [
  {"role": "system", "content": "You are a helpful assistant. Follow the user's instructions exactly."},
  {"role": "user", "content": "Here are notes on each part of one long recording, in order. Each line has the tags and a one-line gist written for that part only.\n\nPart 1 (0:00–12:36): tags: interview, construction, oral history, meridian | gist: Grace tells Kate the story of Meridian's founding\nPart 2 (12:36–25:13): tags: construction, business history, podcast | gist: Early Meridian construction company's no-debt rule\n[...]\n\nBased on the part notes above, select 0-5 tags that best categorize the whole recording. Prefer tags from this list: [...] [...]"},
  {"role": "assistant", "content": "{\"tags\": [\"research\", \"contract\", \"budget\", \"planning\", \"oral history\"], \"gist\": \"Kate recalls Meridian's rise and its crisis\"}"}
 ],
 "meta": {"id": "F0347", "kind": "merge", "mode": "list_suggest", "language": "en", "with_gist": true, "gist_language": null, "parts": 15, "notes_source": "earlier training run (bf16, greedy)", "slice": "merge_deepseek_hf_en_08"}}
```

A summary overview row, shortened:

```json
{"messages": [
  {"role": "system", "content": "You are a helpful assistant. Follow the user's instructions exactly."},
  {"role": "user", "content": "You are summarizing a recorded conversation. It was too long to read at once, so here are its key points, taken part by part, in order.\n\nSpeakers: Sam\n\nKey points:\nPart 1 (0:00–0:00):\n- Sam met Daniel at the 4th and Main coffee shop, got his number (555-0192), and plans to call him back before Friday because Sam likes him.\n\nWrite a short overview of the whole conversation [...]"},
  {"role": "assistant", "content": "Overview: Sam met Daniel at the 4th and Main coffee shop and got his number (555-0192). Sam likes him and plans to call him back before Friday.\nGist: Sam will call Daniel back before Friday"}
 ],
 "meta": {"id": "f10110", "language": "en", "out_language": null, "slice": "S1", "split": "train", "parts": 1, "kind": "summary_overview"}}
```

## Counts

| Kind | train | validation |
|---|---:|---:|
| whole | 9,133 | 323 |
| part | 4,079 | 207 |
| merge | 3,394 | 179 |
| summary part | 3,217 | 108 |
| summary overview | 1,374 | 25 |
| **Total** | **21,197** | **842** |

| Output language | train | validation |
|---|---:|---:|
| English | 8,915 | 337 |
| Chinese | 4,089 | 160 |
| mixed Chinese-English | 1,723 | 71 |
| French | 2,601 | 96 |
| Japanese | 1,370 | 41 |
| Spanish | 1,302 | 74 |
| Korean | 1,197 | 63 |

The output language is the one the answer is written in: the picked language if there is one, else the recording's.

The training rows hold 28.7M tokens (median 1,060 per row, longest 3,777).

How I count length in these tables: the Qwen3.8-27B recordings use the length of their transcript (150 English words or 250 Chinese characters per minute). The other writers' recordings use the length the writer was asked for, so their real length can be a bit off (6 English training recordings run past 5 hours).

### Train (`data/train.jsonl`)
| Source | Recordings | Rows |
|---|---:|---:|
| Made-up recordings, up to 5 hours | 9,526 | 17,213 |
| Real meetings (AMI, ICSI, AISHELL-4, DiPCo, SUMM-RE) | 441 | 3,984 |
| **Total** | **9,967** | **21,197** |

Made-up recordings by length and writer:

| Language | Writer | ≤15 min | 15-30 min | 30-60 min | 1-2 h | 2-3 h | 3-5 h | Total |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| English | Qwen3.8-27B | 5,094 | 294 | 1 | 0 | 0 | 0 | 5,389 |
| English | DeepSeek V4.1 Flash | 0 | 0 | 0 | 98 | 47 | 77 | 222 |
| Chinese | Qwen3.8-27B | 1,648 | 19 | 0 | 0 | 0 | 0 | 1,667 |
| Chinese | GPT-6.1 Terra | 0 | 0 | 0 | 20 | 16 | 29 | 65 |
| mixed Chinese-English (up to 3 h) | Qwen3.8-27B | 1,320 | 22 | 0 | 0 | 0 | 0 | 1,342 |
| mixed Chinese-English (up to 3 h) | DeepSeek V4.1 Flash | 0 | 0 | 0 | 34 | 18 | 0 | 52 |
| Spanish | GPT-6.1 Terra | 116 | 41 | 39 | 5 | 4 | 7 | 212 |
| Japanese | GPT-6.1 Terra | 91 | 39 | 38 | 4 | 4 | 8 | 184 |
| Korean | GPT-6.1 Terra | 91 | 37 | 34 | 5 | 4 | 8 | 179 |
| French | GPT-6 Luna | 117 | 43 | 37 | 5 | 4 | 8 | 214 |
| **Total** | | **8,477** | **495** | **149** | **171** | **97** | **137** | **9,526** |

### Validation (`data/validation.jsonl`)
| Source | Recordings | Rows |
|---|---:|---:|
| Made-up recordings | 369 | 665 |
| Real meetings | 23 | 177 |
| **Total** | **392** | **842** |

| Language | Writer | ≤15 min | 15-30 min | 30-60 min | 1-2 h | 2-3 h | 3-5 h | Total |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| English | Qwen3.8-27B | 183 | 12 | 0 | 0 | 0 | 0 | 195 |
| English | DeepSeek V4.1 Flash | 0 | 0 | 0 | 5 | 2 | 4 | 11 |
| Chinese | Qwen3.8-27B | 62 | 1 | 0 | 0 | 0 | 0 | 63 |
| Chinese | GPT-6.1 Terra | 0 | 0 | 0 | 0 | 1 | 3 | 4 |
| mixed Chinese-English (up to 3 h) | Qwen3.8-27B | 53 | 2 | 0 | 0 | 0 | 0 | 55 |
| mixed Chinese-English (up to 3 h) | DeepSeek V4.1 Flash | 0 | 0 | 0 | 2 | 1 | 0 | 3 |
| Spanish | GPT-6.1 Terra | 3 | 4 | 1 | 0 | 1 | 1 | 10 |
| Japanese | GPT-6.1 Terra | 5 | 3 | 0 | 0 | 0 | 0 | 8 |
| Korean | GPT-6.1 Terra | 5 | 2 | 2 | 0 | 1 | 0 | 10 |
| French | GPT-6 Luna | 5 | 2 | 2 | 0 | 1 | 0 | 10 |
| **Total** | | **316** | **26** | **5** | **7** | **7** | **8** | **369** |

### Test (`data/test/`, 6 files)
| File | Made-up recordings | Real meetings | Rows |
|---|---:|---:|---:|
| `tags.jsonl` | 500 | 0 | 500 |
| `tags_parts_and_whole.jsonl` | 148 | 56 | 635 |
| `summaries.jsonl` | 162 | 56 | 1,269 |
| `long_recordings_answers.jsonl` | 124 | 54 | 520 |
| `long_recordings_transcripts.jsonl` | 124 | 54 | 178 |
| `summary_test_recordings.jsonl` | 60 | 38 | 98 |
| **All test files** (a recording can be in several files) | **705** | **56** | **3,200** |

The first four files hold the 2,924 rows with reference answers. The last two hold the recordings themselves, so you can rerun the merge and summary tests.

All made-up test recordings by length and writer:

| Language | Writer | ≤15 min | 15-30 min | 30-60 min | 1-2 h | 2-3 h | 3-5 h | Total |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| English | Qwen3.8-27B | 299 | 24 | 0 | 0 | 0 | 0 | 323 |
| English | DeepSeek V4.1 Flash | 0 | 0 | 0 | 20 | 11 | 9 | 40 |
| Chinese | Qwen3.8-27B | 101 | 0 | 0 | 0 | 0 | 0 | 101 |
| Chinese | GPT-6.1 Terra | 0 | 0 | 0 | 1 | 0 | 3 | 4 |
| mixed Chinese-English (up to 3 h) | Qwen3.8-27B | 73 | 3 | 0 | 0 | 0 | 0 | 76 |
| mixed Chinese-English (up to 3 h) | DeepSeek V4.1 Flash | 0 | 0 | 0 | 3 | 2 | 0 | 5 |
| Spanish | GPT-6.1 Terra | 24 | 8 | 8 | 0 | 0 | 2 | 42 |
| Japanese | GPT-6.1 Terra | 19 | 7 | 7 | 0 | 0 | 2 | 35 |
| Korean | GPT-6.1 Terra | 20 | 8 | 8 | 0 | 0 | 2 | 38 |
| French | GPT-6 Luna | 24 | 7 | 8 | 0 | 0 | 2 | 41 |
| **Total** | | **560** | **57** | **31** | **24** | **13** | **20** | **705** |

## How I made it

The code for every step below is `make_data.py` in the model repo's [`pipeline/`](https://huggingface.co/alexc09/Qwen3.5-0.8B-Tags-Gist-Summary/tree/main/pipeline) folder. From my saved answers, it rebuilds these files byte for byte, the key-point check included.

### Short made-up recordings

These are short recordings in English, Chinese and mixed Chinese-English. Qwen/Qwen3.8-27B-FP8 wrote them on one H100 GPU through vLLM 0.33.0. It ran with thinking off, temperature 0.8, top-p 0.9, top-k 20 and presence penalty 1.0. Sonnet then wrote their tags and gists (see Reference answers). On top of that:

- In about 1,150 rows where new tags are allowed, Sonnet redid the new tags in the gist language. The gist was kept.
- 590 rows got new answers with the gist and new tags in Spanish, Japanese, Korean or French.
- Some recordings also became summary rows (key points and overviews), with the gist sometimes in a picked language.

### Other made-up recordings (2 minutes to 5 hours)

I had 1,560 more recordings written. Each came from a random spec: recording type, setting, speakers, length, how messy the talk is, and a tag list. A writer first wrote an outline, then the recording section by section. Each language had one writer:

| Language | Writer | Why this writer |
|---|---|---|
| English | DeepSeek V4.1 Flash (Hugging Face Inference) | ranked first by the judge, no failed sections, cheapest and fastest |
| mixed Chinese-English | DeepSeek V4.1 Flash (Hugging Face Inference) | the only writer that really mixes; the GPT models wrote 88-97% Chinese |
| Chinese | GPT-6.1 Terra | the only writer at full length with no failed sections (DeepSeek ran 41% short) |
| Spanish | GPT-6.1 Terra | ranked first by the judge |
| Japanese | GPT-6.1 Terra | ranked first, and the only one at the length asked for |
| Korean | GPT-6.1 Terra | ranked first; DeepSeek ran short, and Luna slipped in Japanese words |
| French | GPT-6 Luna | ranked first, and the cheapest |

I picked the writers from a test run: each candidate wrote one long recording per language, a blind Claude Sonnet 5.5 judge ranked them, and a script counted failed sections and checked the length. Qwen3.8-27B, which wrote the short recordings, came last in every language for long ones: people said goodbye too early, people who should stay silent got lines, and Japanese and Korean got stray Russian or Chinese words.

The writers wrote too long or too short in some languages, so each one was asked for a scaled length. I checked the lengths on a few recordings per language before the full run.

A recording was dropped when one of its sections failed twice (for example, a stray word in another script in Japanese or Korean), or when its writing never finished. Names are common American first names only (30 of them, such as Sarah, Mike and Emily).

The short set already covers English and Chinese, so the ones here in those languages are all over an hour. The tables under Counts show how many of these recordings are in each file, by length.

### Real meetings

| Dataset | Language | What it is | Meetings used for training and validation |
|---|---|---|---:|
| AMI Meeting Corpus | English | office meetings; I kept all 33 non-scenario meetings and only 8 of the "design a remote control" role-plays | 226 meetings from AMI, ICSI, AISHELL-4 and DiPCo together |
| ICSI Meeting Corpus | English | research group meetings | |
| AISHELL-4 | Chinese | role-played department meetings; 120 of 211, spread over 10 settings | |
| DiPCo | English | dinner party conversations | |
| SUMM-RE | French | student meetings and role-played debates | 238 (train and dev) |

20 meetings from the first four corpora and the 36 SUMM-RE test meetings are held out. The transcripts are human-written, except SUMM-RE's train split, which is machine-transcribed and lowercase.

What I changed:

- Speaker segments were merged into turns, in time order.
- Noise and event tags, cut-off word pieces and similar marks were removed. All words were kept, including "um" and "euh".
- Names of the people taking part, and of private people they mention, were replaced with other first names. Public figures discussed in the talk keep their names.
- 9 SUMM-RE meetings where one speaker's track is empty were left out.

### Reference answers

Claude Sonnet 5.5 (`claude-sonnet-5-5`) wrote every reference answer through the Message Batches API: low effort for tags and gists, medium effort for summaries, with thinking off for both. A script checked each one: bare JSON, lowercase tags of at most 40 characters, a gist of at most 45 characters in the right language, and new tags in the right language. A failed answer went back once with the reason. When a gist was too wide, Sonnet wrote three versions and the script kept one that fit.

- **Whole and part rows:** Sonnet answered the same request the phone model gets.
- **Merge rows:** Sonnet read the whole transcript (the long ones cached between requests) and answered for the whole recording, in each of the 3 tag settings. The request in the row holds the part notes for each part, written by an earlier training checkpoint of this model, trained on the short recordings only (vLLM 0.33.0, bf16, greedy; 24 of 24 replies matched a plain transformers run). Some of those notes are broken JSON; I kept them, because the phone model must handle them too.
- **Summary rows:** Sonnet wrote the key points for each part, cut to whole bullets within 384 tokens. In every split, GPT-6.2 Sol (`gpt-6.2-sol`, low reasoning effort) then checked them against the transcript part (`make_data.py review`); points it found wrong were rewritten to match the transcript. The overview row is built from Sonnet's key points, the way the app chains them, and wasn't part of the check.

### The tag benchmark

`data/test/tags.jsonl` holds 500 held-out short recordings. The requests follow the app's current prompts. When new tags are allowed (338 of 500 requests), they ask for them in the gist language, for example: "The transcript is mainly in Chinese; write new tags in that language. Copy tags from the list exactly as written, never translated." `meta.new_tag_rule` holds that line. Sonnet wrote the references; `meta.ref` says which reference a row has.

### Prompt check

A Python copy of the app's prompt builder made every tag request. I compared it with the app's own Dart code byte for byte on the short recordings' requests (0 mismatches). The merge request is new. My phone test app fills in merge and overview requests from the replies it gets; on the saved test replies it rebuilds all 618 of them byte for byte.

## Cost

| Step | Cost (USD) | Source |
|---|---:|---|
| Other made-up recordings: DeepSeek V4.1 Flash on Hugging Face Inference | 11.68 | the cost each reply reported, logged by my scripts |
| Other made-up recordings: GPT-6.1 Terra and GPT-6 Luna | about 65 | the cost my scripts logged from each reply's usage |
| Short made-up recordings: Qwen/Qwen3.8-27B-FP8 on a rented GPU | 9.44 | billed GPU time |
| Reference answers for the short recordings, Claude Sonnet 5.5 | 20.70 | computed from the logged token counts, not an invoice |
| Reference answers, Claude Sonnet 5.5 (rows built on the short recordings 37.84, other rows 75.78) | 113.62 | computed from the logged token counts and published prices, not an invoice |
| Shortening gists over 45 characters in the short recordings' answers, Claude Sonnet 5.5 | 3.44 | computed from the logged token counts, not an invoice |
| Training the checkpoint that wrote the part notes (a test run and the full run), on a rented GPU | 2.25 | billed |
| Part notes from that checkpoint, on a rented GPU | about 5-8 | my estimate from GPU time |
| Key-point check (GPT-6.2 Sol) | 31.50 | computed from the logged token counts and published prices, not an invoice |
| **Total** | **about 262-265** | |

## Limits

- Most recordings are made up. Real recordings are often messier.
- The reference answers come from one model, Claude Sonnet 5.5, and GPT-6.2 Sol checked the key points. They show how Sonnet tags and summarizes a recording, not a single right answer.
- The key-point check is one model's reading. It can miss mistakes, and some points it rewrote may be wrong too.
- The key points inside the overview requests weren't checked.
- Names in made-up recordings are common American first names only.
- Japanese and Korean lost 43 of 270 recordings each, mostly short ones, so they have a little less data.
- SUMM-RE's train text is machine-transcribed and lowercase.
- Real meetings cover only English, Chinese and French.
- The answer check can't always tell Spanish, French and English apart, so for those it only warned.

## Licence

CC BY-SA 4.0. AISHELL-4 and SUMM-RE are CC BY-SA 4.0 and their transcripts are in this dataset, so the whole dataset uses that licence. The full text is in `LICENSE`.

Sources and changes:

- **AMI Meeting Corpus**, © the AMI Consortium, CC BY 4.0, https://groups.inf.ed.ac.uk/ami/corpus/ . Changed: transcripts turned into plain turns, markup removed, names replaced.
- **ICSI Meeting Corpus**, © International Computer Science Institute, CC BY 4.0, https://groups.inf.ed.ac.uk/ami/icsi/ . Same changes; digit-reading sections removed.
- **AISHELL-4** (Fu et al., Interspeech 2021), Beijing Shell Shell Technology Co., Ltd., CC BY-SA 4.0, https://www.openslr.org/111/ . Same changes.
- **DiPCo – Dinner Party Corpus** (Van Segbroeck et al., Interspeech 2020), Amazon, Community Data License Agreement – Permissive 1.0, https://zenodo.org/records/8122551 . Same changes. The CDLA-Permissive 1.0 text is in `LICENSE_DiPCo.txt`.
- **SUMM-RE**, LINAGORA, CC BY-SA 4.0, https://huggingface.co/datasets/linagora/SUMM-RE . Changed: speaker tracks merged into one conversation, transcription marks removed or joined, names replaced, 9 meetings with an empty track left out.

The made-up recordings were written by Qwen3.8-27B (Apache-2.0), DeepSeek V4.1 Flash, GPT-6.1 Terra and GPT-6 Luna. The reference answers were written by Claude Sonnet 5.5, and GPT-6.2 Sol checked the key points.
