from pydantic import BaseModel
from datetime import datetime
from typing import List, Dict, Union, Any, Optional


class QuizQuestionBase(BaseModel):
    question_id: str
    question: str
    options: List[str]
    question_type: str
    category: Optional[str] = None
    order: Optional[int] = 0


class QuizQuestionCreate(QuizQuestionBase):
    pass


class QuizQuestion(QuizQuestionBase):
    id: int
    is_active: int
    created_at: datetime

    class Config:
        from_attributes = True


class QuizAnswerSubmit(BaseModel):
    question_id: str
    answer: Union[str, List[str], Dict[str, int]]


class QuizSubmission(BaseModel):
    answers: List[QuizAnswerSubmit]


class QuizResultResponse(BaseModel):
    id: int
    user_id: int  # Include user_id for easy access
    recommendation: str
    confidence_score: Optional[int]  # Combined score
    similarity_score: Optional[int]  # TF-IDF similarity score
    ai_confidence: Optional[int]  # AI's confidence score
    reasoning: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class QuizResultDetail(QuizResultResponse):
    answers: List[Dict[str, Any]]

    class Config:
        from_attributes = True
