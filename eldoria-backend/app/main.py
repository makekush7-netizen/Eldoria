from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from mangum import Mangum

from app.config import ALLOWED_ORIGINS
from app.auth.router import router as auth_router
from app.courses.router import router as courses_router
from app.progress.router import router as progress_router
from app.submissions.router import router as submissions_router
from app.leaderboard.router import router as leaderboard_router
from app.storage.router import router as storage_router
from app.dependencies import get_current_user

app = FastAPI(
    title="Eldoria API",
    version="1.0.0",
    description="Backend for Eldoria E-Learning Management System",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/auth", tags=["Auth"])
app.include_router(courses_router, prefix="/courses", tags=["Courses"])
app.include_router(progress_router, prefix="/progress", tags=["Progress"])
app.include_router(submissions_router, prefix="/submissions", tags=["Submissions"])
app.include_router(leaderboard_router, prefix="/leaderboard", tags=["Leaderboard"])
app.include_router(storage_router, prefix="/storage", tags=["Storage"])


@app.get("/health", tags=["Health"])
def health_check():
    return {"status": "Eldoria backend is alive ✨"}


# Phase 2 stub — AI Avatar guide endpoint
# Will call Bedrock + Sarvam TTS when Phase 2 is implemented
@app.post("/ai/guide", tags=["AI — Phase 2"], status_code=501)
def ai_guide():
    """Phase 2: Not yet implemented. Will serve 3D Avatar responses."""
    return {"message": "Phase 2 not yet implemented"}


# Fix /auth/me to use dependency injection properly
@app.get("/auth/me", tags=["Auth"])
def auth_me(current_user: dict = Depends(get_current_user)):
    return {
        "id": current_user.get("user_id"),
        "name": current_user.get("name"),
        "email": current_user.get("email"),
        "role": current_user.get("role"),
        "xp": int(current_user.get("xp", 0)),
        "streak": int(current_user.get("streak", 0)),
    }


# Mangum wraps FastAPI for AWS Lambda
handler = Mangum(app, lifespan="off")
