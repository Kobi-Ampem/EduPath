from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class TipBase(BaseModel):
    title: str
    content: str
    category: str
    tags: List[str]


class TipCreate(TipBase):
    tip_id: str


class TipUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    is_active: Optional[int] = None


class Tip(TipBase):
    id: int
    tip_id: str
    is_active: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
