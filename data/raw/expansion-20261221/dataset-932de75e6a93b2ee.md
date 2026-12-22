---
pretty_name: Wikidata Entity Embeddings 0.2
license: cc0-1.0
language:
- en
- ar
- fr
- de
tags:
- wikidata
- wikimedia
- embeddings
- vector-search
size_categories:
- 10M<n<100M
task_categories:
- feature-extraction
- text-retrieval
- text-classification
- sentence-similarity
annotations_creators:
- machine-generated
source_datasets:
- wikidata
datasets:
- philippesaade/wikidata
models:
- jinaai/jina-embeddings-v3
---

# Wikidata Entity Embeddings 0.2

## Dataset Summary

Wikidata Entity Embeddings is a dataset of embedding vectors for Wikidata entities. Each vector represents a Wikidata item (Q...) or property (P...) based on textual information extracted from Wikidata.

The dataset is part of the **[Wikidata Embedding Project](https://www.wikidata.org/wiki/Wikidata:Embedding_Project)**, an initiative led by **Wikimedia Deutschland** in collaboration with **[Jina AI](https://jina.ai/)** and **[IBM DataStax](https://www.ibm.com/products/datastax)**. The project provides a publicly accessible **[Wikidata Vector Database](https://www.wikidata.org/wiki/Wikidata:Vector_Database)** to enable semantic search and support the mission-aligned, open-source AI community in building applications on top of Wikidata.

A publicly accessible API is available for querying the vector database containing these embeddings:

* **API**: [wd-vectordb.wmcloud.org](https://wd-vectordb.wmcloud.org/)
* **Documentation**: [wd-vectordb.wmcloud.org/docs](https://wd-vectordb.wmcloud.org/docs)
* **Project Page**: [wikidata.org/wiki/Wikidata:Vector_Database](https://www.wikidata.org/wiki/Wikidata:Vector_Database)

Additional details about the embedding pipeline and infrastructure are available on the [project page](https://www.wikidata.org/wiki/Wikidata:Vector_Database).

---

## Dataset Structure

### Dataset Statistics

The dataset contains:

- **85,784,516 vectors**
- **512-dimensional embeddings**
- **Languages:** English (en), French (fr), German (de), Arabic (ar)

| Language / Subset | Vectors |
|---|---:|
| English | 22,667,152 |
| French | 11,978,401 |
| German | 11,180,375 |
| Arabic | 7,740,718 |
| English without sitelinks | 32,217,870 |
| **Total** | **85,784,516** |

Embeddings are generated separately for each language using textual representations of entities. Therefore, the same entity may appear multiple times with different language-specific embeddings.

English vectors for items without sitelinks are stored separately from the standard English vectors.

Additional languages will be added in future releases.

### Data Files

The dataset is organized by language and stored as Parquet files:

```text
data/<lang>/*.parquet
```

Vectors for items without sitelinks are stored under:

```text
data/<lang>/items_nositelinks/*.parquet
```

### Data Fields

Each Parquet file contains the following columns:

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique row identifier |
| `vector` | string | Base64-encoded float32 embedding vector |
| `lang` | string | Language used to generate the embedding |
| `wdid` | string | Wikidata identifier (QID or PID) |

### How to Decode Vectors

The `vector` column is encoded as a base64 representation of a little-endian float32 array.

```python
from datasets import load_dataset
import base64
import numpy as np

LANGUAGE = "en"
DATA_FILES = f"data/{LANGUAGE}/*.parquet"

# To load vectors without sitelinks instead:
# DATA_FILES = "data/{LANGUAGE}/items_nositelinks/*.parquet"

def encode_vector(vector_arr: np.ndarray) -> str:
    binary_data = vector_arr.tobytes()
    return base64.b64encode(binary_data).decode("utf8")

def decode_vector(vector_b64: str) -> np.ndarray:
    binary_data = base64.b64decode(vector_b64)
    return np.frombuffer(binary_data, dtype="<f4")

ds = load_dataset(
    "philippesaade/Wikidata_Vectors_0.2",
    data_files=DATA_FILES,
    streaming=True,
)

# Iterate over the dataset:
# for example in ds:
#     vector = decode_vector(example["vector"])
#     print("id:", example["id"])
#     print("wdid:", example["wdid"])
#     print("lang:", example["lang"])
#     print("vector shape:", vector.shape)
#     print("first 5 values:", vector[:5])
```

---

## Dataset Creation

### Source Data

The dataset is derived from [Wikidata](https://www.wikidata.org/), the world’s largest free and open knowledge graph that can be read and edited by both humans and machines. It provides structured data for Wikimedia projects such as Wikipedia, Wikisource, Wikimedia Commons, WikiCite, and Wikivoyage, as well as applications and services outside Wikimedia. Launched in 2012 by Wikimedia Deutschland and the Wikimedia Foundation, Wikidata has grown into the world’s largest collaboratively edited knowledge graph, containing over 112 million structured data objects. It is maintained by a community of 24,000+ monthly contributors and is available in over 300 languages.

### Entity Selection

Items are divided into two subsets:

1. Items with at least one Wikipedia sitelink.
2. Items without Wikipedia sitelinks.

Wikidata properties are included in the main language folders.

Entities must also satisfy the following criteria:

1. The entity has a label in the target language or in the multilingual `mul` language.
2. The entity has either:
   - A description in the target language or in `mul`, or
   - At least one statement associated with the entity.
3. Our team has the capacity to prioritise, extract, transform, and load the specified language.

### Vector Generation

The embeddings were computed using [jina-embeddings-v3](https://huggingface.co/jinaai/jina-embeddings-v3), a multilingual embedding model from [Jina AI](https://jina.ai/). For this dataset, vectors were generated with:

* task: `retrieval.passage`
* embedding size: `512`

For each entity, a textual representation was constructed from its label, description, and serialised statements and encoded into a vector. These textual representations were generated using a pipeline available via the [Wikidata Textifier API](https://wd-textify.wmcloud.org/) ([docs](https://wd-textify.wmcloud.org/docs)). Further details about the embedding pipeline, text construction, and infrastructure used to generate the vectors are available on the [project page](https://www.wikidata.org/wiki/Wikidata:Vector_Database).

---

## Limitations

- The embedding model is not knowledge graph–native. Embeddings are generated from flattened textual representations of entities rather than directly from the graph structure of Wikidata. This means structural relationships in the knowledge graph are captured only indirectly through their textual representations.
- English, French, German, and Arabic are currently supported. Vectors for items without sitelinks are currently available only in English.
- Data updates are limited to the May 7, 2026 Wikidata data dump, and changes after this date are not reflected.