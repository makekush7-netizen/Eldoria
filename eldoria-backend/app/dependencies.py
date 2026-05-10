from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.auth.utils import decode_token
from app.db.dynamo import get_item

security = HTTPBearer()


async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
) -> dict:
    """
    FastAPI dependency used on all protected routes.
    - Extracts Bearer token from Authorization header
    - Decodes and validates JWT
    - Fetches user from DynamoDB to verify they still exist
    - Returns user dict
    """
    payload = decode_token(credentials.credentials)
    user_pk = payload.get("sub")  # e.g. "USER#<uuid>"

    if not user_pk:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")

    user = get_item(pk=user_pk, sk="PROFILE")
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

    return user


async def require_teacher(current_user: dict = Depends(get_current_user)) -> dict:
    """Extends get_current_user. Raises 403 if role != 'teacher'."""
    if current_user.get("role") != "teacher":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Teacher access required")
    return current_user


async def require_student(current_user: dict = Depends(get_current_user)) -> dict:
    """Extends get_current_user. Raises 403 if role != 'student'."""
    if current_user.get("role") != "student":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Student access required")
    return current_user
