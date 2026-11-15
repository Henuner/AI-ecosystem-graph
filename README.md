# AI 生态图谱

本地运行的开源 AI 生态研究原型。基于真实公开文档，将 Hugging Face 模型、数据集和 GitHub 代码项目连接起来，支持图谱探索、双向查询、证据追溯和样本分析。

当前提供 10 个模型、5 个数据集、12 个代码仓库、38 条关系和 45 条原文证据。其中 36 条关系已按原文逐条核验，2 条兼容部署候选保留待核验状态。核验标签是原型数据整理结果，不是分类器准确率，也不代表小组已完成双人独立标注。

## 快速运行

本次交付已安装依赖、构建前端并生成数据库。Windows 可直接双击 **start.cmd** 启动；也可在此目录打开 PowerShell：

```powershell
.\start.ps1
```

打开 [http://127.0.0.1:8000](http://127.0.0.1:8000)。终端按 Ctrl+C 停止。端口被占用时运行 `.\start.ps1 -Port 8001`。

如果 PowerShell 限制脚本运行，可以不改变系统执行策略，直接在项目目录运行：

```powershell
.\.venv\Scripts\python.exe -m uvicorn backend.aieco.app:app --host 127.0.0.1 --port 8000
```

换一台机器或依赖丢失时，准备 Python 3.11 和兼容 Vite 7 的 Node.js（20.19+ 或 22.12+），在项目目录运行：

```powershell
.\setup.ps1
.\start.ps1
```

首次安装需要联网；已有快照的日常查询与演示不访问 HF、GitHub 或外部字体/CDN。外链跳转与重新采集需要联网。开发模式下，后端使用上述命令，另一终端在 frontend 中运行 `npm.cmd run dev`，Vite 会将 /api 代理至后端。

## 页面与核心演示

1. 图谱探索：首页搜索模型/数据集/仓库，选择节点或连线，按类型、角色、任务或发布者筛选。
2. 资源目录：模型、数据集、仓库三个标签页，支持搜索、排序、分页和详情。
3. 资源详情：查看关联列表与原文，代码仓库可反查关联模型和数据集。
4. 生态分析：有效关联规模、Stars 散点图、任务与发布者分布、维护字段；支持 JSON 导出。

推荐从首页的“探索 BGE-M3 案例”开始，按 [开题演示脚本](docs/demo-script.md) 完成展示。新版采用顶部导航、关系角色标签页与按资源合并的关联列表，详见 [界面润色说明与实际截图](docs/ui-refinement.md)。screenshots 中的 05–08 为新版截图，01–04 保留为上一版记录。

## 数据与核验规则

- 数据来自公开 README、HF API 和 GitHub API；只采集元数据和文档，不下载模型权重或数据集正文。
- 原始文档位于 data/raw，固定种子位于 data/seeds.json，演示快照为 data/seed.snapshot.json。
- 每条关系保留来源版本、原文行号、证据片段、判断依据和核验状态。
- 实现、训练与评估关系计入支撑规模，同一资源对同一仓库多个角色只计一次；参考和待核验关系不计入。
- 缺失 Stars 保持空值。默认分支最新提交时间来自提交接口，没有用 pushed_at 替代。
- SQuAD 与 AI2 ARC 保留“未发现明确代码关联”的真实状态。
- 这是目的性小样本，不代表 Hugging Face 全站分布。更多边界、仓库重定向和来源说明见 [数据说明](docs/data-notes.md)。

## 数据工具

重新验证并导入随附快照（离线执行，事务性替换当前演示数据库）：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli init
```

采集新的候选快照：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli collect --max-repositories 25
```

该命令使用 huggingface_hub 与 httpx，保存新版本原文并生成待核验关系；不会自动覆盖当前演示数据库。默认读取 data/seeds.json，输出 data/candidates.snapshot.json。可用 `--seeds`、`--output` 指定路径。

可在终端通过环境变量配置只读 HF_TOKEN 和 GITHUB_TOKEN；.env.example 仅说明变量，不自动读取。不要将密钥写入前端或提交到 Git。

规则候选需要检查完整上下文后再修改 role、method、review_status 和 evidence。核验后导入完整快照：

```powershell
.\.venv\Scripts\python.exe -m backend.aieco.cli import-reviewed data/candidates.snapshot.json
```

导入会验证实体引用、证据所在快照、原文行号与片段；失败时不替换当前数据。data/reviewed-relations.json 是当前整理结果的独立审查材料；实际导入对象需要包含实体、快照、关系和证据的完整 JSON。

## 接口

运行后访问 [API 文档](http://127.0.0.1:8000/docs)。核心只读接口：

| 接口 | 功能 |
|---|---|
| GET /api/snapshot | 采集批次、数量、日期、筛选项 |
| GET /api/entities | q、kind、task、namespace、sort、page、page_size |
| GET /api/entities/{id} | 资源详情与来源快照 |
| GET /api/entities/{id}/relations | 正反向关系；role、review_status |
| GET /api/graph | center_id、role、kind、task、namespace、review_status、limit |
| GET /api/relations/{id}/evidence | 原文与判定依据 |
| GET /api/analysis | 去重支撑规模、分布与仓库字段 |

role 和 kind 支持逗号分隔的多值。默认只返回 reviewed 关系；review_status=all 可以查看待核验候选。图接口最多返回 100 个节点，包含 total_nodes 和 truncated。所有页面刷新与前进后退由 SPA 路由支持，筛选状态保存在 URL 中。

## 验证

在项目根目录执行：

```powershell
.\.venv\Scripts\python.exe -m pytest backend/tests -q
Push-Location frontend
npm.cmd run build
Pop-Location
```

测试覆盖真实样本的双向查询、多角色去重、参考/待核验排除、图谱过滤与截断、证据原文、重复导入、错误导入保护、缺失字段、无关联样本、离线 API 和 URL 解析。

后续扩展重点：更大范围的分层采样、独立人工标注集、规则分类评估、更新策略及敏感性分析。当前原型不提供全站覆盖率或分类准确率承诺。

## 技术与目录

前端 React + TypeScript + Vite + Cytoscape.js + ECharts；后端 FastAPI + Pydantic + SQLAlchemy + SQLite。Python 依赖锁定在 backend/requirements.lock.txt，前端锁定在 frontend/package-lock.json。

```text
backend/aieco/    API、数据模型、采集、导入与分析
backend/tests/   后端测试
frontend/src/    页面、图谱、图表和样式
data/            种子、原始快照、整理结果与数据库
docs/            来源说明、演示与验证记录
screenshots/     四张开题展示截图
```

应用源码使用 MIT 许可证。第三方来源文件保留其原有权利与许可，来源和版本见 data/raw 与数据说明；应用许可证不替换来源材料的许可证。
