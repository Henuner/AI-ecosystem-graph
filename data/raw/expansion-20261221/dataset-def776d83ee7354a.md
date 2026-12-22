---
license: cc-by-4.0
task_categories:
- visual-question-answering
- image-text-to-text
language:
- en
tags:
- multimodal
- visual-reasoning
- benchmark
- evaluation
- chain-of-thought
- error-detection
- visual-puzzles
pretty_name: PRISM-Bench
size_categories:
- 1K<n<10K
---

# PRISM-Bench

PRISM-Bench (Puzzle Reasoning with In-Sequence Mistakes) contains 1,027 puzzle-based visual reasoning instances for evaluating multimodal LLMs on two tracks: (i) visual question answering, and (ii) first-error detection, i.e., locating the first incorrect step in a chain-of-thought (CoT) that contains exactly one injected error.

- **Paper:** *PRISM-Bench: A Benchmark of Puzzle-Based Visual Tasks with CoT Error Detection*, NeurIPS 2026, Track on Evaluations and Datasets
- **Authors:** Cheng Wan\*, Yusu Qian\*, Qingyu Zhao; \*equal contribution
- **Code:** https://github.com/JornyWan/PRISM-Bench
- **License:** CC BY 4.0

## Files

- `PRISM-Bench_final.jsonl`: one record per instance with `id`, `image`, `question_text`, `answer`, `solution`, `category`, `groundtruth_cot`, `corrupted_cot`, `corrupted_answer`, `corrupted_wrong_step_index`, `step_options`, `correct_step_label`, `corruption_type`.
- `<category>/images/`: puzzle images referenced by the `image` field.
- `download_images_url.jsonl`: original public URLs of the images.
- `croissant.json`: Croissant 1.1 metadata with Responsible AI fields.

## Construction and quality control

Puzzles were curated from publicly available Chinese Civil Service Examination preparation materials and translated into English. Ground-truth and corrupted CoTs were generated with GPT-o3; the corrupted CoT matches the ground truth verbatim before the labeled step, so the first error occurs exactly at that step. All 1,044 pre-release instances were audited by an independent team of professional annotators, and every flag was adjudicated by two authors. See Section 3.2 and Appendix A.5 of the paper.

## Citation

```bibtex
@inproceedings{wan2026prismbench,
  title={PRISM-Bench: A Benchmark of Puzzle-Based Visual Tasks with CoT Error Detection},
  author={Wan, Cheng and Qian, Yusu and Zhao, Qingyu},
  booktitle={Advances in Neural Information Processing Systems (NeurIPS), Track on Evaluations and Datasets},
  year={2026}
}
```
