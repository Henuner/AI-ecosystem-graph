> 本文为历史基线记录。当前演示、数据规模和使用方法请见 [课程结题版](course.md) 与 [研究实验](research.md)。

# 双人盲标、黄金集定稿与分类器对比评测报告

## 1. 样本来源与标注概况

- **数据来源**：从大样本候选快照 `data/candidates.full.json`（650 个 HF 实体、440 个 GitHub 仓库、954 条候选关系）中按角色分层抽取 **200 条**关系样本（`implementation` 49、`training_tool` 49、`evaluation_tool` 49、`reference` 49、`uses_dataset` 4）。
- **双人独立盲标**：两位小组成员独立完成标注（归档于 `data/annotations/anno_a.csv`、`data/annotations/anno_b.csv`），一致条数 **140/200（70.0%）**，**Cohen's Kappa = 0.5654**。
- **分歧裁决与黄金集定稿**：对 60 条分歧按统一口径完成裁决（`data/disagreements_to_resolve.csv`），合并生成 **200 条黄金测试集** [gold_200.csv](file:///d:/Study/大三上/开源软件开发导论/小组实践/ai-ecosystem-prototype/data/gold_200.csv)：
  - `implementation`：93 条
  - `reference`：66 条
  - `training_tool`：19 条
  - `evaluation_tool`：11 条
  - `none`：7 条
  - `uses_dataset`：4 条

---

## 2. 分类器优化与对比评测（V1 基线 vs. V2 改进版）

### V1 基线诊断
V1 规则存在两个核心缺陷：
1. **邻近行噪声串扰**：对每条链接取 6 行上下文窗口并按固定顺序匹配，导致单行推荐/引用被上下行出现的 `"evaluation"`、`"training"` 抢占标签（`evaluation_tool` Precision 仅 18.37%，`training_tool` Precision 仅 24.49%）。
2. **缺乏无关模板与静态结果区分**：HF 模板占位符（`CONTRIBUTING.md`）、License 声明以及“仅汇报 SOTA/对比结果表”未被有效拦截。

### V2 改进方案（`classify_link_role`）
1. **摘录行优先（Excerpt-First）+ 章节路径协同**：优先依据链接所在行语义与 Markdown 标题层级判断角色，避免上下文串扰。
2. **噪音过滤层（`none`）**：识别模板占位链接、License 章节派生声明与纯联系方式。
3. **显式参考拦截层（`reference`）**：将 `Acknowledgement` / `Related Work` / `Model Comparison` / `Used in` / `Release`、SOTA 榜单提及与静态对比表格归为一般参考，避免混入工具统计。
4. **精确工具与实现识别**：明确区分 `training_tool`（训练/微调脚本与框架）、`evaluation_tool`（评测框架/脚本入口）与 `implementation`（官方代码仓库、`Repository:`、`Git Repo:`、推理部署依赖）。

### 200 条黄金集定量对比

| 总体指标 | V1 规则基线 | V2 改进版 | 提升幅度 |
|---|---:|---:|---:|
| **Accuracy / Micro-F1** | **48.00%** | **89.00%** | **+41.00 pp** |
| **Macro-F1** | **45.81%** | **90.30%** | **+44.49 pp** |

**各类别详细对比（Precision / Recall / F1）：**

| 角色类别 | Support | V1 P | V1 R | V1 F1 | V2 P | V2 R | V2 F1 |
|---|---:|---:|---:|---:|---:|---:|---:|
| `implementation` | 93 | 0.8571 | 0.4516 | 0.5915 | **0.9873** | **0.8387** | **0.9070** |
| `training_tool` | 19 | 0.2449 | 0.6316 | 0.3529 | **1.0000** | **0.7368** | **0.8485** |
| `evaluation_tool` | 11 | 0.1837 | 0.8182 | 0.3000 | **0.8462** | **1.0000** | **0.9167** |
| `reference` | 66 | 0.5918 | 0.4394 | 0.5043 | **0.7901** | **0.9697** | **0.8707** |
| `uses_dataset` | 4 | 1.0000 | 1.0000 | 1.0000 | **1.0000** | **1.0000** | **1.0000** |
| `none` | 7 | 0.0000 | 0.0000 | 0.0000 | **0.7778** | **1.0000** | **0.8750** |
