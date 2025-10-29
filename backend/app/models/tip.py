from sqlalchemy import Column, Integer, String, Text, JSON, DateTime
from datetime import datetime
from app.db.base_class import Base


class Tip(Base):
    id = Column(Integer, primary_key=True, index=True)
    tip_id = Column(String(50), unique=True, nullable=False, index=True)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    category = Column(String(50), nullable=False)  # 'academic', 'career', 'mental-health'
    tags = Column(JSON, nullable=False)  # List of tags
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
