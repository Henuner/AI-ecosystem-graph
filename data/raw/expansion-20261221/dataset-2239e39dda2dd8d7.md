---
license: apache-2.0
task_categories:
- question-answering
language:
- fr
- en
- de
- es
- pt
- zh
- ru
- ar
tags:
- medical
- biology
- BioMistral
pretty_name: ' BioInstructQA'
size_categories:
- 100K<n<1M
configs:
- config_name: MedMCQA
  data_files:
  - split: train
    path: data/MedMCQA/train.parquet
  - split: validation
    path: data/MedMCQA/validation.parquet
  - split: test
    path: data/MedMCQA/test.parquet
  - split: test_french
    path: data/MedMCQA/test_french.parquet
  - split: test_chinese
    path: data/MedMCQA/test_chinese.parquet
  - split: test_arabic
    path: data/MedMCQA/test_arabic.parquet
  - split: test_german
    path: data/MedMCQA/test_german.parquet
  - split: test_portuguese
    path: data/MedMCQA/test_portuguese.parquet
  - split: test_russian
    path: data/MedMCQA/test_russian.parquet
  - split: test_spanish
    path: data/MedMCQA/test_spanish.parquet
- config_name: MedQA-5_options
  data_files:
  - split: train
    path: data/MedQA-5_options/train.parquet
  - split: validation
    path: data/MedQA-5_options/validation.parquet
  - split: test
    path: data/MedQA-5_options/test.parquet
  - split: test_french
    path: data/MedQA-5_options/test_french.parquet
  - split: test_chinese
    path: data/MedQA-5_options/test_chinese.parquet
  - split: test_arabic
    path: data/MedQA-5_options/test_arabic.parquet
  - split: test_german
    path: data/MedQA-5_options/test_german.parquet
  - split: test_portuguese
    path: data/MedQA-5_options/test_portuguese.parquet
  - split: test_russian
    path: data/MedQA-5_options/test_russian.parquet
  - split: test_spanish
    path: data/MedQA-5_options/test_spanish.parquet
- config_name: PubMedQA
  data_files:
  - split: train
    path: data/PubMedQA/train.parquet
  - split: validation
    path: data/PubMedQA/validation.parquet
  - split: test
    path: data/PubMedQA/test.parquet
  - split: test_french
    path: data/PubMedQA/test_french.parquet
  - split: test_chinese
    path: data/PubMedQA/test_chinese.parquet
  - split: test_arabic
    path: data/PubMedQA/test_arabic.parquet
  - split: test_german
    path: data/PubMedQA/test_german.parquet
  - split: test_portuguese
    path: data/PubMedQA/test_portuguese.parquet
  - split: test_russian
    path: data/PubMedQA/test_russian.parquet
  - split: test_spanish
    path: data/PubMedQA/test_spanish.parquet
- config_name: MedQA
  data_files:
  - split: train
    path: data/MedQA/train.parquet
  - split: validation
    path: data/MedQA/validation.parquet
  - split: test
    path: data/MedQA/test.parquet
  - split: test_french
    path: data/MedQA/test_french.parquet
  - split: test_chinese
    path: data/MedQA/test_chinese.parquet
  - split: test_arabic
    path: data/MedQA/test_arabic.parquet
  - split: test_german
    path: data/MedQA/test_german.parquet
  - split: test_portuguese
    path: data/MedQA/test_portuguese.parquet
  - split: test_russian
    path: data/MedQA/test_russian.parquet
  - split: test_spanish
    path: data/MedQA/test_spanish.parquet
- config_name: MMLU_clinical_knowledge
  data_files:
  - split: test
    path: data/MMLU_clinical_knowledge/test.parquet
  - split: test_french
    path: data/MMLU_clinical_knowledge/test_french.parquet
  - split: test_chinese
    path: data/MMLU_clinical_knowledge/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_clinical_knowledge/test_arabic.parquet
  - split: test_german
    path: data/MMLU_clinical_knowledge/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_clinical_knowledge/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_clinical_knowledge/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_clinical_knowledge/test_spanish.parquet
