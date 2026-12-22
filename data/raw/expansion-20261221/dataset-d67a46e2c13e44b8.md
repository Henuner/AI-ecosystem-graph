---
license: cc-by-4.0
task_categories:
  - image-text-to-text
language:
  - zh
tags:
  - gui-agent
  - mobile
  - agent-trajectories
  - android
  - benchmark
pretty_name: RealMobile Trajectories
size_categories:
  - 10K<n<100K
---

# RealMobile — Model Trajectories

Agent execution **trajectories** on the [**RealMobile**](https://seerray-lab.github.io/Xiaomi-GUI-0/realmobile/) benchmark — a real-device benchmark for mobile GUI agents. Each trajectory is one model attempting one task on a **physical Android phone** driving live Chinese applications (Bilibili, Douyin, Xiaohongshu, Weibo, Taobao, QQ Music, Ctrip, AMap, Hema, …), recorded step by step: screenshot, UI-hierarchy XML, the action taken, and the model's reasoning.

This dataset accompanies the [**Xiaomi-GUI-0**](https://github.com/SeerRay-Lab/Xiaomi-GUI-0) technical report. It is intended for **qualitative inspection, error analysis, and reproducible re-scoring** — not for training.

- 🌐 **Benchmark site:** https://seerray-lab.github.io/Xiaomi-GUI-0/realmobile/
- 💻 **Scoring code:** https://github.com/SeerRay-Lab/Xiaomi-GUI-0/tree/main/realmobile
- 📄 **Technical report:** https://arxiv.org/abs/2606.31410

## Directory Structure

```
RealMobile/
├── Xiaomi-GUI-0/                 # one folder per model
│   ├── <episode_id>/             # one folder per trajectory (one task attempt)
│   │   ├── task.json             # task metadata + full per-step record
│   │   ├── 1.png  1.jpg          # step-1 screenshot (PNG full-res, JPG compressed)
│   │   ├── 1.xml                 # step-1 Android UI-hierarchy dump
│   │   ├── 1.json                # step-1 action metadata
│   │   ├── 2.png  2.jpg  2.xml  2.json
│   │   └── …
│   └── …
├── claude-opus-4-7/  claude-opus-4-6/
├── gemini-3.1-pro/   gemini-3.1-flash/
├── seed-2.0/         seed-1.8/
├── GUI-Owl-1.5-32B-Instruct/     GUI-Owl-1.5-32B-Think/
├── GUI-Owl-1.5-8B-Instruct/      GUI-Owl-1.5-8B-Think/
├── UI-TARS-1.5-7B/
├── UI-Venus-1.5-30B-A3B/         UI-Venus-1.5-8B/
├── mai-ui/
└── step-gui/
```

## Trajectory Format

### `task.json`

Each trajectory folder contains a `task.json` describing the task and every step the agent took:

```jsonc
{
  "episode_id": "00516354",
  "query": "在盒马下单一份销量最高的卤牛肉",   // the natural-language instruction
  "phone": "Redmi 12 5G",
  "os": "Android",
  "os_version": "13",
  "screen_resolution": [1080, 2460],
  "data": [                                    // one entry per step
    {
      "step": 1,
      "query": "在盒马下单一份销量最高的卤牛肉",
      "foreground_app": "系统桌面",
      "action": "打开盒马App",                  // the executed action
      "thought": "[Observation] … [Plan] … [Decision] …",
      "screenshot": "1.png",                   // full-res screenshot for this step
      "local_path": "1.jpg",                   // compressed screenshot
      "xml": "1.xml",                          // UI-hierarchy dump
      "pixel": [1080, 2460],
      "exec_success": true,
      "infer_time": 1.1
    }
    // …
  ]
}
```

### Per-step files

| File | Meaning |
|------|---------|
| `N.png` | Full-resolution screenshot at step N (LFS) |
| `N.jpg` | Compressed screenshot at step N (LFS) |
| `N.xml` | Android UI-hierarchy tree at step N (`uiautomator dump`) |
| `N.json` | Action metadata at step N |

## Usage

Load a single trajectory:

```python
import json
from huggingface_hub import hf_hub_download

path = hf_hub_download(
    repo_id="SeerRay-Lab/RealMobile",
    filename="Xiaomi-GUI-0/00516354/task.json",
    repo_type="dataset",
)
traj = json.load(open(path))
print(traj["query"], "-", len(traj["data"]), "steps")
```

Download one full model's trajectories:

```python
from huggingface_hub import snapshot_download

snapshot_download(
    repo_id="SeerRay-Lab/RealMobile",
    repo_type="dataset",
    allow_patterns="Xiaomi-GUI-0/**",
)
```

## Scoring

These trajectories are scored by fine-grained **sub-goals** with partial credit, verified with XPath and code rules over the UI-hierarchy XML. The scoring scripts (one rule file per task) live in the [benchmark repository](https://github.com/SeerRay-Lab/Xiaomi-GUI-0/tree/main/realmobile). Browse the tasks and rubrics interactively on the [benchmark site](https://seerray-lab.github.io/Xiaomi-GUI-0/realmobile/).

## Citation

```bibtex
@misc{cao2026xiaomigui0technicalreport,
      title={Xiaomi-GUI-0 Technical Report},
      author={Wanxia Cao and Chengzhen Duan and Pei Fu and Pengzhi Gao and Niu Lian and Fazhan Liu and Hui Liu and Heng Qu and Qinzhuo Wu and Zhehao Yu and Tongbo Chen and Shiqi Cui and Anan Du and Shukai Jia and Yuanfa Li and Wei Liu and Yike Liu and Wenchao Lu and Zhenbo Luo and Haoyuan Sun and Jiatong Sun and Cheng Tan and Yajie Wang and Changqiao Wu and Tao Xiong and Jiahui Yang and Yuxuan Yuan and Ruoceng Zhang and Shaojie Zhang and Jian Zhu and Jian Luan and Cong Zou},
      year={2026},
      eprint={2606.31410},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2606.31410},
}
```
