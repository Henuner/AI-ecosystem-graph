---
license: apache-2.0
task_categories:
- image-text-to-text
tags:
- gui
- grounding
- multimodal
library_name: datasets
---

# UGround-WebHybrid-8K

This dataset is a curated 8K-sample subset from the original [UGround-V1-Data (Web-Hybrid)](https://huggingface.co/datasets/osunlp/UGround-V1-Data), as mentioned in our paper. It serves as part of the training corpus for GUI grounding tasks, focusing on diverse web interface screenshots across resolutions and aspect ratios.

## Paper and Code

*   **Paper**: [ZonUI-3B: A Lightweight Vision-Language Model for Cross-Resolution GUI Grounding](https://huggingface.co/papers/2506.23491)
*   **Code**: [https://github.com/zonghanHZH/ZonUI-3B](https://github.com/zonghanHZH/ZonUI-3B)

## Dataset Details

- **Source**: Sampled from [UGround-V1-Data (Web-Hybrid)](https://huggingface.co/datasets/osunlp/UGround-V1-Data)
- **Domain**: Web GUI screenshots
- **Diversity**: Simulated views from mobile, tablet, and desktop with varying resolutions and aspect ratios
- **Use case**: GUI grounding pretraining

## Sample Usage

To download this dataset locally using `git lfs`:

```bash
git lfs install
git clone https://huggingface.co/datasets/zonghanHZH/UGround-V1-8k
```

## Citation

If you use this dataset, please cite the following paper:

```
@misc{hsieh2025zonui3b,
  title        = {ZonUI-3B: A Lightweight Vision-Language Model for Cross-Resolution GUI Grounding},
  author       = {Hsieh, ZongHan and Wei, Tzer-Jen and Yang, ShengJing},
  year         = {2025},
  howpublished = {\url{https://arxiv.org/abs/2506.23491}},
  note         = {arXiv:2506.23491 [cs.CV], version 2, last revised 1 Jul 2025}
}
```