- config_name: MMLU_medical_genetics
  data_files:
  - split: test
    path: data/MMLU_medical_genetics/test.parquet
  - split: test_french
    path: data/MMLU_medical_genetics/test_french.parquet
  - split: test_chinese
    path: data/MMLU_medical_genetics/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_medical_genetics/test_arabic.parquet
  - split: test_german
    path: data/MMLU_medical_genetics/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_medical_genetics/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_medical_genetics/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_medical_genetics/test_spanish.parquet
- config_name: MMLU_anatomy
  data_files:
  - split: test
    path: data/MMLU_anatomy/test.parquet
  - split: test_french
    path: data/MMLU_anatomy/test_french.parquet
  - split: test_chinese
    path: data/MMLU_anatomy/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_anatomy/test_arabic.parquet
  - split: test_german
    path: data/MMLU_anatomy/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_anatomy/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_anatomy/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_anatomy/test_spanish.parquet
- config_name: MMLU_professional_medicine
  data_files:
  - split: test
    path: data/MMLU_professional_medicine/test.parquet
  - split: test_french
    path: data/MMLU_professional_medicine/test_french.parquet
  - split: test_chinese
    path: data/MMLU_professional_medicine/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_professional_medicine/test_arabic.parquet
  - split: test_german
    path: data/MMLU_professional_medicine/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_professional_medicine/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_professional_medicine/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_professional_medicine/test_spanish.parquet
- config_name: MMLU_college_biology
  data_files:
  - split: test
    path: data/MMLU_college_biology/test.parquet
  - split: test_french
    path: data/MMLU_college_biology/test_french.parquet
  - split: test_chinese
    path: data/MMLU_college_biology/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_college_biology/test_arabic.parquet
  - split: test_german
    path: data/MMLU_college_biology/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_college_biology/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_college_biology/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_college_biology/test_spanish.parquet
- config_name: MMLU_college_medicine
  data_files:
  - split: test
    path: data/MMLU_college_medicine/test.parquet
  - split: test_french
    path: data/MMLU_college_medicine/test_french.parquet
  - split: test_chinese
    path: data/MMLU_college_medicine/test_chinese.parquet
  - split: test_arabic
    path: data/MMLU_college_medicine/test_arabic.parquet
  - split: test_german
    path: data/MMLU_college_medicine/test_german.parquet
  - split: test_portuguese
    path: data/MMLU_college_medicine/test_portuguese.parquet
  - split: test_russian
    path: data/MMLU_college_medicine/test_russian.parquet
  - split: test_spanish
    path: data/MMLU_college_medicine/test_spanish.parquet
---

```python
from datasets import load_dataset

dataset = load_dataset("BioMistral/BioInstructQA", "MedMCQA")
```

The dataset contains 484,035 rows across 10 configurations, including the translated test sets. The six MMLU configurations contain test data only. The multilingual evaluations are available as `test_arabic`, `test_chinese`, `test_french`, `test_german`, `test_portuguese`, `test_russian`, and `test_spanish`.

|                       |         MMLU         |           MMLU                |           MMLU       |       MMLU                |           MMLU               |    MMLU                       |                     |                    |                       |
|:---------------------:|:--------------------:|:-------------------------:|:----------------:|:---------------------:|:------------------------:|:-------------------------:|:-------------------:|:------------------:|:---------------------:|
|                       | **Clinical KG** | **Medical Genetics** | **Anatomy** | **Pro Medicine** | **College Biology** | **College Medicine** |    **MedQA**   |  **PubMedQA** |    **MedMCQA**   |
|     **Answer options**    |     A / B / C / D    |       A / B / C / D       |   A / B / C / D  |     A / B / C / D     |       A / B / C / D      |       A / B / C / D       | A / B / C / D / *(E)* |  Yes / No / Maybe  |     A / B / C / D     |
| **Train / Valid. / Test** |      0 / 0 / 265     |        0 / 0 / 100        |    0 / 0 / 135   |      0 / 0 / 272      |        0 / 0 / 144       |        0 / 0 / 173        | 10178 / 1272 / 1273 | 211269 / 500 / 500 | 146257 / 36565 / 4183 |
|   **Words / Questions**   |         11.09        |           12.34           |       13.65      |         105.46        |           22.40          |           48.84           |        118.16       |        13.08       |         14.05         |
|        **Context**        |        ❌        |           ❌          |      ❌      |         ❌        |          ❌          |           ❌          |        ❌       |       ✔️       |         ❌        |
