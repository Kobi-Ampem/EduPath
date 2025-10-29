from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from typing import List
import json

from app.api.deps import get_db, get_current_active_user
from app.models.user import User
from app.models.chat import ChatMessage
from app.models.quiz import QuizResult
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
    Send a message to the AI chatbot and get response with full context.

    Features:
    - Conversation memory (last 10 messages)
    - User context (name, quiz results, recommended program)
    - Enhanced Gemini 2.0 Flash responses
    """
    # Save user message
    user_message = ChatMessage(
        user_id=current_user.id,
        message=message_data.message,
        sender='user'
    )
    db.add(user_message)
    db.commit()

    # Get conversation history (last 10 messages before this one)
    previous_messages = db.query(ChatMessage).filter(
        ChatMessage.user_id == current_user.id
    ).order_by(ChatMessage.created_at.desc()).limit(10).all()

    # Build conversation history in chronological order
    conversation_history = []
    for msg in reversed(previous_messages):
        conversation_history.append({
            "role": msg.sender,
            "message": msg.message
        })

    # Get user's latest quiz result for context
    latest_quiz = db.query(QuizResult).filter(
        QuizResult.user_id == current_user.id
    ).order_by(QuizResult.created_at.desc()).first()

    # Build user context
    user_context = {
        "name": current_user.name,
        "email": current_user.email
    }

    if latest_quiz:
        user_context.update({
            "recommended_program": latest_quiz.recommendation,
            "confidence_score": latest_quiz.confidence_score,
            "similarity_score": latest_quiz.similarity_score,
            "ai_confidence": latest_quiz.ai_confidence,
            "reasoning": latest_quiz.reasoning
        })

    # Get AI response with full context
    bot_response_text = AIService.chat_response(
        message=message_data.message,
        user_context=user_context,
        conversation_history=conversation_history
    )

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


@router.post("/message/stream")
async def send_message_stream(
    message_data: ChatMessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """
    Send a message to the AI chatbot and get streaming response.

    This endpoint streams the response in real-time for better UX,
    similar to ChatGPT's typing effect.

    Returns:
        StreamingResponse with text/event-stream content
    """
    # Save user message
    user_message = ChatMessage(
        user_id=current_user.id,
        message=message_data.message,
        sender='user'
    )
    db.add(user_message)
    db.commit()

    # Get conversation history
    previous_messages = db.query(ChatMessage).filter(
        ChatMessage.user_id == current_user.id
    ).order_by(ChatMessage.created_at.desc()).limit(10).all()

    conversation_history = []
    for msg in reversed(previous_messages):
        conversation_history.append({
            "role": msg.sender,
            "message": msg.message
        })

    # Get user's latest quiz result
    latest_quiz = db.query(QuizResult).filter(
        QuizResult.user_id == current_user.id
    ).order_by(QuizResult.created_at.desc()).first()

    user_context = {
        "name": current_user.name,
        "email": current_user.email
    }

    if latest_quiz:
        user_context.update({
            "recommended_program": latest_quiz.recommendation,
            "confidence_score": latest_quiz.confidence_score,
            "similarity_score": latest_quiz.similarity_score,
            "ai_confidence": latest_quiz.ai_confidence,
            "reasoning": latest_quiz.reasoning
        })

    # Generator function for streaming
    async def generate_response():
        full_response = ""
        try:
            for chunk in AIService.chat_response_stream(
                message=message_data.message,
                user_context=user_context,
                conversation_history=conversation_history
            ):
                full_response += chunk
                # Send chunk in SSE format
                yield f"data: {json.dumps({'chunk': chunk})}\n\n"

            # After streaming is complete, save the full response
            bot_message = ChatMessage(
                user_id=current_user.id,
                message=full_response,
                sender='bot'
            )
            db.add(bot_message)
            db.commit()

            # Send completion event
            yield f"data: {json.dumps({'done': True, 'message_id': bot_message.id})}\n\n"

        except Exception as e:
            error_msg = f"Streaming error: {str(e)}"
            yield f"data: {json.dumps({'error': error_msg})}\n\n"

    return StreamingResponse(
        generate_response(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        }
    )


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
