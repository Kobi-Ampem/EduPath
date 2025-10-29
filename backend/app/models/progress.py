from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base_class import Base


class UserProgress(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    activity_type = Column(String(50), nullable=False)  # 'quiz_completed', 'chat_session', 'tip_viewed'
    activity_data = Column(JSON)  # Additional data about the activity (renamed from metadata)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="progress")
