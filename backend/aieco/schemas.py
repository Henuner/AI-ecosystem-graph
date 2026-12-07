from typing import Any, Literal
from pydantic import BaseModel, Field

Kind = Literal['model', 'dataset', 'repository']
Role = Literal['implementation', 'training_tool', 'evaluation_tool', 'reference', 'uses_dataset']


class EntityInput(BaseModel):
    id: str
    kind: Kind
    external_id: str
    name: str
    namespace: str = ''
    task: str = ''
    description: str = ''
    url: str
    metadata: dict[str, Any] = Field(default_factory=dict)


class RelationInput(BaseModel):
    id: str
    source_id: str
    target_id: str
    role: Role
    method: Literal['manual', 'rule', 'llm'] = 'rule'
    review_status: Literal['reviewed', 'pending'] = 'pending'
    dataset_usage: Literal['train', 'eval', 'unspecified'] | None = None
    confidence: float | None = Field(default=None, ge=0.0, le=1.0)
    is_primary: bool | None = None


class SnapshotInput(BaseModel):
    id: str
    entity_id: str
    revision: str | None = None
    collected_at: str
    source_url: str
    raw_path: str
    content_hash: str | None = None
    status: str = 'success'


class EvidenceInput(BaseModel):
    id: str
    relation_id: str
    snapshot_id: str
    source_url: str
    section: str = ''
    line_start: int = Field(ge=1)
    line_end: int = Field(ge=1)
    excerpt: str
    rationale: str


class SeedInput(BaseModel):
    run: dict[str, Any]
    entities: list[EntityInput]
    snapshots: list[SnapshotInput]
    relations: list[RelationInput]
    evidence: list[EvidenceInput]
