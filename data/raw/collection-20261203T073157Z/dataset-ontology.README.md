---
license: cc-by-4.0
language:
  - en
task_categories:
  - feature-extraction
tags:
  - knowledge-graph
  - address-layer
  - infrastructure
  - biblical-studies
  - nuberea
  - gated-spec
size_categories:
  - 1M<n<10M
configs:
  - config_name: kg_nodes
    data_files:
      - split: train
        path: data/kg_nodes/train-*.parquet
  - config_name: kg_edges
    data_files:
      - split: train
        path: data/kg_edges/train-*.parquet
  - config_name: kg_observations
    data_files:
      - split: train
        path: data/kg_observations/train-*.parquet
  - config_name: kg_events
    data_files:
      - split: train
        path: data/kg_events/train-*.parquet
  - config_name: address_verse
    data_files:
      - split: train
        path: data/address_verse/train-*.parquet
  - config_name: address_edition
    data_files:
      - split: train
        path: data/address_edition/train-*.parquet
  - config_name: address_alias
    data_files:
      - split: train
        path: data/address_alias/train-*.parquet
  - config_name: address_token
    data_files:
      - split: train
        path: data/address_token/train-*.parquet
  - config_name: address_word_align
    data_files:
      - split: train
        path: data/address_word_align/train-*.parquet
  - config_name: address_versification
    data_files:
      - split: train
        path: data/address_versification/train-*.parquet
  - config_name: address_segment
    data_files:
      - split: train
        path: data/address_segment/train-*.parquet
  - config_name: address_pericope
    data_files:
      - split: train
        path: data/address_pericope/train-*.parquet
  - config_name: address_pericope_verse
    data_files:
      - split: train
        path: data/address_pericope_verse/train-*.parquet
  - config_name: address_eng_mt_verse
    data_files:
      - split: train
        path: data/address_eng_mt_verse/train-*.parquet
  - config_name: collection_membership
    data_files:
      - split: train
        path: data/collection_membership/train-*.parquet
  - config_name: collection_registry
    data_files:
      - split: train
        path: data/collection_registry/train-*.parquet
  - config_name: config_profiles
    data_files:
      - split: train
        path: data/config_profiles/train-*.parquet
  - config_name: question_class_registry
    data_files:
      - split: train
        path: data/question_class_registry/train-*.parquet
  - config_name: routing_table
    data_files:
      - split: train
        path: data/routing_table/train-*.parquet
  - config_name: span_alias_registry
    data_files:
      - split: train
        path: data/span_alias_registry/train-*.parquet
  - config_name: span_registry
    data_files:
      - split: train
        path: data/span_registry/train-*.parquet
  - config_name: tool_registry
    data_files:
      - split: train
        path: data/tool_registry/train-*.parquet
  - config_name: kg_edges_live
    data_files:
      - split: train
        path: data/kg_edges_live/train-*.parquet
  - config_name: kg_nodes_live
    data_files:
      - split: train
        path: data/kg_nodes_live/train-*.parquet
  - config_name: kg_k_lineage
    data_files:
      - split: train
        path: data/kg_k_lineage/train-*.parquet
  - config_name: kg_route_plans
    data_files:
      - split: train
        path: data/kg_route_plans/train-*.parquet
  - config_name: reasoning_instruction_bindings
    data_files:
      - split: train
        path: data/reasoning_instruction_bindings/train-*.parquet
  - config_name: reasoning_instructions
    data_files:
      - split: train
        path: data/reasoning_instructions/train-*.parquet
status: active
---

# NuBerea/ontology

The estate's prod-config knowledge graph plus its canonical textual-address layer: a knowledge
graph over the estate's own datasets/tools/routes, a deterministic verse/token/pericope address
resolver, and a set of query-time registries. Part of the NuBerea curated corpus estate of
biblical and historical texts. The full specification (per-config documentation, schemas,
methodology, and upstream provenance) is available in the gated SPEC accompanying this dataset.

## License and attribution

Estate-authored KG projection, address layer, and registry structure: CC BY 4.0. This repo ships
ids, ordinals, hashes, and short (1-6 word) pericope/chapter/book section titles — no verbatim
source text. Upstream editions that contribute address ids/hashes only (never their own text) are
licensed CC BY 4.0, CC BY-SA 4.0, CC BY-NC 4.0, MIT, or Public Domain depending on source; full
per-source table in the gated SPEC.

## Usage

```python
from datasets import load_dataset

# Load a specific config
ds = load_dataset("NuBerea/ontology", "address_verse")
```

NuBerea project. Licensed CC BY 4.0.

## Citation

```bibtex
@dataset{ontology,
  title={NuBerea/ontology},
  url={https://huggingface.co/datasets/NuBerea/ontology},
  note={Estate-authored KG projection, address identifiers, ordinals, hashes and short section titles; no upstream source text is redistributed},
  license={CC-BY-4.0}
}

@dataset{ontology__macula,
  title={MACULA Hebrew and Greek address identifiers and hashes},
  author={Biblica and Clear Bible},
  url={https://github.com/Clear-Bible},
  license={CC-BY-4.0}
}

@dataset{ontology__stepbible,
  title={STEPBible TVTMS, TAHOT and TAGNT verse identifiers and versification},
  author={{STEPBible.org}},
  url={https://github.com/STEPBible/STEPBible-Data},
  license={CC-BY-4.0}
}

@dataset{ontology__lxx,
  title={Septuagint edition identifiers and hashes},
  license={MIT / Public Domain}
}

@dataset{ontology__cntr,
  title={CNTR transcription token identifiers and hashes},
  author={Bunning, Alan},
  url={https://huggingface.co/datasets/NuBerea/cntr-transcription},
  license={CC-BY-SA-4.0}
}

@misc{ontology__tischendorf,
  title={Tischendorf 1869 token identifiers and hashes},
  author={Tischendorf},
  year={1869},
  license={Public Domain}
}

@dataset{ontology__dss,
  title={Dead Sea Scrolls transcription lineage identifiers and hashes},
  url={https://huggingface.co/datasets/NuBerea/dead-sea-scrolls},
  note={No scroll text is redistributed by the ontology address layer},
  license={CC-BY-NC-4.0}
}

@dataset{ontology__cts,
  title={CTS-addressed classical Greek and patristic segment identifiers},
  note={Segment identifiers and CTS URNs only},
  license={CC-BY-SA-4.0}
}
```
