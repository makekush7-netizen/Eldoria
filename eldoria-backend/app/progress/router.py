from fastapi import APIRouter, HTTPException, Depends, status
from pydantic import BaseModel
from datetime import datetime, timezone
from decimal import Decimal

from app.db.dynamo import put_item, get_item, query_items, update_item
from app.dependencies import require_student, get_current_user
from app.progress.xp import (
    XP_LESSON_COMPLETE, XP_FIRST_ENROLL, XP_STREAK_7DAY,
    calculate_streak
)

router = APIRouter()


class EnrollRequest(BaseModel):
    course_id: str


class CompleteRequest(BaseModel):
    course_id: str
    lesson_id: str


@router.post("/enroll", status_code=status.HTTP_201_CREATED)
def enroll(body: EnrollRequest, current_user: dict = Depends(require_student)):
    """Enroll a student in a course. Awards XP_FIRST_ENROLL."""
    user_id = current_user["user_id"]
    pk = f"USER#{user_id}"

    # Check already enrolled
    existing = get_item(pk=pk, sk=f"ENROLL#{body.course_id}")
    if existing:
        return {"message": "Already enrolled", "already_enrolled": True}

    now = datetime.now(tz=timezone.utc).isoformat()

    put_item({
        "pk": pk,
        "sk": f"ENROLL#{body.course_id}",
        "course_id": body.course_id,
        "user_id": user_id,
        "enrolled_at": now,
        "status": "active",
    })

    # Award XP for first enrollment
    new_xp = int(current_user.get("xp", 0)) + XP_FIRST_ENROLL
    update_item(pk, "PROFILE", {"xp": new_xp})

    return {"message": "Enrolled successfully", "xp_gained": XP_FIRST_ENROLL, "total_xp": new_xp}


@router.post("/complete")
def mark_complete(body: CompleteRequest, current_user: dict = Depends(require_student)):
    """
    Mark a lesson as complete. Idempotent — won't re-award XP if already done.
    Awards XP_LESSON_COMPLETE and updates streak.
    """
    user_id = current_user["user_id"]
    pk = f"USER#{user_id}"
    progress_sk = f"PROGRESS#{body.course_id}#{body.lesson_id}"

    # Idempotency check — don't re-award XP
    existing = get_item(pk=pk, sk=progress_sk)
    if existing:
        return {
            "xp_gained": 0,
            "total_xp": int(current_user.get("xp", 0)),
            "streak": int(current_user.get("streak", 0)),
            "already_completed": True,
        }

    now = datetime.now(tz=timezone.utc)

    put_item({
        "pk": pk,
        "sk": progress_sk,
        "course_id": body.course_id,
        "lesson_id": body.lesson_id,
        "completed": True,
        "xp_gained": XP_LESSON_COMPLETE,
        "completed_at": now.isoformat(),
    })

    # Calculate streak
    current_streak = int(current_user.get("streak", 0))
    last_active = current_user.get("last_active", "")
    new_streak, streak_broken = calculate_streak(last_active, current_streak)

    # Bonus XP for 7-day streak
    streak_bonus = XP_STREAK_7DAY if new_streak % 7 == 0 and new_streak > 0 else 0

    new_xp = int(current_user.get("xp", 0)) + XP_LESSON_COMPLETE + streak_bonus
    today_iso = now.date().isoformat()

    update_item(pk, "PROFILE", {
        "xp": new_xp,
        "streak": new_streak,
        "last_active": today_iso,
    })

    return {
        "xp_gained": XP_LESSON_COMPLETE + streak_bonus,
        "total_xp": new_xp,
        "streak": new_streak,
        "streak_bonus": streak_bonus,
    }


@router.get("/{course_id}")
def get_progress(course_id: str, current_user: dict = Depends(require_student)):
    """Returns all progress items for current student in a course."""
    user_id = current_user["user_id"]
    items = query_items(pk=f"USER#{user_id}", sk_prefix=f"PROGRESS#{course_id}")

    result = {}
    for item in items:
        lesson_id = item.get("lesson_id")
        result[lesson_id] = {
            "completed": item.get("completed", False),
            "xp_gained": int(item.get("xp_gained", 0)),
            "completed_at": item.get("completed_at"),
        }
    return result
