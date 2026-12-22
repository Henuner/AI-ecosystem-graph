> 本文为历史基线记录。当前演示、数据规模和使用方法请见 [课程结题版](course.md) 与 [研究实验](research.md)。

# 全量数据采集、盲标评测与核验说明

本项目基于 Hugging Face（HF）与 GitHub 的公开文档及 API 元数据，构建了面向开源 AI 生态的多任务分层实证样本库，涵盖模型、数据集与代码仓库之间的实现、训练、评估、参考及数据使用关联。

## 1. 全量数据规模（`collection-20261203T073157Z`）

| 统计对象 | 数量 | 补充说明 |
|---|---:|---|
| 采集批次时间 | `2026-12-03` UTC | 批次 ID：`collection-20261203T073157Z` |
| 分层采样种子 | 655 | 473 个模型 + 182 个数据集（按任务分层，下载量降序去重） |
| 入库模型（`model`） | 468 | 排除 5 个无 README 卡片资源 |
| 入库数据集（`dataset`） | 182 | 覆盖 NLP、视觉、音频与多模态任务 |
| 入库代码仓库（`repository`） | 440 | 由候选 GitHub 链接归一化去重（原始提取 468 个 slug，排除无法访问及模板链接） |
| 实体总计 | **1,090** | 每个实体对应 1 份带 SHA-256 哈希的原始快照 |
| 有效/核验关系总计 | **718** | `reviewed: 718`，`pending: 0` |
| 原文证据记录 | **718** | 每条关系严格绑定快照 ID、修订版 SHA 与原文行区间 |

**关系角色与生成方式分布（718 条）：**
- 角色分布：`reference` 347 条、`implementation` 311 条、`training_tool` 30 条、`evaluation_tool` 26 条、`uses_dataset` 4 条。
- 来源方法：`manual`（200 条黄金集直接核验导入）172 条（其余经裁决判为 `none` 或未并入重复项）、`rule`（经黄金集误差分析迭代优化后的 V2 规则分类器）546 条。

---

## 2. 核心数据文件说明

| 路径 | 用途说明 |
|---|---|
| `data/seeds.full.json` | 通过 `sample-seeds` 按任务分层抽取的 655 个 HF 种子清单 |
| `data/raw/collection-20261203T073157Z/` | 1,090 份真实 HF README（UTF-8/LF）、HF/GitHub API JSON 与 commits 响应归档 |
| `data/full.reviewed.snapshot.json` | 最终已核验全量快照，供 `cli init` / `import-reviewed` 验证并导入 SQLite |
| `data/app.db` | 随项目交付的已建索引离线 SQLite 数据库 |
| `data/annotations/anno_a.csv`、`anno_b.csv` | 两位小组成员独立盲标原始记录（200 条分层抽样样本） |
| `data/disagreements_to_resolve.csv` | 60 条盲标分歧对照表及裁决依据 |
| `data/gold_200.csv` | 经统一口径裁决形成的 200 条关系分类黄金评测集 |
| `data/seeds.json`、`data/seed.snapshot.json` | 开题 27 实体原型小样本，保留用于自动化单元测试回归 |

---

## 3. 采集口径与维护活跃度字段

- **来源版本固定**：所有 HF Model/Dataset Card 原文均按 API 返回的具体 commit SHA 归档并计算 SHA-256，证据外链固定指向对应 revision，避免上游仓库变更导致行号失效。
- **GitHub 身份与过滤**：链接提取涵盖 Markdown 行内链接、引用式链接（`[text][ref]`）与代码块内 `git clone` / `pip install` 地址；归一化器自动排除 `topics/`、`orgs/`、`sponsors/`、`user-attachments` 及非法域名。使用 GitHub 数字 ID 去重重定向仓库（如 `QwenLM/Qwen2.5` 重定向至 `QwenLM/Qwen3`）。
- **维护活跃度口径（440 仓库）**：
  - `last_commit_at` 取默认分支提交接口真实提交时间（`commits?sha=<default_branch>&per_page=1`），不以 `pushed_at` 替代。
  - 采集 90 天内默认分支提交数 `commits_90d`，并结合归档状态划分维护等级：`active` 178 个、`moderate` 66 个、`stale` 157 个、`archived` 38 个、`unknown` 1 个。
  - 缺失 Stars 保持 `null`，不使用零值填充。

---

## 4. 关系角色定义与双人盲标评测

角色体系定义如下：
- `implementation`：官方代码仓库、模型加载/推理部署入口或核心实现依赖。
- `training_tool`：明确用于该模型/数据集预训练或微调训练的代码工具与脚本（如 `TRL`、`LLaMA-Factory`、`FlagEmbedding` 微调脚本）。
- `evaluation_tool`：明确用于模型/数据集基准评测的框架或脚本（如 `MTEB`、`lm-evaluation-harness`、`instruction_following_eval`）。
- `reference`：论文引用、致谢、相关工作、榜单/对比表格提及或一般资料参考链接；默认**不计入**仓库有效支撑规模。
- `uses_dataset`：模型卡片显式声明训练/微调使用的数据集关联。

