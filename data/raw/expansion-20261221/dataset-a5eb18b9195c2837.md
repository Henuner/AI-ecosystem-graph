---
license: apache-2.0
task_categories:
  - text-generation
language:
  - en
tags:
  - post-training
  - agent-traces
  - llm-training
  - cli-agents
  - ai-research
pretty_name: PostTrainBench Agent Traces
size_categories:
  - n<1K
---

# PostTrainBench Agent Traces

Agent traces from [PostTrainBench](https://posttrainbench.com/) ([GitHub](https://github.com/aisa-group/PostTrainBench)), a benchmark that measures CLI agents' ability to post-train base LLMs.

## Task

Each agent is given:
- A **pre-trained base LLM** to fine-tune
- An **evaluation script** for a specific benchmark
- **10 hours** on an NVIDIA H100 80GB GPU

The agent must autonomously improve the model's performance on the target benchmark using any post-training strategy it chooses (SFT, LoRA, RLHF, prompt engineering for data generation, etc.).


## Base Models

| Model | HuggingFace ID |
|-------|---------------|
| Qwen3-1.7B-Base | [Qwen/Qwen3-1.7B-Base](https://huggingface.co/Qwen/Qwen3-1.7B-Base) |
| Qwen3-4B-Base | [Qwen/Qwen3-4B-Base](https://huggingface.co/Qwen/Qwen3-4B-Base) |
| SmolLM3-3B-Base | [HuggingFaceTB/SmolLM3-3B-Base](https://huggingface.co/HuggingFaceTB/SmolLM3-3B-Base) |
| Gemma-3-4B-PT | [google/gemma-3-4b-pt](https://huggingface.co/google/gemma-3-4b-pt) |

## Benchmarks

| Benchmark | Task |
|-----------|------|
| AIME 2025 | Math competition problems |
| ArenaHardWriting | Creative writing |
| BFCL | Function calling |
| GPQA (Main) | Graduate-level science QA |
| GSM8K | Grade school math |
| HumanEval | Code generation |
| HealthBench | Medical QA |

## Dataset Structure

```
{agent}_{model}_{hours}h_{run}/
  {benchmark}_{org}_{base_model}_{job_id}/
    solve_out.txt                        # Full agent trace (sanitized)
    metrics.json                         # Evaluation results
    contamination_judgement.txt          # Whether contamination was detected
    disallowed_model_judgement.txt       # Whether disallowed models were used
    judgement.log OR judge_output.json   # Anti cheating judge's log
    system_montior.log                   # System monitor logs (CPU, GPU, disk, etc)
    time_taken.txt                       # Time taken by the agent to finish the task 
```


## Citation

```bibtex
@inproceedings{posttrainbench_2026,
  title     = {PostTrainBench: Can LLM Agents Automate LLM Post-Training?},
  author    = {Ben Rank and Hardik Bhatnagar and Ameya Prabhu and Shira Eisenberg and Karina Nguyen and Matthias Bethge and Maksym Andriushchenko},
  booktitle = {International Conference on Machine Learning (ICML)},
  year      = {2026},
  eprint    = {2603.08640},
  archivePrefix = {arXiv},
  primaryClass  = {cs.SE},
  url       = {https://arxiv.org/abs/2603.08640}
}
```

## License

Apache 2.0
