# EduPath

Helps junior high school students in Ghana choose a senior high school programme. A student answers
a quiz and gets a recommended programme with the reasons; a chatbot answers questions about
subjects, careers and exam stress.

**Winner, SHECodes Challenge, RAIL KNUST (2025).** Demo: https://edupathaii.netlify.app/

## How it works

- **Recommendation:** quiz answers are compared with each programme's profile using TF-IDF and
  cosine similarity, and Google Gemini writes the reasoning.
- **Chatbot:** Gemini, with the chat history stored per user.
- **Accounts:** sign-up and login with JWT; quiz results, progress and a PDF export.

| Part | Built with |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend | FastAPI, SQLAlchemy, Alembic, MySQL |
| AI | Google Gemini, scikit-learn |

## Run it

You need Node.js 18+, Python 3.9+, MySQL 8+ and a Google AI Studio API key.

```bash
# backend
cd backend
pip install -r requirements.txt
cp .env.example .env        # set DATABASE_URL, SECRET_KEY and GOOGLE_API_KEY
mkdir -p alembic/versions
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
python -m app.db.seed
python main.py              # http://localhost:8000, API docs at /docs

# frontend, from the repository root
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

More on the API and migrations: [backend/README.md](backend/README.md).

## Limits

- The API allows requests from any origin (`allow_origins=["*"]`). Restrict it before deploying.
- There are no automated tests.

## License

MIT
