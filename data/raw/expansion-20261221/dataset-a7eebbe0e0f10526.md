---
license: odc-by
task_categories:
- text-generation
pretty_name: dolma3-dolmino Pool (October 2025)
language:
- en
configs:
  - config_name: default
    data_files:
      - split: train
        path: data/**/*

  - config_name: stem_heavy_crawl
    data_files:
      - split: train
        path: data/stem_heavy_crawl/**/*

  - config_name: stack_edu_fim
    data_files:
      - split: train
        path: data/stack_edu-fim-*/**/*

  - config_name: cranecode
    data_files:
      - split: train
        path: data/cranecode/**/*

  - config_name: cranemath
    data_files:
      - split: train
        path: data/cranemath/**/*

  - config_name: megamatt
    data_files:
      - split: train
        path: data/megamatt/**/*

  - config_name: dolmino1_math
    data_files:
      - split: train
        path: data/dolmino1_math/**/*

  - config_name: omr_rewrite_fullthoughts
    data_files:
      - split: train
        path: data/omr-rewrite-fullthoughts/**/*

  - config_name: tinyMATH_mind
    data_files:
      - split: train
        path: data/tinyMATH-mind/**/*

  - config_name: tinyMATH_pot
    data_files:
      - split: train
        path: data/tinyMATH-pot/**/*

  - config_name: reddit_high
    data_files:
      - split: train
        path: data/reddit_to_flashcards-high_relevance/**/*

  - config_name: reddit_low
    data_files:
      - split: train
        path: data/reddit_to_flashcards-low_relevance/**/*

  - config_name: wiki_to_rcqa
    data_files:
      - split: train
        path: data/wiki_to_rcqa/**/*

  - config_name: nemotron_synth_qa
    data_files:
      - split: train
        path: data/nemotron-synth_qa/**/*

  - config_name: tulu_3_sft
    data_files:
      - split: train
        path: data/tulu_3_sft/**/*

  - config_name: dolmino_1_flan
    data_files:
      - split: train
        path: data/dolmino_1-flan/**/*

  - config_name: r1_reasoning_traces
    data_files:
      - split: train
        path: data/r1_reasoning_traces/**/*

  - config_name: qwq_reasoning_traces
    data_files:
      - split: train
        path: data/qwq_reasoning_traces/**/*

  - config_name: gemini_reasoning_traces
    data_files:
      - split: train
        path: data/gemini_reasoning_traces/**/*

  - config_name: llamanemotron_reasoning_traces
    data_files:
      - split: train
        path: data/llamanemotron_reasoning_traces/**/*

  - config_name: openthoughts2_reasoning_traces
    data_files:
      - split: train
        path: data/openthoughts2_reasoning_traces/**/*

  - config_name: verifiable_gpt41
    data_files:
      - split: train
        path: data/verifiable-gpt41/**/*

  - config_name: verifiable_o4mini
    data_files:
      - split: train
        path: data/verifiable-o4mini/**/*

  - config_name: math_meta_reasoning
    data_files:
      - split: train
        path: data/math_meta_reasoning/**/*

  - config_name: code_meta_reasoning
    data_files:
      - split: train
        path: data/code_meta_reasoning/**/*

  - config_name: olmocr_science_pdfs
    data_files:
      - split: train
        path: data/olmocr_science_pdfs-high_quality-*/**/*

  - config_name: common_crawl_hq
    data_files:
      - split: train
        path: data/common_crawl-high_quality-*/**/*


---


⚠️ **IMPORTANT NOTICE** ⚠️

