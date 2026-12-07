---
title: CT-RATE Dataset
license: cc-by-nc-sa-4.0
task_categories:
- image-to-text
- text-to-image
- image-classification
- question-answering
- visual-question-answering
- zero-shot-classification
language:
- en 
tags:
- chest-ct
- radiology
- science
- huggingscience
- 3d-medical-imaging
- medical
- ct-rate
- multimodal
- vision-language
- healthcare
- diagnostic-imaging
- computer-vision
- foundation-model
size_categories:
- 10K<n<100K
pretty_name: "CT-RATE: Chest CT Volumes with Radiology Reports"
extra_gated_prompt: >
  ## Terms and Conditions for Using the CT-RATE Dataset


  **1. Acceptance of Terms**

  Accessing and using the CT-RATE dataset implies your agreement to these terms
  and conditions. If you disagree with any part, please refrain from using the
  dataset.


  **2. Permitted Use**

  - The dataset is intended solely for academic, research, and educational
  purposes.

  - Any commercial exploitation of the dataset without prior permission is
  strictly forbidden.

  - You must adhere to all relevant laws, regulations, and research ethics,
  including data privacy and protection standards.


  **3. Data Protection and Privacy**

  - Acknowledge the presence of sensitive information within the dataset and
  commit to maintaining data confidentiality.

  - Direct attempts to re-identify individuals from the dataset are prohibited.

  - Ensure compliance with data protection laws such as GDPR and HIPAA.


  **4. Attribution**

  - Cite the dataset and acknowledge the providers in any publications resulting
  from its use.

  - Claims of ownership or exclusive rights over the dataset or derivatives are
  not permitted.


  **5. Redistribution**

  - Redistribution of the dataset or any portion thereof is not allowed.

  - Sharing derived data must respect the privacy and confidentiality terms set
  forth.


  **6. Disclaimer**

  The dataset is provided "as is" without warranty of any kind, either expressed
  or implied, including but not limited to the accuracy or completeness of the
  data.


  **7. Limitation of Liability**

  Under no circumstances will the dataset providers be liable for any claims or
  damages resulting from your use of the dataset.


  **8. Access Revocation**

  Violation of these terms may result in the termination of your access to the
  dataset.


  **9. Amendments**

  The terms and conditions may be updated at any time; continued use of the
  dataset signifies acceptance of the new terms.


  **10. Governing Law**

  These terms are governed by the laws of the location of the dataset providers,
  excluding conflict of law rules.


  **Consent:**

  Accessing and using the CT-RATE dataset signifies your acknowledgment and
  agreement to these terms and conditions.
extra_gated_fields:
  Name: text
  Institution: text
  Email: text
  I have read and agree with Terms and Conditions for using the CT-RATE dataset: checkbox
configs:
- config_name: labels
  data_files:
  - split: train
    path: dataset/multi_abnormality_labels/train_predicted_labels.csv
  - split: validation
    path: dataset/multi_abnormality_labels/valid_predicted_labels.csv
- config_name: reports
  data_files:
  - split: train
    path: dataset/radiology_text_reports/train_reports.csv
  - split: validation
    path: dataset/radiology_text_reports/validation_reports.csv
- config_name: metadata
  data_files:
  - split: train
    path: dataset/metadata/train_metadata.csv
  - split: validation
    path: dataset/metadata/validation_metadata.csv
---
<div style="margin: 1rem 0; padding: 1rem 1.5rem; background: white; box-shadow: 0 0.4rem 0.8rem rgba(0,0,0,0.08); border-radius: 0.8rem; text-align: center; color: black;">

  <p style="font-size: 1.35rem; font-weight: 700; margin: 0 0 0.4rem 0;">
    The CT-RATE Team organizes the VLM3D Challenge
  </p>

  <p style="font-size: 0.95rem; margin: 0;">
    <strong>VLM3D 2026 (2nd Edition)</strong> → Challenge Finals at MICCAI 2026<br>
    <strong>VLM3D 2025 (1st Edition)</strong> → Challenge Finals at MICCAI 2025 • Workshop at ICCV 2025
  </p>

</div>

<div style="margin: 1rem 0; padding: 1rem 1.5rem; background: white; box-shadow: 0 0.4rem 0.8rem rgba(0,0,0,0.08); border-radius: 0.8rem; text-align: center; color: black;">

  <p style="font-size: 1.35rem; font-weight: 700; margin: 0 0 0.4rem 0;">
    The CT-RATE Team is developing FORA to generate reports for any CT scan
  </p>

  <p style="font-size: 0.95rem; margin: 0 0 0.4rem 0;">
    FORA drafts radiology reports and links findings to the corresponding regions in the scan.
  </p>

  <p style="font-size: 0.9rem; margin: 0;">
    <a href="https://arxiv.org/abs/2611.32823">Paper</a> &nbsp; | &nbsp;
    <a href="https://huggingface.co/datasets/Forithmus/FORA">Chest X-ray Dataset</a> &nbsp; | &nbsp;
    <a href="https://research.forithmus.com/">FORA Benchmark</a> &nbsp; | &nbsp;
    <a href="https://litera.forithmus.com/">Explore in Litera</a> &nbsp; | &nbsp;
    <a href="https://api.forithmus.com/">API</a>
  </p>

