from fastapi import APIRouter, HTTPException, Depends, status
from typing import List
import uuid
from datetime import datetime, timezone
from decimal import Decimal

from app.courses.models import CreateCourseRequest, AddLessonRequest
from app.db.dynamo import put_item, get_item, query_items, delete_item, scan_with_filter
from app.dependencies import get_current_user, require_teacher
from boto3.dynamodb.conditions import Attr

router = APIRouter()


def _decimal_to_int(obj):
    """Convert DynamoDB Decimal types to int/float for JSON serialization."""
    if isinstance(obj, Decimal):
        return int(obj)
    return obj


def _clean_item(item: dict) -> dict:
    """Recursively convert Decimal values in a DynamoDB item."""
    return {k: (int(v) if isinstance(v, Decimal) else v) for k, v in item.items()}


@router.get("")
def get_all_courses():
    """
    Returns all courses. Uses scan with SK=META filter.
    Note: Scan is acceptable at college scale. TODO: Add GSI for production optimization.
    """
    from boto3.dynamodb.conditions import Attr
    items = scan_with_filter(Attr("sk").eq("META"))
    courses = []
    for item in items:
        courses.append({
            "course_id": item.get("course_id"),
            "title": item.get("title"),
            "description": item.get("description"),
            "teacher_id": item.get("teacher_id"),
            "thumbnail_url": item.get("thumbnail_url"),
            "created_at": item.get("created_at"),
            "lesson_count": int(item.get("lesson_count", 0)),
        })
    return courses


@router.get("/{course_id}")
def get_course(course_id: str):
    """Returns course meta + all lessons sorted by order."""
    meta = get_item(pk=f"COURSE#{course_id}", sk="META")
    if not meta:
        raise HTTPException(status_code=404, detail="Course not found")

    lessons_raw = query_items(pk=f"COURSE#{course_id}", sk_prefix="LESSON#")
    lessons = sorted(
        [_clean_item(l) for l in lessons_raw],
        key=lambda x: int(x.get("order", 0))
    )

    return {
        "course_id": meta.get("course_id"),
        "title": meta.get("title"),
        "description": meta.get("description"),
        "teacher_id": meta.get("teacher_id"),
        "thumbnail_url": meta.get("thumbnail_url"),
        "created_at": meta.get("created_at"),
        "lessons": lessons,
    }


@router.post("", status_code=status.HTTP_201_CREATED)
def create_course(body: CreateCourseRequest, current_user: dict = Depends(require_teacher)):
    """Creates a new course. Teacher only."""
    course_id = str(uuid.uuid4())
    now = datetime.now(tz=timezone.utc).isoformat()

    item = {
        "pk": f"COURSE#{course_id}",
        "sk": "META",
        "course_id": course_id,
        "title": body.title,
        "description": body.description,
        "teacher_id": current_user["user_id"],
        "thumbnail_url": body.thumbnail_url or "",
        "created_at": now,
        "lesson_count": 0,
    }
    put_item(item)

    return {
        "course_id": course_id,
        "title": body.title,
        "description": body.description,
        "teacher_id": current_user["user_id"],
        "thumbnail_url": body.thumbnail_url,
        "created_at": now,
    }


@router.post("/{course_id}/lessons", status_code=status.HTTP_201_CREATED)
def add_lesson(
    course_id: str,
    body: AddLessonRequest,
    current_user: dict = Depends(require_teacher),
):
    """Adds a lesson to a course. Teacher must own the course."""
    course = get_item(pk=f"COURSE#{course_id}", sk="META")
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    if course.get("teacher_id") != current_user["user_id"]:
        raise HTTPException(status_code=403, detail="You don't own this course")

    lesson_id = str(uuid.uuid4())
    now = datetime.now(tz=timezone.utc).isoformat()

    lesson_item = {
        "pk": f"COURSE#{course_id}",
        "sk": f"LESSON#{lesson_id}",
        "lesson_id": lesson_id,
        "course_id": course_id,
        "title": body.title,
        "video_url": body.video_url,
        "pdf_url": body.pdf_url or "",
        "order": body.order,
        "duration_secs": body.duration_secs,
        "created_at": now,
    }
    put_item(lesson_item)

    # Increment lesson_count on course META
    from app.db.dynamo import update_item
    current_count = int(course.get("lesson_count", 0))
    update_item(f"COURSE#{course_id}", "META", {"lesson_count": current_count + 1})

    return {
        "lesson_id": lesson_id,
        "course_id": course_id,
        "title": body.title,
        "video_url": body.video_url,
        "pdf_url": body.pdf_url,
        "order": body.order,
        "duration_secs": body.duration_secs,
    }


@router.delete("/{course_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_course(course_id: str, current_user: dict = Depends(require_teacher)):
    """Deletes course and all its lessons. Teacher must own the course."""
    course = get_item(pk=f"COURSE#{course_id}", sk="META")
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    if course.get("teacher_id") != current_user["user_id"]:
        raise HTTPException(status_code=403, detail="You don't own this course")

    # Delete all lessons
    lessons = query_items(pk=f"COURSE#{course_id}", sk_prefix="LESSON#")
    for lesson in lessons:
        delete_item(pk=f"COURSE#{course_id}", sk=lesson["sk"])

    # Delete META item
    delete_item(pk=f"COURSE#{course_id}", sk="META")
