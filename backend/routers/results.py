import json
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import List, Optional
from backend.core.database import get_db, Exam, Submission
from backend.core.security import get_current_teacher

router = APIRouter()


@router.get("/exam/{exam_id}")
async def get_exam_results(
    exam_id: int,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    # Verify ownership
    exam_result = await db.execute(
        select(Exam).where(Exam.id == exam_id, Exam.teacher_id == teacher_id)
    )
    exam = exam_result.scalar_one_or_none()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")

    subs_result = await db.execute(
        select(Submission)
        .where(Submission.exam_id == exam_id)
        .order_by(Submission.percentage.desc().nullslast())
    )
    submissions = subs_result.scalars().all()

    evaluated = [s for s in submissions if s.evaluated_at]
    avg_pct = sum(s.percentage for s in evaluated) / len(evaluated) if evaluated else None

    return {
        "exam_id": exam_id,
        "exam_title": exam.title,
        "total_submissions": len(submissions),
        "evaluated_count": len(evaluated),
        "average_percentage": round(avg_pct, 1) if avg_pct else None,
        "submissions": [
            {
                "id": s.id,
                "student_name": s.student_name,
                "raw_score": s.raw_score,
                "percentage": s.percentage,
                "grade": s.grade,
                "ai_feedback": s.ai_feedback,
                "question_breakdown": json.loads(s.question_breakdown) if s.question_breakdown else [],
                "evaluated_at": s.evaluated_at,
                "created_at": s.created_at,
            }
            for s in submissions
        ],
    }


@router.get("/submission/{submission_id}")
async def get_submission_detail(
    submission_id: int,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Submission, Exam)
        .join(Exam, Submission.exam_id == Exam.id)
        .where(Submission.id == submission_id, Exam.teacher_id == teacher_id)
    )
    row = result.first()
    if not row:
        raise HTTPException(status_code=404, detail="Submission not found")

    s, exam = row
    return {
        "id": s.id,
        "student_name": s.student_name,
        "exam_title": exam.title,
        "student_answer_text": s.student_answer_text,
        "raw_score": s.raw_score,
        "percentage": s.percentage,
        "grade": s.grade,
        "ai_feedback": s.ai_feedback,
        "question_breakdown": json.loads(s.question_breakdown) if s.question_breakdown else [],
        "evaluated_at": s.evaluated_at,
    }
