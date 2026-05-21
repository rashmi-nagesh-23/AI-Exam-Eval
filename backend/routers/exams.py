from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from backend.core.database import get_db, Exam
from backend.core.security import get_current_teacher

router = APIRouter()


class ExamCreate(BaseModel):
    title: str
    subject: str
    total_marks: int = 100
    evaluation_instructions: Optional[str] = None
    question_paper: Optional[str] = None
    answer_key: Optional[str] = None


class ExamUpdate(BaseModel):
    title: Optional[str] = None
    subject: Optional[str] = None
    total_marks: Optional[int] = None
    evaluation_instructions: Optional[str] = None
    question_paper: Optional[str] = None
    answer_key: Optional[str] = None


class ExamOut(BaseModel):
    id: int
    title: str
    subject: str
    total_marks: int
    evaluation_instructions: Optional[str]
    has_question_paper: bool
    has_answer_key: bool
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


@router.get("/", response_model=List[ExamOut])
async def list_exams(
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Exam).where(Exam.teacher_id == teacher_id).order_by(Exam.created_at.desc())
    )
    exams = result.scalars().all()
    return [
        ExamOut(
            id=e.id, title=e.title, subject=e.subject, total_marks=e.total_marks,
            evaluation_instructions=e.evaluation_instructions,
            has_question_paper=bool(e.question_paper),
            has_answer_key=bool(e.answer_key),
            is_active=e.is_active, created_at=e.created_at,
        )
        for e in exams
    ]


@router.post("/", response_model=ExamOut)
async def create_exam(
    body: ExamCreate,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    exam = Exam(teacher_id=teacher_id, **body.model_dump())
    db.add(exam)
    await db.commit()
    await db.refresh(exam)
    return ExamOut(
        id=exam.id, title=exam.title, subject=exam.subject, total_marks=exam.total_marks,
        evaluation_instructions=exam.evaluation_instructions,
        has_question_paper=bool(exam.question_paper),
        has_answer_key=bool(exam.answer_key),
        is_active=exam.is_active, created_at=exam.created_at,
    )


@router.get("/{exam_id}")
async def get_exam(
    exam_id: int,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Exam).where(Exam.id == exam_id, Exam.teacher_id == teacher_id)
    )
    exam = result.scalar_one_or_none()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")
    return {
        "id": exam.id, "title": exam.title, "subject": exam.subject,
        "total_marks": exam.total_marks,
        "evaluation_instructions": exam.evaluation_instructions,
        "question_paper": exam.question_paper,
        "answer_key": exam.answer_key,
        "is_active": exam.is_active, "created_at": exam.created_at,
    }


@router.put("/{exam_id}")
async def update_exam(
    exam_id: int,
    body: ExamUpdate,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Exam).where(Exam.id == exam_id, Exam.teacher_id == teacher_id)
    )
    exam = result.scalar_one_or_none()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")

    for field, value in body.model_dump(exclude_unset=True).items():
        setattr(exam, field, value)
    await db.commit()
    return {"message": "Exam updated"}


@router.delete("/{exam_id}")
async def delete_exam(
    exam_id: int,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(Exam).where(Exam.id == exam_id, Exam.teacher_id == teacher_id)
    )
    exam = result.scalar_one_or_none()
    if not exam:
        raise HTTPException(status_code=404, detail="Exam not found")
    await db.delete(exam)
    await db.commit()
    return {"message": "Exam deleted"}
