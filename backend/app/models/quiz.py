from sqlalchemy import Column, Integer, String, Text, JSON, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base_class import Base


class QuizQuestion(Base):
    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(String(50), unique=True, nullable=False, index=True)
    question = Column(Text, nullable=False)
    options = Column(JSON, nullable=False)  # List of options
    question_type = Column(String(50), nullable=False)  # 'single', 'multiple', 'rating'
    category = Column(String(100))  # 'subjects', 'interests', 'learning_style', 'goals'
    order = Column(Integer, default=0)
    is_active = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)


class QuizAnswer(Base):
    id = Column(Integer, primary_key=True, index=True)
    result_id = Column(Integer, ForeignKey("quizresult.id"), nullable=False)
    question_id = Column(String(50), nullable=False)
    answer = Column(JSON, nullable=False)  # Can be string, list, or dict
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    result = relationship("QuizResult", back_populates="answers")


class QuizResult(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    recommendation = Column(String(255), nullable=False)  # Recommended program
    confidence_score = Column(Integer)  # 0-100 (combined AI + similarity)
    similarity_score = Column(Integer)  # 0-100 (TF-IDF cosine similarity)
    ai_confidence = Column(Integer)  # 0-100 (AI's confidence)
    reasoning = Column(Text)  # AI-generated reasoning
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="quiz_results")
    answers = relationship("QuizAnswer", back_populates="result", cascade="all, delete-orphan")
