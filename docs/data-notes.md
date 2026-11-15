# 原型真实样本与核验说明

本原型保存了 10 个 Hugging Face 模型、5 个数据集和 12 个 GitHub 仓库的公开资料，用于演示跨平台关联查询。它是围绕 BGE、Qwen 和 Whisper 选取的目的性小样本，不能用于推断整个开源 AI 生态的规模或分布。

## 数据规模

| 对象 | 数量 |
|---|---:|
| 模型 | 10 |
| 数据集 | 5 |
| GitHub 仓库 | 12 |
| 关系记录 | 38 |
| 已核验关系 | 36 |
| 待核验候选 | 2 |
| 原文证据记录 | 45 |

最终页面上的统计应以数据库计算结果为准。关系数量不等于不同资源的数量：例如 BGE-M3 与 FlagEmbedding 同时存在实现、微调工具和评估工具三个角色，计算有效关联资源数时仍只计一个模型。

## 数据文件

- `data/seeds.json`：15 个固定 HF 种子资源及稳定内部 ID。
- `data/seed.snapshot.json`：界面和数据库使用的完整样本，包含实体、快照、关系和证据。
- `data/reviewed-relations.json`：可审查的关系判断与证据记录，包含两条明确标为 pending 的规则候选。
- `data/raw/*.README.md`：从指定 HF revision 下载的原始 Markdown，统一为 UTF-8 与 LF 换行。
- `data/raw/*.api.json`：真实 HF 或 GitHub API 元数据。
- `data/raw/*.commits.json`：GitHub 默认分支最新一次提交的响应；只用于最新提交时间，不代表 90 天活动统计。
- `data/candidate-links.json`：从原文中提取的候选链接，未全部变为图谱关系。
- `data/prepare_assets.py`：本次有界 HF 采集的标准库准备脚本，不下载模型权重或数据集内容。
- `data/build_sample.py`：根据原始快照重建已审查样本，并逐条验证证据行号和内容。

## 来源与时效

HF 元数据通过公开 API 获取，README 使用 API 返回的具体 SHA 下载。证据链接指向相同 SHA 的文件，避免来源 main 分支更新后无法复查。

GitHub 仓库信息与默认分支最新提交主要通过已连接的 GitHub Fetch 工具获取；原始响应在本地保存。Stars 是采集时的快照，未使用四舍五入网页数字，也没有用缺失值填零。`last_commit_at` 来源为 `commits?sha=<default_branch>&per_page=1` 的实际提交时间，不以 `pushed_at` 替代。

采集时间以每条快照的 `collected_at` 为准，内部保存 UTC。`run.collected_at` 是本批次整理完成时间。

## 核验方法

首批关键关系由开发阶段逐条阅读公开卡片后核验，方法标为 `manual`、状态标为 `reviewed`。这不是独立人工标注集，也不是分类准确率实验；后续需要由小组成员独立标注并评估。

每条证据保存快照 ID、原文链接、章节、起止行、原文片段和判定理由。所有片段必须逐字匹配保存的原文行区间，所有快照保存 SHA-256 内容哈希。

当前角色解释：

- `implementation`：卡片明确提供的代码实现、模型加载/部署或数据集配套代码入口。
- `training_tool`：卡片明确用于预训练，或为该模型提供微调功能的代码工具。提供微调工具不等于声明模型全部历史训练均由该工具完成。
- `evaluation_tool`：卡片明确说明可以用于对应模型/数据集评估的工具或脚本。
- `reference`：第三方结果、致谢或一般项目资料入口，单独展示，不计入有效支撑规模。
- `uses_dataset`：模型卡明确声明的数据使用，额外保存 `dataset_usage`。目前 BGE-M3 与 MLDR、bge-m3-data 的用途为 train。

## 可以展示的真实案例

1. `model-bge-m3` → `repository-flagembedding`：模型卡 code、统一微调示例和评估脚本提供三种角色。
2. `repository-flagembedding` 反向查询：可看到多款 BGE 模型与 MLDR 数据集，每条关系有独立证据。
3. `model-bge-m3` → `dataset-bge-m3-data`：模型卡说明使用该微调数据，数据集卡也反向明确对应 BGE-M3。
4. `dataset-mldr` → `repository-mteb`：数据集卡明确提供 MTEB 评估入口。
5. `model-whisper-tiny` 和 `model-whisper-small` → `repository-whisper`：卡片明确指向 original code repository。
6. `dataset-gsm8k` → `repository-grade-school-math`：数据集卡的 Repository 字段和标注规则提供依据。

## 保留的不确定性与排除项

- BGE-M3 对 pyvespa、pymilvus 的链接属于兼容检索示例，首批规则产生 implementation 候选，但没有将其当作原模型已确认的实际依赖；两条关系为 `pending`，不进入有效关联计数。
- BGE-M3 对第三方多语言嵌入基准的链接属于查阅结果的引用，对 Tevatron 的链接来自致谢，均作为 reference 单列。
- Qwen2.5 卡片中的 GitHub 地址已从 `QwenLM/Qwen2.5` 重定向到 `QwenLM/Qwen3`。已用数字仓库 ID `752925682` 核对身份并保留旧名称别名。原文仅明确说明“更多资料”，本样本按 reference 处理，不推断是 Qwen2.5 的直接实现依赖。
- SQuAD、AI2 ARC 卡片中的“More Information Needed”模板链接和贡献者个人主页没有作为代码仓库关联；页面可用它们演示真实的无确认关系状态。
- 图中的仓库关联仅来自本次已采集和已审查的公开材料，不能解释为完整依赖清单。
- 本批次不包含完整的 90 天提交历史或仓库健康度评分，也没有报告分类准确率。

## 离线复现

应用应读取已导入的 SQLite 与保存的真实快照，不在页面查询时重新访问 HF/GitHub。修改关系判断时，保留证据并重新导入；扩大样本时应同时扩大人工评估。

在原始文件齐全时，可以运行 `python data/build_sample.py` 重新生成相同的实体和关系结构；批次整理时间会更新。此准备脚本使用了本次保存的 GitHub 工具响应，在线重新采集由项目正式 CLI 负责。
