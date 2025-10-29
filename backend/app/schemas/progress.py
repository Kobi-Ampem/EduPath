from pydantic import BaseModel
from datetime import datetime
from typing import Dict, Any, Optional


class UserProgressCreate(BaseModel):
    activity_type: str
    metadata: Optional[Dict[str, Any]] = None


class UserProgress(BaseModel):
    id: int
    user_id: int
    activity_type: str
    metadata: Optional[Dict[str, Any]]
    created_at: datetime

    class Config:
        from_attributes = True
