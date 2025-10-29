from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class ChatMessageCreate(BaseModel):
    message: str


class ChatMessageResponse(BaseModel):
    id: int
    message: str
    sender: str
    created_at: datetime

    class Config:
        from_attributes = True


class ChatBotResponse(BaseModel):
    response: str
    message_id: int


class ChatStreamChunk(BaseModel):
    """Schema for streaming chat response chunks"""
    chunk: Optional[str] = None
    done: Optional[bool] = False
    message_id: Optional[int] = None
    error: Optional[str] = None
