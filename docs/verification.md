# 验证记录

## 2026 年 12 月 22 日 · 界面、查询与资源对比

- `python -m pytest backend/tests -q` 共通过 57 项，保留 1 条 Starlette TestClient 的 httpx 弃用提示。
- `frontend` 下的 `npm.cmd run build` 通过，入口 JavaScript 的构建大小从约 1,284 kB 降到 764 kB。分析、研究和对比页按需加载。该数字不含按需分块、样式、数据和绘制开销。
- `node frontend/tests/smoke.cjs` 在装有 Edge、项目虚拟环境与本地 Playwright Core 的 Windows 环境通过。检查桌面与 390 像素宽的手机布局、键盘搜索、局部与全局切换、筛选清空与恢复、专注模式、路径、图谱图像导出、证据弹窗、目录返回、研究标签页和独立复核台导入导出。测试用临时浏览器会话。
- 实际启动 8000 端口的服务并复算两个仓库的已通过关联，排除一般参考后得到 37、40、共同 3、并集 74。页面、导出 JSON 和接口统计一致。没有新增模型请求，也没有更改实验标签。
- 同一数据库、相同参数下各调用后端服务函数 4 次，取耗时中位数。七组结果逐一校验，图谱节点与关系按 ID 排序后比较。以下数字描述本机服务函数，不能换算为网络环境下的整页提速。

| 操作 | 优化前（毫秒） | 优化后（毫秒） |
| --- | ---: | ---: |
| 快照摘要 | 93.0 | 21.7 |
| BGE-M3 局部图 | 81.4 | 4.2 |
| Transformers 局部图，含待复核 | 80.0 | 9.4 |
| 搜索 bge，7 条 | 93.5 | 26.6 |
| 模型首页，10 条 | 108.3 | 13.8 |
| 关联数排序，第 2 页，20 条 | 123.0 | 41.1 |
| 仓库按 Stars 排序 | 88.1 | 29.7 |

## 2026 年 12 月 22 日 · AI 辅助复核与离线重算

- 56 项后端测试通过，仍有 1 条 Starlette TestClient 的 httpx 弃用提示。离线复算校验 AI 标签、初标、原始材料、实验方案及预测文件的一致性。AI 复核版保留 0 条人工判定，独立校验九组正确数与宏平均 F1。
- 前端生产构建与无头 Edge 验证通过，覆盖评分版本切换、23 条分歧和 34 条分歧或存疑的筛选、标签默认隐藏、人工导出与导入。测试使用临时浏览器数据。

## 2026 年 12 月 22 日 · 独立样本与 DeepSeek 消融

- 本机完整后端测试 55 项通过，保留 1 条 Starlette TestClient 的 httpx 弃用提示。新增覆盖 140 条冻结样本、发布者隔离、五组输入校验、官方接口约束、离线复算、无效复核拒绝与初标保护。
- 前端生产构建、桌面和移动端布局测试通过。用临时浏览器会话验证一条模拟复核的保存、刷新、导出、独立文件导入及筛选。模拟记录未写入实验报告。
- 五组各 140 次有效 DeepSeek 请求。只读评分和研究页复核不调用模型。详见[独立样本报告](DeepSeek独立样本消融.md)。

## 2026 年 12 月 21 日 · 结题与研究扩展版

- 默认数据库成功导入 4,176 个实体、3,550 条关系和 4,403 段证据。保留旧版和原型快照，测试分别在临时数据库中导入。
- 本机 Python 3.11 测试 37 项通过，FastAPI TestClient 对 httpx 的兼容性弃用提示 1 条。前端 TypeScript 与 Vite 生产构建成功。
- 在 1440 × 920 与 390 × 844 窗口使用无头 Edge 检查布局。浏览器测试覆盖首页、子图 PNG 和 JSON、路径及其原文、资源目录、待复核开关、生态分析和研究页各标签。
- 资源列表和生态分析使用按实体索引的邻接表。一次本机直接调用中，扩充前 1,090 个实体分别耗时约 3.39 秒和 1.62 秒，扩充后 4,176 个实体约为 0.22 秒和 0.18 秒。两次测试负载与缓存情况可能不同，未作为基准测试结论。
- [DeepSeek 实测](DeepSeek实验报告.md) 已完成。正式实验 178 次请求全部成功，覆盖旧黄金集 196 条仓库样本，未发生回退。独立抽检表尚待标注。预算限制、异常回退、答案隔离和跨批次缓存另有模拟测试。

在项目根目录运行 `.\.venv\Scripts\python.exe -m pytest backend/tests -q`。前端构建后，可选用本机 Edge 执行 UI 测试。安装测试依赖只需一次。

```powershell
npm.cmd install --prefix data/cache/browser-test --no-audit --no-fund --ignore-scripts playwright-core@1.56.1
node frontend/tests/smoke.cjs
```

以下均为扩充前的历史记录。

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
