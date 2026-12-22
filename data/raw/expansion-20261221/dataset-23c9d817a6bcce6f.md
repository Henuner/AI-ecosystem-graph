---
language:
- en
pretty_name: WebHarbor
viewer: false
tags:
- webharbor
- web-agent
- gui-agent
- computer-use-agents
- environments
- reinforcement-learning
task_categories:
- image-text-to-text
---

<h1 align="center">WebHarbor: Docking Real Websites for Evolving GUI Agent Environments</h1>

<h2 align="center">WebHarbor Environments</h2>

<p align="center">
  <a href="https://aiming-lab.github.io/WebHarbor/"><img src="https://img.shields.io/badge/Project-Page-0A7EA4.svg" alt="Project Page"></a>
  <a href="https://arxiv.org/abs/2611.03634"><img src="https://img.shields.io/badge/arXiv-2611.03634-b31b1b.svg" alt="arXiv"></a>
  <a href="https://github.com/aiming-lab/WebHarbor"><img src="https://img.shields.io/badge/Code-GitHub-181717.svg" alt="Code"></a>
  <a href="https://huggingface.co/ChilleD/WebHarbor-4B"><img src="https://img.shields.io/badge/🤗-WebHarbor--4B-blue.svg" alt="WebHarbor-4B"></a>
  <a href="https://hub.docker.com/r/wildawm/webharbor"><img src="https://img.shields.io/badge/Docker-wildawm%2Fwebharbor-2496ED.svg" alt="Docker Images"></a>
</p>

<p align="left">
  <b>WebHarbor</b> brings 153 real websites offline. Amazon, Booking, GitHub, BBC News and 149 more are reconstructed as executable, Dockerized environments with their real look, product images, logins, carts and bookings. Every environment ships with its own seeded database and resets to the exact same state in seconds. The suite comes with 3,518 tasks graded by deterministic verifiers, for reproducible evaluation and reinforcement learning of GUI web agents. An agent trained only inside WebHarbor, <a href="https://huggingface.co/ChilleD/WebHarbor-4B">WebHarbor-4B</a>, transfers to the live web with a 75.8 average on WebVoyager and Online-Mind2Web, the best among the open-source web agents compared.
</p>

---

## 🔮 Resources

| Resource | Link |
|---|---|
| 🌐 Project page | [WebHarbor](https://aiming-lab.github.io/WebHarbor/) |
| 📄 Paper | [arXiv:2611.03634](https://arxiv.org/abs/2611.03634) |
| 💻 Code (environments, evaluation) | [WebHarbor repository](https://github.com/aiming-lab/WebHarbor) |
| 📦 Environments | [ChilleD/WebHarbor](https://huggingface.co/datasets/ChilleD/WebHarbor) |
| 🐳 Docker images | [wildawm/webharbor](https://hub.docker.com/r/wildawm/webharbor) |
| 🤖 WebHarbor-4B | [ChilleD/WebHarbor-4B](https://huggingface.co/ChilleD/WebHarbor-4B) |

## ✨ Highlights

| | |
|---|---|
| 🌐 Websites | **153** reconstructions of real web services across shopping, travel, finance, news, jobs, health and more |
| 🧩 Tasks | **3,518**, of which **1,117** require signing in and **1,253** change persistent state |
| 🖼️ Depth | per environment, on average **37.3** pages, **1,320** images and **6,600** lines of code, the most of any synthetic web environment suite we compared |
| ♻️ Reset | back to the seeded state in about **6 s**, byte-identical every time |
| 🤝 Community | built and reviewed with **57** contributors |

## 📦 What's in this dataset

The heavy assets of every environment, one gzipped tarball per website (153 tarballs, about 18 GB). Each `<site>.tar.gz` unpacks into `sites/<site>/` of the [WebHarbor repository](https://github.com/aiming-lab/WebHarbor) and restores:
- `instance_seed/<site>.db`, the seeded database that every reset returns to;
- `static/images/`, the site's images;
- `static/external_cache/`, where the site needs it.

The code repository pins the exact revision of this dataset in `.assets-revision`, so every code commit is reproducible against a fixed set of assets.

## 🔥 Quick start

Run all 153 environments from the prebuilt image:

```bash
export WEBSYN_CONTROL_TOKEN="$(python3 -c 'import secrets; print(secrets.token_urlsafe(48))')"
docker run -e WEBSYN_CONTROL_TOKEN -p 8101:8101 -p 40000-40152:40000-40152 wildawm/webharbor:latest
```

The websites are served on `http://localhost:40000` through `http://localhost:40152`. Or build from source, which pulls this dataset at the pinned revision:

```bash
git clone https://github.com/aiming-lab/WebHarbor && cd WebHarbor
./scripts/fetch_assets.sh            # all sites, or e.g. ./scripts/fetch_assets.sh amazon
./scripts/build.sh                   # docker build -t webharbor:dev .
```

See the [WebHarbor repository](https://github.com/aiming-lab/WebHarbor) for the site list, per-site resets and agent evaluation.

## Citation

WebHarbor is initiated by UNC-Chapel Hill and Microsoft, with contributions from the broader community. If you have any questions, please contact us via `webharborcomm at gmail dot com` or `zhaoyang at cs dot unc dot edu`.

If you find this work useful, please cite:

```bibtex
@article{wang2026webharbordockingrealwebsites,
      title={WebHarbor: Docking Real Websites for Evolving GUI Agent Environments}, 
      author={{WebHarbor Team and Contributors}},
      year={2026},
      eprint={2611.03634},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2611.03634}, 
}
```

or

```bibtex
@article{wang2026webharbordockingrealwebsites,
      title={WebHarbor: Docking Real Websites for Evolving GUI Agent Environments}, 
      author={Zhaoyang Wang and Qianhui Wu and Boyu Gou and Demi Wang and Jiacheng Zhang and Peichun Hua and Qize Li and Shi Qiu and Yifan Jiang and Yifan Zhang and Zexu Jin and Baolin Peng and Bolin Shen and Chetan Bansal and Dehan Kong and Deren Lei and Dongshen Peng and Fengqing Jiang and Hao Cheng and Haoqing Wang and Jiaming Shan and Jicheng Wang and Jingguang Zhou and Jixuan He and Kaide Zeng and Kangyu Zhu and Lama Moukheiber and Mufan Qiu and Peng Xia and Qihan Sun and Qingwei Lin and Qiushi Sun and Ruichen Zhang and Shuqing Luo and Si Qin and Sicheng Fan and Tao Xiong and Wenlin Yao and Xinyu Zhang and Xinyue Zeng and Xuanrui Li and Xuchao Zhang and Yian Wang and Yichao Liu and Yiming Liang and Yiyang Zhou and Yizhu Jiao and Yuetai Li and Yurun Chen and Yuxuan Zhang and Zheyuan Yang and Zhiyuan Yao and Zhongyang Li and Zihao Li and Zili Wang and Jianfeng Gao and Huaxiu Yao},
      year={2026},
      eprint={2611.03634},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2611.03634}, 
}
```