---
dataset_info:
  config_name: default
  features:
    - name: image
      dtype:
        image:
          decode: false
    - name: xml_content
      dtype: string
    - name: filename
      dtype: string
    - name: project_name
      dtype: string
  splits:
  - name: train
    num_examples: 8022
    num_bytes: 109224022320
  download_size: 109224022320
  dataset_size: 109224022320
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train/**/*.parquet
tags:
  - image-to-text
  - htr
  - trocr
  - transcription
  - pagexml
license: mit
---

# Dataset Card for image-text_bullinger-autoren

This dataset was created using pagexml-hf converter from Transkribus PageXML data.

## Dataset Summary

This dataset contains 8022 samples across 1 split(s).

Geographical scope: Europe<br>Period: 1530-1600<br>Languages: Latin, Early Modern German<br>Type of document: Letters<br>Provenance: various archives<br>

### Projects Included

- 0008_Aberlin_Joachim
- 0049_Adlischwyler_Hans_Jakob
- 0066_Adlischwyler_Johannes
- 0152_Altieri_Baldassare
- 0164_Amerbach_Bonifacius
- 0179_Aquilomontanus_Hermann
- 0224_a_Lasco_Johannes
- 0257_Beyel_Werner
- 0260_Bucher_Melchior
- 0261_Buchser_Johannes
- 0278_Bartholomäus_Adam
- 0315_Bedrot_Jakob
- 0319_Belényesi_Gergely
- 0328_Bersius_Marcus
- 0330_Bertlin_Bartholomäus
- 0343_Biberli_Lienhart
- 0350_Bing_Simon
- 0351_Birck_Sixt
- 0391_Bitter_Dietrich
- 0392_Blarer_Ambrosius
- 0396_Blasius_Johannes
- 0403_Blankenheim_Lorenz
- 0405_Blarer_Thomas
- 0431_Boltz_Valentin
- 0437_Borrhaus_Martin
- 0459_Brennwald_Heinrich
- 0461_Brunner_Fridolin
- 0465_Brunner_Leonhard
- 0467_Bucer_Martin
- 0495_Bullinger_Heinrich
- 0505_Burcher_John
- 0506_Butler_John
- 0536_Caesarius_Johannes
- 0540_Calvin_Johannes
- 0578_Capito_Wolfgang
- 0581_Cassander_Georg
- 0599_Claudius_Matthias
- 0646_Coletto_Andrea
- 0654_Comander_Johannes
- 0659_Comte_Béat
- 0667_Cousin_Gilbert
- 0671_Coverdale_Miles
- 0703_Crodel_Markus
- 0714_Curione_Celio_Secondo
- 0756_Distel_Georg
- 0761_Danmatter_Christian
- 0840_Drome_Michael
- 0985_de_Hotot_Jean
- 0987_del_Prato_Bartolomeo
- 0991_Edelmann_Martin
- 1001_Eliott_Nicholas
- 1010_Erb_Matthias
- 1039_Euander_Benedikt
- 1041_Edlibach_Hans
- 1045_Fischer_Ulrich
- 1047_Frosch_Johannes
- 1049_Farel_Guillaume
- 1055_Frecht_Martin
- 1056_Frick_Konrad
- 1057_Fuchs_Peter
- 1083_Schmid_aus_Bergheim_Johannes
- 1184_Frey_Johannes_Leopold
- 1185_Frey_Johann_Leopold
- 1188_Frey_Johannes
- 1214_Fries_Johannes
- 1218_Frölich_Georg
- 1250_Furtmüller_Johann_Valentin
- 1262_Gallicius_Philipp
- 1278_Gast_Johannes
- 1286_Gessner_Konrad
- 1309_Grübel_Sebastian
- 1365_Grynäus_Simon
- 1381_Gwalther_Rudolf
- 1384_Geldenhauer_Gerhard
- 1385_Gering_Beat
- 1387_Gassner_Thomas
- 1388_Guldi_Niklaus
- 1391_Haller_Berchtold
- 1393_Hegner_Gebhart
- 1395_Hewer_Jakob
- 1396_Hirt_Balthasar
- 1399_Huber_Peter
- 1402_Im_Haag_Peter
- 1406_Haller_Sulpitius
- 1407_Heim_Luzi
- 1409_Hentius_Martin
- 1410_Herbrot_Jakob
- 1414_Hindermann_Heinrich
- 1417_Hospinian_Leonhard
- 1419_Haab_Johannes
- 1445_Haller_Johannes
- 1453_Haller_Wolfgang
- 1456_Happel_Wigand
- 1458_Hardenberg_Albert
- 1548_Hilles_Richard_____
- 1553_Hochholzer_Christian
- 1560_Hooper_John
- 1569_Hospinian_Christian
- 1571_Hospinian_Johannes
- 1753_Jud_Leo
- 1758_Kilchrat_Hans
- 1760_Kromer_Benedikt
- 1761_Kuster_Heinrich
- 1764_Kambli_Johannes
- 1767_Kappeler_Veit
- 1780_Keller_Diethelm
- 1804_Kilchmeyer_Jodocus
- 1810_Klauser_Konrad
- 1837_König_Nikolaus
- 1857_Kappeler_d_J__Veit
- 1858_Karlstadt_Andreas
- 1860_Keller_Michael
- 1863_Knight_Thomas
- 1864_Kolin_Peter
- 1866_Kunz_Peter
- 1868_Lüthi_Heinrich
- 1884_Lavater_Ludwig
- 1888_Lavater_Hans_Rudolf
- 1903_Lening_Johannes
- 1915_Lindauer_Bernhard
- 1999_Lüthard_Konrad
- 2000_Maler_Hans
- 2003_Muntprat_Heinrich
- 2004_Mutschli_Hans
- 2005_Mösel_Wolfgang
- 2013_Müller_gen__Maier_Nikolaus
- 2095_Melanchthon_Philipp
- 2115_Meyer_Lorenz
- 2229_Musculus_Wolfgang
- 2234_Myconius_Oswald
- 2237_Mötteli_Martin
- 2258_Macarius_Joseph
- 2261_Maurer_Georg
- 2262_Medmann_Peter
- 2263_Megander_Kaspar
- 2264_Melander_Dionysius
- 2268_Müller_Bartholomäus
- 2272_Meyer_Jakob
- 2293_Frey_Hans_Rudolf
- 2300_von_Ulm_Heinrich
- 2302_Negri_Francesco
- 2319_Naogeorg_Thomas
- 2380_Oporin_Johannes
- 2441_Oechsli_Ludwig
- 2442_Oekolampad_Johannes
- 2444_Pfiffer_Heinrich
- 2446_Partridge_Nicholas
- 2448_Pergener_Oswald
- 2449_Peutinger_Claudius_Pius
- 2452_Piscatorius_Johannes
- 2455_Pistorius_Johannes
- 2458_Platter_Thomas
- 2508_Pellikan_Konrad
- 2594_Pfister_Nikolaus
- 2608_Pincier_Johannes
- 2629_Pontisella_Johannes
- 2700_Ratgeb_Hans
- 2804_Ryhiner_Heinrich
- 2806_Regel_Johannes
- 2807_Renato_Camillo
- 2808_Rhellikan_Johannes
- 2810_Ritter_Erasmus
- 2812_Ruman_Thoman
- 2817_Reublin_Wilhelm
- 2820_Sam_Konrad
- 2821_Schappeler_Christoph
- 2822_Schlittler_Heinrich
- 2823_Schmid_Andreas
- 2825_Schütz_Benedikt
- 2826_Sellarius_Heinrich
- 2828_Spörli_Konrad
- 2829_Stadler_Georg
- 2834_Stoll_Heinrich
- 2836_Strübi_Heinrich
- 2838_Schmid_Erasmus
- 2839_Schmid_Felix
- 2841_Schnyder_Peter
- 2845_Schwenckfeld_Kaspar
- 2846_Seger_Martin
- 2847_Spaldinus_Johannes_Arlius
- 2851_Stoll_Balthasar
- 2916_Schertlin_Sebastian
- 2943_Schuler_Gervasius
- 2958_Serin_Leonhard
- 2977_Simler_Josias
- 2982_Simler_Peter
- 3025_Stancaro_Francesco
- 3067_Stumpf_Johannes
- 3088_Sturm_Johannes
- 3099_Sulzer_Simon
- 3130_Stier_Sigismund
- 3138_Thamer_Theobald
- 3147_Thomann_Heinrich
- 3175_Toxites_Michael
- 3181_Traheron_Bartholomew
- 3199_Tschudi_Ägidius
- 3206_Tschudi_Valentin
- 3239_Tillmann_Bernhard
- 3240_Trebellio_Teodosio
- 3306_Vadian_Joachim
- 3410_Vermigli_Peter_Martyr
- 3429_Viret_Pierre
- 3446_Vogler_Hans
- 3462_Volmar_Melchior
- 3481_Vogt_Simprecht
- 3493_von_Cham_Bernhard
- 3700_von_Rümlang_Eberhard
- 3858_von_Landenberg_Hans
- 3860_von_Meggen_Jost
- 3872_Warner_Francis
- 3873_Weingartner_Rudolf
- 3875_Werdmüller_Otto
- 3876_Werdmüller_Ulrich
- 3877_Westerburg_Gerhard
- 3878_Widenhuber_Hans
- 3889_Wyttenbach_Niklaus
- 3891_Wäber_Johannes
- 3927_Welser_Hans
- 3938_Wick_Johann_Jakob
- 3963_Wimpfer_Georg
- 3964_Winzürn_Johannes
- 3988_Wolf_Johannes
- 4021_Wagner_Johannes
- 4023_Wetter_Wolfgang
- 4025_Wirz_Melchior
- 4027_Wirz_Ulrich
- 4030_Wähinger_Hans
- 4033_Zehnder_Johannes
- 4034_Zipperli_Hans
- 4079_Zwick_Johannes
- 4107_Zili_Dominik
- 4112_thom_Camph_Gerhard
- 4710_Enzinas_Francisco_de
- TRAINING_VALIDATION_SET_2022-05-19__Bullinger_comb_M1
- TRAINING_VALIDATION_SET_Blarer_Ambriosius__Proj_Bullinger
- TRAINING_VALIDATION_SET_Blasius_Johannes__Proj_Bullinger
- TRAINING_VALIDATION_SET_Borrhaus_Martin__Proj_Bullinger
- TRAINING_VALIDATION_SET_Brunner_Fridolin__Proj_Bullinger
- TRAINING_VALIDATION_SET_Bucer_Martin__Proj_Bullinger
- TRAINING_VALIDATION_SET_Bullinger_Heinrich__Proj_Bullinger
- TRAINING_VALIDATION_SET_Bullinger_Heinrich__Proj_Bullinger--mitBasemodel
- TRAINING_VALIDATION_SET_Curione_Celio_Secondo__Proj_Bullinger
- TRAINING_VALIDATION_SET_Grynäus_Simon__Proj_Bullinger
- TRAINING_VALIDATION_SET_Gwalther_Rudolf__Proj_Bullinger
- TRAINING_VALIDATION_SET_Haller_Berchtold__Project-Bullinger
- TRAINING_VALIDATION_SET_Haller_Johannes__Proj_Bullinger
- TRAINING_VALIDATION_SET_Hilles_Richard__Proj_Bullinger
- TRAINING_VALIDATION_SET_Hochholzer_Christian__Proj_Bullinger
- TRAINING_VALIDATION_SET_Karlstadt_Andreas__Proj_Bullinger
- TRAINING_VALIDATION_SET_Megander_Kaspar__Proj_Bullinger
- TRAINING_VALIDATION_SET_Myconius_Oswald__Proj_Bullinger
- TRAINING_VALIDATION_SET_Schuler_Gervasius__Proj_Bullinger
- TRAINING_VALIDATION_SET_Vadian__Proj_Bullinger
- TRAINING_VALIDATION_SET_Vogt_Simprecht__Project-Bullinger
- TRAINING_VALIDATION_SET_Zwick_Johann__Proj_Bullinger
- TRAINING_VALIDATION_SET_von_Rümlang__Proj_Bullinger

## Dataset Structure

### Data Splits

- **train**: 8022 samples

### Dataset Size

- Approximate total size: 104164.14 MB
- Total samples: 8022

### Features

- **image**: `Image(mode=None, decode=False)`
- **xml_content**: `Value('string')`
- **filename**: `Value('string')`
- **project_name**: `Value('string')`

## Data Organization

Data is organized as parquet shards by split and project:
```
data/
├── <split>/
│   └── <project_name>/
│       └── <timestamp>-<shard>.parquet
```

The HuggingFace Hub automatically merges all parquet files when loading the dataset.

## Usage

```python
from datasets import load_dataset

# Load entire dataset
dataset = load_dataset("dh-unibe/image-text_bullinger-autoren") 

# Load specific split
train_dataset = load_dataset("dh-unibe/image-text_bullinger-autoren", split="train")
```
