# ExamAI — AI-Powered Examination Evaluator

A modern, production-minded full-stack platform for secure AI grading workflows.

This project was designed to show end-to-end AI engineering capabilities: prompt engineering, secure third-party API key handling, async backend services, and polished UI integration.

---

## Why this project matters for AI engineering

- Built as a real-world evaluation system, not a toy demo.
- Integrates OpenAI model inference into a multi-tenant SaaS-style flow.
- Demonstrates secure handling of sensitive secrets and per-user isolation.
- Highlights deterministic prompt design and strict structured output parsing.
- Shows proficiency with both backend AI orchestration and frontend consumption.

---

## Core capabilities

- Teacher accounts with JWT-based authentication
- Encrypted storage of each teacher's OpenAI API key using Fernet
- Exam authoring with question paper + answer key text
- Student answer submission and AI-driven grading
- Structured AI output: score, grade, feedback, and per-question breakdown
- Result persistence, filtering, and analytics-ready data

---

## Architecture

```
root/
├── backend/              # FastAPI (Python)
│   ├── main.py           # App entry point
│   ├── core/
│   │   ├── database.py   # SQLAlchemy async ORM + models
│   │   └── security.py   # JWT, bcrypt, Fernet encryption
│   ├── routers/
│   │   ├── auth.py       # /api/auth/register, /login
│   │   ├── teachers.py   # /api/teachers/me, /api-key
│   │   ├── exams.py      # /api/exams/ CRUD
│   │   ├── evaluate.py   # /api/evaluate/submit  ← AI orchestration
│   │   └── results.py    # /api/results/exam/{id}
│   └── services/
│       └── evaluator.py  # OpenAI prompt builder + response parser
├── frontend/             # React + Vite + TypeScript
│   └── src/
│       ├── api/client.js # Typed API client
│       ├── pages/        # Login, Dashboard, Exams, Evaluate, Results
│       └── components/   # Layout, header, score cards, feedback
├── requirements.txt
└── README.md
```

---

## Technical highlights

- FastAPI backend with async SQLAlchemy and JWT authentication
- React + Vite frontend with clean page flow and API integration
- Per-teacher OpenAI API key encryption and secure retrieval
- Prompt engineering for GPT-4o with deterministic scoring behavior
- Strict JSON response validation to prevent AI output drift
- Local SQLite development and PostgreSQL-ready production config

---

## AI evaluation workflow

1. Teacher creates an exam with title, subject, instructions, and rubric.
2. Teacher adds question paper text and the answer key text.
3. Teacher submits a typed student answer sheet.
4. Backend decrypts the teacher's OpenAI key and calls GPT-4o.
5. AI returns structured evaluation data:
   - total_score
   - percentage
   - grade
   - overall_feedback
   - strengths
   - improvements
   - question_breakdown
6. The system stores and surfaces results with analytics and feedback.

---

## Backend setup

```bash
cd AI-Exam-Eval
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# set SECRET_KEY and FERNET_KEY in .env
uvicorn backend.main:app --reload --port 8000
```

API docs available at: http://localhost:8000/docs

---

## Frontend setup

```bash
cd AI-Exam-Eval/frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

---

## Environment variables

Create a `.env` file in the project root:

```env
SECRET_KEY=your-32-char-secret-key-here
FERNET_KEY=your-fernet-key-base64-urlsafe
DATABASE_URL=sqlite+aiosqlite:///./examai.db
```

For production, swap `DATABASE_URL` for PostgreSQL:

```env
DATABASE_URL=postgresql+asyncpg://user:pass@localhost/examai
```

Generate keys:

```python
from cryptography.fernet import Fernet
print(Fernet.generate_key().decode())
import secrets
print(secrets.token_hex(32))
```

---

## API reference

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Create teacher account |
| POST | /api/auth/login | No | Login and receive JWT |
| GET | /api/teachers/me | JWT | Retrieve profile and API key status |
| PUT | /api/teachers/api-key | JWT | Save encrypted OpenAI key |
| GET | /api/exams/ | JWT | List exams for the teacher |
| POST | /api/exams/ | JWT | Create an exam |
| PUT | /api/exams/{id} | JWT | Update exam with questions and answers |
| POST | /api/evaluate/submit | JWT | Submit answer sheet for AI grading |
| GET | /api/results/exam/{id} | JWT | Retrieve all results for an exam |
| GET | /api/results/submission/{id} | JWT | Retrieve detailed submission result |

---

## Security notes

- Passwords hashed with **bcrypt** at cost factor 12
- OpenAI API keys encrypted at rest with Fernet
- JWTs scoped by teacher_id to enforce tenant isolation
- All data access filtered by teacher ownership
- Dev CORS restricted to localhost; production should restrict allowed origins

---

## Why this project is interview-ready

This repository demonstrates:

- AI system design with secure key management and API orchestration
- Practical prompt engineering for reliable structured output
- Full-stack delivery from backend AI service to frontend user flow
- Security-aware architecture and data ownership enforcement
- Realistic SaaS-style teacher-exam-result workflow
