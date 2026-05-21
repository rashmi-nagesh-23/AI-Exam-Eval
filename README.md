# 🎓 AI-Exam-Eval — AI-Powered Examination Evaluator

<div align="center">

[![Python](https://img.shields.io/badge/Python-3.9+-blue?style=flat-square&logo=python)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.111+-009485?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18+-61dafb?style=flat-square&logo=react)](https://react.dev)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0+-red?style=flat-square)](https://www.sqlalchemy.org)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A modern, full-stack platform for intelligent AI-driven exam grading and evaluation.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Project Structure](#-project-structure) • [API Reference](#-api-reference)

</div>

---

## 🌟 Overview

**AI-Exam-Eval** is a comprehensive examination evaluation platform that leverages cutting-edge AI to automate and enhance the grading process. Designed for educators, this tool streamlines exam management, student answer submission, and intelligent evaluation using OpenAI's GPT-4o model.

The platform features a **secure, multi-tenant architecture** where teachers can:
- Create and manage exams with question papers and answer keys
- Submit student answers for AI-powered evaluation
- View detailed grading results with per-question breakdowns and feedback
- Store encrypted OpenAI API keys for secure integration

---

## ✨ Key Features

### 🔐 Security & Authentication
- JWT-based teacher authentication with secure token management
- Encrypted storage of OpenAI API keys using **Fernet encryption**
- Bcrypt password hashing (cost factor 12) for maximum security
- Multi-tenant architecture with strict data isolation by teacher_id
- Role-based access control for teacher accounts

### 🤖 AI-Powered Grading
- **GPT-4o integration** for intelligent, accurate exam evaluation
- Deterministic prompt engineering for consistent, reliable scoring
- Structured JSON response validation to prevent AI drift
- Comprehensive evaluation breakdown with scores, grades, and feedback
- Mock evaluation service for development/testing without OpenAI API calls

### 📊 Exam Management
- Teacher dashboard for exam creation and lifecycle management
- Upload question paper text and complete answer keys
- Store evaluation instructions and custom rubrics
- Real-time result tracking and analytics
- Per-question performance breakdown with detailed feedback
- Submission history with full audit trail

### 📈 Detailed Evaluation Metrics
- Overall score calculation (raw marks and percentage)
- Automatic letter grade assignment (A+, A, A-, B+, B, B-, C+, C, C-, D, F)
- Identification of student strengths and improvement areas
- Question-by-question analysis with marks breakdown
- Comprehensive AI-generated teacher feedback

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| **FastAPI** | Async web framework | 0.111+ |
| **Python** | Core language | 3.9+ |
| **SQLAlchemy** | Async ORM & database modeling | 2.0+ |
| **PostgreSQL** | Production database | 13+ |
| **SQLite** | Development database | 3.x |
| **OpenAI API** | AI model inference (GPT-4o) | Latest |
| **Pydantic** | Data validation & serialization | 2.7+ |
| **python-jose** | JWT token handling | 3.3+ |
| **passlib** | Password hashing & verification | 1.7+ |
| **cryptography** | Fernet encryption for API keys | 42.0+ |

### Frontend
| Technology | Purpose |
|------------|---------|
| **React** | UI framework (18+) |
| **Vite** | Build tool & dev server |
| **JavaScript** | Frontend language |
| **React Router** | Client-side routing |
| **CSS** | Styling with modular CSS files |

### Database Models
- **Teachers**: Account management with encrypted API keys
- **Exams**: Question paper, answer keys, evaluation rubrics
- **Submissions**: Student answers with AI-generated evaluation results

---

## 🏗️ Project Structure

```
AI-Exam-Eval/
├── backend/                           # FastAPI Application
│   ├── main.py                        # Application entry point & router setup
│   ├── core/
│   │   ├── database.py                # SQLAlchemy async ORM, models (Teacher, Exam, Submission)
│   │   └── security.py                # JWT, Bcrypt, Fernet encryption utilities
│   ├── routers/
│   │   ├── auth.py                    # POST /api/auth/register, /login
│   │   ├── teachers.py                # GET /api/teachers/me, PUT /api-key
│   │   ├── exams.py                   # CRUD /api/exams/ endpoints
│   │   ├── evaluate.py                # POST /api/evaluate/submit (AI orchestration)
│   │   └── results.py                 # GET /api/results/ endpoints
│   ├── services/
│   │   └── evaluator.py               # OpenAI prompt builder + response parser
│   └── requirements.txt               # Python dependencies
│
├── frontend/                          # React + Vite Application
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js              # Typed API client with token management
│   │   ├── pages/
│   │   │   ├── Login.jsx              # Teacher authentication UI
│   │   │   ├── Dashboard.jsx          # Exam list & overview
│   │   │   ├── Exams.jsx              # Exam creation interface
│   │   │   ├── ExamDetail.jsx         # Edit exam, upload Q&A
│   │   │   ├── Evaluate.jsx           # Student answer submission form
│   │   │   ├── Results.jsx            # Grading results & feedback display
│   │   │   └── Settings.jsx           # OpenAI API key configuration
│   │   ├── components/
│   │   │   ├── Layout.jsx             # Main layout wrapper
│   │   │   └── PageHeader.jsx         # Page title component
│   │   ├── context/                   # React Context (if used)
│   │   ├── App.jsx                    # Main app component & routing
│   │   ├── main.jsx                   # Entry point
│   │   └── index.css                  # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
│
├── requirements.txt                   # Python dependencies
├── .env.example                       # Environment configuration template
├── .gitignore                         # Git ignore rules
├── start.sh                           # Startup script for dev environment
└── README.md
```

---

## 🚀 AI Evaluation Workflow

### End-to-End Process

1. **Teacher Registration & Authentication**: Create account with secure JWT token
2. **Exam Creation**: Set up exam with title, subject, total marks, and evaluation instructions
3. **Content Upload**: Add question paper text and official answer key
4. **OpenAI API Setup**: Configure encrypted API key in settings
5. **Answer Submission**: Student submits typed answer sheet
6. **Secure API Call**: Backend decrypts teacher's API key and calls GPT-4o
7. **Evaluation**: AI evaluates student answers against answer key with rubric
8. **Result Storage**: Structured evaluation data persisted to database
9. **Dashboard Display**: Teacher views comprehensive results with analytics

### Evaluation Output Structure
```json
{
  "total_score": 36,
  "percentage": 90.0,
  "grade": "A",
  "overall_feedback": "Excellent performance. Strong understanding...",
  "strengths": [
    "Clear reasoning",
    "Good structure"
  ],
  "improvements": [
    "More examples needed",
    "Include units consistently"
  ],
  "question_breakdown": [
    {
      "question_number": 1,
      "marks_awarded": 9,
      "marks_available": 10,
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
- OpenAI API key (for production use)

### Option 1: Automated Startup (Recommended)

```bash
# From project root
bash start.sh
```

This script will:
- Create Python virtual environment (if not exists)
- Install dependencies
- Start FastAPI backend on http://localhost:8000
- Start Vite dev server on http://localhost:5173

### Option 2: Manual Setup

#### Backend Setup

```bash
# Navigate to project root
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

# Start backend server
uvicorn backend.main:app --reload --port 8000
```

**API Documentation**: http://localhost:8000/docs (Swagger UI)

#### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend**: http://localhost:5173

---

## 🔧 Environment Configuration

### Development (.env)

```env
# Application
SECRET_KEY=your-32-char-secret-key-generated-above
FERNET_KEY=your-fernet-key-base64-generated-above
DEBUG=True

# Database (Development - SQLite)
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

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create teacher account |
| `POST` | `/api/auth/login` | Login and receive JWT token |

**Response Format**:
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer",
  "teacher_id": 1,
  "name": "John Doe"
}
```

### Teacher Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/teachers/me` | ✅ JWT | Get profile and API key status |
| `PUT` | `/api/teachers/api-key` | ✅ JWT | Save/update encrypted OpenAI API key |

### Exam Management Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/exams/` | ✅ JWT | List all exams for teacher |
| `POST` | `/api/exams/` | ✅ JWT | Create new exam |
| `GET` | `/api/exams/{id}` | ✅ JWT | Get exam details (with content) |
| `PUT` | `/api/exams/{id}` | ✅ JWT | Update exam (questions, answers, rubric) |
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

### Example Usage

```bash
# Register a teacher
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "name": "John Doe",
    "password": "secure_pass123"
  }'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "teacher@example.com",
    "password": "secure_pass123"
  }'

# Create an exam (with token from login)
curl -X POST http://localhost:8000/api/exams/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Physics Final Exam",
    "subject": "Thermodynamics",
    "total_marks": 100,
    "evaluation_instructions": "Grade based on accuracy and clarity"
  }'

# Get exam details
curl -X GET http://localhost:8000/api/exams/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Submit student answers for evaluation
curl -X POST http://localhost:8000/api/evaluate/submit \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "exam_id": 1,
    "student_name": "Alice Smith",
    "student_answer_text": "... student answer sheet content ..."
  }'

# Get results for an exam
curl -X GET http://localhost:8000/api/results/exam/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🔒 Security Highlights

### Encryption & Hashing
- **Bcrypt**: Password hashing with cost factor 12 for brute-force resistance
- **Fernet**: Symmetric encryption for OpenAI API keys at rest
- **JWT**: Stateless token-based authentication with 8-hour expiration

### Data Isolation
- **Multi-tenant**: Each teacher's data strictly isolated by `teacher_id`
- **Row-level Security**: All database queries filtered by authenticated teacher
- **API Key Encryption**: Teacher's OpenAI keys encrypted immediately upon upload, decrypted only during API calls

### Network Security
- **CORS**: Restricted to configured origins (localhost in dev)
- **Bearer Token Auth**: HTTP Authorization headers with JWT tokens
- **Environment Variables**: All secrets loaded from `.env` (never hardcoded)

### Best Practices
- No sensitive data in logs or error messages
- Async operations for non-blocking I/O
- Connection pooling for database efficiency
- Index optimization for query performance

---

## 📊 Database Schema

### Teachers Table
```sql
CREATE TABLE teachers (
  id INTEGER PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  name VARCHAR NOT NULL,
  hashed_password VARCHAR NOT NULL,
  openai_api_key_encrypted VARCHAR,    -- Fernet encrypted
  openai_model VARCHAR DEFAULT 'gpt-4o',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Exams Table
```sql
CREATE TABLE exams (
  id INTEGER PRIMARY KEY,
  teacher_id INTEGER REFERENCES teachers(id),
  title VARCHAR NOT NULL,
  subject VARCHAR NOT NULL,
  total_marks INTEGER DEFAULT 100,
  evaluation_instructions TEXT,
  question_paper TEXT,              -- Full question paper content
  answer_key TEXT,                  -- Full answer key content
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Submissions Table
```sql
CREATE TABLE submissions (
  id INTEGER PRIMARY KEY,
  exam_id INTEGER REFERENCES exams(id),
  student_name VARCHAR NOT NULL,
  student_answer_text TEXT NOT NULL,   -- Full answer sheet
  raw_score FLOAT,
  percentage FLOAT,
  grade VARCHAR,
  ai_feedback TEXT,                    -- Full feedback content
  question_breakdown TEXT,             -- JSON string with per-question details
  evaluated_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🧪 Testing

Currently, the application uses mock evaluation service for development. To enable real OpenAI calls:

1. Set `OPENAI_API_KEY` in your environment
2. Uncomment the `evaluate_with_openai` function in `backend/services/evaluator.py`
3. Comment out the mock implementation

---

## 📚 Project Highlights

This project demonstrates:

✅ **Full-Stack Development**: FastAPI backend + React frontend with seamless integration  
✅ **Security**: Encryption, hashing, JWT authentication, multi-tenant isolation  
✅ **Database Design**: Async SQLAlchemy ORM with PostgreSQL/SQLite support  
✅ **AI Integration**: Secure OpenAI API key management and prompt engineering  
✅ **DevOps**: Environment configuration, async operations, production-ready setup  
✅ **Real-World UX**: Complete teacher → exam → evaluation → results workflow  
✅ **Scalability**: Async operations for high concurrency, indexed database queries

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

## 🎯 Future Roadmap

- [ ] Student self-registration and submission
- [ ] Advanced analytics dashboard with charts and metrics
- [ ] Bulk exam import/export functionality
- [ ] Custom grading rubric builder
- [ ] Email notifications for results
- [ ] API rate limiting and usage analytics
- [ ] Multi-language support
- [ ] Mobile-responsive UI improvements

---

<div align="center">

**Built with ❤️ for educators and AI enthusiasts**

[⬆ Back to Top](#-ai-exam-eval--ai-powered-examination-evaluator)

</div>
