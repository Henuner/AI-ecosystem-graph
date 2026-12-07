---
license: apache-2.0
task_categories:
- question-answering
- text-generation
tags:
- rl-environment
- agent
- data-analysis
- causal-inference
- multi-step-reasoning
- reinforcement-learning
- tool-use
- training-data
- sandbox
size_categories:
- 1K<n<10K
---

<div align="center">
  <img src="assets/data-world-wordmark.svg" alt="DataWorld logo" width="480">
  <p><strong>Scaling Data Environments from Scratch</strong></p>
  <p>Specify the world behind the files. Generate the data. Ground the supervision.</p>
  <p>
    <a href="https://zhanli-li.github.io/Data-World/"><img src="https://img.shields.io/badge/Project%20Page-579187?style=flat-square" alt="Project Page"></a>
    <a href="https://huggingface.co/collections/Zhanli-Li/dataworld"><img src="https://img.shields.io/badge/Hugging%20Face-FFD21E?style=flat-square&logo=huggingface&logoColor=black" alt="Hugging Face Collection"></a>
    <a href="https://arxiv.org/abs/2610.21656"><img src="https://img.shields.io/badge/Paper-arXiv-6686A6?style=flat-square" alt="Paper on arXiv"></a>
    <a href="https://github.com/Zhanli-Li/Data-World"><img src="https://img.shields.io/badge/Code-GitHub-181717?style=flat-square&logo=github&logoColor=white" alt="Code on GitHub"></a>
  </p>
</div>

# DataWorld-Train-2k-part2 — the training slice (part 2 of 2)

**2,135 tasks** in exactly the same **[harbor](https://github.com/Zhanli-Li/Data-World)
task format** as
[`Zhanli-Li/DataWorld-Bench`](https://huggingface.co/datasets/Zhanli-Li/DataWorld-Bench),
and graded by the same harness. One self-contained directory per task, each
carrying its own copy of the world's data, nothing mounted from a sibling task.

**This repository is part 2: it holds 1,538 of those 2,135 tasks** — every task
whose world id is `p000500` or above. Part 1 is
[`Zhanli-Li/DataWorld-Train-2k-part1`](https://huggingface.co/datasets/Zhanli-Li/DataWorld-Train-2k-part1),
which holds the other 597 tasks (world ids `p000000`–`p000499`). The Hub caps a
repository at 1,000,000 files and the slice contains 1,011,712, so it ships as two
repositories split on world id: no world is split across the two, and the union is
exactly the 2,135 tasks, with nothing duplicated and nothing dropped.

## Format

```
dataworld-train-2k-part2/
├── README.md
├── sample_manifest.json      # task list + provenance (describes the full slice)
├── synthesis_data_input.json # {input, target} pairs, paths rewritten relative
├── manifest.jsonl            # per-task metadata (world / layer / kind / dag category)
└── dataworld-pXXXXXX-<cause|consequence>-<N>/   # × 1,538 task directories
```

Each task directory is an ordinary **harbor** task — `instruction.md`,
`task.toml`, `environment/` (Dockerfile + a self-contained copy of the world's
data) and `tests/` (verifier, judge client, `rubric.json`) — so any one of them
can be built, run and verified on its own. The three metadata files describe the
**full** 2,135-task slice in both repositories; entries for tasks that live in the
other repository resolve there. As in the benchmark, the two files that would give
the answer away (`WORLD.md`, `dag.json`) are absent, and the image build asserts
their absence.

The two layout adaptations part 1 documents — 14 data folders sharded into
`shard-NN/` subfolders, and 8 tasks shipped as `_archived-tasks/*.tar.gz` —
concern only worlds below the `p000500` boundary and therefore live in part 1:
there is no `_archived-tasks/` here and no sharded folder.

## Scoring

Same harness and same scale as `DataWorld-Bench`:
`reward = 100 * (raw - lo) / (hi - lo)` in **[0, 100]**, with
`timeout_sec = 28800.0`, `cpus = 8`, `memory_mb = 16384` and the same placeholders
in `tests/judge.env`. Task content is *not* shared — the two datasets have zero
tasks in common, since bench and training worlds do not intersect.

## Running a task

Build `environment/Dockerfile`, run the agent as user `agent` (its report must
land at `/app/answer.txt`), then run `tests/test.sh` as user `verifier` after
filling in `tests/judge.env`.

## Links

- Project page — <https://zhanli-li.github.io/Data-World/>
- Paper — <https://arxiv.org/abs/2610.21656>
- Code, data generation pipeline and evaluation harness — <https://github.com/Zhanli-Li/Data-World>
- Full collection — <https://huggingface.co/collections/Zhanli-Li/dataworld>

## License

Released under the **Apache License 2.0** — see [`LICENSE`](LICENSE).
