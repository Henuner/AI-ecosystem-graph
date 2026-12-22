# AI 生态图谱

本地可离线运行的开源 AI 生态研究系统。基于真实公开文档与 API 元数据，将 Hugging Face 模型、数据集与 GitHub 代码仓库连接起来，支持图谱探索、资源对比、双向查询、原文证据追溯、人工盲标评测及跨平台生态统计分析。

当前快照有 **4,176 个实体**（2,428 个模型、1,308 个数据集、440 个 GitHub 仓库）。3,550 条关系中 2,185 条已通过，1,365 条待复核。共有 4,403 段原文证据。已通过关系中 172 条经人工确认，2,013 条由规则判定。独立实验的 140 条仓库样本已完成两轮 AI 标注，人工确认 0 条。实验不改变正式图谱。

先打开[图谱首页](http://127.0.0.1:8000/?center=model-bge-m3)，点击连线查证据。再打开[资源对比](http://127.0.0.1:8000/compare)，选择示例「Transformers 与 vLLM」，观察两者共同关联的 3 个模型。详见[演示与研究思路](docs/资源对比与演示.md)。

在[基础设施影响分析](http://127.0.0.1:8000/research?tab=impact&a=repository-599547518&b=repository-740303686)中对比 vLLM 与 SGLang 的单独和联合移除结果。点击“联合新增损失”查看 7 项资源，再用“前后对照图”追溯原文。[研究结果与复算步骤](docs/基础设施影响分析.md)说明了计算方式及解释边界。

运行后打开[DeepSeek 消融实验](http://127.0.0.1:8000/research?tab=ablation)，可以切换冻结初标与 AI 辅助复核结果。两版中 Flash 主组分别领先纯规则 36 和 42 条。详见[独立样本报告](docs/DeepSeek独立样本消融.md)。

从[两轮有分歧的 23 条](http://127.0.0.1:8000/api/review140?filter=changed)开始人工判断，或使用[离线复核台](data/review/独立样本复核.html)原定的 32 条疑难和 20 条抽检队列。导出的 review140.json 可拖到根目录 rescore.cmd 离线评分，AI 辅助复核数据单独保留。

- [课程版演示、数据口径与复现](docs/course.md)
- [研究版实验设计与结果](docs/research.md)
- [DeepSeek API 配置与三组实验结果](docs/DeepSeek实验报告.md)
- [最近一次验证记录](docs/verification.md)

![图谱探索首页](screenshots/home-studio.png)

## 快速运行

交付压缩包已包含构建产物与 SQLite 数据库（`data/app.db`）。Windows 可直接双击 **start.cmd** 启动，或在项目根目录执行 PowerShell：

```powershell
.\start.ps1
```

打开 [http://127.0.0.1:8000](http://127.0.0.1:8000)。终端按 `Ctrl+C` 停止；端口被占用时可指定 `.\start.ps1 -Port 8001`。

如果 PowerShell 限制脚本执行策略，可直接运行：

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.aieco.app:app --host 127.0.0.1 --port 8000
```

从 Git 克隆或在全新环境初始化（需要 Python 3.11+ 与 Node.js 20.19+/22.12+，首次安装依赖需联网）：

```powershell
.\setup.ps1
.\start.ps1
```

日常查询、图谱交互与生态分析完全离线运行，不访问 HF、GitHub 或外部 CDN；仅外链跳转与重新联网采集时需要网络。开发模式下可在另一终端进入 `frontend/` 运行 `npm.cmd run dev`（Vite 会自动将 `/api` 代理到后端）。

## 页面与核心能力

1. **图谱探索（`/`）**：
   - 默认从 BAAI/bge-m3 查看已通过的关联，可切换跨组织多枢纽生态骨架（核心代码底座及代表性关联模型）；支持搜索模型、数据集或 GitHub 仓库，并提供常用核心枢纽快捷入口（如 `transformers`、`diffusers`、`ComfyUI`、`infinity`、`bge-m3`）。
   - 按 `/` 搜索，方向键选择，回车定位。按 `?` 查看键盘指南。滚轮或按钮可缩放图谱，点击空白处取消选中。点击连线查原文，双击外围节点展开更多关联，按 `Esc` 可退出专注模式。稀疏图显示主要关系，密集图放大后显示更多名称。
2. **资源目录（`/resources`）**：
   - 模型、数据集、仓库三个标签页，支持关键词检索、排序、中文任务分组筛选，以及包含多页码按钮、总页数、每页条数切换（`10 / 20 / 50`）与页码快速跳转的完整分页栏。
3. **资源详情与证据追溯（`/entities/:id`）**：
   - 支持正反向双向查询（模型/数据集 → 代码实现/训练/评估/参考工具；代码仓库 → 支撑的模型与数据集），同一对资源的多种角色按资源合并展示，并可查看关联卡片快照、原文 SHA 版本、章节路径、起止行号及片段摘录。
4. **资源对比（`/compare`）**。选择两项资源，查看双方共有与各自独有的关联，展开两侧证据或导出全量对比 JSON。默认只纳入已通过、且用途并非一般参考的关系。
5. **生态分析（`/analysis`）**：
   - 展示全量样本关键指标卡、有效支撑规模 Top 10 排行图、Stars vs. 支撑规模四象限散点图（核心底座 / 隐形基建 / 高星少支撑 / 长尾）、仓库维护状态分布（`active` / `moderate` / `stale` / `archived`）、**Spearman ρ = 0.3528** 与 **log₁₀(Stars + 1) Pearson r = 0.3108** 相关性检验。
   - 支持动态切换统计口径（`包含一般参考`、`按发布组织去重`）、检索过滤全量 440 个仓库明细并导出 JSON 分析报告。

6. **研究实验（`/research`）**。比较 160 个模型中显式链接、模型卡线索、静态配置三种口径，检查仓库共同支撑关系、发布者集中度和维护信号。进入“审核与模型评测”查看独立样本上的 DeepSeek 消融、规则融合、各类别 F1 和费用。日常浏览不调用模型。

图谱顶部的“查找路径”支持选择两个端点并逐步查看证据。还可导出路径、当前子图 JSON 和 PNG。待复核关系须手动开启，默认不计入分析。

## 数据与核验规则

- 数据来源为公开 HF Model/Dataset Card README、HF API 与 GitHub API；仅采集元数据与文档文本，不下载模型权重或数据集正文。
- 默认快照为 `data/course.snapshot.json`。保留原有 1,090 个实体作为基线，增量从 16 类任务和模型卡内的关联链接发现。快照中的 GitHub 指标沿用 2026 年 12 月 3 日归档，HF 文档补采至 12 月 21 日。未解析的标识和采集错误另存。
- 每条关系关联本地快照、来源 URL、原文行号与片段。关系的判定来源与复核状态分开存储。导入时校验证据完整性。历史黄金集 200 条用于回归，不能代表新数据的分类准确率。
- 默认统计口径仅将 `implementation`、`training_tool`、`evaluation_tool` 计入有效支撑规模，且同一资源对同一仓库出现多个角色时去重只计一次；`reference` 不计入有效支撑，可在分析页开启“包含一般参考”查看敏感性变化。
- 缺失 Stars 保持空值不填零；默认分支最新提交时间来自 GitHub Commits 接口，同时采集 90 天内提交次数（`commits_90d`）与归档/许可证状态。历史基线详见 [早期数据说明](docs/data-notes.md) 与 [旧版盲标报告](docs/annotation-report.md)。

## 数据与评测工具（CLI）

重新校验并导入默认结题快照（离线事务性替换 `data/app.db`，严格检查文件 SHA-256 与原文行号）：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli init
```

增量采集、重新构建与复核按 [课程版流程](docs/course.md) 执行。以下为保留的早期采集工具，建议使用不同的输出文件名，避免覆盖基线。

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli sample-seeds --output data/seeds.next.json --models-per-task 60 --datasets-per-task 25
```

联网并发采集候选关系与维护指标（支持断点续传与可选 LLM 辅助分类）：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli collect --seeds data/seeds.next.json --output data/candidates.next.json --max-repositories 600 --workers 8 --resume
```

可在环境变量中配置只读 `HF_TOKEN`、`GITHUB_TOKEN`。大模型实验读取本地 `.env` 的模型配置；参考 `.env.example`，切勿将密钥写入前端或提交到 Git。

导出人工盲标模板、计算双人 Cohen's Kappa 与评估分类器 Precision / Recall / F1：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-export data/candidates.next.json --output data/next-template.csv --sample-size 200
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-kappa data/annotations/anno_a.csv data/annotations/anno_b.csv
.\.venv\Scripts\python.exe -m backend.aieco.cli eval-score data/gold_200.csv --gold-col gold_role --pred-col v2_predicted_role
```

导入人工审校后的完整快照：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli import-reviewed data/review/round1/adjudicated.json
```

## 接口概览

服务启动后可访问交互式 [API 文档](http://127.0.0.1:8000/docs)。核心只读接口：

| 接口 | 说明 |
|---|---|
| `GET /api/path` | 以 start 和 end 指定实体 ID，按已通过关联双向搜索最短路径，默认排除普通引用 |
| `GET /api/impact/rank` | 按角色、任务和快照查询单仓库排名及双仓库组合 |
| `GET /api/impact/simulate` | 传入仓库 ID `a` 和可选的 `b`，计算逐资源、逐角色的覆盖变化 |
| `GET /api/research` | 读取匹配当前快照的离线研究报告和可选的模型对照结果 |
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
frontend/src/     图谱探索、目录分页、证据详情、资源对比、生态分析、研究实验与样式
data/             分层种子、原始快照文档、盲标黄金集、全量快照与 SQLite 数据库
docs/             数据说明、盲标评测报告、演示脚本与验证记录
screenshots/      新版界面（*-studio.png）与历史截图
```
