---
license: mit
task_categories:
- question-answering
- text-generation
language:
- tr
tags:
- medical
- health
- turkish
pretty_name: Patient Doctor Q&A TR 297929
size_categories:
- 100K<n<1M
configs:
- config_name: default
  default: true
  data_files:
  - split: train
    path: train.csv
  - split: test
    path: test.csv
---

# Patient Doctor Q&A TR 297929 Veri Kümesi

Patient Doctor Q&A TR 297929, Patient Doctor Q&A TR [**19583**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-19583), [**5695**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-5695), [**95588**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-95588), [**164482**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-164482) veri kümelerinin birleştirilmiş ve karıştırılmış hâlidir.

Bu veri kümesinin eski adı **Patient Doctor Q&A TR 321179** idi. Temizlik sonrası satır sayısı değiştiği için yeniden adlandırıldı.

## Dosyalar

| Dosya | Bölüm | Satır | Açıklama |
|---|---|---|---|
| `train.csv` | train | 268.004 | Birleştirilmiş ve karıştırılmış veri. |
| `test.csv` | test | 29.925 | Birleştirilmiş ve karıştırılmış veri. |

## Sütunlar

* `question`: Hastanın sorusu
* `answer`: Doktorun cevabı

## Nasıl Üretildi

Aşağıdaki temiz dosyalar birleştirildi (`scripts/birlesik_uret.py`). Her kaynak veri kümesi seed 42 ile karıştırıldı ve ilk %10'u (`int(0.1 * n)`) test çiftlerini belirledi. Aynı soru-cevap çiftine sahip tüm satırlar aynı bölüme kondu, böylece train ve test ayrıktır; hiçbir satır silinmedi. Her iki bölüm seed 42 ile karıştırıldı.

* 19583: `train.csv`
* 5695: `train.csv` + `test.csv`
* 95588: `train.csv` + `test.csv`
* 164482: `train_cleaned.csv` + `test_cleaned.csv`

Karıştırılmış dosyalar `df.sample(frac=1, random_state=42)` ile üretildi (pandas, sabit tohum 42).

## Kullanım

```python
from datasets import load_dataset

ds = load_dataset("kayrab/patient-doctor-qa-tr-297929")
```

## Sınırlamalar

* Veri gizliliği: Kişisel bilgiler temizlenmeye çalışıldı, ancak gözden kaçan kalıntılar olabilir.
* Cevap kalitesi değişkendir; cevaplar tıbbi tavsiye yerine geçmez.
* Makine tercümesi kaynaklı hatalar ve olası önyargılar bulunabilir.

## Alıntı

Bu veri kümesini kullanırsanız lütfen aşağıdaki gibi alıntı yapın:

```bibtex
@dataset{kayrab2024patient-doctor-qa-tr-297929,
  author       = {Muhammed Kayra Bulut},
  title        = {Patient Doctor Q&A TR 297929},
  year         = 2024,
  url          = {https://doi.org/10.5281/zenodo.12798933},
  doi          = {10.5281/zenodo.12798933}
}
```

# Patient Doctor Q&A TR 297929 Dataset

Patient Doctor Q&A TR 297929 is a merged and shuffled combination of the Patient Doctor Q&A TR [**19583**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-19583), [**5695**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-5695), [**95588**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-95588), [**164482**](https://huggingface.co/datasets/kayrab/patient-doctor-qa-tr-164482) datasets.

This dataset was formerly named **Patient Doctor Q&A TR 321179**. It was renamed because the row count changed after cleaning.

## Files

| File | Split | Rows | Description |
|---|---|---|---|
| `train.csv` | train | 268,004 | Merged and shuffled data. |
| `test.csv` | test | 29,925 | Merged and shuffled data. |

## Columns

* `question`: Patient question
* `answer`: Doctor answer

## How It Was Built

The cleaned files below were merged (`scripts/birlesik_uret.py`). Each source dataset was shuffled with seed 42 and its first 10% (`int(0.1 * n)`) defined the test pairs. All rows with the same question-answer pair went to the same split, so train and test are disjoint; no row was dropped. Both splits were shuffled with seed 42.

* 19583: `train.csv`
* 5695: `train.csv` + `test.csv`
* 95588: `train.csv` + `test.csv`
* 164482: `train_cleaned.csv` + `test_cleaned.csv`

Shuffled files were produced with `df.sample(frac=1, random_state=42)` (pandas, fixed seed 42).

## Usage

```python
from datasets import load_dataset

ds = load_dataset("kayrab/patient-doctor-qa-tr-297929")
```

## Limitations

* Data privacy: personal information was removed where found, but some residue may remain.
* Answer quality varies; answers are not a substitute for medical advice.
* Machine-translation errors and potential biases may be present.

## Citation

If you use this dataset, please cite it as follows:

```bibtex
@dataset{kayrab2024patient-doctor-qa-tr-297929,
  author       = {Muhammed Kayra Bulut},
  title        = {Patient Doctor Q&A TR 297929},
  year         = 2024,
  url          = {https://doi.org/10.5281/zenodo.12798933},
  doi          = {10.5281/zenodo.12798933}
}
```
