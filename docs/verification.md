# 验证记录

## 大样本全量构建与结题复查（2026-12）

在 Windows + Python 3.11 + Node.js 环境完成全量样本采集、双人盲标评测、规则 V2 迭代、前端重设计与联调验证。

### 1. 自动化测试与构建

- **后端 `pytest`（`.\.venv\Scripts\python.exe -m pytest backend/tests -q`）**：**21 项全部通过**（`21 passed, 1 warning in 49.34s`）。
  - 保留并验证原有 19 项原型回归测试（双向查询、多角色去重、参考/待核验排除、图谱筛选与截断、原文行校验、防误导入保护、空值/无关联、离线隔离、`eval-kappa`/`eval-score`/`eval-export`、敏感性分析参数 `include_reference`/`dedup_by_org`）。
  - 新增 V2 分类器测试（`test_v2_classifier_excerpt_first_and_noise_filtering`）：覆盖模板噪音 `none`、显式参考、训练工具、评估工具与官方实现识别。
  - 新增全量快照与图谱骨干测试（`test_full_snapshot_import_and_global_backbone`）：验证 `data/full.reviewed.snapshot.json` 完整 SHA-256 与原文行号校验导入、1,090 实体计数、全局 `/api/graph?limit=56` 连通子图返回以及 `/api/analysis` 440 仓库相关性分析接口。
- **默认初始化导入（`.\.venv\Scripts\python.exe -m backend.aieco.cli init`）**：退出码 `0`，成功校验并导入 `data/full.reviewed.snapshot.json` 至 `data/app.db`，输出：`{"entities": 1090, "relations": 718, "evidence": 718}`。
- **前端类型检查与生产构建（`Push-Location frontend; npm.cmd run build; Pop-Location`）**：`tsc -b && vite build` 退出码 `0`（`✓ 2185 modules transformed`, `✓ built in 26.00s`）。

### 2. 数据采集与双人盲标评测验证

- **分层采集（`collection-20261203T073157Z`）**：从 655 个分层种子采集得到 **1,090 个实体**（468 模型 + 182 数据集 + 440 GitHub 仓库）与 1,090 份原始文档（含 90 天提交数 `commits_90d`、`forks_count`、`open_issues_count`、`license`），全程未触发速率限制。
- **双人独立盲标与 V1 → V2 对照（详表见 [annotation-report.md](annotation-report.md)）**：
  - 200 条分层抽取候选经双人盲标达成 **140/200（70.0%）** 一致，**Cohen's Kappa = 0.5654**。
  - 60 条分歧裁决后生成黄金测试集 `data/gold_200.csv`。
  - V2 分类器（摘录行优先 + 章节路径 + 噪音与表格拦截）相对 V1 基线：Accuracy **48.00% → 89.00%（+41.00 pp）**，Macro-F1 **45.81% → 90.30%（+44.49 pp）**。

### 3. 图谱可视化与交互升级复查

- **全球骨干图谱**：`/api/graph?limit=56` 优先均衡抽取多枢纽骨架（`max_per_hub=7`），避免孤立仓库挤占画布。
- **节点防重叠与视觉交互**：圆点星图（`Graph.tsx`）加入防碰撞松弛与桥梁节点标签抑制；关闭画布鼠标滚轮劫持；连线默认隐藏标签，统一仅在悬停或选中节点/边时展示关系角色标签；点击画布空白区域可取消选中；详情侧栏支持一键二跳展开邻居。
- **目录与筛选汉化**：31 项 Hugging Face 任务标签完成中文分组映射（文本与语言 / 视觉与图像 / 语音与音频 / 多模态与其它）；资源目录分页栏支持多页码按钮、总页数显示、每页条数切换（`10 / 20 / 50`）与输入页码跳转。
- **分析页大样本联调**：动态切换 `include_reference` 与 `dedup_by_org`，验证 Spearman ρ 与四象限散点、Top 10 柱状图与 440 仓库明细表同步更新。

---

## 早期原型阶段验证存档（2026-11）

- **2026-11-15 开题原型（27 实体小样本）**：16 项后端 `pytest` 全部通过；完成 1440×900、1280×800 与 390×844 浏览器布局检查、BGE-M3 正反向联动与证据抽屉 Escape 焦点恢复检查；单种子 `collect` 验证 HF 元数据提取与限流保护机制。
- **原型截图留档（`screenshots/`）**：
  - `01-graph-explorer.jpg` ~ `04-ecosystem-analysis.jpg`：初代原型布局截图。
  - `05-refined-explorer.jpg` ~ `08-refined-analysis.jpg`：小样本界面润色阶段截图。
  - 当前全量改版后的最新页面截图建议于答辩前按实际演示窗口补充截取。
