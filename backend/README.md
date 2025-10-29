# EduPathAI Backend

FastAPI backend for the EduPathAI career guidance application with AI-powered recommendations and chatbot.

## Features

- User authentication with JWT tokens
- AI-powered career recommendations using OpenAI
- Intelligent chatbot for student guidance
- Quiz management system
- Tips and resources management
- User progress tracking
- MySQL database with Alembic migrations

## Tech Stack

- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **Alembic** - Database migrations
- **MySQL + PyMySQL** - Database
- **OpenAI API** - AI-powered recommendations and chatbot
- **JWT** - Authentication
- **Pydantic** - Data validation

## Setup Instructions

### Prerequisites

- Python 3.9+
- MySQL 8.0+
- OpenAI API key

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE edupath_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Environment Configuration

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your settings:

```env
# Database Configuration
DATABASE_URL=mysql+pymysql://your_username:your_password@localhost:3306/edupath_db

# Security (generate a secure random key)
SECRET_KEY=your-secret-key-here-use-openssl-rand-hex-32
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# OpenAI API
OPENAI_API_KEY=your-openai-api-key

# CORS Origins
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Environment
ENVIRONMENT=development
```

To generate a secure SECRET_KEY:
```bash
openssl rand -hex 32
```

### 4. Run Database Migrations

Initialize Alembic and create initial migration:

```bash
# Create initial migration
alembic revision --autogenerate -m "Initial migration"

# Apply migration
alembic upgrade head
```

### 5. Seed Database

Populate the database with initial quiz questions and tips:

```bash
python -m app.db.seed
```

### 6. Run the Server

```bash
# Development mode with auto-reload
python main.py

# Or using uvicorn directly
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

### 7. API Documentation

Once the server is running, access the interactive API documentation:

- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login (OAuth2)

### Users
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update current user profile

### Quiz
- `GET /api/v1/quiz/questions` - Get all quiz questions
- `POST /api/v1/quiz/submit` - Submit quiz and get AI recommendation
- `GET /api/v1/quiz/results` - Get user's quiz results history
- `GET /api/v1/quiz/results/{id}` - Get specific result details

### Chat
- `POST /api/v1/chat/message` - Send message to AI chatbot
- `GET /api/v1/chat/history` - Get chat history
- `DELETE /api/v1/chat/history` - Clear chat history

### Tips
- `GET /api/v1/tips` - Get all tips (with optional category filter)
- `GET /api/v1/tips/{tip_id}` - Get specific tip
- `GET /api/v1/tips/search/{query}` - Search tips

### Progress
- `POST /api/v1/progress/track` - Track user activity
- `GET /api/v1/progress` - Get user progress history

## Database Migrations

### Create a new migration after model changes:

```bash
alembic revision --autogenerate -m "Description of changes"
```

### Apply migrations:

```bash
alembic upgrade head
```

### Rollback migration:

```bash
alembic downgrade -1
```

### View migration history:

```bash
alembic history
```

## Project Structure

```
backend/
├── alembic/              # Database migrations
│   ├── versions/         # Migration files
│   └── env.py           # Alembic configuration
├── app/
│   ├── api/
│   │   ├── deps.py      # Dependencies (auth, db)
│   │   └── v1/
│   │       ├── api.py   # API router
│   │       └── endpoints/  # Endpoint modules
│   ├── core/
│   │   ├── config.py    # Settings
│   │   └── security.py  # Auth utilities
│   ├── db/
│   │   ├── base.py      # Import all models
│   │   ├── base_class.py  # Base model class
│   │   ├── session.py   # Database session
│   │   └── seed.py      # Data seeding
│   ├── models/          # SQLAlchemy models
│   ├── schemas/         # Pydantic schemas
│   └── services/
│       └── ai_service.py  # AI/OpenAI integration
├── main.py              # FastAPI app
├── requirements.txt     # Dependencies
├── alembic.ini         # Alembic config
└── .env                # Environment variables
```

## Development

### Adding New Features

1. Create models in `app/models/`
2. Create schemas in `app/schemas/`
3. Create endpoints in `app/api/v1/endpoints/`
4. Add router to `app/api/v1/api.py`
5. Create migration: `alembic revision --autogenerate -m "Description"`
6. Apply migration: `alembic upgrade head`

### Testing

Test endpoints using the Swagger UI at `/docs` or use tools like:
- Postman
- curl
- HTTPie

## Troubleshooting

### Database Connection Issues

- Verify MySQL is running
- Check DATABASE_URL in `.env`
- Ensure database exists
- Verify user permissions

### OpenAI API Errors

- Check OPENAI_API_KEY is valid
- Verify API quota/billing
- Check internet connection

### Migration Issues

- Ensure all models are imported in `app/db/base.py`
- Check database connection
- Review migration file before applying

## Production Deployment

For production:

1. Set `ENVIRONMENT=production` in `.env`
2. Use a production-grade server (Gunicorn + Uvicorn workers)
3. Set up proper logging
4. Use environment variables for secrets
5. Enable HTTPS
6. Set up database backups
7. Monitor API usage and errors

Example production command:
```bash
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

## License

MIT
