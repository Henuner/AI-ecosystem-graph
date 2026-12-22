---
license: apache-2.0
language:
- en
tags:
- medical
- biology
size_categories:
- 100K<n<1M
task_categories:
- multiple-choice
- question-answering
---

# Dataset Card for pubmedqa-cot

<!-- Provide a quick summary of the dataset. -->

Synthetically enhanced responses to the PubmedQA dataset.

## Dataset Details

### Dataset Description

<!-- Provide a longer summary of what this dataset is. -->

To increase the quality of answers from the training splits of the [PubMedQA](https://pubmedqa.github.io/) dataset, we leverage [Llama-3.1-70B-Instruct](https://huggingface.co/meta-llama/Llama-3.1-70B-Instruct) to generate Chain of Thought(CoT) answers. We create a custom prompt for the dataset, along with a hand-crafted list of few-shot examples. For a multichoice answer, we ask the model to rephrase and explain the question, then explain each option with respect to the question, then summarise this explanation to arrive at the final solution. During this synthetic data generation process, the model is also given the solution and the reference answer. For the cases where the model fails to generate correct responses and just reiterates the input question, we regenerate the solutions until a correct response is generated. More details are available in the paper.

- **Curated by:** [Jordi Bayarri Planas](https://huggingface.co/JordiBayarri)
- **Language(s) (NLP):** English
- **License:** Apache 2.0

### Dataset Sources

<!-- Provide the basic links for the dataset. -->

- **Paper:** [Aloe: A Family of Fine-tuned Open Healthcare LLMs](https://arxiv.org/abs/2405.01886)

## Dataset Creation

### Curation Rationale

This dataset was created to provide a high-quality easy-to-use instruction tuning dataset based on PubmedQA.

## Citation

<!-- If there is a paper or blog post introducing the dataset, the APA and Bibtex information for that should go in this section. -->

**BibTeX:**

```
@misc{gururajan2024aloe,
      title={Aloe: A Family of Fine-tuned Open Healthcare LLMs}, 
      author={Ashwin Kumar Gururajan and Enrique Lopez-Cuena and Jordi Bayarri-Planas and Adrian Tormos and Daniel Hinjos and Pablo Bernabeu-Perez and Anna Arias-Duart and Pablo Agustin Martin-Torres and Lucia Urcelay-Ganzabal and Marta Gonzalez-Mallo and Sergio Alvarez-Napagao and Eduard Ayguadé-Parra and Ulises Cortés Dario Garcia-Gasulla},
      year={2024},
      eprint={2405.01886},
      archivePrefix={arXiv},
      primaryClass={cs.CL}
}

@inproceedings{jin2019pubmedqa,
  title={PubMedQA: A Dataset for Biomedical Research Question Answering},
  author={Jin, Qiao and Dhingra, Bhuwan and Liu, Zhengping and Cohen, William and Lu, Xinghua},
  booktitle={Proceedings of the 2019 Conference on Empirical Methods in Natural Language Processing and the 9th International Joint Conference on Natural Language Processing (EMNLP-IJCNLP)},
  pages={2567--2577},
  year={2019}
}
```

## Dataset Card Authors

[Jordi Bayarri Planas](https://huggingface.co/JordiBayarri)

## Dataset Card Contact

[hpai@bsc.es](mailto:hpai@bsc.es)