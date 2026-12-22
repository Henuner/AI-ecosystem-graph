---
size_categories:
- 100K<n<1M
task_categories:
- visual-question-answering
dataset_info:
  features:
  - name: id
    dtype: string
  - name: prompt
    dtype: string
  - name: models
    sequence: string
  - name: completions
    sequence:
    - name: annotations
      struct:
      - name: Helpfulness
        struct:
        - name: Rating
          dtype: string
        - name: Rationale
          dtype: string
      - name: Ethical Considerations
        struct:
        - name: Rating
          dtype: string
        - name: Rationale
          dtype: string
      - name: Visual Faithfulness
        struct:
        - name: Rating
          dtype: string
        - name: Rationale
          dtype: string
    - name: model
      dtype: string
    - name: response
      dtype: string
  - name: image
    dtype: image
  splits:
  - name: train
    num_bytes: 4409267841.752
    num_examples: 80258
  download_size: 4071846369
  dataset_size: 4409267841.752
configs:
- config_name: default
  data_files:
  - split: train
    path: data/train-*
---

# Dataset Card for VLFeedback

- **Homepage:** https://vlf-silkie.github.io/
- **Repository:** https://github.com/vlf-silkie/VLFeedback
- **Paper:** https://arxiv.org/abs/2312.10665

## Dataset Summary

VLFeedback is a **large-scale vision-language preference dataset**, annotated by GPT-4V. It consists of 80k multi-modal instructions from various souces that encompass various capabilities of LVLMs.

<p align="center">
  <img src="https://cdn-uploads.huggingface.co/production/uploads/622f103fc78da4c7ebd7c887/kDCFRInpUoEVLaK-1T1Bp.png" alt="fig1" width="60%"/>
</p>

We build a model pool of 12 LVLMs and each data sample contains 4 responses from different models. Each response is annotated in three aspects: **helpfulness**, **visual faithfulness**, and **ethical considerations**. The resulting preference dataset contains **more than 380k comparison pairs**.

<p align="center">
  <img src="https://cdn-uploads.huggingface.co/production/uploads/622f103fc78da4c7ebd7c887/zOLje1p2ytJ27Ml2kJKhI.png" alt="fig2" width="60%"/>
</p>

## Citation

```
@article{2023vlfeedback,
  author      = {Lei Li and Zhihui Xie and Mukai Li and Shunian Chen and Peiyi Wang and Liang Chen and  Yazheng Yang and  Benyou Wang and  Lingpeng Kong},
  title       = {Silkie: Preference Distillation for Large Visual Language Models},
  publisher   = {arXiv:2312.10665},
  year        = {2023}
}
```