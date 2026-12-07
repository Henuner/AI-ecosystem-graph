---
license: mit
task_categories:
- image-text-to-text
- text-to-image
dataset_info:
- config_name: conversations
  features:
  - name: image
    dtype: image
  - name: dialogs
    list:
    - name: user
      dtype: string
    - name: assistant
      dtype: string
  splits:
  - name: train
    num_bytes: 351831322853.5486
    num_examples: 3097740
  - name: val
    num_bytes: 43978895353.92045
    num_examples: 387217
  - name: test
    num_bytes: 43979176718.32295
    num_examples: 387219
  download_size: 439101184341
  dataset_size: 439789394925.792
- config_name: image_caption
  features:
  - name: image
    dtype: image
  - name: dialogs
    list:
    - name: user
      dtype: string
    - name: assistant
      dtype: string
  splits:
  - name: train
    num_bytes: 514976223866.5531
    num_examples: 4479798
  - name: val
    num_bytes: 64372025203.020226
    num_examples: 559974
  - name: test
    num_bytes: 64372203036.01667
    num_examples: 559976
  download_size: 643551910087
  dataset_size: 643720452105.5901
configs:
- config_name: conversations
  data_files:
  - split: train
    path: conversations/train-*
  - split: val
    path: conversations/val-*
  - split: test
    path: conversations/test-*
- config_name: image_caption
  data_files:
  - split: train
    path: image_caption/train-*
  - split: val
    path: image_caption/val-*
  - split: test
    path: image_caption/test-*
---

# RobotDesign1M: A Large-scale Dataset for Robot Design Understanding

RobotDesign1M is a large-scale, multimodal dataset for **robot design understanding**, built from image–text data curated from scientific literature across a wide range of robotics domains. It is designed to support research on design-aware foundation models, including design image generation, visual question answering about designs, and design image retrieval.

- 📄 **Paper:** [RobotDesign1M: A Large-scale Dataset for Robot Design Understanding (arXiv:2503.06796)](https://arxiv.org/abs/2503.06796)
- 🌐 **Project page:** https://airvlab.github.io/robotdesign1m/
- 🤗 **Dataset:** https://huggingface.co/datasets/Fsoft-AIC/RobotDesign1M
- 🏆 **Venue:** Accepted at IROS 2026

## Dataset Summary

Robot design is a complex and time-consuming process that requires specialized expertise. Gaining a deeper understanding of robot design data can enable applications such as automated design generation, retrieving example designs from text, and AI-powered design assistants. Progress in this area has been limited by the lack of large-scale design datasets.

RobotDesign1M addresses this gap with multimodal samples extracted from scientific documents. Each sample links a robot design image to associated text — provided either as **image captions** or as **multi-turn question–answer dialogs** for visual-instruction tuning.

## Citation

```bibtex
@inproceedings{le2026robotdesign1m,
  title={RobotDesign1M: A Large-scale Dataset for Robot Design Understanding},
  author={Le, Tri and Nguyen, Toan and Tran, Quang and Nguyen, Quang and Huang, Baoru and Nguyen, Hoan and Vu, Minh Nhat and Ta, Tung D. and Nguyen, Anh},
  booktitle={2026 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  year={2026},
  organization={IEEE}
}
```

## Authors

Tri Le¹, Toan Nguyen¹, Quang Tran², Quang Nguyen¹, Baoru Huang², Hoan Nguyen³, Minh Nhat Vu⁴, Tung D. Ta⁵, Anh Nguyen²

¹FPT Software AI Center · ²University of Liverpool · ³VNU-HCM University of Information Technology · ⁴Automation & Control Institute · ⁵University of Tokyo