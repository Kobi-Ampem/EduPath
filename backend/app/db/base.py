# Import all the models, so that Base has them before being
# imported by Alembic
from app.db.base_class import Base
from app.models.user import User
from app.models.quiz import QuizQuestion, QuizAnswer, QuizResult
from app.models.chat import ChatMessage
from app.models.tip import Tip
from app.models.progress import UserProgress
