---
task_categories:
- text-classification
- token-classification
- question-answering
- zero-shot-classification
- summarization
- text-generation
- fill-mask
- sentence-similarity
language:
- fra
size_categories:
- 100M<n<1B
tags:
- DFP
- french prompts
annotations_creators:
- found
language_creators:
- found
multilinguality:
- monolingual
---

# Dataset Card for Dataset of French Prompts (DFP)

This dataset of prompts in French contains **113,129,978 rows** but for licensing reasons we can only share 107,796,041 rows (`train`: 102,720,891 samples, `validation`: 2,584,400 samples, `test`: 2,490,750 samples). It presents data for **30 different NLP tasks**.    
**724 prompts** were written, including requests in imperative, tutoiement and vouvoiement form in an attempt to have as much coverage as possible of the pre-training data used by the model that will use these data and which are unknown to us.  

This dataset contains four columns:
- inputs (string)
- targets (string)
- dataset (string)
- task (string)
  
The `inputs` and `targets` columns follow the same format as the [xP3](https://huggingface.co/datasets/bigscience/xP3) dataset by Muennighoff et al.  
The `dataset` column allows the user to filter the datasets he wants to keep for his work.  
The `task` column allows the user to filter the tasks he wants to keep for his work.  

The dataset was created from 34 other datasets each with its own license. We invite you to consult them.  
The 724 prompts are licensed under the `cc-by-4.0` license, so you're free to apply them to your own datasets.
The dataset is the concatenation of 74 prompts datasets that you can find [here](https://huggingface.co/collections/CATIE-AQ/french-prompts-datasets-6508208ad55dd4e15cd67f8b). 
The nomenclature adopted for these datasets is `original dataset name` + `_fr_prompt_` + `task name`.

Below, you'll find for each of the 30 tasks, the list of prompts used for each, an example of a line, the list of original datasets to which the prompts were applied and the list of datasets with prompts then created, and for each their license.


<details>
<summary><h1>Sentence similarity</h1></summary>
Sentence similarity is the task of determining how similar two texts are. 
In our case, the target/output is a score between 0 (the two sentences are semantically distant) and 1 (the two sentences are semantically close).
  
## 18 prompts
<code>
'Déterminer le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Déterminez le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Détermine le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Indiquer le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Indiquez le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Indique le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Donner le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Donnez le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Donne le score de similarité entre les deux phrases suivantes. Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"',  <br>
'Déterminer le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Déterminez le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Détermine le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Indiquer le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Indiquez le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Indique le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Donner le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Donnez le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',  <br>
'Donne le score de similarité entre la phrase : "'+sentence1+'"\n et la phrase : "'+sentence2+'"\n Similarité : ',
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Déterminer le score de similarité entre les deux phrases suivantes. Phrase 1 : "Une femme prend et tient un bébé kangourou."<br>Phrase 2 : "Une femme prend et tient un bébé kangourou dans ses bras."  | 0.92    |

## Datasets
### stsb_multi_mt
**Original**: https://huggingface.co/datasets/stsb_multi_mt  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@InProceedings{huggingface:dataset:stsb_multi_mt,  
title = {Machine translated multilingual STS benchmark dataset.},  
author={Philip May},  
year={2021},  
url={https://github.com/PhilipMay/stsb-multi-mt}}
```
#### License
https://github.com/PhilipMay/stsb-multi-mt/blob/main/LICENSE
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/stsb_multi_mt_fr_prompt_sentence_similarity

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `stsb_multi_mt_fr_prompt_sentence_similarity` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Paraphrase detection</h1></summary>
Paraphrase detection consists in indicating whether two sentences have the same meaning or not.
In our case, the target/output is "Oui" or "Non".

## 22 prompts

<code>
'Puis-je remplacer la phrase "'+sentence1+'" par la phrase "'+sentence2+'" et que cela garde la même signification ?',<br>  
'Peut-on remplacer la phrase "'+sentence1+'" par la phrase "'+sentence2+'" et que cela garde la même signification ?',  <br> 
'Les deux phrases suivantes signifient-elles la même chose ? \n "'+sentence1+'"\n "'+sentence2+'"',  <br> 
'Je veux savoir si les deux phrases suivantes signifient la même chose. \n "'+sentence1+'"\n "'+sentence2+'"\n Le sont-elles ?',  <br> 
'On veut savoir si les deux phrases suivantes signifient la même chose. \n "'+sentence1+'"\n "'+sentence2+'"\n Le sont-elles ?',  <br> 
'Nous voulons savoir si les deux phrases suivantes signifient la même chose. \n "'+sentence1+'"\n "'+sentence2+'"\n Le sont-elles ?',  <br> 
'La phrase "'+sentence1+'" paraphrase-t-elle (= signifie-t-elle la même chose que) cette phrase ? "'+sentence2+'"',  <br> 
'Les deux phrases suivantes sont-elles équivalentes ou non équivalentes ? "'+ sentence1+'"\n"'+sentence2+'"',  <br> 
'Déterminer si les deux phrases suivantes se paraphrasent ou non. Phrase 1 : "'+sentence1+'\n Phrase 2 : "'+sentence2+'"',  <br> 
'Déterminez si les deux phrases suivantes se paraphrasent ou non. Phrase 1 : "'+sentence1+'\n Phrase 2 : "'+sentence2+'"',  <br> 
'Détermine si les deux phrases suivantes se paraphrasent ou non. Phrase 1 : "'+sentence1+'\n Phrase 2 : "'+sentence2+'"',  <br> 
'"'+sentence1+'" Est-ce une paraphrase de la phrase suivante ? "'+sentence2+'"',  <br> 
'"'+sentence1+'" Est-ce une paraphrase de la phrase suivante ? "'+sentence2+'" Oui ou Non ?',  <br> 
'"'+sentence1+'" Question : "'+sentence2+'" est une paraphrase ou non ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : La phrase 1 et la phrase 2 expriment-elles le même sens ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : La phrase 1 et la phrase 2 expriment-elles le même sens ? Oui ou Non ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : Peut-on réécrire la phrase 1 en phrase 2 ?' ,  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : Puis-je réécrire la phrase 1 en phrase 2 ?' ,  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : Peut-on réécrire la phrase 1 en phrase 2 ? Oui ou Non ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : Puis-je réécrire la phrase 1 en phrase 2 ? Oui ou Non ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : La phrase 1 paraphrase-t-elle la phrase 2 ?',  <br> 
'Phrase 1 : "'+sentence1+'"\n Phrase 2 : "'+sentence2+'"\n Question : La phrase 1 paraphrase-t-elle la phrase 2 ? Oui ou Non ?'
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Puis-je remplacer la phrase "À Paris, en octobre 1560, il rencontra secrètement l'ambassadeur d'Angleterre, Nicolas Throckmorton, lui demandant un passeport pour retourner en Angleterre en passant par l'Écosse." par la phrase "En octobre 1560, il rencontra secrètement l'ambassadeur d'Angleterre, Nicolas Throckmorton, à Paris, et lui demanda un passeport pour retourner en Écosse par l'Angleterre." et que cela garde la même signification ?  | Non    |

## Datasets
### paws-x
**Original**: https://huggingface.co/datasets/paws-x  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@InProceedings{pawsx2019emnlp,
  title = {{PAWS-X: A Cross-lingual Adversarial Dataset for Paraphrase Identification}},  
  author = {Yang, Yinfei and Zhang, Yuan and Tar, Chris and Baldridge, Jason},  
  booktitle = {Proc. of EMNLP},  
  year = {2019}}
```
#### License
The dataset may be freely used for any purpose, although acknowledgement of Google LLC ("Google") as the data source would be appreciated. The dataset is provided "AS IS" without any warranty, express or implied. Google disclaims all liability for any damages, direct or indirect, resulting from the use of the dataset.
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/paws-x_fr_prompt_paraphrase_detection

<details>
<summary>Citation and License</summary>

  #### Citation
See the DOI at the end of this dataset card.
#### License
The `paws-x_fr_prompt_paraphrase_detection` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Paraphrase generation</h1></summary>
Paraphrase generation consists to generate a sentence semantically similar to a given sentence.

  ## 24 prompts

<code>
'Générer une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',<br>  
'Génère une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Générez une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Paraphraser la phrase suivante : "'+sentence1+'"',  <br> 
'Paraphrase la phrase suivante : "'+sentence1+'"',  <br> 
'Paraphrasez la phrase suivante : "'+sentence1+'"',  <br> 
'Créer une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',<br>   
'Crée une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Créez une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Créer une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Crée une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Créez une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Ecrire une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Ecris une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Ecrivez une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Ecrire une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Ecris une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Ecrivez une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Rédiger une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Rédige une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Rédigez une phrase qui signifie la même chose que celle-ci : "'+sentence1+'"',  <br> 
'Rédiger une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Rédige une paraphrase de la phrase suivante : "'+sentence1+'"',  <br> 
'Rédigez une paraphrase de la phrase suivante : "'+sentence1+'"'
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Générer une phrase qui signifie la même chose que celle-ci : "La saison NBA 1975 - 76 était la 30e saison de la National Basketball Association."  | La saison 1975-1976 de la National Basketball Association était la 30e saison de la NBA.    |

## Datasets
### paws-x
**Original**: https://huggingface.co/datasets/paws-x  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/paws-x_fr_prompt_paraphrase_generation
<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `paws-x_fr_prompt_paraphrase_generation` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Textual entailment</h1></summary>
This task consists of indicating whether a hypothesis applied to a sentence is true, false or unsure.
In our case, the target/output is "vrai", "faux" or "incertain".

## 22 prompts

<code>
"""Prendre l'énoncé suivant comme vrai : "  """+premise+"""  "\n Alors l'énoncé suivant : "  """+hypothesis+"""  " est "vrai", "faux", ou "incertain" ?""",<br> 
"""Prends l'énoncé suivant comme vrai : "  """+premise+"""  "\n Alors l'énoncé suivant : "  """+hypothesis+"""  " est "vrai", "faux", ou "incertain" ?""",  <br> 
"""Prenez l'énoncé suivant comme vrai : "  """+premise+"""  "\n Alors l'énoncé suivant : "  """+hypothesis+"""  " est "vrai", "faux", ou "incertain" ?""",  <br> 
'"'+premise+'"\nQuestion : Cela implique-t-il que "'+hypothesis+'" ? "vrai", "faux", ou "incertain" ?',  <br> 
'"'+premise+'"\nQuestion : "'+hypothesis+'" est "vrai", "faux", ou "peut-être" ?',  <br> 
""" "  """+premise+"""  "\n D'après le passage précédent, est-il vrai que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
""" "  """+premise+"""  "\nSur la base de ces informations, l'énoncé est-il : "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
""" "  """+premise+"""  "\nEn gardant à l'esprit le texte ci-dessus, considérez : "  """+hypothesis+"""  "\n Est-ce que c'est "vrai", "faux", ou "incertain" ?""",  <br> 
""" "  """+premise+"""  "\nEn gardant à l'esprit le texte ci-dessus, considére : "  """+hypothesis+"""  "\n Est-ce que c'est "vrai", "faux", ou "peut-être" ?""",  <br> 
""" "  """+premise+"""  "\nEn utilisant uniquement la description ci-dessus et ce que vous savez du monde, "  """+hypothesis+"""  " est-ce "vrai", "faux", ou "incertain" ?""",  <br> 
""" "  """+premise+"""  "\nEn utilisant uniquement la description ci-dessus et ce que tu sais du monde, "  """+hypothesis+"""  " est-ce "vrai", "faux", ou "incertain" ?""",  <br> 
"""Étant donné que "  """+premise+"""  ", s'ensuit-il que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
"""Étant donné que "  """+premise+"""  ", est-il garanti que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
'Étant donné '+premise+', doit-on supposer que '+hypothesis+' est "vrai", "faux", ou "incertain" ?',  <br> 
'Étant donné '+premise+', dois-je supposer que '+hypothesis+' est "vrai", "faux", ou "incertain" ?',  <br> 
'Sachant que '+premise+', doit-on supposer que '+hypothesis+' est "vrai", "faux", ou "incertain" ?',  <br> 
'Sachant que '+premise+', dois-je supposer que '+hypothesis+' est "vrai", "faux", ou "incertain" ?',  <br> 
'Étant donné que '+premise+', il doit donc être vrai que '+hypothesis+' ? "vrai", "faux", ou "incertain" ?',  <br> 
"""Supposons que "  """+premise+"""  ", pouvons-nous déduire que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
"""Supposons que "  """+premise+"""  ", puis-je déduire que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""",  <br> 
"""Supposons qu'il est vrai que "  """+premise+"""  ". Alors, est-ce que "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?""", <br>  
"""Supposons qu'il soit vrai que "  """+premise+"""  ",\n Donc, "  """+hypothesis+"""  " ? "vrai", "faux", ou "incertain" ?"""
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Prendre l'énoncé suivant comme vrai : "Diorama est le quatrième album studio du groupe australien de rock alternatif Silverchair. Sorti le 31 mars 2002 par Atlantic/. Il a remporté le ARIA Music Award 2002 du meilleur groupe et du meilleur album rock. L'album a été coproduit par Daniel Johns et David Bottrill. Alors que Bottrill avait travaillé sur des albums pour une variété d'autres groupes, "Diorama" a marqué le premier crédit de production pour le chanteur Johns." Alors l'énoncé suivant : "Daniel Johns et David Bottrill n'ont jamais travaillé ensemble" est "vrai", "faux", ou "incertain" ? | faux    |

## Datasets
### xnli
**Original**: https://huggingface.co/datasets/xnli  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@InProceedings{conneau2018xnli,  
  author = {Conneau, Alexis and Rinott, Ruty and Lample, Guillaume and Williams, Adina and Bowman, Samuel R. and Schwenk, Holger and Stoyanov, Veselin},  
  title = {XNLI: Evaluating Cross-lingual Sentence Representations},  
  booktitle = {Proceedings of the 2018 Conference on Empirical Methods in Natural Language Processing},  
  year = {2018},  
  publisher = {Association for Computational Linguistics},  
  location = {Brussels, Belgium}}
```
#### License
The majority of the corpus sentences are released under the OANC’s license which allows all content to be freely used, modified, and shared under permissive terms. The data in the Fiction genre from Captain Blood are in the public domain in the United States (but may be licensed differently elsewhere).
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/xnli_fr_prompt_textual_entailment

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `xnli_fr_prompt_textual_entailment` dataset has the same license as the original dataset from which it is derived.
</details>

#### Citation
### MoritzLaurer/multilingual-NLI-26lang-2mil7
**Original**: https://huggingface.co/datasets/MoritzLaurer/multilingual-NLI-26lang-2mil7  
Note: only the French portion of this multilingual dataset is kept for our use. These are the `fr_anli`, `fr_fever`, `fr_ling`, `fr_mnli` and `fr_wanli` splits.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@article{laurer_less_2022,
    title = {Less {Annotating}, {More} {Classifying} – {Addressing} the {Data} {Scarcity} {Issue} of {Supervised} {Machine} {Learning} with {Deep} {Transfer} {Learning} and {BERT} - {NLI}},  
    url = {https://osf.io/74b8k},  
    language = {en-us},  
    urldate = {2022-07-28},  
    journal = {Preprint},  
    author = {Laurer, Moritz and Atteveldt, Wouter van and Casas, Andreu Salleras and Welbers, Kasper},  
    month = jun,  
    year = {2022},  
    note = {Publisher: Open Science Framework},
}
```
#### License
The `fr_anli` and `fr_wanli` splits are licensed under cc-by-nc-4.0.  
The `fr_fever`, `fr_ling` and `fr_mnli` splits are licensed under MIT.

</details>

**With prompts**: 
https://huggingface.co/datasets/CATIE-AQ/anli_fr_prompt_textual_entailment  
https://huggingface.co/datasets/CATIE-AQ/fever_fr_prompt_textual_entailment  
https://huggingface.co/datasets/CATIE-AQ/ling_fr_prompt_textual_entailment  
https://huggingface.co/datasets/CATIE-AQ/mnli_fr_prompt_textual_entailment  
https://huggingface.co/datasets/CATIE-AQ/wanli_fr_prompt_textual_entailment

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `anli_fr_prompt_textual_entailment`, `fever_fr_prompt_textual_entailment`, `ling_fr_prompt_textual_entailment`, `mnli_fr_prompt_textual_entailment`, `wanli_fr_prompt_textual_entailment` datasets have the same license as the original dataset from which they are derived.
</details>
</details>

<details>
<summary><h1>Textual simplification</h1></summary>
This task involves cutting a very long sentence into two smaller ones to simplify reading.

## 20 prompts

<code>
'Simplifier la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',<br>    
'Simplifie la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',    <br>  
'Simplifiez la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Alléger la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Allège la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Allégez la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Clarifier la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Clarifie la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'Clarifiez la phrase suivante en la divisant tout en conservant son sens complet : "'+source+'" Version simplifiée : ',  <br>  
'"'+source+'" La phrase ci-dessus est trop compliquée. Fournir une version simplifiée composée de plusieurs phrases : ',  <br>  
'"'+source+'" La phrase ci-dessus est trop compliquée. Fournis une version simplifiée composée de plusieurs phrases : ',  <br>  
'"'+source+'" La phrase ci-dessus est trop compliquée. Fournissez une version simplifiée composée de plusieurs phrases : ',  <br>  
'"'+source+'" Cette phrase est difficile à comprendre. Une version plus simple avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est difficile à comprendre. Une version moins complexe avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est difficile à comprendre. Une version plus légère avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est difficile à comprendre. Une version épurée avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est lourde. Une version plus simple avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est lourde. Une version moins complexe avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est lourde. Une version plus légère avec une signification équivalente est la suivante : ',  <br>  
'"'+source+'" Cette phrase est lourde. Une version épurée avec une signification équivalente est la suivante : '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| "N'ayez pas peur de poser des questions, il vaut mieux prendre quelques minutes pour poser les questions, puis passer le double du temps à corriger un problème ultérieur." Cette phrase est lourde. Une version plus légère avec une signification équivalente est la suivante : | Il ne faut pas avoir peur de poser des questions. Il vaut mieux prendre 5 minutes pour poser une question que de passer le double du temps à réparer les erreurs futures.    |

## Datasets
### GEM/BiSECT
**Original**: https://huggingface.co/datasets/GEM/BiSECT  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@inproceedings{bisect2021,  
  title={BiSECT: Learning to Split and Rephrase Sentences with Bitexts},  
  author={Kim, Joongwon and Maddela, Mounica and Kriz, Reno and Xu, Wei and Callison-Burch, Chris},  
  booktitle={Proceedings of the Conference on Empirical Methods in Natural Language Processing (EMNLP)},  
  year={2021}}
```
#### License
cc-by-nc-4.0
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/bisect_fr_prompt_textual_simplification

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `bisect_fr_prompt_textual_simplification` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


  
<details>
<summary><h1>Textual merging</h1></summary>

This task involves merging two short sentences into a single longer one.

## 21 prompts

<code>
'Fusionner les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version fusionnée : ',  <br>
'Fusionne les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version fusionnée : ',  <br>
'Fusionnez les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version fusionnée : ',  <br>
'Combiner les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version combinée : ',  <br>
'Combine les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version combinée : ',  <br>
'Combinez les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version combinée : ',  <br>
'Réunir les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version réunie : ',  <br>
'Réunis les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version réunie : ',  <br>
'Réunissez les deux phrases suivantes en une seule tout en conservant leurs sens : "'+source+'" Version réunie : ',  <br>
'"'+source+' Fournir une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Fournis une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Fournissez une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Ecrire une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Ecris une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Ecrivez une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Rédiger une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Rédige une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Rédigez une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Générer une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Génère une version synonyme en une phrase des deux phrases précédentes : ',  <br>
'"'+source+' Générez une version synonyme en une phrase des deux phrases précédentes : '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| "Il ne faut pas avoir peur de poser des questions. Il vaut mieux prendre 5 minutes pour poser une question que de passer le double du temps à réparer les erreurs futures. Rédigez une version synonyme en une phrase des deux phrases précédentes : | N'ayez pas peur de poser des questions, il vaut mieux prendre quelques minutes pour poser les questions, puis passer le double du temps à corriger un problème ultérieur.   |

## Datasets
### GEM/BiSECT
**Original**: https://huggingface.co/datasets/GEM/BiSECT  
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/bisect_fr_prompt_textual_merging

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `bisect_fr_prompt_textual_merging` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Coreference</h1></summary>

A Winograd schema is a pair of sentences that differ by only one or two words and contain an ambiguity that is resolved in opposite ways in both sentences, requiring the use of world knowledge and reasoning for its resolution. 

## 10 prompts

<code>
'"'+sentence+'"\nRemplacer le "_" dans la phrase ci-dessus par la bonne option :\n- "'+option1+'"\n- "'+option2+'"',  <br>
'"'+sentence+'"\nRemplace le "_" dans la phrase ci-dessus par la bonne option :\n- "'+option1+'"\n- "'+option2+'"',  <br>
'"'+sentence+'"\nRemplacez le "_" dans la phrase ci-dessus par la bonne option :\n- "'+option1+'"\n- "'+option2+'"',  <br>
'"'+sentence+'" Dans la phrase précédente, "_" fait-il référence à "'+option1+'" ou "'+option2+'" ?',  <br>
'"'+sentence+'" À quoi le "_" dans la phrase ci-dessus fait-il référence ? "'+option1+'" ou "'+option2+'" ?',<br>  
'"'+sentence+'" Le "_" dans la phrase ci-dessous fait référence à "'+option1+'"\n- "'+option2+'" ?',  <br>
'Remplisser le "_" de la phrase suivante : "'+sentence+ '"\nChoix :\n- "'+option1+'"\n- "'+option2+'"\nRéponse :',  <br>
'Remplis le "_" de la phrase suivante : "'+sentence+ '"\nChoix :\n- "'+option1+'"\n- "'+option2+'"\nRéponse :',  <br>
'Remplissez le "_" de la phrase suivante : "'+sentence+ '"\nChoix :\n- "'+option1+'"\n- "'+option2+'"\nRéponse :',  <br>
'Dans la phrase ci-dessous, le "_" renvoie-t-il à "'+option1+'" ou "'+option2+'" ? : '+sentence,
</code>

| inputs    | targets |
| -------- | ------- |
| "La coupe n'entre pas dans la valise marron, car _ est trop grande." Remplacer le "_" dans la phrase ci-dessus par la bonne option : <br>- "La coupe" <br>- "la valise" | La coupe   |

## Datasets
### Muennighoff/xwinograd
 **Original**: https://huggingface.co/datasets/Muennighoff/xwinograd  
Note: only the French portion of this multilingual dataset is kept for our use.

<details>
<summary>Citation and License</summary>

#### Citation
```
@misc{muennighoff2022crosslingual,
      title={Crosslingual Generalization through Multitask Finetuning},  
      author={Niklas Muennighoff and Thomas Wang and Lintang Sutawika and Adam Roberts and Stella Biderman and Teven Le Scao and M Saiful Bari and Sheng Shen and Zheng-Xin Yong and Hailey Schoelkopf and Xiangru Tang and Dragomir Radev and Alham Fikri Aji and Khalid Almubarak and Samuel Albanie and Zaid Alyafeai and Albert Webson and Edward Raff and Colin Raffel},  
      year={2022},  
      eprint={2211.01786},  
      archivePrefix={arXiv},  
      primaryClass={cs.CL}}
```
#### License
cc-by-nc-4.0
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/xwinograd_fr_prompt_coreference

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/xwinograd_fr_prompt_coreference` dataset has the same license as the original dataset from which it is derived.
</details>

### demelin/wino_x
 **Original**: https://huggingface.co/datasets/demelin/wino_x 
Note: only the French portion of this multilingual dataset is kept for our use.
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>

#### Citation
```
@inproceedings{Emelin2021WinoXMW, title={Wino-X: Multilingual Winograd Schemas for Commonsense Reasoning and Coreference Resolution}, author={Denis Emelin and Rico Sennrich}, booktitle={EMNLP}, year={2021} }
```
#### License
MIT
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wino_x_fr_prompt_coreference

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/wino_x_fr_prompt_coreference` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Sentiment analysis</h1></summary>

The goal is to classify a text into one of two categories: positive or negative.
In our case, the target/output is "pos" (for positive) or "neg" (for negative).

## 28 prompts

<code>
'Commentaire : "'+review+'" Le commentaire est-il positif ou négatif ?',  <br>
"""Avis : " """+review+""" " L'avis est-il positif ou négatif ?""",  <br>
'Critique : "'+review+'" La critique est-elle positive ou négative ?',  <br>
"""Evaluation : " """+review+""" " L'évaluation est-elle positive ou négative ?""",  <br>
'Ce commentaire sur le produit est-il positif ou négatif ? \nCommentaire : "'+review+'"\nRéponse :',  <br>
'Cet avis sur le produit est-il positif ou négatif ? \nAvis : "'+review+'"\nRéponse :',  <br>
'Cette critique sur le produit est-elle positive ou négative ? \nCritique : "'+review+'"\nRéponse :',  <br>
'Cette évaluation sur le produit est-elle positive ou négative ? \nEvaluation : "'+review+'"\nRéponse :',  <br>
'Commentaire : "'+review+'"\n Ce commentaire sur le produit exprime-t-il un sentiment négatif ou positif ?',  <br>
'Avis : "'+review+'"\n Cet avis sur le produit exprime-t-il un sentiment négatif ou positif ?',  <br>
'Critique : "'+review+'"\n Cette critique sur le produit exprime-t-il un sentiment négatif ou positif ?',  <br>
'Evaluation : "'+review+'"\n Cette évaluation sur le produit exprime-t-il un sentiment négatif ou positif ?',  <br>
'Ce commentaire sur le produit a-t-il un ton négatif ou positif ? \n Commentaire : "'+review+'"\n Réponse :',   <br>
'Cet avis sur le produit a-t-il un ton négatif ou positif ? \n Avis : "'+review+'"\n Réponse :',   <br>
'Cette critique sur le produit a-t-il un ton négatif ou positif ? \n Evaluation : "'+review+'"\n Réponse :',   <br>
'Cette évaluation sur le produit a-t-il un ton négatif ou positif ? \n Avis : "'+review+'"\n Réponse :',   <br>
"""Voici un commentaire laissé par un client sur un produit. Diriez-vous qu'il est négatif ou positif ? \nCommentaire : """+review,  <br>
"""Voici un avis laissé par un client sur un produit. Diriez-vous qu'il est négatif ou positif ? \nAvis : """+review,  <br>
"""Voici une critique laissée par un client sur un produit. Diriez-vous qu'elle est négative ou positive ? \nCritique : """+review,  <br>
"""Voici une évaluation laissée par un client sur un produit. Diriez-vous qu'elle est négative ou positive ? \nEvaluation : """+review,  <br>
'Commentaire du produit : "'+review+'" Ce commentaire dépeint le produit sous un angle négatif ou positif ?',  <br>
'Avis du produit : "'+review+'" Cet avis dépeint le produit sous un angle négatif ou positif ?',  <br>
'Critique du produit : "'+review+'" Cette critique dépeint le produit sous un angle négatif ou positif ?', <br> 
'Evaluation du produit : "'+review+'" Cette évaluation dépeint le produit sous un angle négatif ou positif ?',  <br>
'Le commentaire suivant exprime quel sentiment ?\n Commentaire' +review, <br> 
"""L'avis suivant exprime quel sentiment ?\n Avis""" +review,  <br>
'La critique suivante exprime quel sentiment ?\n Critique' +review,  <br>
"""L'évaluation suivante exprime quel sentiment ?\n Evaluation""" +review
</code>


An example:
| inputs    | targets |
| -------- | ------- |
| Evaluation : " Alors franchement pour le moment c'est le meilleur films de Noël pour moi, et les acteurs sont plutôt bon, et l'histoire et vraiment cool, je le conseil vraiment il est cool. " L'évaluation est-elle positive ou négative ?|pos|

## Datasets
### Abirate/french_book_reviews
**Original**: https://huggingface.co/datasets/Abirate/french_book_reviews  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
   
#### Citation
```
@misc {abir_eltaief_2023,  
	author       = { {Abir ELTAIEF} },  
	title        = { french_book_reviews (Revision 534725e) },  
	year         = 2023,  
	url          = { https://huggingface.co/datasets/Abirate/french_book_reviews },  
	doi          = { 10.57967/hf/1052 },  
	publisher    = { Hugging Face }}
```
#### License
CC0: Public Domain
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_sentiment_analysis

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_sentiment_analysis` dataset has the same license as the original dataset from which it is derived.
</details>

### allocine
 **Original**: https://huggingface.co/datasets/allocine  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
> Théophile Blard, French sentiment analysis with BERT, (2020), GitHub repository, https://github.com/TheophileBlard/french-sentiment-analysis-with-bert
#### License
MIT
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/allocine_fr_prompt_sentiment_analysis

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/allocine_fr_prompt_sentiment_analysis` dataset has the same license as the original dataset from which it is derived.
</details>

### amazon_reviews_multi
**Original**: https://huggingface.co/datasets/amazon_reviews_multi  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@inproceedings{marc_reviews,  
    title={The Multilingual Amazon Reviews Corpus},  
    author={Keung, Phillip and Lu, Yichao and Szarvas, György and Smith, Noah A.},  
    booktitle={Proceedings of the 2020 Conference on Empirical Methods in Natural Language Processing},  
    year={2020}}
```
#### License
https://docs.opendata.aws/amazon-reviews-ml/license.txt
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_sentiment_analysis

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_sentiment_analysis` dataset has the same license as the original dataset from which it is derived.
</details>
</details>




<details>
<summary><h1>Question Answering</h1></summary>
 
In the (extractive) Question Answering task, the model answers a question based on an associated contextual text.
Note that here we handle cases where the answer is indeed in the text provided, but also the case where the answer may not be present in the text.

## 42 prompts

<code>
# SQUAD 1.0 format<br>  
'Question : "'+question+'"\nContexte : "'+context+'" Réponse :', <br> 
'La réponse à la question "'+question+'" se trouve dans "'+context+'" Pouvez-vous me la dire ?',  <br> 
'La réponse à la question "'+question+'" se trouve dans "'+context+'" Peux-tu me la dire ?',  <br> 
'Extraire la réponse à la question à partir du contexte suivant.\n Question : "'+question+'" Contexte : "'+context+'"',  <br> 
'Extrais la réponse à la question à partir du contexte suivant.\n Question : "'+question+'" Contexte : "'+context+'"',  <br> 
'Extrayez la réponse à la question à partir du contexte suivant.\n Question : "'+question+'" Contexte : "'+context+'"',  <br> 
'Étant donné le passage suivant : "'+context+'"\n Répondre à la question suivante sachant que la réponse est présente dans le texte.\n Question : "'+question+'"',  <br> 
'Étant donné le passage suivant : "'+context+'"\n Réponds à la question suivante sachant que la réponse est présente dans le texte.\n Question : "'+question+'"',  <br> 
'Étant donné le passage suivant : "'+context+'"\n Répondez à la question suivante sachant que la réponse est présente dans le texte.\n Question : "'+question+'"',  <br> 
"""La réponse à la question : " """+question+""" " se trouve dans le texte : " """+context+""" "\n Peux-tu l'indiquer ?""",  <br> 
"""La réponse à la question : " """+question+""" " se trouve dans le texte : " """+context+""" "\n Pouvez-vous l'indiquer ?""",  <br> 
"""La réponse à la question : " """+question+""" " se trouve dans le texte : " """+context+""" "\n Qu'elle est-elle ?""",  <br> 
# SQUAD 2.0 format <br>   
'"'+question+'"\n Répondre à la question ci-dessus en se basant sur le contexte suivant : "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".', <br>  
'"'+question+'"\n Réponds à la question ci-dessus en te basant sur le contexte suivant : "'+context+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'"'+question+'"\n Répondez à la question ci-dessus en vous basant sur le contexte suivant : "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Utiliser le texte suivant pour répondre à la question : '+question+ '\n\n "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Utilise le texte suivant pour répondre à la question : '+question+ '\n\n "'+context+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Utilisez le texte suivant pour répondre à la question : '+question+ '\n\n "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Lire le texte suivant et extraire la réponse à la question : "'+question+'"\n\n "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".', <br>  
'Lis le texte suivant et extrais la réponse à la question : "'+question+'"\n\n "'+context+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Lisez le texte suivant et extrayez la réponse à la question : "'+question+'"\n\n "'+context+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n\nSur la base du texte ci-dessus, répondre correctement à la question suivante : \n\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n\nSur la base du texte ci-dessus, réponds correctement à la question suivante : \n\n "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n\nSur la base du texte ci-dessus, répondez répondre correctement à la question suivante : \n\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".', <br>   
'Contexte : '+ context +'\n Compte tenu du texte ci-dessus, répondre correctement à la question suivante : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Contexte : '+ context +'\n Compte tenu du texte ci-dessus, réponds correctement à la question suivante : "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Contexte : '+ context +'\n Compte tenu du texte ci-dessus, répondez correctement à la question suivante : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n Extraire du passage la réponse à la question suivante : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n Extrais du passage la réponse à la question suivante : "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'"'+context+'"\n Extrayez du passage la réponse à la question suivante : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Compte tenu du passage suivant, répondre à la question qui suit : "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".', <br>   
'Compte tenu du passage suivant, réponds à la question qui suit : "'+context+'"\n "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Compte tenu du passage suivant, répondez à la question qui suit : "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Après avoir lu le paragraphe, répondre à la question suivante : "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Après avoir lu le paragraphe, réponds à la question suivante : "'+context+'"\n "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Après avoir lu le paragraphe, répondez à la question suivante : "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Se référer au passage ci-dessous et répondre à la question suivante:\n Passage : "'+context+'"Question : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Référe-toi au passage ci-dessous et réponds à la question suivante:\n Passage : "'+context+'"Question : "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Référez-vous au passage ci-dessous et répondez à la question suivante:\n Passage : "'+context+'"Question : "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Lire le passage suivant et répondez à la question qui suit : \n "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',  <br> 
'Lis le passage suivant et répondez à la question qui suit : \n "'+context+'"\n "'+question+'"\n Si tu ne trouves pas la réponse, répondre "sans réponse".',  <br> 
'Lisez le passage suivant et répondez à la question qui suit : \n "'+context+'"\n "'+question+'"\n Si vous ne trouvez pas la réponse, répondre "sans réponse".',
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Question : "Quand Beyonce a-t-elle commencé à devenir populaire ?" Contexte : "Beyoncé Giselle Knowles-Carter (/ biːˈjɒnseɪ / bee-YON-say) (née le 4 septembre 1981) est une chanteuse, compositrice, productrice de disques et actrice américaine. Née et élevée à Houston, au Texas, elle a joué dans divers chant et danse enfant, et est devenu célèbre à la fin des années 1990 en tant que chanteuse du groupe de filles R&B Destiny's Child. Géré par son père, Mathew Knowles, le groupe est devenu l'un des groupes de filles les plus vendus au monde de tous les temps. a vu la sortie du premier album de Beyoncé, Dangerously in Love (2003), qui l'a établie en tant qu'artiste solo dans le monde entier, a remporté cinq Grammy Awards et a présenté les singles numéro un du Billboard Hot 100 Crazy in Love et Baby Boy." Réponse :|à la fin des années 1990|

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
Dataset by pragnakalp (2022)
Hugging Face repository: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated
```
#### License
apache-2.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_qa

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_qa` dataset has the same license as the original dataset from which it is derived.  

</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.
 
<details>
<summary>Citation and License</summary>

#### Citation
```
@ARTICLE{2020arXiv200206071  
       author = {Martin, d'Hoffschmidt and Maxime, Vidal and Wacim, Belblidia and Tom, Brendlé},   
        title = "{FQuAD: French Question Answering Dataset}",  
      journal = {arXiv e-prints},  
     keywords = {Computer Science - Computation and Language},  
         year = "2020",  
        month = "Feb",  
          eid = {arXiv:2002.06071},  
        pages = {arXiv:2002.06071},  
archivePrefix = {arXiv},  
       eprint = {2002.06071},  
 primaryClass = {cs.CL}}
```
#### License
CC BY-NC-SA 3.0   
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_qa

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_qa` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@InProceedings{keraron-EtAl:2020:LREC,  
  author    = {Keraron, Rachel  and  Lancrenon, Guillaume  and  Bras, Mathilde  and  Allary, FrÃ©dÃ©ric  and  Moyse, Gilles  and  Scialom, Thomas  and  Soriano-Morales, Edmundo-Pavel  and  Staiano, Jacopo},  
  title     = {Project PIAF: Building a Native French Question-Answering Dataset},  
  booktitle      = {Proceedings of The 12th Language Resources and Evaluation Conference},  
  month          = {May},  
  year           = {2020},  
  address        = {Marseille, France},  
  publisher      = {European Language Resources Association},  
  pages     = {5483--5492},  
  url       = {https://www.aclweb.org/anthology/2020.lrec-1.673}
}
```

#### License
MIT
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_qa

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_qa` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
Dataset by lincoln (2022)
Hugging Face repository: https://huggingface.co/datasets/lincoln/newsquadfr
```
#### License
CC BY-NC-SA 4.0
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_qa

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_qa` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Context generation with answer and question</h1></summary>

Text generation task where we use the answer and the question in a QA dataset to generate a context.

## 24 prompts

<code>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", écrire un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", écris un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", écrivez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", rédiger un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", rédige un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", rédigez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", générer un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", génère un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", générez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", créer un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", crée un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'" à la question "'+question+'", créez un texte explicatif.\nTexte : ',  <br>
'Ecrire un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Ecris un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Ecrivez un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Rédiger un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Rédige un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Rédigez un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Générer un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Génère un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Générez un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Créer un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Crée un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : ',  <br>
'Créez un texte comme contexte de la réponse "'+ answer+'" à la question "'+question+'" \nTexte : '
</code>


An example:
| inputs    | targets |
| -------- | ------- |
| Étant donné la réponse "100 000" à la question "Combien de personnes travaillent au ministère des sports", écrire un texte explicatif. Texte : | Les dépenses des ménages représentent plus de 50 % de ces montants (14,2 milliards d'euros en 2003 et 12 milliards d'euros en 2019), contre 7,9 milliards d'euros pour les collectivités locales, 3,2 pour l'État, et 2,2 pour les entreprises. Parmi les dépenses sportives des ménages en 2003, 3,7 milliards sont consacrés aux vêtements de sport et chaussures, 2 aux biens durables, 2,7 aux autres biens et 5,8 aux services. Le Ministère de la Jeunesse et des Sports estime à 100 000 (58 % d'hommes pour 42 % de femmes) le nombre de salariés travaillant pour le secteur sportif en France pour quelque 20 000 employeurs.|

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_context_generation_with_answer_and_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_context_generation_with_answer_and_question` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_context_generation_with_answer_and_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_context_generation_with_answer_and_question` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf  
The dataset is in native French.

<details>
<summary>Citation and License</summary>

#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_context_generation_with_answer_and_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_context_generation_with_answer_and_question` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr   
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_context_generation_with_answer_and_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_context_generation_with_answer_and_question` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Question generation with answer and context</h1></summary>

Text generation task where we use the answer and the context in a QA dataset to generate a question.

## 21 prompts

<code>
'Déterminer la question qui aurait pu être posée pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Détermine la question que tu aurais pu poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Déterminez la question que vous auriez pu poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question aurait pu être posée pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :', <br> 
'Quelle question aurais-tu pu poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question auriez-vous pu poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question peut être posée pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question peux-tu poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question pouvez-vous poser pour obtenir la réponse suivante dans le contexte donné. \n Contexte : "'+context+'";\n Réponse : "'+answer+'";\n Question :',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Générer une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Génère une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Générez  une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouver une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouves une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouvez une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Créer une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Crée trouver une bonne question pour le texte suivant : "'+context+'"', <br>  
'Sachant la réponse suivante : "'+answer+'"\n Créez trouver une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecrire une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecris une bonne question pour le texte suivant : "'+context+'"',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecrivez une bonne question pour le texte suivant : "'+context+'"
</code>
  
An example:
| inputs    | targets |
| -------- | ------- |
| Déterminer la question qui aurait pu être posée pour obtenir la réponse suivante dans le contexte donné. Contexte : "Les dépenses des ménages représentent plus de 50 % de ces montants (14,2 milliards d'euros en 2003 et 12 milliards d'euros en 2019), contre 7,9 milliards d'euros pour les collectivités locales, 3,2 pour l'État, et 2,2 pour les entreprises. Parmi les dépenses sportives des ménages en 2003, 3,7 milliards sont consacrés aux vêtements de sport et chaussures, 2 aux biens durables, 2,7 aux autres biens et 5,8 aux services. Le Ministère de la Jeunesse et des Sports estime à 100 000 (58 % d'hommes pour 42 % de femmes) le nombre de salariés travaillant pour le secteur sportif en France pour quelque 20 000 employeurs."; Réponse : "100 000"; Question :| Combien de personnes travaillent au ministère des sports|

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_question_generation_with_answer_and_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_question_generation_with_answer_and_context` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_question_generation_with_answer_and_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_question_generation_with_answer_and_context` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_question_generation_with_answer_and_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_question_generation_with_answer_and_context` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_question_generation_with_answer_and_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_question_generation_with_answer_and_context` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Question generation with answer</h1></summary>

Text generation task where we use the answer in a QA dataset to generate a question.

## 22 prompts

<code>
'Quelle question donnerait la réponse suivante ? Réponse : "'+answer+'";\nQuestion :',  <br>
'Déterminer la question qui aurait pu être posée pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Détermine la question que tu aurais pu poser pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Déterminez la question que vous auriez pu poser pour obtenir la réponse suivante . \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question aurait pu être posée pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question aurais-tu pu poser pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question auriez-vous pu poser pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question aurait pu être posée pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question aurais-tu pu poser pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Quelle question auriez-vous pu poser pour obtenir la réponse suivante. \n Réponse : "'+answer+'";\n Question :',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Générer une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Génère une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Générez une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouver une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouves une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Trouvez une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Créer une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Crée trouver une bonne question : ', <br>  
'Sachant la réponse suivante : "'+answer+'"\n Créez trouver une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecrire une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecris une bonne question : ',  <br>
'Sachant la réponse suivante : "'+answer+'"\n Ecrivez une bonne question
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Quelle question donnerait la réponse suivante ? Réponse : "100 000"; Question : | Combien de personnes travaillent au ministère des sports|

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_question_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_question_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_question_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_question_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_question_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_question_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_question_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_question_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Question generation with context</h1></summary>

Text generation task where we use the context in a QA dataset to generate a question.

## 24 prompts

<code>
'"'+context+'"\n Générer une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Génère une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Générez une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Trouver une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Trouve une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Trouvez une question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Créer une bonne question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Crée trouver une bonne question à partir du texte ci-dessus : ', <br>  
'"'+context+'"\n Créez trouver une bonne question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Ecrire une bonne question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Ecris une bonne question à partir du texte ci-dessus : ',  <br>
'"'+context+'"\n Ecrivez une bonne question à partir du texte ci-dessus : ',  <br>
'Générer une bonne question pour le texte suivant : "'+context+'"',  <br>
'Génère une bonne question pour le texte suivant : "'+context+'"',  <br>
'Générez une bonne question pour le texte suivant : "'+context+'"',  <br>
'Trouver une bonne question pour le texte suivant : "'+context+'"',  <br>
'Trouve une bonne question pour le texte suivant : "'+context+'"',  <br>
'Trouvez trouver une bonne question pour le texte suivant : "'+context+'"', <br> 
'Créer une bonne question pour le texte suivant : "'+context+'"',  <br>
'Crée trouver une bonne question pour le texte suivant : "'+context+'"',<br>  
'Créez trouver une bonne question pour le texte suivant : "'+context+'"',  <br>
'Ecrire une bonne question pour le texte suivant : "'+context+'"',  <br>
'Ecris une bonne question pour le texte suivant : "'+context+'"',  <br>
'Ecrivez une bonne question pour le texte suivant : "'+context+'"'
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| "Les dépenses des ménages représentent plus de 50 % de ces montants (14,2 milliards d'euros en 2003 et 12 milliards d'euros en 2019), contre 7,9 milliards d'euros pour les collectivités locales, 3,2 pour l'État, et 2,2 pour les entreprises. Parmi les dépenses sportives des ménages en 2003, 3,7 milliards sont consacrés aux vêtements de sport et chaussures, 2 aux biens durables, 2,7 aux autres biens et 5,8 aux services. Le Ministère de la Jeunesse et des Sports estime à 100 000 (58 % d'hommes pour 42 % de femmes) le nombre de salariés travaillant pour le secteur sportif en France pour quelque 20 000 employeurs." Générer une question à partir du texte ci-dessus : | Combien de personnes travaillent au ministère des sports |

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_question_generation_with_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_question_generation_with_context` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_question_generation_with_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_question_generation_with_context` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf 
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_question_generation_with_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_question_generation_with_context` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>


**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_question_generation_with_context

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_question_generation_with_context` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Context generation with question</h1></summary>

Text generation task where we use the question in a QA dataset to generate a context.

## 24 prompts

<code>
'Étant donné la question "'+question+'", écrire un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", écris un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", écrivez un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", rédiger un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", rédige un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", rédigez un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", générer un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", génère un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", générez un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", créer un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", crée un texte explicatif.\nTexte : ',  <br>
'Étant donné la question "'+question+'", créez un texte explicatif.\nTexte : ',  <br>
'Ecrire un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Ecris un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Ecrivez un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Rédiger un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Rédige un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Rédigez un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Générer un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Génère un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Générez un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Créer un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Crée un texte comme contexte à la question "'+question+'" \nTexte : ',  <br>
'Créez un texte comme contexte à la question "'+question+'" \nTexte : '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Étant donné la question "Combien de personnes travaillent au ministère des sports", écrire un texte explicatif. Texte : | Les dépenses des ménages représentent plus de 50 % de ces montants (14,2 milliards d'euros en 2003 et 12 milliards d'euros en 2019), contre 7,9 milliards d'euros pour les collectivités locales, 3,2 pour l'État, et 2,2 pour les entreprises. Parmi les dépenses sportives des ménages en 2003, 3,7 milliards sont consacrés aux vêtements de sport et chaussures, 2 aux biens durables, 2,7 aux autres biens et 5,8 aux services. Le Ministère de la Jeunesse et des Sports estime à 100 000 (58 % d'hommes pour 42 % de femmes) le nombre de salariés travaillant pour le secteur sportif en France pour quelque 20 000 employeurs.|

## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_context_generation_with_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_context_generation_with_question` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_context_generation_with_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_context_generation_with_question` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_context_generation_with_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_context_generation_with_question` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_context_generation_with_question

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_context_generation_with_question` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Context generation with answer</h1></summary>

Text generation task where we use the answer in a QA dataset to generate a context.


## 24 prompts

<code>
'Étant donné la réponse "'+ answer+'", écrire un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", écris un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", écrivez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", rédiger un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", rédige un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", rédigez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", générer un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", génère un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", générez un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", créer un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", crée un texte explicatif.\nTexte : ',  <br>
'Étant donné la réponse "'+ answer+'", créez un texte explicatif.\nTexte : ',  <br>
'Ecrire un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Ecris un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Ecrivez un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Rédiger un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Rédige un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Rédigez un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Générer un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Génère un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Générez un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Créer un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Crée un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  <br>
'Créez un texte comme contexte de la réponse "'+ answer+'" \nTexte : ',  
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Étant donné la réponse "100 000", écrire un texte explicatif. Texte : | Les dépenses des ménages représentent plus de 50 % de ces montants (14,2 milliards d'euros en 2003 et 12 milliards d'euros en 2019), contre 7,9 milliards d'euros pour les collectivités locales, 3,2 pour l'État, et 2,2 pour les entreprises. Parmi les dépenses sportives des ménages en 2003, 3,7 milliards sont consacrés aux vêtements de sport et chaussures, 2 aux biens durables, 2,7 aux autres biens et 5,8 aux services. Le Ministère de la Jeunesse et des Sports estime à 100 000 (58 % d'hommes pour 42 % de femmes) le nombre de salariés travaillant pour le secteur sportif en France pour quelque 20 000 employeurs.| 


## Datasets
### pragnakalp/squad_v2_french_translated
**Original**: https://huggingface.co/datasets/pragnakalp/squad_v2_french_translated  
The French split was obtained via an automatic translation of the English split.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/squad_v2_french_translated_fr_prompt_context_generation_with_answer

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `squad_v2_french_translated_fr_prompt_context_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### fquad
**Original**: https://huggingface.co/datasets/fquad  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_context_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `fquad_fr_prompt_context_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### etalab-ia/piaf
**Original**: https://huggingface.co/datasets/etalab-ia/piaf
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/piaf_fr_prompt_context_generation_with_answer

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `piaf_fr_prompt_context_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>

### lincoln/newsquadfr
**Original**: https://huggingface.co/datasets/lincoln/newsquadfr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/newsquadfr_fr_prompt_context_generation_with_answer

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `newsquadfr_fr_prompt_context_generation_with_answer` dataset has the same license as the original dataset from which it is derived.
</details>
</details>

<details>
<summary><h1>Summarization</h1></summary>

Summarization is the task of producing a shorter version of a document while preserving its important information.
## 28 prompts

<code>
'Résumer le texte suivant : "'+document+'"',  <br>
'Résume le texte suivant : "'+document+'"',  <br>
'Résumez le texte suivant : "'+document+'"',  <br>
'Résumer le texte suivant en quelques mots : "'+document+'"',  <br>
'Résume le texte suivant en quelques mots : "'+document+'"',  <br>
'Résumez le texte suivant en quelques mots : "'+document+'"',  <br>
"Condenser le texte à l'essentiel :" +document,  <br>
"Condense le texte à l'essentiel :" +document,  <br>
"Condensez le texte à l'essentiel :" +document,  <br>
'"'+document+' Rédiger un résumé du texte ci-dessus :',  <br>  
'"'+document+' Rédige un résumé du texte ci-dessus :',  <br>
'"'+document+' Rédigez un résumé du texte ci-dessus :',  <br>
'Premièrement, lire le texte ci-dessous. \n\n "'+document+'"\n\n Maintenant, rédiger un court résumé.', <br> 
'Premièrement, lis le texte ci-dessous. \n\n "'+document+'"\n\n Maintenant, rédige un court résumé.',   <br>
'Premièrement, lisez le texte ci-dessous. \n\n "'+document+'"\n\n Maintenant, rédigez un court résumé.',  <br>
'Article : "'+document+'"/n Résumé : ',  <br>
'"'+document+' Comment reformuler cela en quelques mots ?', <br> 
'"'+document+' Comment peux-tu reformuler cela en quelques mots ?',  <br>
'"'+document+' Comment pouvez-vous reformuler cela en quelques mots ?',  <br>
'Résumer ce document : "'+document+'" Résumé :',  <br>
'Résume ce document : "'+document+'" Résumé :',  <br>
'Résumez ce document : "'+document+'" Résumé :',  <br>
'"'+document+' Compte tenu du document ci-dessus, écrire une phrase pour le résumer :',  <br>
'"'+document+' Compte tenu du document ci-dessus, écris une phrase pour le résumer :',    <br>
'"'+document+' Compte tenu du document ci-dessus, écrivez une phrase pour le résumer :',    <br>
'"'+document+' Rédiger un résumé du texte ci-dessus : ',  <br>
'"'+document+' Rédige un résumé du texte ci-dessus : ',  <br>
'"'+document+' Rédigez un résumé du texte ci-dessus : '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Après une septième édition impressionnante, Danse avec les stars a confirmé son statut de programme incontournable dans le paysage audiovisuel français actuel. Avec des chorégraphies millimétrées, une production classieuse, des candidats survoltés et un jury de professionnels passionné, TF1 offre chaque semaine aux fidèles de l'émission une représentation exceptionnelle. Mais si la prochaine année du concours était celle du changement ? En effet, il se pourrait bien qu'un pilier du show ne rempile pas pour la saison 8...Un membre incontournableEt ce n'est autre que l'une des juges qui vient d'émettre des réserves pour noter les futures célébrités qui fouleront le dance-floor de DALS ! Marie-Claude Pietragalla a en effet révélé que son retour était probablement compromis, ce qui ne manque pas de décevoir ses fans. Bien qu'elle ne soit pas un élément historique de cette immense locomotive, elle répond néanmoins présente à l'appel depuis 2012, gratifiant les participants de ses conseils pointus et ses avis sensibles. Mais hélas, cette fois-ci, la danseuse contemporaine pourrait ne pas être en mesure de se libérer...Un planning trop chargéInterviewée par le journal Var Matin, dans le cadre de la promotion de son spectacle "Je t'ai rencontré par hasard" et pour évoquer ses ambitions, Pietra pour les intimes a expliqué avec sincérité : "Ecoutez, là je ne sais pas si je vais continuer parce que j'ai beaucoup de projets pour l'année prochaine." Ainsi, du fait d'un calendrier déjà très chargé, elle ne pourrait donc pas effectuer son come-back au côté de ses pétillants acolytes Fauve Hautot, Chris Marques et Jean-Marc Généreux... s'ils resignent. Seriez-vous triste de ce départ ou pensez-vous, au contraire, qu'un changement du jury (à l'instar de The Voice) permettrait à Danse avec les stars de se renouveler ? Comment reformuler cela en quelques mots ? | Alors que la saison 7 de Danse avec les stars vient à peine de s'achever par la victoire de Laurent Maistret, la prochaine édition du concours est déjà dans les tuyaux chez TF1. Cependant, un membre du jury exprime déjà ses doutes quant à son retour dans l'émission. |
	

## Datasets
### orange_sum  
Note: we use the split `abstract`.    
**Original**: https://huggingface.co/datasets/orange_sum  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@article{eddine2020barthez,  
  title={BARThez: a Skilled Pretrained French Sequence-to-Sequence Model},  
  author={Eddine, Moussa Kamal and Tixier, Antoine J-P and Vazirgiannis, Michalis},  
  journal={arXiv preprint arXiv:2010.12321},  
  year={2020}}
```

#### License
CC-BY-SA-4.0
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/orange_sum_fr_prompt_summarization

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `orange_sum_fr_prompt_summarization` dataset has the same license as the original dataset from which it is derived.
</details>
</details>

<details>
<summary><h1>Text generation from an article</h1></summary> 

The task consists in using a text base to generate a suite to this text.
## 24 prompts

<code>
'"'+document+'"\n Continuer le texte sur 1000 caractères maximum :', <br> 
'"'+document+'"\n Continue le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Continuez le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Poursuivre le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Poursuis le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Poursuivez le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Prolonger le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Prolonge le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Prolongez le texte sur 1000 caractères maximum :',  <br> 
'"'+document+'"\n Rédiger la suite du texte : ',  <br> 
'"'+document+'"\n Rédige la suite du texte : ',  <br> 
'"'+document+'"\n Rédigez la suite du texte : ',  <br> 
'"'+document+'"\n Imaginer la suite du texte : ',  <br> 
'"'+document+'"\n Imagine la suite du texte : ',  <br> 
'"'+document+'"\n Imaginez la suite du texte : ',  <br> 
'"'+document+'"\n Ecrire la suite du texte : ',  <br> 
'"'+document+'"\n Ecris la suite du texte : ',  <br> 
'"'+document+'"\n Ecriver la suite du texte : ',  <br> 
'"'+document+'"\n Développer la suite du texte : ',  <br> 
'"'+document+'"\n Développe la suite du texte : ',  <br> 
'"'+document+'"\n Développez la suite du texte : ',  <br> 
'"'+document+'"\nGénérer la suite du texte : ',  <br> 
'"'+document+'"\nGénère la suite du texte : ',  <br> 
'"'+document+'"\n Générez la suite du texte : ',  
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| "Après une septième édition impressionnante, Danse avec les stars a confirmé son statut de programme incontournable dans le paysage audiovisuel français actuel. Avec des chorégraphies millimétrées, une production classieuse, des candidats survoltés et un jury de professionnels passionné, TF1 offre chaque semaine aux fidèles de l'émission une représentation exceptionnelle. Mais si la prochaine année du concours était celle du changement ? En effet, il se pourrait bien qu'un pilier du show ne rempile pas pour la saison 8...Un membre incontournableEt ce n'est autre que l'une des juges qui vient d'émettre des réserves pour noter les futures célébrités qui fouleront le dance-floor de DALS ! Marie-Claude Pietragalla a en effet révélé que son retour était probablement compromis, ce qui ne manque pas de décevoir ses fans. Bien qu'elle ne soit pas un élément historique de cette immense locomotive, elle répond néanmoins présente à l'appel depuis 2012, gratifiant les participants de ses conseils p" Continuer le texte sur 1000 caractères maximum : | ointus et ses avis sensibles. Mais hélas, cette fois-ci, la danseuse contemporaine pourrait ne pas être en mesure de se libérer...Un planning trop chargéInterviewée par le journal Var Matin, dans le cadre de la promotion de son spectacle "Je t'ai rencontré par hasard" et pour évoquer ses ambitions, Pietra pour les intimes a expliqué avec sincérité : "Ecoutez, là je ne sais pas si je vais continuer parce que j'ai beaucoup de projets pour l'année prochaine." Ainsi, du fait d'un calendrier déjà très chargé, elle ne pourrait donc pas effectuer son come-back au côté de ses pétillants acolytes Fauve Hautot, Chris Marques et Jean-Marc Généreux... s'ils resignent. Seriez-vous triste de ce départ ou pensez-vous, au contraire, qu'un changement du jury (à l'instar de The Voice) permettrait à Danse avec les stars de se renouveler ? |

## Datasets
### orange_sum 
Note: we use the split `abstract`.  
**Original**: https://huggingface.co/datasets/orange_sum   
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
  #### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/orange_sum_fr_prompt_text_generation_from_an_article

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `orange_sum_fr_prompt_text_generation_from_an_article` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Title generation from an article</h1></summary>

The aim is to generate a title for a given text.
## 19 prompts

<code>
'"'+document+'"\n Générer un titre pour cet article :',  <br> 
'"'+document+'"\n Génère un titre pour cet article :',    <br> 
'"'+document+'"\n Générez un titre pour cet article :',    <br> 
'"'+document+'"\n Rédiger un titre pour cet article :',    <br> 
'"'+document+'"\n Rédige un titre pour cet article :',    <br> 
'"'+document+'"\n Rédigez un titre pour cet article :',    <br> 
'"'+document+'"\n Ecrire un titre pour cet article :',    <br> 
'"'+document+'"\n Ecris un titre pour cet article :',    <br> 
'"'+document+'"\n Ecrivez un titre pour cet article :',    <br> 
"Générer un titre pour l'article suivant : "+document,  <br> 
"Génère un titre pour l'article suivant : "+document,  <br> 
"Générez un titre pour l'article suivant : "+document,  <br> 
"Rédiger un titre pour l'article suivant : "+document,  <br> 
"Rédige un titre pour l'article suivant : "+document,  <br> 
"Rédigez un titre pour l'article suivant : "+document,  <br> 
"Ecrire un titre pour l'article suivant : "+document,  <br> 
"Ecris un titre pour l'article suivant : "+document,  <br> 
"Ecrivez un titre pour l'article suivant : "+document,  
'"'+document+'"\n Titre :\n '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| "Samedi soir sur TF1 débutait la saison 6 de The Voice. Et dès le premier prime un candidat est sorti du lot : Vincent, 20 ans, presque aveugle et un talent fou au piano et au chant. Le jeune homme a rendu dingue le jury et le public avec son interprétation du tube d'Eminem, "Lose Yourself". Matt Pokora, Mika, Florent Pagny et Zazie, les quatre coachs conquis par sa prestation, l'ont rejoint sur scène. Vincent Vinel fera finalement partie de l'équipe de Mika. Celui-ci s'en est félicité : "C'était une belle expérience et un beau moment. Je suis très honoré de t'avoir dans mon équipe", a ainsi indiqué le chanteur. " Rédigez un titre pour cet article :| The Voice : un candidat malvoyant enflamme le jury |

## Datasets
### orange_sum 
Note: we use the split `title`.  
**Original**: https://huggingface.co/datasets/orange_sum  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/orange_sum_fr_prompt_title_generation_from_an_article

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `orange_sum_fr_prompt_title_generation_from_an_article` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Fill mask</h1></summary>

Masked language modeling is the task of masking some of the words in a sentence and predicting which words should replace those masks.
In our case, for a given text, we have hidden one word per sentence of the text.
## 24 prompts


'Remplacer le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,<br>
'Remplace le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text, <br>
'Remplacez le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Remplacer le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Remplace le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Remplacez le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Substituer le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,<br>
'Substitue le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Substituez le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Substituer le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Substitue le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Substituez le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Changer le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Change le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Changez le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Changer le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Change le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Changez le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Transformer le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Transforme le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Transformez le \<mask\> dans le texte suivant par le mot le plus vraisemblable : '+text,  <br>
'Transformer le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Transforme le \<mask\> dans le texte suivant par le mot le plus probable : '+text,  <br>
'Transformez le \<mask\> dans le texte suivant par le mot le plus probable : '+text,

  
An example:
| inputs    | targets |
| -------- | ------- |
| Remplace le \<mask\> dans le texte suivant par le mot le plus probable : Le préjudice \<mask\> estimé à 2 millions d'euros. | Le préjudice est estimé à 2 millions d'euros. |

## Datasets
### orange_sum 
Note: we use the split `abstract`.  
**Original**: https://huggingface.co/datasets/orange_sum  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
  #### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/orange_sum_fr_prompt_fill_mask

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `orange_sum_fr_prompt_fill_mask` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Binary text generation from a title of a review</h1></summary>

The aim is to generate a text positive ou negative depending on the prompt selected by the user.

## 36 prompts

<code>
# negative<br>
'Rédiger un commentaire négatif dont le titre est : "'+title+'"".',  <br>
'Rédige un commentaire négatif dont le titre est : "'+title+'"".',  <br>
'Rédigez un commentaire négatif dont le titre est : "'+title+'"".',  <br>
'Rédiger un avis négatif dont le titre est : "'+title+'"".',<br>
'Rédige un avis négatif dont le titre est : "'+title+'"".',<br>
'Rédigez un avis négatif dont le titre est : "'+title+'"".',<br>
'Rédiger une critique négative dont le titre est : "'+title+'"".',<br>
'Rédige une critique négative dont le titre est : "'+title+'"".',<br>
'Rédigez une critique négative dont le titre est : "'+title+'"".',<br>
'Rédiger une évaluation négative dont le titre est : "'+title+'"".',<br>
'Rédige une évaluation négative dont le titre est : "'+title+'"".',<br>
'Rédigez une évaluation négative dont le titre est : "'+title+'"".',<br>
"""Générer un commentaire négatif d'un produit imaginaire dont le titre est :  " """+title+""" "\nLe commentaire : """,<br>
"""Génère un commentaire négatif d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générez un commentaire négatif d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générer un avis négatif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Génère un avis négatif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générez un avis négatif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générer une critique négative d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Génère une critique négative d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générez une critique négative d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générer une évaluation négative d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Génère une évaluation négative d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Générez une évaluation négative d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
'Titre : "'+title +'"\n Ecrire un commentaire négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris un commentaire négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez un commentaire négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire un avis négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris un avis négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez un avis négatif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire une critique négative de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris une critique négative de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez une critique négative de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire une évaluation négative de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris une évaluation négative de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez une évaluation négative de 1 à 5 phrases sur le titre précédent : ',<br>
# positive<br>
'Rédiger un commentaire positif dont le titre est : '+title+'.',<br>
'Rédige un commentaire positif dont le titre est : '+title+'.',<br>
'Rédigez un commentaire positif dont le titre est : '+title+'.',<br>
'Rédiger un avis positif dont le titre est : '+title+'.',<br>
'Rédige un avis positif dont le titre est : '+title+'.',<br>
'Rédigez un avis positif dont le titre est : '+title+'.',<br>
'Rédiger une critique positive dont le titre est : '+title+'.',<br>
'Rédige une critique positive dont le titre est : '+title+'.',<br>
'Rédigez une critique positive dont le titre est : '+title+'.',<br>
'Rédiger une évaluation positive dont le titre est : '+title+'.',<br>
'Rédige une évaluation positive dont le titre est : '+title+'.',<br>
'Rédigez une évaluation positive dont le titre est : '+title+'.',<br>
"""Générer un commentaire positif d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Génère un commentaire positif d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générez un commentaire positif d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générer un avis positif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Génère un avis positif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générez un avis positif d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générer une critique positive d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Génère une critique positive d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générez une critique positive d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générer une évaluation positive d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Génère une évaluation positive d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Générez une évaluation positive d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
'Titre : "'+title +'"\n Ecrire un commentaire positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris un commentaire positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez un commentaire positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire un avis positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris un avis positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez un avis positif de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire une critique positive de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris une critique positive de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez une critique positive de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrire une évaluation positive de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecris une évaluation positive de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\n Ecrivez une évaluation positive de 1 à 5 phrases sur le titre précédent : ',
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Rédiger un commentaire négatif dont le titre est : "A éviter!"".| Cet engin ne sert à rien les sons sont pourris les songs sont simplistes vous n'apprendrez jamais à jouer de la batterie avec une bouze pareille. En fait c'est juste un jouet destiné aux enfants et rien d'autre. Si vous voulez vraiment quelque chose de bien et d'utile passez votre chemin et gardez votre fric moi j'ai voulu essayer et j'ai été très mais alors très déçu. Résultat direction poubelle.|

## Datasets
### Abirate/french_book_reviews
**Original**: https://huggingface.co/datasets/Abirate/french_book_reviews  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
  #### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_binary_text_generation_from_title_of_a_review

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_binary_text_generation_from_title_of_a_review` dataset has the same license as the original dataset from which it is derived.
</details>

### amazon_reviews_multi
**Original**: https://huggingface.co/datasets/amazon_reviews_multi  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_binary_text_generation_from_title_of_a_review

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_binary_text_generation_from_title_of_a_review` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Text generation from a title of a review type</h1></summary>
 
Review generation from a title.

## 36 prompts

<code>
'Rédiger un commentaire dont le titre est : "'+title+'"',<br>
'Rédige un commentaire dont le titre est : "'+title+'"',<br>
'Rédigez un commentaire dont le titre est : "'+title+'"',<br>
'Rédiger un avis dont le titre est : "'+title+'"',<br>
'Rédige un avis dont le titre est : "'+title+'"',<br>
'Rédigez un avis dont le titre est : "'+title+'"',<br>
'Rédiger une critique dont le titre est : "'+title+'"',<br>
'Rédige une critique dont le titre est : "'+title+'"',<br>
'Rédigez une critique dont le titre est : "'+title+'"',<br>
'Rédiger une évaluation dont le titre est : "'+title+'"',<br>
'Rédige une évaluation dont le titre est : "'+title+'"',<br>
'Rédigez une évaluation dont le titre est : "'+title+'"',<br>
"""Générer un commentaire d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Génère un commentaire d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générez un commentaire d'un produit imaginaire dont le titre est : " """+title+""" "\nLe commentaire : """,<br>
"""Générer un avis d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Génére un avis d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générez un avis d'un produit imaginaire dont le titre est : " """+title+""" "\nL'avis : """,<br>
"""Générer une critique d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Génère une critique d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générez une critique d'un produit imaginaire dont le titre est : " """+title+""" "\nLa critique : """,<br>
"""Générer une évaluation d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Génère une évaluation d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
"""Générez une évaluation d'un produit imaginaire dont le titre est : " """+title+""" "\nL'évaluation : """,<br>
'Titre : "'+title +'"\nEcrire un commentaire de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcris un commentaire de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrivez un commentaire de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrire un avis de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcris un avis de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrivez un avis de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrire une critique de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcris une critique de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrivez une critique de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrire une évaluation de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcris une évaluation de 1 à 5 phrases sur le titre précédent : ',<br>
'Titre : "'+title +'"\nEcrivez une évaluation de 1 à 5 phrases sur le titre précédent : ',
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Rédiger un commentaire dont le titre est : "Brumisateur à pompe" | A déconseiller - Article n'a fonctionné qu'une fois - Je ne recommande pas du tout ce produit - Je l'ai jeté ...|

## Datasets
### amazon_reviews_multi
**Original**: https://huggingface.co/datasets/amazon_reviews_multi  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_text_generation_from_title_of_a_review

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_text_generation_from_title_of_a_review` dataset has the same license as the original dataset from which it is derived.
</details>
</details>




<details>
<summary><h1>Text generation from a title of an article</h1></summary>
  
Article generation from a title.
## 27 prompts

<code>
'Rédiger un texte dont le titre est : "'+title+'".', <br>
'Rédige un texte dont le titre est : "'+title+'".',<br>
'Rédigez un texte dont le titre est : "'+title+'".',<br>
'Rédiger une article dont le titre est : "'+title+'".',<br>
'Rédige un article dont le titre est : "'+title+'".',<br>
'Rédigez un article dont le titre est : "'+title+'".',<br>
'Rédiger un document dont le titre est : "'+title+'".',<br>
'Rédige un document dont le titre est : "'+title+'".',<br>
'Rédigez un document dont le titre est : "'+title+'".',<br>
‘Génèrer un texte dont le titre est : "'+title+'".\nTexte : ',<br>
'Génère un texte dont le titre est : "'+title+'".\nTexte : ',<br>
‘Génèrez un texte dont le titre est : "'+title+'".\nTexte : ',<br>
‘Génèrer un article dont le titre est : "'+title+'".\nArticle : ',<br>
‘Génère un article dont le titre est : "'+title+'".\nArticle : ',<br>
‘Génèrez un article dont le titre est : "'+title+'".\nArticle : ',<br>
‘Génèrer un document dont le titre est : "'+title+'".\nDocument : ',<br>
'Génère un document dont le titre est : "'+title+'".\nDocument : ',<br>
‘Génèrez un document dont le titre est : "'+title+'".\nDocument : ',<br>
'"'+title +'"\n Ecrire un texte de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecris un texte de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecrivez un texte de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecrire un article de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecris un article de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecrivez un article de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecrire un document de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecris un document de 1 à 5 phrases sur le titre précédent : ',<br>
'"'+title +'"\n Ecrivez un document de 1 à 5 phrases sur le titre précédent : '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Rédiger un texte dont le titre est : "The Voice : un candidat malvoyant enflamme le jury". | Samedi soir sur TF1 débutait la saison 6 de The Voice. Et dès le premier prime un candidat est sorti du lot : Vincent, 20 ans, presque aveugle et un talent fou au piano et au chant. Le jeune homme a rendu dingue le jury et le public avec son interprétation du tube d'Eminem, "Lose Yourself". Matt Pokora, Mika, Florent Pagny et Zazie, les quatre coachs conquis par sa prestation, l'ont rejoint sur scène. Vincent Vinel fera finalement partie de l'équipe de Mika. Celui-ci s'en est félicité : "C'était une belle expérience et un beau moment. Je suis très honoré de t'avoir dans mon équipe", a ainsi indiqué le chanteur. |

## Datasets
## Datasets
### orange_sum 
Note: we use the split `abstract`.  
**Original**: https://huggingface.co/datasets/orange_sum  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/orange_sum_fr_prompt_text_generation_from_title

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `orange_sum_fr_prompt_text_generation_from_title_of_an_article` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Title generation from a review</h1></summary>

The aim is to generate a title for a given text which is a review.

## 18 prompts

<code>
review+'\n Générer un titre pour cet avis : ', <br> 
review+'\n Génère un titre pour cet avis : ',  <br> 
review+'\n Générez un titre pour cet avis : ', <br> 
review+'\n Rédiger un titre pour cet avis : ',  <br> 
review+'\n Rédige un titre pour cet avis : ',  <br> 
review+'\n Rédigez un titre pour cet avis : ',  <br> 
review+'\n Ecrire un titre pour cet avis : ',  <br> 
review+'\n Ecris un titre pour cet avis : ',  <br> 
review+'\n Ecrivez un titre pour cet avis : ',  <br> 
"""Générer un titre pour l'avis suivant : """+review,<br> 
"""Génère un titre pour l'avis suivant : """+review,<br> 
"""Générez un titre pour l'avis suivant : """+review,<br> 
"""Rédiger un titre pour l'avis suivant : """+review,<br> 
"""Rédige un titre pour l'avis suivant : """+review,<br> 
"""Rédigez un titre pour l'avis suivant : """+review,<br> 
"""Ecrire un titre pour l'avis suivant : """+review,<br> 
"""Ecris un titre pour l'avis suivant : """+review,<br> 
"""Ecrivez un titre pour l'avis suivant : """+review,
review+'\n Titre :\n '
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Qualité très mauvaise. Après quelques semaines d'utilisation il était déjà cassé (sans l'avoir fait tomber) et il ne protège absolument pas le téléphone. Générez un titre pour cet avis : |Cassé après quelques semaines|

### amazon_reviews_multi
 **Original**: https://huggingface.co/datasets/amazon_reviews_multi  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_title_generation_from_a_review

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_title_generation_from_a_review` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Classes classfication</h1></summary>

Task of assigning a label/class to a given text.
## 21 prompts

<code>
'Le texte suivant parle-t-il de "'+classes+'" ?\n Texte : '+text,<br>
'Le texte suivant concerne-t-il "'+classes+'" ?\n Texte : '+text,<br>
'Le texte suivant évoque-t-il "'+classes+'" ?\n Texte : '+text,<br>
text+'\n Étant donné la liste de catégories suivante : "'+classes+'" à quelle catégorie appartient le texte ?',<br>
text+'\n Étant donné la liste de classes suivante : "'+classes+'" à quelle classe appartient le texte ?',<br>
'Étant donné une liste de catégories : "'+classes+'" à quelle catégorie appartient le texte suivant ?\n Texte : '+text,<br>
'Étant donné une liste de classes : "'+classes+'" à quelle classe appartient le texte suivant ?\n Texte : '+text,<br>
'Étant donné un choix de catégories : "'+classes+'", le texte fait référence à laquelle ?\n Texte : '+text,<br>
'Étant donné un choix de classe : "'+classes+'", le texte fait référence à laquelle ?\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Le texte suivant parle-t-il de "appareils_de_soins_personnels, pc, beauté, pelouse_et_jardin, livres_numériques, sports, instruments, montre, autre, bijou, automobile, vêtement, jeux_vidéos, jeux, bagages, produits_animaux, électroniques, produit_bureau, pharmacie, appareil_photo, maison, meubles, livre, sans_fil, épicerie, fournitures_industrielles, cuisine, produit_bébé, chaussures, amélioration_de_la_maison" ? Texte : A éviter! Cet engin ne sert à rien les sons sont pourris les songs sont simplistes vous n'apprendrez jamais à jouer de la batterie avec une bouze pareille. En fait c'est juste un jouet destiné aux enfants et rien d'autre. Si vous voulez vraiment quelque chose de bien et d'utile passez votre chemin et gardez votre fric moi j'ai voulu essayer et j'ai été très mais alors très déçu. Résultat direction poubelle.|instruments|

## Datasets
### amazon_reviews_multi
 **Original**: https://huggingface.co/datasets/amazon_reviews_multi  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_classes_classification

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_classes_classification` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Stars classfication</h1></summary>

Task consisting in assigning a score between 1 and 5 to a review text.
## 22 prompts

<code>
"""Donner un nombre d'étoiles à l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donne un nombre d'étoiles à l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donnez un nombre d'étoiles à l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donner un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donne un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donnez un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donner un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donne un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Donnez un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Noter avec un nombre d'étoiles l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Note avec un nombre d'étoiles l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Notez avec un nombre d'étoiles l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Noter avec un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Note avec un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Notez avec un nombre d'étoiles le commentaire ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Noter avec un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Note avec un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
"""Notez avec un nombre d'étoiles la critique ci-dessous (1 étant le plus bas et 5 le plus haut) : """+review,<br>
review+'Pour ce texte, je donne la note de ',<br>
'Texte : '+review+'\n Étoiles :',<br>
'Texte : '+review+'\n Note (entre 1 et 5) :',<br>
'Commentaire : '+review+'\n Sur une échelle de 1 à 5, je donnerais une note de :'
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Donner un nombre d'étoiles à l'avis ci-dessous (1 étant le plus bas et 5 le plus haut) : A déconseiller - Article n'a fonctionné qu'une fois - Je ne recommande pas du tout ce produit - Je l'ai jeté ...| 1 |

## Datasets
### Abirate/french_book_reviews
**Original**: https://huggingface.co/datasets/Abirate/french_book_reviews  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_stars_classification

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/french_book_reviews_fr_prompt_stars_classification` dataset has the same license as the original dataset from which it is derived.
</details>

### amazon_reviews_multi
**Original**: https://huggingface.co/datasets/amazon_reviews_multi  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
Identical to the first citation of this dataset earlier in the card.
#### License
Identical to the first citation of this dataset earlier in the card.
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_stars_classification

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_reviews_multi_fr_prompt_stars_classification` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Intent classfication</h1></summary>

Task consisting in assigning an intent to a text.

## 30 prompts

<code>
text+'\n Étant donné la liste de catégories suivante : "'+classes+'" à quelle catégorie appartient le texte ?',<br>
text+'\n Étant donné la liste de classes suivante : "'+classes+'" à quelle classe appartient le texte ?',<br>
'Étant donné une liste de catégories : "'+classes+'" à quelle catégorie appartient le texte suivant ?\n Texte : '+text,<br>
'Étant donné une liste de classes : "'+classes+'" à quelle classe appartient le texte suivant ?\n Texte : '+text,<br>
'Étant donné un choix de catégories : "'+classes+'", le texte fait référence à laquelle ?\n Texte : '+text,<br>
'Étant donné un choix de classe : "'+classes+'", le texte fait référence à laquelle ?\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une catégorie pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une classe pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une catégorie pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une classe pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Parmi la liste de catégories suivantes : "'+classes+'",\n indiquer celle présente dans le texte : '+text,<br>
'Parmi la liste de classes suivantes : "'+classes+'",\n indiquer celle présente dans le texte : '+text,<br>
"""Parmi la liste d'intentions suivantes :  " """+classes+""" ",\n indiquer celle présente dans le texte : """+text,<br>
text+"""\n Étant donné la liste d'intentions suivante : " """+classes+""" ", à quelle intention appartient le texte ?""",<br>
"""Étant donné une liste d'intentions : " """+classes+""" ", à quelle intention appartient le texte suivant ?\n Texte : """+text,<br>
"""Étant donné un choix d'intentions : " """+classes+""" ", le texte fait référence à laquelle ?""",<br>
'Choisir une intention pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une intention pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Choisir une intention pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une intention pour le texte suivant. Les options sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une intention pour le texte suivant. Les possibilités sont les suivantes : "'+classes+'"\n Texte : '+text,<br>
'Sélectionner une intention pour le texte suivant. Les choix sont les suivants : "'+classes+'"\n Texte : '+text
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| réveille-moi à neuf heures du matin le vendredi<br>Étant donné la liste de catégories suivante : "audio_volume_other, play_music, iot_hue_lighton, general_greet, calendar_set, audio_volume_down, social_query, audio_volume_mute, iot_wemo_on, iot_hue_lightup, audio_volume_up, iot_coffee, takeaway_query, qa_maths, play_game, cooking_query, iot_hue_lightdim, iot_wemo_off, music_settings, weather_query, news_query, alarm_remove, social_post, recommendation_events, transport_taxi, takeaway_order, music_query, calendar_query, lists_query, qa_currency, recommendation_movies, general_joke, recommendation_locations, email_querycontact, lists_remove, play_audiobook, email_addcontact, lists_createoradd, play_radio, qa_stock, alarm_query, email_sendemail, general_quirky, music_likeness, cooking_recipe, email_query, datetime_query, transport_traffic, play_podcasts, iot_hue_lightchange, calendar_remove, transport_query, transport_ticket, qa_factoid, iot_cleaning, alarm_set, datetime_convert, iot_hue_lightoff, qa_definition, music_dislikeness" à quelle catégorie appartient le texte ?|alarm_set|

## Datasets
### SetFit/amazon_massive_intent_fr-FR
**Original**: https://huggingface.co/datasets/SetFit/amazon_massive_intent_fr-FR

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@misc{fitzgerald2022massive,  
      title={MASSIVE: A 1M-Example Multilingual Natural Language Understanding Dataset with 51 Typologically-Diverse Languages},   
      author={Jack FitzGerald and Christopher Hench and Charith Peris and Scott Mackie and Kay Rottmann and Ana Sanchez and Aaron Nash and Liam Urbach and Vishesh Kakarala and Richa Singh and Swetha Ranganath and Laurie Crist and Misha Britan and Wouter Leeuwis and Gokhan Tur and Prem Natarajan},  
      year={2022},  
      eprint={2204.08582},  
      archivePrefix={arXiv},  
      primaryClass={cs.CL}}
```
#### License
Apache 2.0
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/amazon_massive_intent_fr_prompt_intent_classification

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/amazon_massive_intent_fr_prompt_intent_classification` dataset has the same license as the original dataset from which it is derived.
</details>

### mteb/mtop_domain
**Original**: https://huggingface.co/datasets/mteb/mtop_domain  
Note: only the French portion of this multilingual dataset is kept for our use.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@misc{li2021mtop,  
      title={MTOP: A Comprehensive Multilingual Task-Oriented Semantic Parsing Benchmark},   
      author={Haoran Li and Abhinav Arora and Shuohui Chen and Anchit Gupta and Sonal Gupta and Yashar Mehdad},  
      year={2021},  
      eprint={2008.09335},  
      archivePrefix={arXiv},  
      primaryClass={cs.CL}}
```
#### License
Unknown
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/mtop_domain_intent_fr_prompt_intent_classification

<details>
<summary>Citation and License</summary>
  
  #### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/mtop_domain_intent_fr_prompt_intent_classification` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Named Entity Recognition</h1></summary>

Assigns a class to each word in a text. Possible classes here are People, Location, Organizations, and Other.

## 21 prompts

<code>
'Extraire les entités nommées du texte suivant : '+text,<br>
'Extrais les entités nommées du texte suivant : '+text,<br>
'Extrayez les entités nommées du texte suivant : '+text,<br>
'Isoler les entités nommées du texte suivant : '+text,<br>
'Isole les entités nommées du texte suivant : '+text,<br>
'Isolez les entités nommées du texte suivant : '+text,<br>
'Dégager des entités nommées dans le texte : '+text,<br>
'Dégage des entités nommées dans le texte : '+text,<br>
'Dégagez des entités nommées dans le texte : '+text,<br>
'Générer des entités nommées issues du texte suivant : '+text,<br>
'Génère des entités nommées issues du texte suivant : '+text,<br>
'Générez des entités nommées issues du texte suivant : '+text,<br>
'Trouver les entités nommées du texte : '+text,<br>
'Trouve les entités nommées du texte : '+text,<br>
'Trouvez les entités nommées du texte : '+text,<br>
'Repérer les entités nommées présentes dans le texte suivant : '+text,<br>
'Repère les entités nommées présentes dans le texte suivant : '+text,<br>
'Repérez les entités nommées présentes dans le texte suivant : '+text,<br>
'Indiquer les entités nommées du texte :'+text,<br>
'Indique les entités nommées du texte : '+text,<br>
'Indiquez les entités nommées du texte : '+text
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Trouver les entités nommées du texte : Après deux nuls ( Guingamp et Amiens ) et deux défaites ( Charleroi et Lokeren ) , les hommes Antoine Kombouaré se reprennent et remportent leurs deux dernières confrontations contre UNFP et Sedan .|O, O, O, O, B-ORG, O, B-ORG, O, O, O, O, O, B-ORG, O, B-ORG, O, O, O, O, B-PER, I-PER, O, O, O, O, O, O, O, O, O, B-ORG, O, B-ORG, O|



## Datasets
### tner/wikiann
**Original**: https://huggingface.co/datasets/tner/wikiann  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.  

<details>
<summary>Citation and License</summary>
  
#### Citation
```@inproceedings{pan-etal-2017-cross,  
    title = "Cross-lingual Name Tagging and Linking for 282 Languages",  
    author = "Pan, Xiaoman  and Zhang, Boliang  and May, Jonathan  and Nothman, Joel  and Knight, Kevin  and Ji, Heng",  
    booktitle = "Proceedings of the 55th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)",  
    month = jul,  
    year = "2017",  
    address = "Vancouver, Canada",  
    publisher = "Association for Computational Linguistics",  
    url = "https://aclanthology.org/P17-1178",  
    doi = "10.18653/v1/P17-1178",  
    pages = "1946--1958",}
```
#### License
Unknow
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wikiann_fr_prompt_ner

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/wikiann_fr_prompt_ner` dataset has the same license as the original dataset from which it is derived.
</details>

### tner/wikineural
**Original**: https://huggingface.co/datasets/tner/wikineural  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.  

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@inproceedings{tedeschi-etal-2021-wikineural-combined,  
    title = "{W}iki{NE}u{R}al: {C}ombined Neural and Knowledge-based Silver Data Creation for Multilingual {NER}",  
    author = "Tedeschi, Simone  and Maiorca, Valentino  and Campolungo, Niccol{\`o}  and Cecconi, Francesco  and Navigli, Roberto",  
    booktitle = "Findings of the Association for Computational Linguistics: EMNLP 2021",  
    month = nov,  
    year = "2021",  
    address = "Punta Cana, Dominican Republic",  
    publisher = "Association for Computational Linguistics",  
    url = "https://aclanthology.org/2021.findings-emnlp.215",  
    doi = "10.18653/v1/2021.findings-emnlp.215",  
    pages = "2521--2533",}
```
#### License
Unknow
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wikineural_fr_prompt_ner

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/wikineural_fr_prompt_ner` dataset has the same license as the original dataset from which it is derived.
</details>

### tner/multinerd
**Original**: https://huggingface.co/datasets/tner/multinerd  
Note: only the French portion of this multilingual dataset is kept for our use.
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```@inproceedings{tedeschi-navigli-2022-multinerd,  
    title = "{M}ulti{NERD}: A Multilingual, Multi-Genre and Fine-Grained Dataset for Named Entity Recognition (and Disambiguation)",  
    author = "Tedeschi, Simone  and Navigli, Roberto",  
    booktitle = "Findings of the Association for Computational Linguistics: NAACL 2022",  
    month = jul,  
    year = "2022",  
    address = "Seattle, United States",  
    publisher = "Association for Computational Linguistics",  
    url = "https://aclanthology.org/2022.findings-naacl.60",  
    doi = "10.18653/v1/2022.findings-naacl.60",  
    pages = "801--812",}
```
#### License
Unknow
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/multinerd_fr_prompt_ner


<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/multinerd_fr_prompt_ner` dataset has the same license as the original dataset from which it is derived.
</details>

### Jean-Baptiste/wikiner_fr
**Original**: https://huggingface.co/datasets/Jean-Baptiste/wikiner_fr  
The dataset is in native French.

<details>
<summary>Citation and License</summary>
  
#### Citation
```
@article{NOTHMAN2013151,  
title = {Learning multilingual named entity recognition from Wikipedia},  
journal = {Artificial Intelligence},  
volume = {194},  
pages = {151-175},  
year = {2013},  
note = {Artificial Intelligence, Wikipedia and Semi-Structured Resources},  
issn = {0004-3702},  
doi = {https://doi.org/10.1016/j.artint.2012.03.006},  
url = {https://www.sciencedirect.com/science/article/pii/S0004370212000276},  
author = {Joel Nothman and Nicky Ringland and Will Radford and Tara Murphy and James R. Curran},
}
```
#### License
Unknow
</details>

**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wikiner_fr_prompt_ner

<details>
<summary>Citation and License</summary>
  
#### Citation
See the DOI at the end of this dataset card.
#### License
The `https://huggingface.co/datasets/CATIE-AQ/wikiner_fr_prompt_ner` dataset has the same license as the original dataset from which it is derived.
</details>
</details>



<details>
<summary><h1>Part-of-speech</h1></summary>

Assigns a class to each word in a text. Possible classes here are Adposition, Adjective, Adverb, Auxiliary, Coordinating conjunction, Determiner, Interjection, Noun, Numeral, Particle, Pronoun, Proper noun, Punctuation, Subordinating conjunction, Symbol, Verb and Other.

## 21 prompts

<code>
'Extraire les classes des mots du texte suivant : '+text, <br> 
'Extrais les classes des mots du texte suivant : '+text,  <br> 
'Extrayez les classes des mots du texte suivant : '+text,  <br> 
'Isoler les classes des mots du texte suivant : '+text,  <br> 
'Isole les classes des mots du texte suivant : '+text,  <br> 
'Isolez les classes des mots du texte suivant : '+text,  <br> 
'Dégager les classes des mots dans le texte : '+text,  <br> 
'Dégage les classes des mots dans le texte : '+text,  <br> 
'Dégagez les classes des mots dans le texte : '+text,  <br> 
'Générer les classes des mots issues du texte suivant : '+text,  <br> 
'Génère les classes des mots issues du texte suivant : '+text,  <br> 
'Générez les classes des mots issues du texte suivant : '+text,  <br> 
'Trouver les classes des mots du texte : '+text,  <br> 
'Trouve les classes des mots du texte : '+text,  <br> 
'Trouvez les classes des mots du texte : '+text,  <br> 
'Repérer les classes des mots présentes dans le texte suivant : '+text,  <br> 
'Repère les classes des mots présentes dans le texte suivant : '+text,  <br> 
'Repérez les classes des mots présentes dans le texte suivant : '+text,  <br> 
'Indiquer les classes des mots du texte :'+text,  <br> 
'Indique les classes des mots du texte : '+text,  <br> 
'Indiquez les classes des mots du texte : '+text
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Extraire les classes des mots du texte suivant : Les commotions cérébrales sont devenu si courantes dans ce sport qu' on les considére presque comme la routine .| DET, NOUN, ADJ, AUX, VERB, ADV, ADJ, ADP, DET, NOUN, SCONJ, PRON, PRON, VERB, ADV, ADP, DET, NOUN, PUNCT|

#### Citation
### universal_dependencies
**Original**: https://huggingface.co/datasets/universal_dependencies  
Note: only the French portion of this multilingual dataset is kept for our use. These are the `fr_fqb`, `fr_gsd`, `fr_partut`, `fr_pud`, `fr_sequoia` and `fr_spoken` splits.
The dataset is in native French.

<details>
<summary>Citation and License</summary>

#### Citation
```
 @inproceedings{nivre-etal-2020-universal,  
    title = "{U}niversal {D}ependencies v2: An Evergrowing Multilingual Treebank Collection",  
    author = "Nivre, Joakim and de Marneffe, Marie-Catherine and Ginter, Filip  and Haji{\v{c}}, Jan  and Manning, Christopher D.  and Pyysalo, Sampo  and Schuster, Sebastian  and Tyers, Francis  and Zeman, Daniel",  
    booktitle = "Proceedings of the Twelfth Language Resources and Evaluation Conference",  
    month = may,  
    year = "2020",  
    address = "Marseille, France",  
    publisher = "European Language Resources Association",  
    url = "https://aclanthology.org/2020.lrec-1.497",  
    pages = "4034--4043",  
    language = "English",  
    ISBN = "979-10-95546-34-4",}
```
#### License
The `fr_gsd`, `fr_partut` and `fr_spoken` splits are licensed under cc-by-nc-4.0.  
The `fr_fqb`, `fr_sequoia` splits are licensed under lgpl.
The `fr_pud` split is licensed under cc-by-sa-3.0.
</details>

**With prompts**: 
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_fqb_fr_prompt_pos  
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_gsd_fr_prompt_pos  
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_partut_fr_prompt_pos   
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_pud_fr_prompt_pos   
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_sequoia_fr_prompt_pos  
https://huggingface.co/datasets/CATIE-AQ/universal_dependencies_fr_spoken_fr_prompt_pos  

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `universal_dependencies_fr_fqb_fr_prompt_pos`, `universal_dependencies_fr_gsd_fr_prompt_pos`, `universal_dependencies_fr_partut_fr_prompt_pos`, `universal_dependencies_fr_pud_fr_prompt_pos`, `universal_dependencies_fr_sequoia_fr_prompt_pos`, `universal_dependencies_fr_spoken_fr_prompt_pos` datasets have the same license as the original dataset from which they are derived.</details>
</details>
</details>


<details>
<summary><h1>Data-to-text</h1></summary>
Text generation from keywords.
  
## 30 prompts
<code>
'Assembler les concepts suivants pour former une phrase : "'+concepts+'".',  <br>
'Assemble les concepts suivants pour former une phrase : "'+concepts+'".',  <br>
'Assemblez les concepts suivants pour former une phrase : "'+concepts+'".',  <br>
'Étant donné la liste des concepts : "'+concepts+'". Générer une phrase avec tous les concepts : ',  <br>
'Étant donné la liste des concepts : "'+concepts+'". Génère une phrase avec tous les concepts : ',  <br>
'Étant donné la liste des concepts : "'+concepts+'". Générez une phrase avec tous les concepts : ',  <br>
'Convertir les concepts en une phrase : "'+concepts+'".',  <br>
'Convertis les concepts en une phrase : "'+concepts+'".',  <br>
'Convertissez les concepts en une phrase : "'+concepts+'".',  <br>
'Combiner tous les concepts suivants dans un texte concis et grammaticalement correct "'+concepts+'". Texte : ',  <br>
'Combine tous les concepts suivants dans un texte concis et grammaticalement correct "'+concepts+'". Texte : ',  <br>
'Combinez tous les concepts suivants dans un texte concis et grammaticalement correct "'+concepts+'". Texte : ',  <br>
'Générer une phrase à partir des informations fournies ci-contre : "'+concepts+'".',  <br>
'Génère une phrase à partir des informations fournies ci-contre : "'+concepts+'".',  <br>
'Générez une phrase à partir des informations fournies ci-contre : "'+concepts+'".',  <br>
'Verbaliser les concepts suivants séparés par une virgule : "'+concepts+'".',  <br>
'Verbalise les concepts suivants séparés par une virgule : "'+concepts+'".',  <br>
'Verbalisez les concepts suivants séparés par une virgule : "'+concepts+'".',  <br>
'Générer un texte intégrant les concepts suivants '+concepts+'". Texte :',  <br>
'Génère un texte intégrant les concepts suivants '+concepts+'". Texte :',  <br>
'Générez un texte intégrant les concepts suivants '+concepts+'". Texte :',  <br>
'"'+concepts+'". Ecrire 1 à 5 phrases sur les concepts précédents.',  <br>
'"'+concepts+'". Ecris 1 à 5 phrases sur les concepts précédents.',  <br>
'"'+concepts+'". Ecrivez 1 à 5 phrases sur les concepts précédents.',  <br>
'Rédiger un texte avec : "'+concepts+'".',  <br>
'Rédige un texte avec : "'+concepts+'".',  <br>
'Rédigez un texte avec : "'+concepts+'".',  <br>
'Écrire un texte sur les concepts suivants : "'+concepts+'".',  <br>
'Écris un texte sur les concepts suivants : "'+concepts+'".',  <br>
'Écrivez un texte sur les concepts suivants : "'+concepts+'".',
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Assembler les concepts suivants pour former une phrase : "Mouillabilité, Caoutchouc, Ferromagnétique, Aimantation".  | Contrôle magnétique de la mouillabilité Un film de caoutchouc comportant des grains ferromagnétiques durs (avec un axe d'aimantation privilégié) est préparé avec des régions en ruban, alternées en aimantation. Si un tel film, fixé sur un support solide, est soumis à un champ magnétique tangentiel H, il doit déformer la surface libre en crêtes et vallées, et devenir de ce fait plus mouillable.   |

## Datasets
### taln-ls2n/termith-eval
**Original**: https://huggingface.co/datasets/taln-ls2n/termith-eval 

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```
#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/termith-eval_fr_prompt_data_to_text

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `termith-eval_fr_prompt_data_to_text` dataset has the same license as the original dataset from which it is derived.
</details>

### taln-ls2n/taln-archives
**Original**: https://huggingface.co/datasets/taln-ls2n/taln-archives 

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```

#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/taln-archives_fr_prompt_data_to_text

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `taln-archives_fr_prompt_data_to_text` dataset has the same license as the original dataset from which it is derived.
</details>


### taln-ls2n/wikinews-fr-100
**Original**: https://huggingface.co/datasets/taln-ls2n/wikinews-fr-100

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```

#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wikinews-fr-100_fr_prompt_data_to_text

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `wikinews-fr-100_fr_prompt_data_to_text` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


<details>
<summary><h1>Keywords extraction</h1></summary>
  
## 21 prompts
<code>
'Extraire les mots clés importants du texte suivant : '+text,  <br>
'Extrais les mots clés importants du texte suivant : '+text,  <br>
'Extrayez les mots clés importants du texte suivant : '+text,  <br>
'Isoler les mots clés importants du texte suivant : '+text,  <br>
'Isole les mots clés importants du texte suivant : '+text,  <br>
'Isolez les mots clés importants du texte suivant : '+text,  <br>
'Dégager des mots clés dans le texte : '+text,  <br>
'Dégage des mots clés dans le texte : '+text,  <br>
'Dégagez des mots clés dans le texte : '+text,  <br>
'Générer des mots clés issus du texte suivant : '+text,  <br>
'Génère des mots clés issus du texte suivant : '+text,  <br>
'Générez des mots clés issus du texte suivant : '+text,  <br>
'Trouver les mots clés du texte : '+text,  <br>
'Trouve les mots clés du texte : '+text,  <br>
'Trouvez les mots clés du texte : '+text,  <br>
'Repérer les mots clés importants présents dans le texte suivant : '+text,  <br>
'Repère les mots clés importants présents dans le texte suivant : '+text,  <br>
'Repérez les mots clés importants présents dans le texte suivant : '+text,  <br>
'Indiquer les mots clés du texte : '+text,  <br>
'Indiquer les mots clés du texte : '+text,  <br>
'Indiquer les mots clés du texte : '+text 
</code>

An example:
| inputs    | targets |
| -------- | ------- |
| Extraire les mots clés importants du texte suivant : Contrôle magnétique de la mouillabilité Un film de caoutchouc comportant des grains ferromagnétiques durs (avec un axe d'aimantation privilégié) est préparé avec des régions en ruban, alternées en aimantation. Si un tel film, fixé sur un support solide, est soumis à un champ magnétique tangentiel H, il doit déformer la surface libre en crêtes et vallées, et devenir de ce fait plus mouillable.   | Mouillabilité, Caoutchouc, Ferromagnétique, Aimantation.  |


## Datasets
### taln-ls2n/termith-eval
**Original**: https://huggingface.co/datasets/taln-ls2n/termith-eval 

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```

#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/termith-eval_fr_prompt_keywords_extraction

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `termith-eval_fr_prompt_keywords_extraction` dataset has the same license as the original dataset from which it is derived.
</details>

### taln-ls2n/taln-archives
**Original**: https://huggingface.co/datasets/taln-ls2n/taln-archives 

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```

#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/taln-archives_fr_prompt_keywords_extraction

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `taln-archives_fr_prompt_keywords_extraction` dataset has the same license as the original dataset from which it is derived.
</details>


### taln-ls2n/wikinews-fr-100
**Original**: https://huggingface.co/datasets/taln-ls2n/wikinews-fr-100

<details>
<summary>Citation and License</summary>
  
#### Citation
```
- (Boudin, 2013) Florian Boudin. 2013.
  [TALN Archives : a digital archive of French research articles in Natural Language Processing (TALN Archives : une archive numérique francophone des articles de recherche en Traitement Automatique de la Langue) [in French]][boudin-2013].
  In Proceedings of TALN 2013 (Volume 2: Short Papers), pages 507–514, Les Sables d’Olonne, France. ATALA.
- (Boudin and Gallina, 2021) Florian Boudin and Ygor Gallina. 2021.
  [Redefining Absent Keyphrases and their Effect on Retrieval Effectiveness][boudin-2021]. 
  In Proceedings of the 2021 Conference of the North American Chapter of the Association for Computational Linguistics: Human Language Technologies, pages 4185–4193, Online. Association for Computational Linguistics.

[boudin-2013]: https://aclanthology.org/F13-2001/
[boudin-2021]: https://aclanthology.org/2021.naacl-main.330/
```

#### License
cc-by-4.0
</details>
  
**With prompts**: https://huggingface.co/datasets/CATIE-AQ/wikinews-fr-100_fr_prompt_keywords_extraction

<details>
<summary>Citation and License</summary>

#### Citation
See the DOI at the end of this dataset card.
#### License
The `wikinews-fr-100_fr_prompt_keywords_extraction` dataset has the same license as the original dataset from which it is derived.
</details>
</details>


# Citation
```
@misc {centre_aquitain_des_technologies_de_l'information_et_electroniques_2023,   
    author       = { {BOURDOIS, Loïck} },  
    organization  = { {Centre Aquitain des Technologies de l'Information et Electroniques} },  
    title        = { Dataset of French Prompts (DFP) (Revision 1d24c09) },  
    year         = 2023,  
    url          = { https://huggingface.co/datasets/CATIE-AQ/DFP },  
    doi          = { 10.57967/hf/1200 },  
    publisher    = { Hugging Face } }
```