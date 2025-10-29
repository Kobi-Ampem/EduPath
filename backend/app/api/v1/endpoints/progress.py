from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.progress import UserProgress
from app.schemas.progress import UserProgressCreate, UserProgress as UserProgressSchema

router = APIRouter()


@router.post("/track", response_model=UserProgressSchema)
def track_progress(
    progress_data: UserProgressCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Track user activity/progress
    """
    progress = UserProgress(
        user_id=current_user.id,
        activity_type=progress_data.activity_type,
        metadata=progress_data.metadata
    )
    db.add(progress)
    db.commit()
    db.refresh(progress)

    return progress


@router.get("/", response_model=List[UserProgressSchema])
def get_progress(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
    activity_type: str = None,
    skip: int = 0,
    limit: int = 50
):
    """
    Get user's progress history
    """
    query = db.query(UserProgress).filter(UserProgress.user_id == current_user.id)

    if activity_type:
        query = query.filter(UserProgress.activity_type == activity_type)

    progress = query.order_by(UserProgress.created_at.desc()).offset(skip).limit(limit).all()

    return progress
