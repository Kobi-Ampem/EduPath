from fastapi import APIRouter
from app.api.v1.endpoints import auth, quiz, chat, tips, progress, users

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(quiz.router, prefix="/quiz", tags=["quiz"])
api_router.include_router(chat.router, prefix="/chat", tags=["chat"])
api_router.include_router(tips.router, prefix="/tips", tags=["tips"])
api_router.include_router(progress.router, prefix="/progress", tags=["progress"])
