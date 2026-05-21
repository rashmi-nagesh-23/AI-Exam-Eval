from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pydantic import BaseModel
from typing import Optional
from backend.core.database import get_db, Teacher
from backend.core.security import get_current_teacher, encrypt_api_key, decrypt_api_key

router = APIRouter()


class ApiKeyUpdate(BaseModel):
    openai_api_key: str
    openai_model: Optional[str] = "gpt-4o"


class TeacherProfile(BaseModel):
    id: int
    email: str
    name: str
    openai_model: str
    has_api_key: bool


@router.get("/me", response_model=TeacherProfile)
async def get_profile(
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Teacher).where(Teacher.id == teacher_id))
    teacher = result.scalar_one_or_none()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")

    return TeacherProfile(
        id=teacher.id,
        email=teacher.email,
        name=teacher.name,
        openai_model=teacher.openai_model or "gpt-4o",
        has_api_key=bool(teacher.openai_api_key_encrypted),
    )


@router.put("/api-key")
async def update_api_key(
    body: ApiKeyUpdate,
    teacher_id: int = Depends(get_current_teacher),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(select(Teacher).where(Teacher.id == teacher_id))
    teacher = result.scalar_one_or_none()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")

    teacher.openai_api_key_encrypted = encrypt_api_key(body.openai_api_key)
    teacher.openai_model = body.openai_model or "gpt-4o"
    await db.commit()
    return {"message": "API key updated successfully"}


async def get_teacher_openai_key(teacher_id: int, db: AsyncSession) -> tuple[str, str]:
    """Returns (api_key, model) for the teacher — used by evaluate service."""
    result = await db.execute(select(Teacher).where(Teacher.id == teacher_id))
    teacher = result.scalar_one_or_none()
    if not teacher or not teacher.openai_api_key_encrypted:
        raise HTTPException(
            status_code=400,
            detail="No OpenAI API key configured. Please add your key in Settings.",
        )
    return decrypt_api_key(teacher.openai_api_key_encrypted), teacher.openai_model or "gpt-4o"
