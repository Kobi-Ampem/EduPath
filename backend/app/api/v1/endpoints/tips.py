from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.tip import Tip
from app.schemas.tip import Tip as TipSchema

router = APIRouter()


@router.get("/", response_model=List[TipSchema])
def get_tips(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
    category: Optional[str] = None,
    skip: int = 0,
    limit: int = 100
):
    """
    Get all active tips, optionally filtered by category
    """
    query = db.query(Tip).filter(Tip.is_active == 1)

    if category:
        query = query.filter(Tip.category == category)

    tips = query.order_by(Tip.created_at.desc()).offset(skip).limit(limit).all()
    return tips


@router.get("/{tip_id}", response_model=TipSchema)
def get_tip(
    tip_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Get a specific tip by ID
    """
    tip = db.query(Tip).filter(
        Tip.tip_id == tip_id,
        Tip.is_active == 1
    ).first()

    if not tip:
        raise HTTPException(status_code=404, detail="Tip not found")

    return tip


@router.get("/search/{query}", response_model=List[TipSchema])
def search_tips(
    query: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Search tips by title or content
    """
    tips = db.query(Tip).filter(
        Tip.is_active == 1,
        (Tip.title.contains(query)) | (Tip.content.contains(query))
    ).all()

    return tips
