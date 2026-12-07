# AI 生态图谱

本地可离线运行的开源 AI 生态研究系统。基于真实公开文档与 API 元数据，将 Hugging Face 模型、数据集与 GitHub 代码仓库连接起来，支持图谱探索、双向查询、原文证据追溯、人工盲标评测及跨平台生态统计分析。

当前全量已核验数据库包含 **468 个模型、182 个数据集、440 个 GitHub 仓库（共 1,090 个实体）、718 条已核验关系及 718 条原文证据**（`pending: 0`）。关系分类经过 **200 条分层抽样双人独立盲标（Cohen's Kappa = 0.5654）** 与分歧裁决，V2 规则分类器在黄金集上的准确率达到 **89.00%**、Macro-F1 达到 **90.30%**（较 V1 基线提升 +44.49 pp）。原有 27 实体原型小样本仍保留在 `data/seed.snapshot.json` 中，专供自动化回归测试使用。

## 快速运行

本项目已包含构建产物与全量 SQLite 数据库（`data/app.db`）。Windows 可直接双击 **start.cmd** 启动，或在项目根目录执行 PowerShell：

```powershell
.\start.ps1
```

打开 [http://127.0.0.1:8000](http://127.0.0.1:8000)。终端按 `Ctrl+C` 停止；端口被占用时可指定 `.\start.ps1 -Port 8001`。

如果 PowerShell 限制脚本执行策略，可直接运行：

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.aieco.app:app --host 127.0.0.1 --port 8000
```

在全新环境初始化（需要 Python 3.11+ 与 Node.js 20.19+/22.12+，首次安装依赖需联网）：

```powershell
.\setup.ps1
.\start.ps1
```

日常查询、图谱交互与生态分析完全离线运行，不访问 HF、GitHub 或外部 CDN；仅外链跳转与重新联网采集时需要网络。开发模式下可在另一终端进入 `frontend/` 运行 `npm.cmd run dev`（Vite 会自动将 `/api` 代理到后端）。

## 页面与核心能力

1. **图谱探索（`/`）**：
   - 全局模式默认呈现跨组织多枢纽生态骨架（核心代码底座及代表性关联模型）；支持搜索模型、数据集或 GitHub 仓库，并提供常用核心枢纽快捷入口（如 `transformers`、`diffusers`、`ComfyUI`、`infinity`、`bge-m3`）。
   - 采用圆点星图视觉风格与防重叠排布：滚轮专注页面滚动（画布提供缩放与视图重置按钮），连线默认保持清爽，**仅在悬停或选中时显示关系类型**；支持**点击空白处取消选中**、节点详情内**一键二跳展开**邻居网络，以及按实体类型、关系角色、中文分组任务标签与发布者过滤。
2. **资源目录（`/catalog`）**：
   - 模型、数据集、仓库三个标签页，支持关键词检索、排序、中文任务分组筛选，以及包含多页码按钮、总页数、每页条数切换（`10 / 20 / 50`）与页码快速跳转的完整分页栏。
3. **资源详情与证据追溯（`/entity/:id`）**：
   - 支持正反向双向查询（模型/数据集 → 代码实现/训练/评估/参考工具；代码仓库 → 支撑的模型与数据集），同一对资源的多种角色按资源合并展示，并可查看关联卡片快照、原文 SHA 版本、章节路径、起止行号及片段摘录。
4. **生态分析（`/analysis`）**：
   - 展示全量样本关键指标卡、有效支撑规模 Top 10 排行图、Stars vs. 支撑规模四象限散点图（核心底座 / 隐形基建 / 高星少支撑 / 长尾）、仓库维护状态分布（`active` / `moderate` / `stale` / `archived`）、**Spearman ρ = 0.293** 与 **log₁₀(Stars) Pearson r = 0.2816** 相关性检验。
   - 支持动态切换统计口径（`包含一般参考`、`按发布组织去重`）、检索过滤全量 440 个仓库明细并导出 JSON 分析报告。

## 数据与核验规则

- 数据来源为公开 HF Model/Dataset Card README、HF API 与 GitHub API；仅采集元数据与文档文本，不下载模型权重或数据集正文。
- 种子列表位于 `data/seeds.full.json`（655 个分层抽样种子），原始文档归档在 `data/raw/collection-20261203T073157Z/`，全量已核验快照为 `data/full.reviewed.snapshot.json`。
- 每条关系绑定来源快照 ID、修订版本号（revision SHA）、原文行区间、逐字摘录片段、判定方法（`manual` 172 条 / `rule` 546 条）和核验状态（`reviewed`）。
- 默认统计口径仅将 `implementation`、`training_tool`、`evaluation_tool` 计入有效支撑规模，且同一资源对同一仓库出现多个角色时去重只计一次；`reference` 不计入有效支撑，可在分析页开启“包含一般参考”查看敏感性变化。
- 缺失 Stars 保持空值不填零；默认分支最新提交时间来自 GitHub Commits 接口，同时采集 90 天内提交次数（`commits_90d`）与归档/许可证状态。详见 [数据与核验说明](docs/data-notes.md) 与 [双人盲标与分类评测报告](docs/annotation-report.md)。

## 数据与评测工具（CLI）

重新校验并导入默认全量快照（离线事务性替换 `data/app.db`，严格检查文件 SHA-256 与原文行号）：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli init
```

按任务分层抽取 Hugging Face 种子资源：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli sample-seeds --output data/seeds.full.json --models-per-task 60 --datasets-per-task 25
```

联网并发采集候选关系与维护指标（支持断点续传与可选 LLM 辅助分类）：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli collect --seeds data/seeds.full.json --output data/candidates.full.json --max-repositories 600 --workers 8 --resume
```

可在环境变量中配置只读 `HF_TOKEN`、`GITHUB_TOKEN`（以及 `--use-llm` 所需的 `LLM_API_KEY` / `LLM_BASE_URL` / `LLM_MODEL`）；参考 `.env.example`，切勿将密钥写入前端或提交到 Git。

导出人工盲标模板、计算双人 Cohen's Kappa 与评估分类器 Precision / Recall / F1：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-export data/candidates.full.json --output data/annotation_template.csv --sample-size 200
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-kappa data/annotations/anno_a.csv data/annotations/anno_b.csv
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-score data/gold_200.csv --gold-col gold_role --pred-col v2_predicted_role
```

导入人工审校后的完整快照：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli import-reviewed data/full.reviewed.snapshot.json
```

## 接口概览

服务启动后可访问交互式 [API 文档](http://127.0.0.1:8000/docs)。核心只读接口：

| 接口 | 说明 |
|---|---|
| `GET /api/snapshot` | 当前数据库实体/关系/核验统计、任务与组织筛选项 |
| `GET /api/entities` | 资源检索与分页（`q`、`kind`、`task`、`namespace`、`sort`、`page`、`page_size`） |
| `GET /api/entities/{id}` | 资源基础信息、仓库活跃度字段与来源快照 |
| `GET /api/entities/{id}/relations` | 正反向关系查询（`role`、`review_status`） |
| `GET /api/graph` | 图谱子图接口（`center_id`、`role`、`kind`、`task`、`namespace`、`limit`），全局模式优先返回平衡骨干网络 |
| `GET /api/relations/{id}/evidence` | 原文行区间、版本 SHA、摘要片段与判定依据 |
| `GET /api/analysis` | 仓库有效支撑规模、任务/组织覆盖、维护状态、四象限、相关性检验与口径切换（`include_reference`、`dedup_by_org`） |

## 自动化验证

在项目根目录执行后端测试与前端生产构建：

```powershell
.\.venv\Scripts\python.exe -m pytest backend/tests -q
Push-Location frontend
npm.cmd run build
Pop-Location
```

测试与构建结果记录见 [验证记录](docs/verification.md)。

## 技术栈与目录结构

- 前端：React + TypeScript + Vite + Cytoscape.js + ECharts
- 后端：FastAPI + Pydantic + SQLAlchemy + SQLite（依赖分别锁定在 `backend/requirements.lock.txt` 与 `frontend/package-lock.json`）

```text
backend/aieco/    API 服务、数据库模型、并发采集、V2 分类与评测模块
backend/tests/    后端自动化测试（原型回归与全量导入/图谱烟雾测试）
frontend/src/     图谱探索、目录分页、证据详情、生态分析页面与样式
data/             分层种子、原始快照文档、盲标黄金集、全量快照与 SQLite 数据库
docs/             数据说明、盲标评测报告、演示脚本与验证记录
screenshots/      早期开题原型阶段页面截图记录（01–08）
```
