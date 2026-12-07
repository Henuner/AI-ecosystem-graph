from __future__ import annotations

import os
from pathlib import Path
from sqlalchemy import JSON, ForeignKey, String, create_engine, text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker

ROOT = Path(__file__).resolve().parents[2]


class Base(DeclarativeBase):
    pass


class Entity(Base):
    __tablename__ = 'entities'
    id: Mapped[str] = mapped_column(primary_key=True)
    kind: Mapped[str] = mapped_column(index=True)
    external_id: Mapped[str] = mapped_column(index=True)
    name: Mapped[str]
    namespace: Mapped[str] = mapped_column(index=True)
    task: Mapped[str] = mapped_column(index=True)
    description: Mapped[str]
    url: Mapped[str]
    meta: Mapped[dict] = mapped_column(JSON)


class Relation(Base):
    __tablename__ = 'relations'
    id: Mapped[str] = mapped_column(primary_key=True)
    source_id: Mapped[str] = mapped_column(ForeignKey('entities.id'), index=True)
    target_id: Mapped[str] = mapped_column(ForeignKey('entities.id'), index=True)
    role: Mapped[str] = mapped_column(index=True)
    method: Mapped[str]
    review_status: Mapped[str] = mapped_column(index=True)
    dataset_usage: Mapped[str | None]
    confidence: Mapped[float | None] = mapped_column(nullable=True)
    is_primary: Mapped[bool | None] = mapped_column(nullable=True)


class Snapshot(Base):
    __tablename__ = 'snapshots'
    id: Mapped[str] = mapped_column(primary_key=True)
    entity_id: Mapped[str] = mapped_column(ForeignKey('entities.id'), index=True)
    revision: Mapped[str | None]
    collected_at: Mapped[str]
    source_url: Mapped[str]
    raw_path: Mapped[str]
    content_hash: Mapped[str | None]
    status: Mapped[str]


class Evidence(Base):
    __tablename__ = 'evidence'
    id: Mapped[str] = mapped_column(primary_key=True)
    relation_id: Mapped[str] = mapped_column(ForeignKey('relations.id'), index=True)
    snapshot_id: Mapped[str] = mapped_column(ForeignKey('snapshots.id'))
    source_url: Mapped[str]
    section: Mapped[str]
    line_start: Mapped[int]
    line_end: Mapped[int]
    excerpt: Mapped[str]
    rationale: Mapped[str]


class CollectionRun(Base):
    __tablename__ = 'collection_runs'
    id: Mapped[str] = mapped_column(primary_key=True)
    payload: Mapped[dict] = mapped_column(JSON)


def _ensure_relation_columns(engine):
    """Safely add optional relation columns to an existing SQLite database without touching data."""
    if not engine.url.drivername.startswith('sqlite'):
        return
    with engine.begin() as conn:
        cols = {row[1] for row in conn.execute(text('PRAGMA table_info(relations)'))}
        if 'confidence' not in cols:
            conn.execute(text('ALTER TABLE relations ADD COLUMN confidence REAL'))
        if 'is_primary' not in cols:
            conn.execute(text('ALTER TABLE relations ADD COLUMN is_primary BOOLEAN'))


def make_engine(url: str | None = None):
    db_url = url or os.getenv('AIECO_DATABASE_URL', f'sqlite:///{(ROOT / "data/app.db").as_posix()}')
    engine = create_engine(db_url, connect_args={'check_same_thread': False} if db_url.startswith('sqlite') else {})
    Base.metadata.create_all(engine)
    _ensure_relation_columns(engine)
    return engine


def session_factory(engine):
    return sessionmaker(engine, expire_on_commit=False)
