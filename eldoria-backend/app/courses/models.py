from pydantic import BaseModel
from typing import Optional


class CreateCourseRequest(BaseModel):
    title: str
    description: str
    thumbnail_url: Optional[str] = None


class AddLessonRequest(BaseModel):
    title: str
    video_url: str           # CloudFront URL
    pdf_url: Optional[str] = None
    order: int               # lesson order in course
    duration_secs: int


class CourseResponse(BaseModel):
    course_id: str
    title: str
    description: str
    teacher_id: str
    thumbnail_url: Optional[str]
    created_at: str


class LessonResponse(BaseModel):
    lesson_id: str
    course_id: str
    title: str
    video_url: str
    pdf_url: Optional[str]
    order: int
    duration_secs: int
