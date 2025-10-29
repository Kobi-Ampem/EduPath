from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.chat import ChatMessage
from app.schemas.chat import ChatMessageCreate, ChatMessageResponse, ChatBotResponse
from app.services.ai_service import AIService

router = APIRouter()


@router.post("/message", response_model=ChatBotResponse)
def send_message(
    message_data: ChatMessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Send a message to the AI chatbot and get response
    """
    # Save user message
    user_message = ChatMessage(
        user_id=current_user.id,
        message=message_data.message,
        sender='user'
    )
    db.add(user_message)
    db.commit()

    # Get AI response
    bot_response_text = AIService.chat_response(message_data.message)

    # Save bot response
    bot_message = ChatMessage(
        user_id=current_user.id,
        message=bot_response_text,
        sender='bot'
    )
    db.add(bot_message)
    db.commit()
    db.refresh(bot_message)

    return {
        "response": bot_response_text,
        "message_id": bot_message.id
    }


@router.get("/history", response_model=List[ChatMessageResponse])
def get_chat_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
    skip: int = 0,
    limit: int = 50
):
    """
    Get user's chat history
    """
    messages = db.query(ChatMessage).filter(
        ChatMessage.user_id == current_user.id
    ).order_by(ChatMessage.created_at.desc()).offset(skip).limit(limit).all()

    return reversed(messages)


@router.delete("/history")
def clear_chat_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Clear user's chat history
    """
    db.query(ChatMessage).filter(ChatMessage.user_id == current_user.id).delete()
    db.commit()

    return {"message": "Chat history cleared successfully"}