This is the Dolma 3 Dolmino **pool**; it hasn't been mixed. 
If you are interested in *the data used* to train: 
- [Olmo 3 7B](https://huggingface.co/allenai/Olmo-3-1025-7B): [**allenai/dolma3_dolmino_mix-100B-1025**](https://huggingface.co/datasets/allenai/dolma3_dolmino_mix-100B-1025)
- [Olmo 3 32B](https://huggingface.co/allenai/Olmo-3-1025-32B): [**allenai/dolma3_dolmino_mix-100B-1125**](https://huggingface.co/datasets/allenai/dolma3_dolmino_mix-100B-1125)


----

<img alt="Logo for Dolmino Pool" src="dolmino-pool.png" width="301px" style="margin-left:'auto' margin-right:'auto' display:'block'">


# Dolma 3 Dolmino dataset pool for Olmo 3 stage 2 annealing training 

This dataset contains the high-quality pool of data considered for the second stage of Olmo 3 7B. 

## Dataset Sources

| Source | Category | Tokens | Documents |
|--------|----------|--------|-----------|
| TinyMATH Mind | Math (synth) | 899M | 1.42M |
| TinyMATH PoT | Math (synth) | 241M | 729K |
| CraneMath | Math (synth) | 5.62B | 6.55M |
| MegaMatt | Math (synth) | 3.88B | 6.79M |
| Dolmino Math | Math (synth) | 10.7B | 21M |
| StackEdu (FIM) | Code | 21.4B | 32M |
| CraneCode | Python (synth) | 18.8B | 19.7M |
| Reddit To Flashcards | QA (synth) | 21.6B | 370M |
| Wiki To RCQA | QA (synth) | 4.22B | 22.3M |
| Nemotron Synth QA | QA (synth) | 487B | 972M |
| Math Meta-Reasoning | Thinking (synth) | 1.05B | 984K |
| Code Meta-Reasoning | Thinking (synth) | 1.27B | 910K |
| Program-Verifiable | Thinking (synth) | 438M | 384K |
| OMR Rewrite FullThoughts | Thinking (synth) | 850M | 291K |
| QWQ Reasoning Traces | Thinking (synth) | 4.77B | 438K |
| General Reasoning Mix | Thinking (synth) | 2.48B | 668K |
| Gemini Reasoning Traces | Thinking (synth) | 246M | 55.2K |
| Llama Nemotron Reasoning Traces | Thinking (synth) | 20.9B | 3.91M |
| OpenThoughts2 Reasoning Traces | Thinking (synth) | 5.6B | 1.11M |
| Tulu 3 SFT | Instruction (synth) | 1.61B | 1.95M |
| Dolmino 1 Flan | Instruction (synth) | 16.8B | 56.9M |
| OLMOCR Science PDFs (High Q.) | PDFs | 240B | 28.7M |
| STEM-Heavy Crawl | Web pages | 5.21B | 5.16M |
| Common Crawl (High Q.) | Web pages | 1.32T | 965M |
| **Total** | | **2.19T** | **2.52B** |

---

## Mix Compositions

| Source | 10B | | 100B | |
|--------|-----|-----|------|-----|
|        | Source % | Mix % | Source % | Mix % |
| STEM-Heavy Crawl                   | - | - | 5.0% | 5.0% |
| StackEdu (FIM)                     | - | - | 10.0% | 10.0% |
| CraneCode                          | - | - | 10.0% | 10.0% |
| CraneMath                          | - | - | 5.63% | 5.63% |
| MegaMatt                           | - | - | 1.73% | 1.73% |
| Dolmino Math                       | - | - | 10.7% | 10.7% |
| OMR Rewrite FullThoughts           | - | - | 0.85% | 0.85% |
| TinyMATH Mind                      | - | - | 0.9% | 0.9% |
| TinyMATH PoT                       | - | - | 0.24% | 0.24% |
| Reddit To Flashcards               | - | - | 5.9% | 5.9% |
| Wiki To RCQA                       | - | - | 3.0% | 3.0% |
| Nemotron Synth QA                  | - | - | 5.0% | 5.0% |
| Tulu 3 SFT                         | - | - | 1.1% | 1.1% |
| Dolmino 1 Flan                     | - | - | 5.0% | 5.0% |
| QWQ Reasoning Traces               | - | - | 1.87% | 1.87% |
| Gemini Reasoning Traces            | - | - | 0.25% | 0.25% |
| Llama Nemotron Reasoning Traces    | - | - | 1.25% | 1.25% |
| OpenThoughts2 Reasoning Traces     | - | - | 1.25% | 1.25% |
| Program-Verifiable                 | - | - | 0.16% | 0.16% |
| Math Meta-Reasoning                | - | - | 0.38% | 0.38% |
| Code Meta-Reasoning                | - | - | 0.46% | 0.46% |
| General Reasoning Mix              | - | - | 1.87% | 1.87% |
| OLMOCR Science PDFs (High Q.)      | - | - | 5.0% | 5.0% |
| Common Crawl (High Q.)             | - | - | 22.5% | 22.5% |



## Licensing Information

Dolma 3 Dolmino is licensed under the Open Data Commons Attribution License v1.0 (ODC-By). It is intended for research and educational use. For more information, please see our [Responsible Use Guidelines](https://allenai.org/responsible-use).

## Citation

```
@misc{olmo2025olmo3,
title={Olmo 3},
author={Team Olmo and Allyson Ettinger and Amanda Bertsch and Bailey Kuehl and David Graham and David Heineman and Dirk Groeneveld and Faeze Brahman and Finbarr Timbers and Hamish Ivison and Jacob Morrison and Jake Poznanski and Kyle Lo and Luca Soldaini and Matt Jordan and Mayee Chen and Michael Noukhovitch and Nathan Lambert and Pete Walsh and Pradeep Dasigi and Robert Berry and Saumya Malik and Saurabh Shah and Scott Geng and Shane Arora and Shashank Gupta and Taira Anderson and Teng Xiao and Tyler Murray and Tyler Romero and Victoria Graf and Akari Asai and Akshita Bhagia and Alexander Wettig and Alisa Liu and Aman Rangapur and Chloe Anastasiades and Costa Huang and Dustin Schwenk and Harsh Trivedi and Ian Magnusson and Jaron Lochner and Jiacheng Liu and Lester James V. Miranda and Maarten Sap and Malia Morgan and Michael Schmitz and Michal Guerquin and Michael Wilson and Regan Huff and Ronan Le Bras and Rui Xin and Rulin Shao and Sam Skjonsberg and Shannon Zejiang Shen and Shuyue Stella Li and Tucker Wilde and Valentina Pyatkin and Will Merrill and Yapei Chang and Yuling Gu and Zhiyuan Zeng and Ashish Sabharwal and Luke Zettlemoyer and Pang Wei Koh and Ali Farhadi and Noah A. Smith and Hannaneh Hajishirzi},
year={2025},
eprint={2512.13961},
archivePrefix={arXiv},
primaryClass={cs.CL},
url={https://arxiv.org/abs/2512.13961},
}
``` 
