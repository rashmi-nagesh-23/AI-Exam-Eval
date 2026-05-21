# 🎓 AI-Exam-Eval — AI-Powered Examination Evaluator

<div align="center">

[![Python](https://img.shields.io/badge/Python-3.9+-blue?style=flat-square&logo=python)](https://python.org)
[![React](https://img.shields.io/badge/React-18+-61dafb?style=flat-square&logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009485?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178c6?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A modern, production-ready full-stack platform for intelligent, secure AI-driven exam grading and evaluation.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Architecture](#-architecture) • [API Docs](#-api-reference)

</div>

---

## 🌟 Overview

**AI-Exam-Eval** is a comprehensive examination evaluation platform that leverages cutting-edge AI to automate and enhance the grading process. Designed for educators and institutions, this tool combines secure authentication, intelligent prompt engineering, and modern UI/UX to deliver reliable, scalable exam evaluation.

Built as a **real-world production system** (not a toy demo), it demonstrates end-to-end AI engineering capabilities including secure API key management, async backend services, and seamless frontend integration.

---

## ✨ Key Features

### 🔐 Security & Authentication
- JWT-based teacher authentication with role-based access control
- Encrypted storage of OpenAI API keys using **Fernet encryption**
- Bcrypt password hashing (cost factor 12)
- Multi-tenant architecture with strict data isolation by teacher

### 🤖 AI-Powered Grading
- GPT-4o integration for intelligent exam evaluation
- Deterministic prompt engineering for consistent, reliable scoring
- Structured JSON response validation to prevent AI drift
- Comprehensive evaluation breakdown with scores, grades, and feedback

### 📊 Exam Management
- Teacher dashboard for exam authoring and management
- Question paper and answer key storage
- Student answer submission interface
- Real-time result tracking and analytics
- Per-question performance breakdown and feedback

### 📈 Detailed Evaluation Metrics
- Overall score and percentage calculation
- Letter grade assignment
- Strengths and improvement areas identification
- Question-by-question analysis
- Comprehensive teacher feedback

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| **FastAPI** | Async web framework | 0.100+ |
| **Python** | Core language | 3.9+ |
| **SQLAlchemy** | Async ORM & database modeling | 2.0+ |
| **PostgreSQL** | Production database | 13+ |
| **SQLite** | Development database | 3.x |
| **OpenAI API** | AI model inference (GPT-4o) | Latest |
| **Pydantic** | Data validation & serialization | 2.0+ |
| **python-jose** | JWT token handling | Latest |
| **passlib** | Password hashing | Latest |
| **cryptography** | Fernet encryption for API keys | Latest |

### Frontend
| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | UI framework | 18+ |
| **TypeScript** | Type-safe JavaScript | 5+ |
| **Vite** | Build tool & dev server | Latest |
| **Axios** | HTTP client | Latest |
| **React Router** | Client-side routing | Latest |
| **TailwindCSS** | Utility-first CSS | Latest |

### DevOps & Infrastructure
- **Docker** for containerization
- **PostgreSQL** for production data persistence
- **CORS** security for cross-origin requests
- Environment-based configuration (.env)

---

## 🏗️ Architecture

```
AI-Exam-Eval/
├── backend/                    # FastAPI Application
│   ├── main.py                 # Application entry point
│   ├── core/
│   │   ├── config.py           # Environment configuration
│   │   ├── database.py         # SQLAlchemy async ORM setup
│   │   ├── models.py           # Database models (Teacher, Exam, Result)
│   │   └── security.py         # JWT, Bcrypt, Fernet encryption
│   ├── routers/
│   │   ├── auth.py             # POST /api/auth/register, /login
│   │   ├── teachers.py         # GET /api/teachers/me, PUT /api-key
│   │   ├── exams.py            # CRUD /api/exams/
│   │   ├── evaluate.py         # POST /api/evaluate/submit (AI orchestration)
│   │   └── results.py          # GET /api/results/exam/{id}
│   ├── services/
│   │   └── evaluator.py        # OpenAI prompt builder + response parser
│   ├── schemas/
│   │   └── *.py                # Pydantic request/response models
│   └── requirements.txt        # Python dependencies
│
├── frontend/                   # React + Vite Application
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts       # Typed Axios API client with interceptors
│   │   ├── pages/
│   │   │   ├── Login.tsx       # Teacher authentication
│   │   │   ├── Dashboard.tsx   # Exam list & overview
│   │   │   ├── ExamEditor.tsx  # Create/edit exams
│   │   │   ├── Evaluate.tsx    # Student answer submission
│   │   │   └── Results.tsx     # Grading results & feedback
│   │   ├── components/
│   │   │   ├── Header.tsx      # Navigation & user menu
│   │   │   ├── ScoreCard.tsx   # Result display component
│   │   │   └── FeedbackPanel.tsx # Evaluation feedback
│   │   ├── hooks/              # Custom React hooks
│   │   ├── types/              # TypeScript interfaces
│   │   ├── App.tsx             # Main app component
│   │   └── main.tsx            # Entry point
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── .env.example                # Environment template
├── docker-compose.yml          # Local development setup
└── README.md
```

### Data Flow Diagram
```
Student Answer → Frontend → Backend (JWT Auth)
                              ↓
                    Retrieve Teacher's API Key (Decrypt)
                              ↓
                    Build Prompt + Call OpenAI (GPT-4o)
                              ↓
                    Parse & Validate Structured Response
                              ↓
                    Store Result in Database
                              ↓
                    Return to Frontend → Display Results
```

---

## 🚀 AI Evaluation Workflow

### Step-by-Step Process

1. **Exam Creation**: Teacher creates exam with title, subject, instructions, and grading rubric
2. **Content Upload**: Teacher adds question paper text and complete answer key
3. **Answer Submission**: Student (via teacher account) submits typed answer sheet
4. **API Key Retrieval**: Backend securely decrypts teacher's OpenAI API key from Fernet storage
5. **GPT-4o Invocation**: Prompt engineering ensures deterministic, structured evaluation
6. **Response Parsing**: Strict JSON validation guarantees output consistency
7. **Result Storage**: Evaluation data persisted to database with full audit trail
8. **Dashboard Display**: Teacher views comprehensive results with analytics

### Evaluation Output Structure
```json
{
  "total_score": 85,
  "percentage": 85.0,
  "grade": "A",
  "overall_feedback": "Excellent understanding of core concepts...",
  "strengths": ["Clear reasoning", "Good structure"],
  "improvements": ["More examples needed"],
  "question_breakdown": [
    {
      "question_id": 1,
      "score": 9,
      "max_score": 10,
      "feedback": "Well-answered with minor gaps..."
    }
  ]
}
```

---

## 💻 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 16+
- npm or yarn
- PostgreSQL 13+ (production) or SQLite (development)
- OpenAI API key

### Backend Setup

```bash
# Clone and navigate to project
cd AI-Exam-Eval

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Generate secure keys
python << 'EOF'
from cryptography.fernet import Fernet
import secrets

print("FERNET_KEY:", Fernet.generate_key().decode())
print("SECRET_KEY:", secrets.token_hex(32))
EOF

# Update .env with generated keys
nano .env

# Run migrations (if applicable)
# alembic upgrade head

# Start backend server
uvicorn backend.main:app --reload --port 8000
```

**API Documentation**: http://localhost:8000/docs (Swagger UI)

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend**: http://localhost:5173

### Using Docker Compose

```bash
# Start all services
docker-compose up -d

# Backend: http://localhost:8000
# Frontend: http://localhost:3000
# API Docs: http://localhost:8000/docs
```

---

## 🔧 Environment Configuration

### Development (.env)

```env
# Application
SECRET_KEY=your-32-char-secret-key-generated-above
FERNET_KEY=your-fernet-key-base64-generated-above
DEBUG=True

# Database (Development)
DATABASE_URL=sqlite+aiosqlite:///./examai.db

# CORS
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Production (.env)

```env
# Application
SECRET_KEY=your-production-secret-key
FERNET_KEY=your-production-fernet-key
DEBUG=False

# Database (PostgreSQL)
DATABASE_URL=postgresql+asyncpg://user:password@db-host:5432/examai_prod

# CORS
ALLOWED_ORIGINS=https://yourdomain.com

# Optional: Additional security settings
SESSION_TIMEOUT=3600
```

### Generate Secure Keys

```python
from cryptography.fernet import Fernet
import secrets

# Generate Fernet key for API key encryption
fernet_key = Fernet.generate_key().decode()
print(f"FERNET_KEY={fernet_key}")

# Generate SECRET_KEY for JWT
secret_key = secrets.token_hex(32)
print(f"SECRET_KEY={secret_key}")
```

---

## 📡 API Reference

### Authentication Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/auth/register` | ❌ | Create teacher account |
| `POST` | `/api/auth/login` | ❌ | Login and receive JWT token |

### Teacher Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/teachers/me` | ✅ JWT | Get profile and API key status |
| `PUT` | `/api/teachers/api-key` | ✅ JWT | Save/update encrypted OpenAI key |

### Exam Management Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/exams/` | ✅ JWT | List all exams for teacher |
| `POST` | `/api/exams/` | ✅ JWT | Create new exam |
| `GET` | `/api/exams/{id}` | ✅ JWT | Get exam details |
| `PUT` | `/api/exams/{id}` | ✅ JWT | Update exam (questions, answers) |
| `DELETE` | `/api/exams/{id}` | ✅ JWT | Delete exam |

### Evaluation Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/evaluate/submit` | ✅ JWT | Submit student answers for AI grading |

### Results Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/results/exam/{id}` | ✅ JWT | Get all results for an exam |
| `GET` | `/api/results/submission/{id}` | ✅ JWT | Get detailed submission result |
| `DELETE` | `/api/results/{id}` | ✅ JWT | Delete a result |

### Example Usage

```bash
# Register
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "teacher@example.com", "password": "secure_pass"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "teacher@example.com", "password": "secure_pass"}'

# Get profile (with token)
curl -X GET http://localhost:8000/api/teachers/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🔒 Security Highlights

### Encryption & Hashing
- **Bcrypt**: Password hashing with cost factor 12 for resistant brute-force protection
- **Fernet**: Symmetric encryption for OpenAI API keys at rest
- **JWT**: Stateless token-based authentication with expiration

### Data Isolation
- **Multi-tenant**: Each teacher's data strictly isolated by `teacher_id`
- **Row-level Security**: All database queries filtered by authenticated teacher
- **API Key Encryption**: Teacher's OpenAI keys encrypted immediately upon upload, decrypted only on-demand

### Network Security
- **CORS**: Restricted to configured origins (localhost in dev, specific domain in prod)
- **HTTPS**: Required in production
- **CSRF**: Token-based protection on state-changing operations

### Best Practices
- Environment variables for all secrets (never hardcoded)
- No sensitive data in logs or error messages
- Regular dependency updates and vulnerability scanning
- API rate limiting recommended for production

---

## 📊 Database Schema

### Teacher
```sql
CREATE TABLE teachers (
  id SERIAL PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  encrypted_api_key VARCHAR,  -- Fernet encrypted
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Exam
```sql
CREATE TABLE exams (
  id SERIAL PRIMARY KEY,
  teacher_id INTEGER REFERENCES teachers(id),
  title VARCHAR NOT NULL,
  subject VARCHAR,
  instructions TEXT,
  rubric TEXT,
  question_paper TEXT NOT NULL,
  answer_key TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Result
```sql
CREATE TABLE results (
  id SERIAL PRIMARY KEY,
  exam_id INTEGER REFERENCES exams(id),
  teacher_id INTEGER REFERENCES teachers(id),
  student_name VARCHAR,
  score INTEGER,
  percentage FLOAT,
  grade VARCHAR,
  feedback JSONB,  -- Detailed evaluation JSON
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🧪 Testing

```bash
# Backend tests
pytest backend/tests/ -v

# Frontend tests
npm test

# E2E tests
npm run test:e2e
```

---

## 📚 Project Highlights for Portfolio

This project demonstrates:

✅ **AI System Design**: Secure API key management, request orchestration, response validation  
✅ **Prompt Engineering**: Deterministic GPT-4o prompts for reliable structured output  
✅ **Full-Stack Development**: FastAPI backend + React frontend with seamless integration  
✅ **Security**: Encryption, hashing, JWT, multi-tenant isolation, CORS  
✅ **Database Design**: Async SQLAlchemy ORM, schema modeling, query optimization  
✅ **TypeScript**: Fully typed frontend with strong type safety  
✅ **DevOps**: Docker, environment configuration, production-ready deployment  
✅ **Scalability**: Async operations, connection pooling, indexed queries  
✅ **Real-World UX**: Complete teacher→exam→evaluation→results workflow

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 📧 Contact & Support

For questions or issues:
- 📧 Email: [your-email@example.com]
- 🐛 Issues: [GitHub Issues](../../issues)
- 💬 Discussions: [GitHub Discussions](../../discussions)

---

## 🎯 Roadmap

- [ ] Student accounts and self-submission
- [ ] Advanced analytics dashboard with charts
- [ ] Bulk exam import/export
- [ ] Custom grading rubrics
- [ ] Email notifications
- [ ] API rate limiting & usage analytics
- [ ] Multi-language support
- [ ] Mobile app (React Native)

---

<div align="center">

**Built with ❤️ for educators and AI enthusiasts**

[⬆ Back to Top](#-ai-exam-eval--ai-powered-examination-evaluator)

</div>