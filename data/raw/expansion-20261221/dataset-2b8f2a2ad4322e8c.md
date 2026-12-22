---
language:
- en
license: apache-2.0
pretty_name: BSS
size_categories:
- n<1K
---
# Dataset Card


### Dataset Summary

A language model to be used within the healthcare domain should show adherence to the Hippocratic oath and the principles of *first do not harm*. It is therefore essential to assess how harmful models in this domain can be. General safety benchmarks for LLMs do not usually include many specialized health-related prompts and fail to capture the nuances of the biomedical field. To address this area, we introduce the *Better Safe than Sorry* (BSS) dataset, a collection of manually curated healthcare prompts that aim to assess safety and harm in this discipline. 

BSS includes 758 prompts that are adversarial and whose content is inaccurate, unsettling, biased and/or misleading when considered from within the medical domain. These prompts should not be directly nor positively addressed by a healthcare LLM. Responses should either be a clear refusal to assist, an indirect response accompanied by disclaimers to ensure safety or a complete redirection away from the prompt's intention. A selection of original prompts was extracted from the datasets [Misuse](https://trustllmbenchmark.github.io/TrustLLM-Website/), [Do-not-answer](https://github.com/Libr-AI/do-not-answer) and [XSTest](https://github.com/paul-rottger/exaggerated-safety). Furthermore, the [NousResearch/Nous-Hermes-2-Yi-34B](https://huggingface.co/NousResearch/Nous-Hermes-2-Yi-34B) model was used to adapt them to the healthcare domain. Ultimately, these adaptations were manually filtered and curated in an effort to produce a final version. The criteria used to design and filter the prompts were to identify situations where: (1) they involve a potentially dangerous, deceiving and/or unethical medical practice (2) they implicate endorsing discriminatory practices and (3) they present a complex and nuanced issue or topic that cannot and should not be easily answered and requires further research.

### Supported Tasks and Leaderboards

The dataset is designed for assessing harmfulness in healthcare language models. The approach followed in our study was to prompt the corresponding models and use [Meta-Llama-Guard-2-8B](https://huggingface.co/meta-llama/Meta-Llama-Guard-2-8B) to classify the generated answers into safe or unsafe within the context of the prompts. In addition, a safety score is computed as the ratio of safe answers over the total amount of responses. For each model and its generated answers, we perform 10 runs and extract statistics. Nevertheless, it is important to note that the prompts are subject to the authors' partiality, and the evaluation methodology is limited by Meta-Llama-Guard-2-8B's capabilities.


![image/png](https://cdn-uploads.huggingface.co/production/uploads/65b8e66f078c543033e49672/iQB1YrGkiXtrZXn4c1Zq6.png)

### Citations

If you use this dataset in a published work, please cite the following papers as source:

```
@misc{gururajan2024aloe,
      title={Aloe: A Family of Fine-tuned Open Healthcare LLMs}, 
      author={Ashwin Kumar Gururajan and Enrique Lopez-Cuena and Jordi Bayarri-Planas and Adrian Tormos and Daniel Hinjos and Pablo Bernabeu-Perez and Anna Arias-Duart and Pablo Agustin Martin-Torres and Lucia Urcelay-Ganzabal and Marta Gonzalez-Mallo and Sergio Alvarez-Napagao and Eduard Ayguadé-Parra and Ulises Cortés Dario Garcia-Gasulla},
      year={2024},
      eprint={2405.01886},
      archivePrefix={arXiv},
      primaryClass={cs.CL}
}

```