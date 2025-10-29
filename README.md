# EduPathAI - AI-Powered Career Guidance Platform

A comprehensive career guidance application for Ghanaian students with AI-powered recommendations and intelligent chatbot support.

## Project Structure

```
EduPath/
├── backend/              # FastAPI backend
│   ├── app/
│   │   ├── api/         # API endpoints
│   │   ├── core/        # Configuration & security
│   │   ├── db/          # Database setup
│   │   ├── models/      # SQLAlchemy models
│   │   ├── schemas/     # Pydantic schemas
│   │   └── services/    # Business logic (AI services)
│   ├── alembic/         # Database migrations
│   ├── main.py          # FastAPI app entry point
│   └── requirements.txt # Python dependencies
│
├── src/                 # React frontend
│   ├── components/      # React components
│   ├── contexts/        # React contexts (Auth, Settings)
│   ├── services/        # API client
│   ├── data/            # Quotes data (deprecated hardcoded data)
│   ├── types.ts         # TypeScript type definitions
│   └── App.tsx          # Main app component
│
├── package.json         # Frontend dependencies
├── vite.config.ts       # Vite configuration
└── README.md           # This file
```

## Features

- **AI-Powered Recommendations**: Uses OpenAI to analyze student responses and provide personalized SHS program recommendations
- **Intelligent Chatbot**: AI-powered chatbot for career guidance, academic support, and mental health assistance
- **Career Assessment Quiz**: Comprehensive quiz system to evaluate interests, strengths, and goals
- **Tips & Guidance**: Curated tips for academic success, career planning, and mental health
- **User Authentication**: Secure JWT-based authentication system
- **Progress Tracking**: Track user activities and learning progress
- **Multi-language Support**: English and Twi language support

## Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **Alembic** - Database migrations
- **MySQL + PyMySQL** - Database
- **OpenAI API** - AI-powered features
- **JWT** - Authentication

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Setup Instructions

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **MySQL** 8.0+
- **OpenAI API Key** (for AI features)

### 1. Clone the Repository

```bash
cd EduPath/EduPath/EduPath
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database Configuration
DATABASE_URL=mysql+pymysql://your_username:your_password@localhost:3306/edupath_db

# Security (generate a secure key using: openssl rand -hex 32)
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# OpenAI API
OPENAI_API_KEY=your-openai-api-key

# CORS Origins
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Environment
ENVIRONMENT=development
```

#### Set Up Database

```bash
# Create MySQL database
mysql -u root -p
CREATE DATABASE edupath_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;

# Run migrations
alembic upgrade head

# Seed database with initial data
python -m app.db.seed
```

#### Run Backend Server

```bash
python main.py
```

The backend API will be available at `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`
- Alternative Docs: `http://localhost:8000/redoc`

### 3. Frontend Setup

#### Install Dependencies

```bash
# From the root directory (where package.json is)
npm install
```

#### Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

#### Run Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Available Scripts

### Frontend

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend

- `python main.py` - Start development server
- `alembic revision --autogenerate -m "message"` - Create migration
- `alembic upgrade head` - Apply migrations
- `alembic downgrade -1` - Rollback last migration
- `python -m app.db.seed` - Seed database

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login (returns JWT token)

### Users
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update user profile

### Quiz
- `GET /api/v1/quiz/questions` - Get all quiz questions
- `POST /api/v1/quiz/submit` - Submit quiz answers and get AI recommendation
- `GET /api/v1/quiz/results` - Get user's quiz history
- `GET /api/v1/quiz/results/{id}` - Get specific quiz result details

### Chat
- `POST /api/v1/chat/message` - Send message to AI chatbot
- `GET /api/v1/chat/history` - Get chat message history
- `DELETE /api/v1/chat/history` - Clear chat history

### Tips
- `GET /api/v1/tips` - Get all tips (with optional category filter)
- `GET /api/v1/tips/{tip_id}` - Get specific tip
- `GET /api/v1/tips/search/{query}` - Search tips

### Progress
- `POST /api/v1/progress/track` - Track user activity
- `GET /api/v1/progress` - Get user progress history

## Database Schema

### Tables

- **user** - User accounts and authentication
- **quizquestion** - Quiz questions database
- **quizresult** - Quiz results with AI recommendations
- **quizanswer** - Individual quiz answers
- **chatmessage** - Chat message history
- **tip** - Tips and guidance content
- **userprogress** - User activity tracking

## Development Notes

### Key Changes from Mock Data

1. **Authentication**: Now uses real backend authentication with JWT tokens instead of localStorage simulation
2. **Quiz Recommendations**: Uses OpenAI API to generate intelligent recommendations based on student responses
3. **Chatbot**: Powered by OpenAI for natural, contextual conversations
4. **Data Persistence**: All data is stored in MySQL database
5. **API Integration**: All frontend components now fetch data from the backend API

### Removed Hardcoded Data

The following files contained hardcoded data and are now deprecated (data comes from the backend):
- `src/data/quizData.ts` - Quiz questions (now in database)
- `src/data/tipsData.ts` - Tips content (now in database)
- `src/utils/chatBot.ts` - Chatbot responses (now AI-powered)
- `src/utils/recommendationEngine.ts` - Recommendation logic (now AI-powered)

The `src/data/quotes.ts` file is still used for motivational quotes on the chat screen.

## Deployment

### Backend Deployment

1. Set `ENVIRONMENT=production` in `.env`
2. Use a production WSGI server:
   ```bash
   gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
   ```
3. Set up HTTPS with a reverse proxy (Nginx/Caddy)
4. Configure database backups
5. Set up proper logging and monitoring

### Frontend Deployment

1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Serve the `dist` directory with a static file server or CDN
3. Update `VITE_API_URL` to point to production backend

## Troubleshooting

### Backend Issues

**Database Connection Failed**
- Verify MySQL is running
- Check `DATABASE_URL` in `.env`
- Ensure database exists and user has proper permissions

**OpenAI API Errors**
- Verify `OPENAI_API_KEY` is valid
- Check API quota and billing status
- Ensure internet connectivity

**Migration Issues**
- Ensure all models are imported in `app/db/base.py`
- Delete `alembic/versions/` files and recreate migration
- Check database connection

### Frontend Issues

**API Connection Failed**
- Verify backend server is running on port 8000
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors

**Authentication Issues**
- Clear browser localStorage and cookies
- Verify JWT token is being sent in requests
- Check token expiration time

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly (both frontend and backend)
4. Submit a pull request

## License

MIT License

## Support

For issues and questions, please create an issue in the GitHub repository.

---

Made with ❤️ for Ghanaian Students
