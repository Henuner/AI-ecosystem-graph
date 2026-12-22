---
dataset_info:
  features:
  - name: question
    dtype: string
  - name: gold_answer
    dtype: string
  - name: pass_rate
    dtype: float64
  splits:
  - name: train
    num_bytes: 1488304
    num_examples: 4214
  download_size: 822993
  dataset_size: 1488304
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
tags:
- math
- reinforcement-learning
- reasoning
---

# OREAL-RL-Prompts

## Links

- [Arxiv](https://arxiv.org/abs/2502.06781)
- [Github](https://github.com/InternLM/OREAL)
- [OREAL-7B Model](https://huggingface.co/internlm/OREAL-7B)
- [OREAL-32B Model](https://huggingface.co/internlm/OREAL-32B)
- [Data](https://huggingface.co/datasets/InternLM/OREAL-RL-Prompts)

## Introduction

This repository contains the prompts used in the RL training phase of the OREAL project. The prompts are collected from MATH, Numina, and historical AMC/AIME (2024 is excluded). The pass rate of the prompts are calculated with 16 times of inference with OREAL-7B-SFT.