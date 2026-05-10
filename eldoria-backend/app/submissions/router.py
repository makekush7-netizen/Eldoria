from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel
from typing import Optional, Literal
from datetime import datetime, timezone
from decimal import Decimal

from app.db.dynamo import put_item, get_item, update_item, scan_with_filter
from app.dependencies import get_current_user, require_teacher, require_student
from app.progress.xp import XP_HOMEWORK_SUBMIT, XP_HOMEWORK_EXCELLENT
from boto3.dynamodb.conditions import Attr

router = APIRouter()


class SubmitRequest(BaseModel):
    lesson_id: str
    pdf_url: str
    course_id: str


class GradeRequest(BaseModel):
    grade: Literal["Excellent", "Good", "Needs Work"]
    feedback: Optional[str] = None


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_homework(body: SubmitRequest, current_user: dict = Depends(require_student)):
    """Submit homework PDF for a lesson. Awards XP_HOMEWORK_SUBMIT."""
    user_id = current_user["user_id"]
    pk = f"USER#{user_id}"
    sk = f"SUBMIT#{body.lesson_id}"
    now = datetime.now(tz=timezone.utc).isoformat()

    put_item({
        "pk": pk,
        "sk": sk,
        "user_id": user_id,
        "lesson_id": body.lesson_id,
        "course_id": body.course_id,
        "pdf_url": body.pdf_url,
        "submitted_at": now,
        "grade": None,
        "feedback": None,
    })

    # Award XP
    new_xp = int(current_user.get("xp", 0)) + XP_HOMEWORK_SUBMIT
    update_item(pk, "PROFILE", {"xp": new_xp})

    return {
        "message": "Homework submitted",
        "xp_gained": XP_HOMEWORK_SUBMIT,
        "total_xp": new_xp,
        "submitted_at": now,
    }


@router.get("/{lesson_id}")
def get_submissions(lesson_id: str, current_user: dict = Depends(get_current_user)):
    """
    Student: returns their own submission.
    Teacher: returns ALL submissions for this lesson (scan with filter).
    """
    if current_user.get("role") == "student":
        user_id = current_user["user_id"]
        item = get_item(pk=f"USER#{user_id}", sk=f"SUBMIT#{lesson_id}")
        if not item:
            return []
        return [_clean_submission(item)]
    else:
        # Teacher view — scan all submissions for this lesson
        # TODO Phase 2: Add GSI on lesson_id for O(1) lookup
        items = scan_with_filter(
            Attr("sk").eq(f"SUBMIT#{lesson_id}")
        )
        return [_clean_submission(i) for i in items]


@router.patch("/{lesson_id}/{student_id}")
def grade_submission(
    lesson_id: str,
    student_id: str,
    body: GradeRequest,
    current_user: dict = Depends(require_teacher),
):
    """Grade a student's submission. If 'Excellent', awards bonus XP."""
    pk = f"USER#{student_id}"
    sk = f"SUBMIT#{lesson_id}"

    submission = get_item(pk=pk, sk=sk)
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")

    updates = {"grade": body.grade}
    if body.feedback:
        updates["feedback"] = body.feedback

    update_item(pk, sk, updates)

    # Award bonus XP for Excellent grade
    if body.grade == "Excellent":
        student = get_item(pk=pk, sk="PROFILE")
        if student:
            new_xp = int(student.get("xp", 0)) + XP_HOMEWORK_EXCELLENT
            update_item(pk, "PROFILE", {"xp": new_xp})

    return {"message": f"Graded as {body.grade}", "grade": body.grade}


def _clean_submission(item: dict) -> dict:
    return {
        "user_id": item.get("user_id"),
        "lesson_id": item.get("lesson_id"),
        "course_id": item.get("course_id"),
        "pdf_url": item.get("pdf_url"),
        "submitted_at": item.get("submitted_at"),
        "grade": item.get("grade"),
        "feedback": item.get("feedback"),
    }
