---
license: cc-by-4.0
task_categories:
- image-to-text
- text-generation
- image-text-to-text
size_categories:
- 1K<n<10K
---

# ViMed-PET-CT

## 📅 Update: April 23, 2026
🐛 **Bug Fixes:** Corrected field mismatches (blank/missing fields) and date/filename inconsistencies. Restored missing metadata for patient 1701 (Dec 2023).

✨ **New Feature:** Added English translations of reports (`/reports_en`) using `Gemma-4-26B-A4B-it`.

## ℹ️ About the dataset
🍴 Forked and optimized compression of [dacthai2807/ViMed-PET](https://huggingface.co/datasets/dacthai2807/ViMed-PET), converting `.npy` and chunked zip files into `.npz` files.

📝 Better annotation and guideline.

📂 Data includes **2017, 2018, 2019, and 2023**. Each patient contains:
- 👤 basic metadata: sex, height, weight
- 🩻 CT scan
- 🔥 PET scan
- 📄 generated report

🧪 A separate `medical_test_set/` folder is included.

## 📆 Year Coverage

- **2017:** August to December
- **2018:** All year except May and June
- **2019:** May, June, October, November, December
- **2023:** Whole year

## 📐 Scan Shape

- **CT:** `(512, 512)` per slice.
- **PET:** `(256, 256)` per splice.
- Number of slices depends on the patient, ranging from 207 to 551.

## 📋 Metadata

`metadata.csv` is used for dataset preview.

It contains:
- sex
- height
- weight
- year
- direct path to PET/CT
- direct path to reports in both VI/EN

## 📚 Citation

```bibtex
@misc{nguyen2026visionlanguagefoundationmodelmedical,
      title={Toward a Vision-Language Foundation Model for Medical Data: Multimodal Dataset and Benchmarks for Vietnamese PET/CT Report Generation}, 
      author={Huu Tien Nguyen and Dac Thai Nguyen and The Minh Duc Nguyen and Trung Thanh Nguyen and Thao Nguyen Truong and Huy Hieu Pham and Johan Barthelemy and Minh Quan Tran and Thanh Tam Nguyen and Quoc Viet Hung Nguyen and Quynh Anh Chau and Hong Son Mai and Thanh Trung Nguyen and Phi Le Nguyen},
      year={2026},
      eprint={2509.24739},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2509.24739}, 
}
```