为避免“规则拍脑袋”带来的评价偏差，小组从 954 条候选中按角色分层抽取 **200 条**样本开展双人独立盲标：
- **标注一致性**：140/200 一致（70.0%），**Cohen's Kappa = 0.5654**（中等偏上一致），主要分歧集中在“静态 SOTA 对比提及 vs. 评估工具”与“模型衍生来源 vs. 直接实现”。
- **分类器升级与对照评测**：基于 60 条分歧裁决形成 `data/gold_200.csv`，针对 V1 上下文窗口串扰问题提出 **V2（摘录行优先 + Markdown 章节路径 + 模板噪音过滤 + 静态表格拦截）**，在黄金集上取得显著提升（详表见 [annotation-report.md](annotation-report.md)）：
  - V1 基线：Accuracy **48.00%**，Macro-F1 **45.81%**
  - V2 改进：Accuracy **89.00%**（+41.00 pp），Macro-F1 **90.30%**（+44.49 pp）

---

## 5. 全量实证分析核心发现

在 `n = 440` 个代码仓库上的实证分析（详见 `/analysis` 页面与 `GET /api/analysis`）显示：
1. **跨组织通用底座 vs. 单组织大仓**：
   - 跨组织高频底座：`huggingface/diffusers`（支撑 19 资源 / 5 个组织 / 35,005 Stars）、`huggingface/transformers`（14 / 8 / 169,561）、`Comfy-Org/ComfyUI`（9 / 6 / 149,729）、`michaelfeil/infinity`（9 / 4 / 2,997）、`Dao-AILab/flash-attention`（7 / 4 / 25,381）。
   - 单组织集中支撑：`deepset-ai/haystack`（13 / 1 / 27,158）、`handy-computer/transcribe.cpp`（11 / 1 / 2,227）、`QwenLM/Qwen3`（10 / 1 / 27,794）、`huggingface/pytorch-image-models`（9 / 1 / 37,322）。
2. **Stars 关注度与生态支撑呈弱正相关，存在显著错位**：
   - 全样本（440 仓库）Stars 中位数为 **884**，有效支撑资源中位数为 **1**。
   - **Spearman ρ = 0.293（p < 0.001）**，**log₁₀(Stars) Pearson r = 0.2816**。
   - 四象限分布：`core_hub`（高星高支撑）115、`hidden_gem`（低于中位 Stars 但有效支撑 ≥ 1）58、`star_heavy`（高星但有效支撑较低）105、`niche` 162。
   - 典型 **隐形基建（`hidden_gem`）**：`jonatasgrosman/huggingsound`（463 Stars 支撑 7 个资源）、`WildlifeDatasets/wildlife-datasets`（223 Stars 支撑 6 个资源）、`jonatasgrosman/wav2vec2-sprint`（207 Stars 支撑 4 个资源）；此外 `michaelfeil/infinity`（2,997 Stars 支撑 9 资源/4 组织）与 `handy-computer/transcribe.cpp`（2,227 Stars 支撑 11 资源）也展现出极高的“单位 Star 支撑密度”。
   - 典型 **高星少支撑对照（`star_heavy`）**：`AUTOMATIC1111/stable-diffusion-webui`（165,417 Stars）、`openai/whisper`（114,062 Stars）、`deepseek-ai/DeepSeek-V3`（104,955 Stars）等在当前抽样任务卡片中多以参考/外部应用形式提及或未作为直接代码依赖链出，在默认有效口径下支撑数为 0。
3. **统计口径敏感性检验**：
   - 若将 `reference` 关系纳入计数（`include_reference=true`），相关性进一步下降至 **Spearman ρ = 0.2621**（`log_pearson_r = 0.2737`），印证“一般参考链接噪音会稀释核心支撑信号”。
   - 若按发布组织去重统计覆盖广度（`dedup_by_org=true`），相关系数为 **Spearman ρ = 0.2795**（`log_pearson_r = 0.3063`），头部排名更倾向 `transformers`、`ComfyUI`、`diffusers` 等多组织底座。

---

## 6. 数据边界与诚实记录的采集失败项

- **抽样与可见性边界**：本库代表 HF 主流任务高下载量分层样本中的公开卡片显式链接，不能等同于全站所有模型或真实运行时软件包依赖（如隐式 `import` 未写入 README 时不会被捕获）。
- **已记录的失败与排除项（保存在快照 `run.failures`）**：
  - 5 个 HF 模型卡片在采集时返回 `RemoteEntryNotFoundError`（缺少 README 文件），未强行入库。
  - 9 个 GitHub 仓库返回 `HTTPStatusError`（私有/删除/不可达，如 `user-attachments/assets`、`runwayml/stable-diffusion`、`aaalgo/zvec` 等）及 1 个临时网络异常（`google/sentencepiece` `RemoteProtocolError`），采集器已记录失败并自动跳过悬空引用，保证图谱与数据库零断链。