</div>

<div style="margin: 1rem 0; padding: 1rem 1.5rem; background: white; box-shadow: 0 0.4rem 0.8rem rgba(0,0,0,0.08); border-radius: 0.8rem; text-align: center; color: black;">

  <p style="font-size: 1.35rem; font-weight: 700; margin: 0 0 0.4rem 0;">
    The CT-RATE Team is developing the MR-RATE Dataset
  </p>

  <p style="font-size: 0.95rem; margin: 0 0 0.4rem 0;">
    A large-scale brain MRI dataset with paired radiology reports for training 3D vision-language models.
  </p>

  <p style="font-size: 0.9rem; margin: 0;">
    <a href="https://github.com/forithmus/MR-RATE">GitHub</a> &nbsp; | &nbsp;
    <a href="https://huggingface.co/datasets/Forithmus/MR-RATE/">Dataset</a> &nbsp; | &nbsp;
    <a href="https://mrrate.forithmus.com/">Metadata Dashboard</a>
  </p>

</div>

# [Generalist Foundation Models from a Multimodal Dataset for 3D Computed Tomography](https://arxiv.org/abs/2403.17834)

Welcome to the official page for [our paper](https://arxiv.org/abs/2403.17834), which introduces **CT-RATE**—a pioneering dataset in 3D medical imaging that uniquely pairs textual data with image data focused on chest CT volumes. Here, you will find the CT-RATE dataset, comprising chest CT volumes paired with corresponding radiology text reports, multi-abnormality labels, and metadata, all freely accessible to researchers.

## CT-RATE: A novel dataset of chest CT volumes with corresponding radiology text reports
<p align="center">
  <img src="https://github.com/ibrahimethemhamamci/CT-CLIP/blob/main/figures/CT-RATE.png?raw=true" width="100%">
</p>

A major challenge in computational research in 3D medical imaging is the lack of comprehensive datasets. Addressing this issue, we present CT-RATE, the first 3D medical imaging dataset that pairs images with textual reports. CT-RATE consists of 25,692 non-contrast chest CT volumes, expanded to 50,188 through various reconstructions, from 21,304 unique patients, along with corresponding radiology text reports, multi-abnormality labels, and metadata.
We divided the cohort into two groups: 20,000 patients were allocated to the training set and 1,304 to the validation set. Our folders are structured as split_patientID_scanID_reconstructionID. For instance, "valid_53_a_1" indicates that this is a CT volume from the validation set, scan "a" from patient 53, and reconstruction 1 of scan "a". This naming convention applies to all files.

## CT-CLIP: CT-focused contrastive language-image pre-training framework
<p align="center">
  <img src="https://github.com/ibrahimethemhamamci/CT-CLIP/blob/main/figures/CT-CLIP.png?raw=true" width="100%">
</p>

Leveraging CT-RATE, we developed CT-CLIP, a CT-focused contrastive language-image pre-training framework. As a versatile, self-supervised model, CT-CLIP is designed for broad application and does not require task-specific training. Remarkably, CT-CLIP outperforms state-of-the-art, fully supervised methods in multi-abnormality detection across all key metrics, thus eliminating the need for manual annotation. We also demonstrate its utility in case retrieval, whether using imagery or textual queries, thereby advancing knowledge dissemination.
Our complete codebase is openly available on [our official GitHub repository](https://github.com/ibrahimethemhamamci/CT-CLIP).

## CT-CHAT: Vision-language foundational chat model for 3D chest CT volumes
<p align="center">
  <img src="https://github.com/ibrahimethemhamamci/CT-CHAT/blob/main/figures/CTCHAT-demo.gif?raw=true" width="100%">
</p>



Leveraging [the VQA dataset](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE/tree/main/dataset/vqa) derived from CT-RATE and pretrained 3D vision encoder from CT-CLIP, we developed CT-CHAT, a multimodal AI assistant designed to enhance the interpretation and diagnostic capabilities of 3D chest CT imaging. Building on the strong foundation of CT-CLIP, it integrates both visual and language processing to handle diverse tasks like visual question answering, report generation, and multiple-choice questions. Trained on over 2.7 million question-answer pairs from CT-RATE, it leverages 3D spatial information, making it superior to 2D-based models. CT-CHAT not only improves radiologist workflows by reducing interpretation time but also delivers highly accurate and clinically relevant responses, pushing the boundaries of 3D medical imaging tasks.
Our complete codebase is openly available on [our official GitHub repository](https://github.com/ibrahimethemhamamci/CT-CHAT).

## Citing Us
When using this dataset, please consider citing the following related papers:

```
  1. @article{hamamci2026generalist,
      title={Generalist foundation models from a multimodal dataset for 3D computed tomography},
      author={Hamamci, Ibrahim Ethem and Er, Sezgin and Wang, Chenyu and Almas, Furkan and Simsek, Ayse Gulnihan and Esirgun, Sevval Nil and Dogan, Irem and Durugol, Omer Faruk and Hou, Benjamin and Shit, Suprosanna and others},
      journal={Nature Biomedical Engineering},
      pages={1--19},
      year={2026},
      publisher={Nature Publishing Group UK London}
}


  2. @inproceedings{hamamci2024generatect,
      title={Generatect: Text-conditional generation of 3d chest ct volumes},
      author={Hamamci, Ibrahim Ethem and Er, Sezgin and Sekuboyina, Anjany and Simsar, Enis and Tezcan, Alperen and Simsek, Ayse Gulnihan and Esirgun, Sevval Nil and Almas, Furkan and Do{\u{g}}an, Irem and Dasdelen, Muhammed Furkan and others},
      booktitle={European Conference on Computer Vision},
      pages={126--143},
      year={2024},
      organization={Springer}
}


  3. @inproceedings{hamamci2024ct2rep,
      title={Ct2rep: Automated radiology report generation for 3d medical imaging},
      author={Hamamci, Ibrahim Ethem and Er, Sezgin and Menze, Bjoern},
      booktitle={International Conference on Medical Image Computing and Computer-Assisted Intervention},
      pages={476--486},
      year={2024},
      organization={Springer}
}

  4. @inproceedings{hamamci2025bettertokensbetter3d,
      title={Better Tokens for Better 3D: Advancing Vision-Language Modeling in 3D Medical Imaging},
      author={Hamamci, Ibrahim Ethem and Er, Sezgin and Shit, Suprosanna and Reynaud, Hadrien and Yang, Dong and Guo, Pengfei and Edgar, Marc and Xu, Daguang and Kainz, Bernhard and Menze, Bjoern},
      booktitle={The Thirty-ninth Annual Conference on Neural Information Processing Systems}
}

  5. @inproceedings{hamamci2025crg,
      title={CRG Score: A Distribution-Aware Clinical Metric for Radiology Report Generation},
      author={Hamamci, Ibrahim Ethem and Er, Sezgin and Shit, Suprosanna and Reynaud, Hadrien and Kainz, Bernhard and Menze, Bjoern},
      booktitle={Medical Imaging with Deep Learning-Short Papers}
}


```

## Ethical Approval
For those who require ethical approval to apply for grants with this dataset, it can be accessed [here](./ethical_approval.PDF).

## License
We are committed to fostering innovation and collaboration in the research community. To this end, all elements of the CT-RATE dataset are released under a [Creative Commons Attribution (CC-BY-NC-SA) license](https://creativecommons.org/licenses/by-nc-sa/4.0/). This licensing framework ensures that our contributions can be freely used for non-commercial research purposes, while also encouraging contributions and modifications, provided that the original work is properly cited and any derivative works are shared under similar terms.

For commercial inquiries related to CT-RATE, please contact: contact@forithmus.com.

## Additional Documentation

To help you navigate and utilize the CT-RATE dataset effectively, we provide the following supplementary documents:

- 📂 **Dataset Structure Explanation**  
  A detailed guide explaining the organization and contents of each folder and file within the dataset is available [here](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE/blob/main/dataset/README.md).

- 🛠️ **Data Correction Notes**  
  Corrections such as intensity normalization and spacing adjustments — already available in the metadata CSV — have now been implemented directly in the provided NIfTI files. Full details can be found [here](https://huggingface.co/datasets/ibrahimhamamci/CT-RATE/blob/main/dataset/data_correction_note.md).

We recommend reviewing these documents before using the dataset for your research.

## Acknowledgments

We extend our gratitude to the Helmut Horten Foundation for their support, which made this work possible. We also sincerely thank Istanbul Medipol University Mega Hospital for their support and for providing the data. High-performance computing resources were provided in part by the Erlangen National High Performance Computing Center (NHR@FAU) at Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU), under the NHR projects b143dc and b180dc. NHR is funded by federal and Bavarian state authorities, and NHR@FAU hardware is partially funded by the German Research Foundation (DFG) – 440719683.