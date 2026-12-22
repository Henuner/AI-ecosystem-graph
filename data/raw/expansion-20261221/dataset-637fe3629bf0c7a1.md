---
license: apache-2.0
task_categories:
  - robotics
  - image-text-to-text
tags:
  - robotics
  - tool-use
  - agents
  - ruibench
pretty_name: RUIBench Rollouts
configs:
  - config_name: joint
    data_files: joint/train.jsonl
  - config_name: delta
    data_files: delta/train.jsonl
  - config_name: program-joint
    data_files: program-joint/train.jsonl
  - config_name: program-delta
    data_files: program-delta/train.jsonl
  - config_name: point
    data_files: point/train.jsonl
  - config_name: program-point
    data_files: program-point/train.jsonl
  - config_name: skill
    data_files: skill/train.jsonl
  - config_name: program-skill
    data_files: program-skill/train.jsonl
  - config_name: pose
    data_files: pose/train.jsonl
  - config_name: program-pose
    data_files: program-pose/train.jsonl
  - config_name: step
    data_files: step/train.jsonl
  - config_name: program-step
    data_files: program-step/train.jsonl
---

# RUIBench-Rollouts

Training trajectories for the robot-use interfaces (RUIs) of
[RUIBench](https://github.com/showlab/RUIBench): successful episodes of RUIBench's tasks in simulation
through one interface, turned into supervised fine-tuning rows. Each interface has a folder named
after it, as `ruikit interfaces` lists them.

📄 [Paper](https://arxiv.org/abs/2611.31115) &nbsp;|&nbsp; 💻 [Code](https://github.com/showlab/RUIBench) &nbsp;|&nbsp;
🦾 [Fine-tuned models](https://huggingface.co/showlab/RUIBench-Qwen) &nbsp;|&nbsp;
🌐 [Project page](https://showlab.github.io/RUIBench/)

| Folder | Interface | Id | Rows | Pictures |
|---|---|---|---:|---:|
| [`joint/`](joint) | Joint (per-action) | `rui.joint/v1` | 12,477 | 17,896 |
| [`delta/`](delta) | Delta (per-action) | `rui.delta/v1` | 9,380 | 16,443 |
| [`step/`](step) | Step (per-action) | `rui.step/v1` | 15,157 | 28,235 |
| [`pose/`](pose) | Pose (per-action) | `rui.pose/v1` | 10,155 | 13,703 |
| [`point/`](point) | Point (per-action) | `rui.point/v1` | 8,908 | 18,223 |
| [`skill/`](skill) | Skill (per-action) | `rui.skill/v1` | 7,245 | 14,761 |
| [`program-joint/`](program-joint) | Program-Joint | `rui.code-joint/v1` | 7,457 | 11,319 |
| [`program-delta/`](program-delta) | Program-Delta | `rui.code-delta/v1` | 7,647 | 11,643 |
| [`program-step/`](program-step) | Program-Step | `rui.code-step/v1` | 5,937 | 10,304 |
| [`program-pose/`](program-pose) | Program-Pose | `rui.code/v1` | 5,683 | 9,902 |
| [`program-point/`](program-point) | Program-Point | `rui.code-point/v1` | 7,843 | 16,198 |
| [`program-skill/`](program-skill) | Program-Skill | `rui.code-skill/v1` | 7,174 | 14,641 |

All episodes are at the easy level, and none is on a test mission. Every episode completes its task;
some recover from a deliberate deviation on the way.

## Format

Each folder holds `train.jsonl` and its pictures under `images/<episode>/`. One row is one model
request and its reply, in LlamaFactory's ShareGPT layout:

```json
{"messages": [{"role": "system", "content": "# Tools ..."},
              {"role": "user", "content": "Begin."},
              {"role": "assistant", "content": "<tool_call>..."},
              {"role": "user", "content": "<tool_response>... <image> ..."},
              ...,
              {"role": "assistant", "content": "<think>\n\n</think>\n\n<tool_call>..."}],
 "images": ["joint/images/ep001/0001.png", ...]}
```

- **The request** is what RUIKit's minimal agent loop sends the model: the interface's tools in the
  system prompt, then the conversation so far, with only the latest six pictures attached (older ones
  are replaced by a note; a tool result that brings more, such as a demonstration's frames, is shown
  whole), as at test time.
- **The reply** is the last message, the one to train: the model's next tool calls, rendered by
  Qwen3.5's chat template with thinking off. Replies hold tool calls only, apart from 10 text-only
  replies in `joint/`, `delta/` and `program-joint/`.
- Rows of one episode share the folder `images/<episode>/`, in the order the requests were made.

## Training with LlamaFactory

`dataset_info.json` registers every folder as `ruibench_<folder>`, with `-` written `_`
(`ruibench_joint`, `ruibench_program_joint`, ...):

```yaml
dataset_dir: RUIBench-Rollouts      # this repository, downloaded
media_dir: RUIBench-Rollouts
dataset: ruibench_program_joint
template: qwen3_5_nothink
mask_history: true                  # one row is one request: only its reply is trained
cutoff_len: 131072                  # no row is cut
```

The Step, Pose, Point and Skill exports, per-action and program, preserve the exact training messages and
remap image paths only.

## Citation

```bibtex
@article{chen2026ruibench,
  title={RUIBench: What Makes a Good Robot-Use Interface?},
  author={Chen, Yanzhe and Cao, Zhijun and Bai, Zechen and Zeng, Wenzheng and Ma, Kevin Yuchen and Lin, Yiqi and Liang, Guoqiang and Liu, Xiaokang and Sun, Ke and Lin, Kevin Qinghong and Shou, Mike Zheng},
  journal={arXiv preprint arXiv:2611.31115},
  year={2026}
}
```
