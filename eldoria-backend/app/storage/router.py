from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Literal
import uuid

from app.db.dynamo import s3_client
from app.config import S3_BUCKET_NAME, CLOUDFRONT_DOMAIN
from app.dependencies import get_current_user

router = APIRouter()

ALLOWED_FOLDER_PREFIXES = ("videos/", "pdfs/lessons/", "thumbnails/", "submissions/")


class PresignRequest(BaseModel):
    filename: str
    file_type: str
    folder: str   # e.g. "videos/course123/lesson456"


@router.post("/presign")
def get_presigned_url(body: PresignRequest, current_user: dict = Depends(get_current_user)):
    """
    Generate a pre-signed S3 URL for direct browser upload.

    Flow:
    1. Frontend calls POST /storage/presign → gets { upload_url, file_url }
    2. Browser PUTs file directly to S3 using upload_url (Lambda never sees binary)
    3. Frontend saves file_url and submits it to the lesson/submission form

    This avoids Lambda's 6MB payload limit and timeout issues for large video files.
    """
    # Validate folder prefix is one of the allowed paths
    folder = body.folder.rstrip("/")
    if not any(folder.startswith(p.rstrip("/")) or folder + "/" == p for p in ALLOWED_FOLDER_PREFIXES):
        # Relaxed: just check the root folder segment
        root = folder.split("/")[0] + "/"
        if root not in ALLOWED_FOLDER_PREFIXES:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid folder. Must start with one of: {ALLOWED_FOLDER_PREFIXES}",
            )

    # Generate unique S3 key
    unique_id = str(uuid.uuid4())
    safe_filename = body.filename.replace(" ", "_")
    s3_key = f"{folder}/{unique_id}_{safe_filename}"

    # Generate pre-signed PUT URL (expires in 1 hour)
    upload_url = s3_client.generate_presigned_url(
        "put_object",
        Params={
            "Bucket": S3_BUCKET_NAME,
            "Key": s3_key,
            "ContentType": body.file_type,
        },
        ExpiresIn=3600,
    )

    # Build file_url: CloudFront for videos, S3 URL for everything else
    if folder.startswith("videos"):
        file_url = f"{CLOUDFRONT_DOMAIN}/{s3_key}"
    else:
        file_url = f"https://{S3_BUCKET_NAME}.s3.amazonaws.com/{s3_key}"

    return {
        "upload_url": upload_url,
        "file_url": file_url,
        "s3_key": s3_key,
    }
