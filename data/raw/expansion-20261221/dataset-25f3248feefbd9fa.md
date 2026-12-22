---
annotations_creators:
- machine-generated
- expert-generated
language:
- en
- tw
license: cc-by-4.0
multilinguality:
- multilingual
size_categories:
- 100K<n<1M
source_datasets:
- original
task_categories:
- token-classification
- text-classification
- feature-extraction
tags:
- ghana
- named-entities
- wikipedia-taxonomy
- facets
- west-africa
- african-nlp
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

# 🇬🇭 Ghana Named Entities (Enriched with Wikipedia-Style Taxonomy & Facets)

A curated dataset of named entities extracted from Ghanaian news sources, compiled by the [Ghana NLP Community](https://huggingface.co/ghananlpcommunity).

Each record contains a named entity phrase found in Ghanaian news, along with its frequency count, human-readable description, **broad category classification**, **multi-dimensional Wikipedia-style facets**, and **search tags**.

---

## 🏛️ Taxonomy & Facet System

Entities are classified into **8 Broad Categories** inspired by Wikipedia's portal and categorization system, with dedicated faceted dimensions:

| Category | Description | Facet Dimensions |
| :--- | :--- | :--- |
| **1. People / Humans** | Individual biographies, leaders, cultural & historical figures | `occupation`, `nationality_or_region`, `era`, `role_or_achievement`, `affiliation` |
| **2. Geography and Places** | Spatial entities, administrative boundaries, physical landmarks | `place_type`, `region_or_continent`, `administrative_level`, `geographic_feature` |
| **3. Organizations / Institutions** | Corporate bodies, state agencies, political parties, public bodies | `organization_type`, `industry_or_sector`, `scale_or_stage`, `legal_status` |
| **4. History and Events** | Time-bound milestones, elections, crises, recurring festivals | `event_type`, `era_or_century`, `geographic_scope`, `event_status` |
| **5. Culture and the Arts** | Creative works, music, entertainment, sports, cultural customs | `medium`, `genre`, `language_or_culture`, `era_or_movement` |
| **6. Society and Human Activities** | Legal, political, economic, educational, religious frameworks | `domain`, `system_type`, `governance_scope` |
| **7. Science and Technology** | Academic disciplines, engineering feats, medicine, digital tools | `field`, `discipline_subgroup`, `application_type` |
| **8. Concepts and Topics** | Abstract ideas, philosophical paradigms, cultural doctrines | `abstract_domain`, `complexity_level`, `paradigm` |

---

## 📊 Dataset Structure

| Column | Type | Description |
| :--- | :--- | :--- |
| `phrase` | string | The named entity text as observed in Ghanaian news |
| `count` | int | Number of times the entity appeared |
| `description` | string | Short contextual description of the entity |
| `category` | string | One of the 8 canonical broad categories |
| `primary_facet` | string | Top-level facet for single-column sorting/grouping (e.g. `Politician`, `City`) |
| `facets` | dict / struct | Dictionary of non-empty facet dimensions with lists of values |
| `tags` | list[string] | 3–5 concise search tags and keyword aliases |
| `all_facets_flat` | list[string] | Flattened `dimension:value` strings for indexed faceted search |

### Example Record

```json
{
  "phrase": "Nana Akufo-Addo",
  "count": 13448,
  "description": "President Akufo-Addo refers to Nana Akufo-Addo, who served as President of Ghana from 2017 to 2025 under the NPP.",
  "category": "People / Humans",
  "primary_facet": "Politician",
  "facets": {
    "occupation": ["Politician", "Lawyer"],
    "nationality_or_region": ["Ghanaian"],
    "era": ["21st Century", "Living people"],
    "role_or_achievement": ["Head of State", "President"],
    "affiliation": ["New Patriotic Party"]
  },
  "tags": ["Nana Akufo-Addo", "Ghana President", "NPP", "Politician"],
  "all_facets_flat": [
    "occupation:Politician",
    "occupation:Lawyer",
    "nationality_or_region:Ghanaian",
    "role_or_achievement:Head of State",
    "affiliation:New Patriotic Party"
  ]
}
```

---

## 🔍 Faceted Browsing & Filtering (CLI & Python)

A dedicated query module (`scripts/faceted_browser.py`) allows exploring and sorting the dataset:

### CLI Examples

```bash
# View breakdown of categories
python3 scripts/faceted_browser.py --summary

# Filter by broad category
python3 scripts/faceted_browser.py --category "People / Humans" --limit 20

# Filter by specific facet
python3 scripts/faceted_browser.py --facet "occupation:Politician"
python3 scripts/faceted_browser.py --facet "place_type:City"
python3 scripts/faceted_browser.py --facet "organization_type:Political Party"

# Get facet distribution breakdown
python3 scripts/faceted_browser.py --breakdown "Geography and Places:place_type"

# Search by tag
python3 scripts/faceted_browser.py --tag "Ashanti"
```

### Python API Example

```python
from scripts.faceted_browser import EntityDatasetExplorer

explorer = EntityDatasetExplorer("output/ghana_entities_enriched.parquet")

# 1. Filter by category
people = explorer.filter_by_category("People / Humans")

# 2. Filter under facets
musicians = explorer.filter_by_facet("occupation", "Musician")
cities = explorer.filter_by_facet("place_type", "City")

# 3. Hierarchical sort: Category -> Facet -> Count
sorted_df = explorer.sort_entities(by=["category", "primary_facet", "count"], ascending=[True, True, False])
print(sorted_df[["phrase", "category", "primary_facet", "count"]].head(10))
```

---

## ⚡ Running the Enrichment Pipeline

The pipeline uses the Google Gemini API with asynchronous batching, rate-limit backoff, and JSONL checkpointing.

```bash
# Run locally (or with limit for testing)
python3 scripts/enrich_entities_gemini.py --batch-size 25 --concurrency 5 --output-dir output

# Run on the remote H200 GPU instance (background tmux session)
ssh h200 "/mnt/volume_d2wey28/projects/ghana-named-entities/scripts/run_enrichment_h200.sh"

# Monitor progress on H200
ssh h200 "/mnt/volume_d2wey28/projects/ghana-named-entities/scripts/monitor_enrichment.sh"

# Stop gracefully on H200 (saves checkpoint)
ssh h200 "/mnt/volume_d2wey28/projects/ghana-named-entities/scripts/stop_enrichment_h200.sh"
```

---

## 🧪 Testing

Run automated tests verifying schema validation, primary facet resolution, and faceted search:

```bash
pytest tests/test_enrichment_and_facets.py
```

---

## 📄 License & Attribution

Creative Commons Attribution 4.0 International (CC BY 4.0).  
Published by the **Ghana NLP Community**.
