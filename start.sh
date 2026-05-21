#!/bin/bash
# ExamAI - Start both backend and frontend
# Run this from the project root: bash start.sh

set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"

echo ""
echo "╔════════════════════════════════════╗"
echo "║          ExamAI Platform           ║"
echo "╚════════════════════════════════════╝"
echo ""

# ── Backend ──────────────────────────────
echo "▶ Setting up Python backend..."

cd "$ROOT"

if [ ! -d "venv" ]; then
  echo "  Creating virtual environment..."
  python3 -m venv venv
fi

source venv/bin/activate
echo "  Installing Python dependencies..."
pip install -r requirements.txt -q

echo "  Starting FastAPI on http://localhost:8000"
uvicorn backend.main:app --reload --port 8000 &
BACKEND_PID=$!

# ── Frontend ─────────────────────────────
echo ""
echo "▶ Setting up React frontend..."

cd "$ROOT/frontend"

if [ ! -d "node_modules" ]; then
  echo "  Installing npm packages (first time only, ~30s)..."
  npm install
fi

echo "  Starting Vite dev server on http://localhost:5173"
npm run dev &
FRONTEND_PID=$!

# ── Done ─────────────────────────────────
echo ""
echo "✅ Both servers are running!"
echo ""
echo "  Frontend → http://localhost:5173"
echo "  Backend  → http://localhost:8000"
echo "  API docs → http://localhost:8000/docs"
echo ""
echo "  Press Ctrl+C to stop everything."
echo ""

# Wait and clean up on Ctrl+C
trap "echo ''; echo 'Stopping...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT TERM
wait
