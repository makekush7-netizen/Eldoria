import os

# Non-secret config values — safe as environment variables
# Credentials are NEVER here. boto3 resolves via IAM Role (Lambda) or ~/.aws/credentials (local).

DYNAMO_TABLE_NAME = os.environ.get("DYNAMO_TABLE_NAME", "eldoria-main")
S3_BUCKET_NAME = os.environ.get("S3_BUCKET_NAME", "eldoria-storage")
CLOUDFRONT_DOMAIN = os.environ.get("CLOUDFRONT_DOMAIN", "https://cdn.eldoria.app")
JWT_SECRET = os.environ.get("JWT_SECRET", "CHANGE_THIS_IN_PRODUCTION_USE_SSM")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_DAYS = 7
AWS_REGION = os.environ.get("AWS_REGION", "ap-south-1")

ALLOWED_ORIGINS = [
    "https://eldoria.vercel.app",
    "https://eldoria-nine.vercel.app",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]
