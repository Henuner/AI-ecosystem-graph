# 课程结题版 · 2026 年 12 月 21 日

本版本回答三个问题。模型使用了哪些数据和工具？哪些仓库支撑了多个组织发布的资源？这些项目获得的关注和维护活动怎样？

## 启动与演示

已配置的 Windows 环境双击 `start.cmd`，访问 http://127.0.0.1:8000 。首次安装在项目根目录执行 `.\setup.ps1`，需要 Python 3.11 和 Node.js 20.19+ 或 22.12+，依赖安装需联网。配置完成后，查询、统计与证据阅读使用本地快照。

1. 首页以 BAAI/bge-m3 为中心。点开 bge-m3-data 连线，在第 69 行核对微调用途。MLDR 的第 243 至 245 行展示多行证据。切换“显示待复核”观察候选，正式支撑数不变。
2. 点击“查找路径”，选择 Shitao/bge-m3-data 和 FlagOpen/FlagEmbedding。两者通过 bge-m3 相连。点击每一步查看依据。路径双向检索，不能推导直接依赖。可导出路径 JSON 或当前图谱 PNG、JSON。
3. 搜索 huggingface/transformers，反查模型和数据集。进入“生态分析”，切换是否包含一般参考及按发布者去重，检查排名变化，再回到仓库详情。
4. 介绍样本偏差与未覆盖项目。保留同一份快照现场重算统计，避免比较不同批次的绝对总量时误读为时间趋势。

## 采集与质量

| 指标 | 原始全量版 | 结题版 |
|---|---:|---:|
| 模型 | 468 | 2,428 |
| 数据集 | 182 | 1,308 |
| GitHub 仓库 | 440 | 440 |
| 去重实体 | 1,090 | 4,176 |
| 已通过关系 | 718 | 2,185 |
| 其中模型使用数据集 | 4 | 999 |
| 原有 182 个数据集中的孤立项 | 120 | 111 |
| 待复核 | 0 | 1,365 |
| 原文证据（含候选） | 718 | 4,403 |

按 16 类任务从公开 HF 资源中取样，优先选取列出数据集的模型，再按原文提及和声明频次补采。3,139 个新增候选中 3,086 份说明通过归档条件，53 项没有可用的指定版本说明。未下载模型权重或数据集正文。抽样偏向下载量高、文档完整和明确列出依赖的项目。此次 GitHub 匿名接口额度耗尽，沿用 12 月 3 日采集的 440 个仓库，未解析到该集合的 1,256 个 GitHub 候选标识单列，不能视为已确认的新仓库。

通过的 2,185 条关系含原有 172 条人工确认和 2,013 条规则判定。999 条数据集关系中 109 条涉及训练或微调，4 条涉及评测，886 条未细分用途。只看到普通链接时保留为候选。1,308 个数据集中 784 个尚无已通过关系，不能据此推断没有依赖。新增 200 条抽检样本待人工判断，历史 89% 准确率只适用于旧评测。自动核对快照、哈希和行号不能替代人工语义判断。

在 440 个仓库中，按已通过的实现、训练和评测关系对资源去重，vllm、transformers、diffusers 分别支撑 40、37、32 项，涉及 8、14、9 个发布者。Stars 与支撑规模的 Spearman 相关系数为 0.3528。支撑中位数为 0，四象限以 1 为分组阈值。提交数达到首批上限的旧记录标记为下界。仓库维护状态以其自身采集日为准。

## 复现、复核与更新

在项目根目录运行以下 PowerShell 命令。前两行直接使用已归档原文，第三行将指定快照替换到当前 SQLite 数据库。需要保留自定义数据库时先备份或设置 `AIECO_DATABASE_URL` 指向独立文件。

```powershell
$py = '.\.venv\Scripts\python.exe'
& $py -m backend.aieco.expand
& $py -m backend.aieco.cli init
& $py -m pytest backend/tests -q
```

- `data/course.snapshot.json` 是结题快照，`data/full.reviewed.snapshot.json` 是原始基线，`data/seed.snapshot.json` 用于回归测试。
- `data/raw/expansion-20261221/` 中的 manifest.json 记录资源、修订版本和采样来源，failures.json 记录失败请求，unresolved.json 保留未关联标识。原文仍受各自来源条款约束。
- 新批次可运行 `& $py -m backend.aieco.harvest --batch next-sample`，再加 `--related` 补采。相同批次复用已下载文档，可中断续采。使用 `& $py -m backend.aieco.expand --folder data/raw/next-sample --output data/next.json` 生成相对原始基线的新快照。先检查覆盖和审核结果再切换。原始 `cli collect` 支持另行刷新 GitHub 资料。
- `data/review/blind.csv` 按任务、关系和审核状态抽样，排除与旧样本重叠的发布者。独立复核可分别复制给两位同学，避免查看预测，填写 gold_role 和 notes，分歧另行裁决。抽样指标只代表此分层样本。用 `data/review/pending.csv` 核对疑难项。电子表格导入时按纯文本处理原文列。
- 确认有效关系时填写 implementation、training_tool、evaluation_tool、reference 或 uses_dataset，排除时填 none，未定请留空。运行 `& $py -m backend.aieco.review --decisions data/review/decisions.csv --folder data/review/round1` 保存带原判断和理由的独立快照，核对后以 `cli init --snapshot data/review/round1/adjudicated.json` 导入。

