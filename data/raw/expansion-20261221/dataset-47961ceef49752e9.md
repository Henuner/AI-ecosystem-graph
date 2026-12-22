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
  - name: title
    dtype: string
  - name: language
    dtype: string
  - name: meta_information
    struct:
    - name: dummy_field
      dtype: string
  splits:
  - name: corpus
    num_bytes: 6522597
    num_examples: 20604
  download_size: 2781374
  dataset_size: 6522597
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
    num_bytes: 526700
    num_examples: 19604
  - name: test
    num_bytes: 14000
    num_examples: 500
  - name: valid
    num_bytes: 14000
    num_examples: 500
  download_size: 239934
  dataset_size: 554700
- config_name: queries
  features:
  - name: _id
    dtype: string
  - name: partition
    dtype: string
  - name: text
    dtype: string
  - name: title
    dtype: string
  - name: language
    dtype: string
  - name: meta_information
    struct:
    - name: dummy_field
      dtype: string
  splits:
  - name: queries
    num_bytes: 1474009
    num_examples: 20604
  download_size: 591628
  dataset_size: 1474009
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
  - split: valid
    path: data/valid-*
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