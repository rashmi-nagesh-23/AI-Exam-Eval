"""
AI Evaluation Service
Builds prompt from (question paper + answer key + student answer),
sends to OpenAI, parses structured JSON response.
"""
import json
import re
from datetime import datetime
from openai import AsyncOpenAI


SYSTEM_PROMPT = """You are an expert academic examiner. Your job is to evaluate student answer sheets
against an official answer key, following any special rubric instructions provided.

You MUST respond ONLY with a valid JSON object — no markdown fences, no extra text.

JSON structure:
{
  "total_score": <number>,
  "percentage": <number 0-100>,
  "grade": <"A+"|"A"|"A-"|"B+"|"B"|"B-"|"C+"|"C"|"C-"|"D"|"F">,
  "overall_feedback": "<2-4 sentence holistic summary>",
  "strengths": ["<strength1>", "<strength2>"],
  "improvements": ["<area1>", "<area2>"],
  "question_breakdown": [
    {
      "question_number": <int or "Q1">,
      "marks_awarded": <number>,
      "marks_available": <number>,
      "feedback": "<brief per-question comment>"
    }
  ]
}
"""


def build_evaluation_prompt(
    question_paper: str,
    answer_key: str,
    student_answer: str,
    total_marks: int,
    instructions: str | None,
) -> str:
    parts = [
        f"TOTAL MARKS: {total_marks}",
        "",
        "=== QUESTION PAPER ===",
        question_paper.strip(),
        "",
        "=== OFFICIAL ANSWER KEY ===",
        answer_key.strip(),
        "",
        "=== STUDENT ANSWER SHEET ===",
        student_answer.strip(),
    ]
    if instructions:
        parts = [f"SPECIAL RUBRIC INSTRUCTIONS:\n{instructions.strip()}", ""] + parts
    return "\n".join(parts)


# async def evaluate_with_openai(
#     api_key: str,
#     model: str,
#     question_paper: str,
#     answer_key: str,
#     student_answer: str,
#     total_marks: int,
#     instructions: str | None,
# ) -> dict:
#     client = AsyncOpenAI(api_key=api_key)

#     user_message = build_evaluation_prompt(
#         question_paper, answer_key, student_answer, total_marks, instructions
#     )

#     response = await client.chat.completions.create(
#         model=model,
#         temperature=0.2,
#         messages=[
#             {"role": "system", "content": SYSTEM_PROMPT},
#             {"role": "user", "content": user_message},
#         ],
#     )

#     raw = response.choices[0].message.content.strip()

#     # Strip any accidental markdown code fences
#     raw = re.sub(r"^```(?:json)?\n?", "", raw)
#     raw = re.sub(r"\n?```$", "", raw)

#     try:
#         result = json.loads(raw)
#     except json.JSONDecodeError as e:
#         raise ValueError(f"AI returned non-JSON response: {e}\n\nRaw: {raw[:500]}")
    
#     return result
async def evaluate_with_openai(
    api_key, model, question_paper, answer_key,
    student_answer, total_marks, instructions
):
    # MOCK — remove this block when you have a real key
    import asyncio
    await asyncio.sleep(2)  # simulate API delay
    return {
        "total_score": 36,
        "percentage": 90.0,
        "grade": "A",
        "overall_feedback": "Excellent performance. Student demonstrated strong understanding of all thermodynamics concepts. Minor rounding differences in numerical answers.",
        "strengths": [
            "All four Carnot stages correctly described",
            "Entropy calculation is accurate",
            "Good application of First Law in Q2"
        ],
        "improvements": [
            "Include units consistently in all answers",
            "Q4(c) equivalence explanation could be more rigorous"
        ],
        "question_breakdown": [
            {"question_number": 1, "marks_awarded": 4,  "marks_available": 4,  "feedback": "Perfect. All terms defined correctly."},
            {"question_number": 2, "marks_awarded": 6,  "marks_available": 6,  "feedback": "All three parts correct with working shown."},
            {"question_number": 3, "marks_awarded": 8,  "marks_available": 8,  "feedback": "All stages correct, efficiency calculation perfect."},
            {"question_number": 4, "marks_awarded": 5,  "marks_available": 6,  "feedback": "Statements correct. Equivalence explanation slightly thin."},
            {"question_number": 5, "marks_awarded": 7,  "marks_available": 8,  "feedback": "Good entropy example. Calculation correct. Missing dS = dQ_rev/T notation."},
            {"question_number": 6, "marks_awarded": 6,  "marks_available": 8,  "feedback": "COP correct. Minor rounding in parts (b) and (c)."}
        ]
    }


def compute_grade(percentage: float) -> str:
    if percentage >= 95: return "A+"
    if percentage >= 90: return "A"
    if percentage >= 85: return "A-"
    if percentage >= 80: return "B+"
    if percentage >= 75: return "B"
    if percentage >= 70: return "B-"
    if percentage >= 65: return "C+"
    if percentage >= 60: return "C"
    if percentage >= 55: return "C-"
    if percentage >= 50: return "D"
    return "F"
