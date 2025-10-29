from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.quiz import QuizQuestion, QuizAnswer, QuizResult
from app.schemas.quiz import (
    QuizQuestion as QuizQuestionSchema,
    QuizSubmission,
    QuizResultResponse,
    QuizResultDetail
)
from app.services.ai_service import AIService

router = APIRouter()


@router.get("/questions", response_model=List[QuizQuestionSchema])
def get_quiz_questions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get all active quiz questions
    """
    questions = db.query(QuizQuestion).filter(QuizQuestion.is_active == 1).order_by(QuizQuestion.order).all()
    return questions


@router.post("/submit", response_model=QuizResultResponse)
def submit_quiz(
    submission: QuizSubmission,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Submit quiz answers and get AI-powered recommendation
    """
    # Prepare answers for AI
    answers_data = [
        {"question_id": ans.question_id, "answer": ans.answer}
        for ans in submission.answers
    ]

    # Get AI recommendation with TF-IDF similarity scoring
    ai_result = AIService.generate_recommendation(answers_data)

    # Create quiz result with all scoring metrics
    quiz_result = QuizResult(
        user_id=current_user.id,
        recommendation=ai_result['recommendation'],
        confidence_score=ai_result.get('confidence_score'),
        similarity_score=int(ai_result.get('similarity_score', 0)),
        ai_confidence=ai_result.get('ai_confidence'),
        reasoning=ai_result.get('reasoning')
    )
    db.add(quiz_result)
    db.commit()
    db.refresh(quiz_result)

    # Save individual answers
    for ans in submission.answers:
        quiz_answer = QuizAnswer(
            result_id=quiz_result.id,
            question_id=ans.question_id,
            answer=ans.answer
        )
        db.add(quiz_answer)

    db.commit()

    return quiz_result


@router.get("/results", response_model=List[QuizResultResponse])
def get_user_results(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
    skip: int = 0,
    limit: int = 10
):
    """
    Get user's quiz results history
    """
    results = db.query(QuizResult).filter(
        QuizResult.user_id == current_user.id
    ).order_by(QuizResult.created_at.desc()).offset(skip).limit(limit).all()

    return results


@router.get("/results/{result_id}", response_model=QuizResultDetail)
def get_result_detail(
    result_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get detailed quiz result including answers
    """
    result = db.query(QuizResult).filter(
        QuizResult.id == result_id,
        QuizResult.user_id == current_user.id
    ).first()

    if not result:
        raise HTTPException(status_code=404, detail="Quiz result not found")

    # Get answers
    answers = db.query(QuizAnswer).filter(QuizAnswer.result_id == result_id).all()
    answers_data = [
        {"question_id": ans.question_id, "answer": ans.answer}
        for ans in answers
    ]

    result_dict = {
        "id": result.id,
        "recommendation": result.recommendation,
        "confidence_score": result.confidence_score,
        "reasoning": result.reasoning,
        "created_at": result.created_at,
        "answers": answers_data
    }

    return result_dict
