export type Kind = 'model' | 'dataset' | 'repository';
export type Role = 'implementation' | 'training_tool' | 'evaluation_tool' | 'reference' | 'uses_dataset';
export type MaintenanceStatus = 'archived' | 'active' | 'moderate' | 'stale' | 'unknown';
export type Quadrant = 'core_hub' | 'hidden_gem' | 'star_heavy' | 'niche' | 'unknown';
export interface Entity {
  id: string;
  kind: Kind;
  external_id: string;
  name: string;
  namespace: string;
  task: string;
  description: string;
  url: string;
  metadata: {
    stars?: number | null;
    archived?: boolean | null;
    last_commit_at?: string | null;
    language?: string | null;
    commits_90d?: number | null;
    forks_count?: number | null;
    open_issues_count?: number | null;
    license?: string | null;
    [key: string]: unknown;
  };
  neighbor_count: number;
  support_count: number;
  effective_support?: number;
  model_count?: number;
  dataset_count?: number;
  reference_count?: number;
  repository_count?: number;
  org_count?: number;
  tasks?: { name: string; value: number }[];
  organizations?: { name: string; value: number }[];
  role_counts?: Record<string, number>;
  maintenance_status?: MaintenanceStatus;
  quadrant?: Quadrant;
  snapshots?: { id: string; revision: string | null; collected_at: string; source_url: string; status: string }[];
}
export interface Relation { id: string; source_id: string; target_id: string; role: Role; method: 'manual' | 'rule' | 'llm'; review_status: 'reviewed' | 'pending'; dataset_usage?: string | null; confidence?: number | null; is_primary?: boolean | null; neighbor?: Entity }
export interface GraphData { nodes: Entity[]; edges: Relation[]; total_nodes: number; truncated: boolean; limit: number; center_id: string | null }
export interface SnapshotData { snapshot_id: string | null; run: { id: string; collected_at: string; description: string; repository_as_of?:string; failures: unknown[] } | null; counts: { model: number; dataset: number; repository: number; relations: number; reviewed: number; pending: number }; facets: { tasks: string[]; namespaces: string[]; namespaces_by_task?: Record<Kind,Record<string,string[]>> } }
export interface EvidenceData { relation: Relation; source: Entity; target: Entity; items: { id: string; source_url: string; section: string; line_start: number; line_end: number; excerpt: string; rationale: string; revision: string | null; collected_at: string; snapshot_id: string }[] }
export interface StarsCorrelation {
  count: number;
  spearman_rho: number | null;
  spearman_p: number | null;
  log_pearson_r: number | null;
  median_stars: number;
  median_support: number;
  support_threshold?: number;
  quadrant_counts: Record<string, number>;
  summary: string;
}
export interface AnalysisData {
  repositories: Entity[];
  tasks: { name: string; value: number }[];
  organizations: { name: string; value: number }[];
  roles: Record<string, number>;
  maintenance_summary?: Record<string, number>;
  stars_correlation?: StarsCorrelation;
  options?: { include_reference: boolean; dedup_by_org: boolean };
  sample_note: string;
  support_definition: string;
}
export const kindLabels: Record<Kind, string> = { model: '模型', dataset: '数据集', repository: '代码仓库' };
export const roleLabels: Record<Role, string> = { implementation: '代码实现', training_tool: '训练工具', evaluation_tool: '评估工具', reference: '一般参考', uses_dataset: '使用数据集' };
export const maintenanceLabels: Record<MaintenanceStatus, string> = { active: '近期活跃', moderate: '维护较稳', stale: '长期未更', archived: '已归档', unknown: '未知' };
export const quadrantLabels: Record<Quadrant, string> = { core_hub: '核心枢纽', hidden_gem: '隐形基建', star_heavy: '明星项目', niche: '长尾项目', unknown: '未分类' };
export const colors: Record<Kind, string> = { model: '#5585d6', dataset: '#d69b43', repository: '#3b9e86' };
export const number = (n: unknown) => typeof n === 'number' ? new Intl.NumberFormat('zh-CN', { notation: n >= 10000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(n) : '未获取';
export const date = (s: unknown) => typeof s === 'string' && !Number.isNaN(Date.parse(s)) ? new Date(s).toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }) : '未获取';
export function roleName(edge:Relation){
 if(edge.role==='uses_dataset')return edge.dataset_usage==='train'?'训练 / 微调数据':edge.dataset_usage==='eval'?'评测数据':'使用数据集';
 return roleLabels[edge.role];
}
