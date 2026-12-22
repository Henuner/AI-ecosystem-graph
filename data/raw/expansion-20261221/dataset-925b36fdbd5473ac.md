---
dataset_info:
- config_name: corpus
  features:
  - name: _id
    dtype: string
  - name: partition
    dtype: string
  - name: text
    dtype: string
  - name: context
    dtype: string
  - name: language
    dtype: string
  - name: title
    dtype: string
  - name: meta_information
    struct:
    - name: domain
      dtype: string
    - name: domain_description
      dtype: string
    - name: sql_complexity
      dtype: string
    - name: sql_complexity_description
      dtype: string
    - name: sql_explanation
      dtype: string
    - name: sql_task_type
      dtype: string
    - name: sql_task_type_description
      dtype: string
  splits:
  - name: corpus
    num_bytes: 63776446
    num_examples: 105851
  download_size: 19626605
  dataset_size: 63776446
- config_name: default
  features:
  - name: query-id
    dtype: string
  - name: corpus-id
    dtype: string
  - name: score
    dtype: int64
  splits:
  - name: train
    num_bytes: 2777790
    num_examples: 100000
  - name: test
    num_bytes: 175530
    num_examples: 5851
  download_size: 1201156
  dataset_size: 2953320
- config_name: queries
  features:
  - name: _id
    dtype: string
  - name: partition
    dtype: string
  - name: text
    dtype: string
  - name: context
    dtype: string
  - name: language
    dtype: string
  - name: title
    dtype: string
  - name: meta_information
    struct:
    - name: domain
      dtype: string
    - name: domain_description
      dtype: string
    - name: sql_complexity
      dtype: string
    - name: sql_complexity_description
      dtype: string
    - name: sql_explanation
      dtype: string
    - name: sql_task_type
      dtype: string
    - name: sql_task_type_description
      dtype: string
  splits:
  - name: queries
    num_bytes: 66201083
    num_examples: 105851
  download_size: 19105777
  dataset_size: 66201083
configs:
- config_name: corpus
  data_files:
  - split: corpus
    path: corpus/corpus-*
- config_name: default
  data_files:
  - split: train
    path: data/train-*
  - split: test
    path: data/test-*
- config_name: queries
  data_files:
  - split: queries
    path: queries/queries-*
---
Employing the MTEB evaluation framework's dataset version, utilize the code below for assessment:

```python
import mteb
import logging
from sentence_transformers import SentenceTransformer
from mteb import MTEB

logger = logging.getLogger(__name__)

model_name = 'intfloat/e5-base-v2'
model = SentenceTransformer(model_name)
tasks = mteb.get_tasks(
    tasks=[
        "AppsRetrieval",
        "CodeFeedbackMT",
        "CodeFeedbackST",
        "CodeTransOceanContest",
        "CodeTransOceanDL",
        "CosQA",
        "SyntheticText2SQL",
        "StackOverflowQA",
        "COIRCodeSearchNetRetrieval",
        "CodeSearchNetCCRetrieval",
    ]
)
evaluation = MTEB(tasks=tasks)
results = evaluation.run(
    model=model,
    overwrite_results=True
)
print(result)
```
