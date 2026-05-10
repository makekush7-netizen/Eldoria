from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr
from typing import Literal
import uuid
from datetime import datetime, timezone

from app.auth.utils import hash_password, verify_password, create_access_token
from app.db.dynamo import put_item, get_item, scan_with_filter
from boto3.dynamodb.conditions import Attr

router = APIRouter()


class RegisterRequest(BaseModel):
    name: str
    email: str
    password: str
    role: Literal["student", "teacher"]


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(body: RegisterRequest):
    # Check if email already exists
    # TODO Phase 2: Add GSI on email attribute for O(1) lookup instead of scan
    existing = scan_with_filter(
        Attr("email").eq(body.email) & Attr("sk").eq("PROFILE")
    )
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_id = str(uuid.uuid4())
    now = datetime.now(tz=timezone.utc).isoformat()

    put_item({
        "pk": f"USER#{user_id}",
        "sk": "PROFILE",
        "user_id": user_id,
        "name": body.name,
        "email": body.email,
        "password_hash": hash_password(body.password),
        "role": body.role,
        "xp": 0,
        "streak": 0,
        "last_active": datetime.now(tz=timezone.utc).date().isoformat(),
        "created_at": now,
        # Required for GSI xp-leaderboard-index
        "leaderboard_pk": "LEADERBOARD",
    })

    return {"message": "Registration successful", "user_id": user_id}


@router.post("/login")
def login(body: LoginRequest):
    # Scan for user with matching email + PROFILE sk
    # TODO Phase 2: Replace with GSI on email for O(1) lookup
    results = scan_with_filter(
        Attr("email").eq(body.email) & Attr("sk").eq("PROFILE")
    )
    if not results:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    user = results[0]

    if not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(
        user_id=f"USER#{user['user_id']}",
        email=user["email"],
        role=user["role"],
        name=user["name"],
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user["user_id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"],
            "xp": int(user.get("xp", 0)),
            "streak": int(user.get("streak", 0)),
        },
    }


# /auth/me is defined in main.py with proper Depends(get_current_user) injection
# to avoid circular import issues with the auth router

