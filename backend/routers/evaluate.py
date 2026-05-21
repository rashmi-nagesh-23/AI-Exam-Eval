import json
from datetime import datetime
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
from typing import Optional
from backend.core.database import get_db, Exam, Submission
from backend.core.security import get_current_teacher
from backend.routers.teachers import get_teacher_openai_key
from backend.services.evaluator import evaluate_with_openai, compute_grade

router = APIRouter()


class SubmitRequest(BaseModel):
    exam_id: int
    student_name: str
    student_answer_text: str  # typed answer sheet text


class EvaluationResponse(BaseModel):
    submission_id: int
    student_name: str
    total_score: float
    percentage: float
    grade: str
    overall_feedback: str
    strengths: list[str]
    improvements: list[str]
    question_breakdown: list[dict]


@router.post("/submit", response_model=EvaluationResponse)
async def submit_and_evaluate(
    body: SubmitRequest,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    # Verify exam belongs to this teacher
    exam_result = await db.execute(
        select(Exam).where(Exam.id == body.exam_id, Exam.teacher_id == teacher_id)
    )
    exam = exam_result.scalar_one_or_none()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")

    if not exam.question_paper or not exam.answer_key:
        raise HTTPException(
            status_code=400,
            detail="Exam must have both question paper and answer key before evaluation.",
        )

    # Get this teacher's personal OpenAI key
    api_key, model = await get_teacher_openai_key(teacher_id, db)

    # Store submission first
    submission = Submission(
        exam_id=exam.id,
        student_name=body.student_name,
        student_answer_text=body.student_answer_text,
    )
    db.add(submission)
    await db.commit()
    await db.refresh(submission)

    # Run AI evaluation
    try:
        ai_result = await evaluate_with_openai(
            api_key=api_key,
            model=model,
            question_paper=exam.question_paper,
            answer_key=exam.answer_key,
            student_answer=body.student_answer_text,
            total_marks=exam.total_marks,
            instructions=exam.evaluation_instructions,
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"AI evaluation failed: {str(e)}")

    # Parse and store results
    score = float(ai_result.get("total_score", 0))
    percentage = float(ai_result.get("percentage", 0))
    grade = ai_result.get("grade") or compute_grade(percentage)

    submission.raw_score = score
    submission.percentage = percentage
    submission.grade = grade
    submission.ai_feedback = ai_result.get("overall_feedback", "")
    submission.question_breakdown = json.dumps(ai_result.get("question_breakdown", []))
    submission.evaluated_at = datetime.utcnow()
    await db.commit()

    return EvaluationResponse(
        submission_id=submission.id,
        student_name=submission.student_name,
        total_score=score,
        percentage=percentage,
        grade=grade,
        overall_feedback=ai_result.get("overall_feedback", ""),
        strengths=ai_result.get("strengths", []),
        improvements=ai_result.get("improvements", []),
        question_breakdown=ai_result.get("question_breakdown", []),
    )
