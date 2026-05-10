import subprocess
import boto3
import json
import os
import zipfile
import shutil
import tempfile
import time

AWS_REGION = "ap-south-1"
sts_client = boto3.client("sts", region_name=AWS_REGION)
ACCOUNT_ID = sts_client.get_caller_identity()["Account"]

LAMBDA_ROLE_NAME = "vaaniseva-lambda-role"
LAMBDA_NAME = "eldoria-api"
API_NAME = "eldoria-http-api"
DYNAMO_TABLE_NAME = "eldoria-main"
S3_BUCKET_NAME = f"eldoria-storage-{ACCOUNT_ID}-{AWS_REGION}"

iam_client = boto3.client("iam", region_name=AWS_REGION)
dynamo_client = boto3.client("dynamodb", region_name=AWS_REGION)
s3_client = boto3.client("s3", region_name=AWS_REGION)
lambda_client = boto3.client("lambda", region_name=AWS_REGION)
apigw_client = boto3.client("apigatewayv2", region_name=AWS_REGION)

def run(cmd):
    print(f"  > {cmd}")
    result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"  ERROR: {result.stderr}")
    return result.stdout.strip()

def create_iam_role():
    print("Configuring IAM Role...")
    arn = iam_client.get_role(RoleName=LAMBDA_ROLE_NAME)["Role"]["Arn"]
    print(f"  > Using existing role: {arn}")
    return arn

def create_dynamodb_table():
    print("Configuring DynamoDB Table...")
    try:
        dynamo_client.describe_table(TableName=DYNAMO_TABLE_NAME)
        print(f"  > Table exists: {DYNAMO_TABLE_NAME}")
    except dynamo_client.exceptions.ResourceNotFoundException:
        dynamo_client.create_table(
            TableName=DYNAMO_TABLE_NAME,
            AttributeDefinitions=[
                {"AttributeName": "pk", "AttributeType": "S"},
                {"AttributeName": "sk", "AttributeType": "S"},
                {"AttributeName": "leaderboard_pk", "AttributeType": "S"},
                {"AttributeName": "xp", "AttributeType": "N"},
            ],
            KeySchema=[
                {"AttributeName": "pk", "KeyType": "HASH"},
                {"AttributeName": "sk", "KeyType": "RANGE"}
            ],
            GlobalSecondaryIndexes=[
                {
                    "IndexName": "xp-leaderboard-index",
                    "KeySchema": [
                        {"AttributeName": "leaderboard_pk", "KeyType": "HASH"},
                        {"AttributeName": "xp", "KeyType": "RANGE"}
                    ],
                    "Projection": {"ProjectionType": "ALL"}
                }
            ],
            BillingMode="PAY_PER_REQUEST"
        )
        print(f"  > Table created: {DYNAMO_TABLE_NAME} (Creating in background...)")

def create_s3_bucket():
    print("Configuring S3 Bucket...")
    try:
        s3_client.head_bucket(Bucket=S3_BUCKET_NAME)
        print(f"  > Bucket exists: {S3_BUCKET_NAME}")
    except BaseException:
        if AWS_REGION == "us-east-1":
            s3_client.create_bucket(Bucket=S3_BUCKET_NAME)
        else:
            s3_client.create_bucket(Bucket=S3_BUCKET_NAME, CreateBucketConfiguration={'LocationConstraint': AWS_REGION})
        print(f"  > Bucket created: {S3_BUCKET_NAME}")
        
    print("  Applying CORS policy...")
    cors_config = {
        'CORSRules': [{
            'AllowedHeaders': ['*'],
            'AllowedMethods': ['GET', 'PUT', 'POST', 'DELETE', 'HEAD'],
            'AllowedOrigins': ['*'],
            'MaxAgeSeconds': 3000
        }]
    }
    s3_client.put_bucket_cors(Bucket=S3_BUCKET_NAME, CORSConfiguration=cors_config)
    print("  > CORS applied")
    return S3_BUCKET_NAME

def package_lambda():
    print("Packaging Lambda...")
    tmp_root = tempfile.mkdtemp(prefix="eldoria_")
    pkg_dir = os.path.join(tmp_root, "lambda_package")
    zip_path = os.path.join(tmp_root, "api.zip")
    os.makedirs(pkg_dir, exist_ok=True)

    print("  Installing dependencies...")
    run(f"pip install -r requirements.txt -t {pkg_dir} -q")
    run(f"pip install bcrypt pydantic-core pydantic --platform manylinux2014_x86_64 --only-binary=:all: --python-version 311 --target {pkg_dir} --upgrade -q")

    print("  Copying app code...")
    shutil.copytree("app", os.path.join(pkg_dir, "app"))

    print("  Zipping...")
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, _, files in os.walk(pkg_dir):
            for file in files:
                filepath = os.path.join(root, file)
                arcname = os.path.relpath(filepath, pkg_dir)
                zf.write(filepath, arcname)
    
    return zip_path

def deploy_lambda(zip_path, role_arn, s3_bucket):
    print("Deploying Lambda...")
    s3_key = "deployments/api.zip"
    s3_client.upload_file(zip_path, s3_bucket, s3_key)
    print("  > Uploaded zip to S3")

    env_vars = {
        "DYNAMO_TABLE_NAME": DYNAMO_TABLE_NAME,
        "S3_BUCKET_NAME": s3_bucket,
        "CLOUDFRONT_DOMAIN": f"https://{s3_bucket}.s3.amazonaws.com", # Fallback for now
        "JWT_SECRET": "eldoria_dev_secret_123!@#"
    }

    try:
        fn = lambda_client.create_function(
            FunctionName=LAMBDA_NAME,
            Runtime="python3.11",
            Role=role_arn,
            Handler="app.main.handler",
            Code={"S3Bucket": s3_bucket, "S3Key": s3_key},
            Timeout=30,
            MemorySize=512,
            Environment={"Variables": env_vars}
        )
        arn = fn["FunctionArn"]
        print(f"  > Lambda created: {arn}")
    except lambda_client.exceptions.ResourceConflictException:
        lambda_client.update_function_code(FunctionName=LAMBDA_NAME, S3Bucket=s3_bucket, S3Key=s3_key)
        print("  Waiting for Lambda code update to complete...")
        waiter = lambda_client.get_waiter("function_updated")
        waiter.wait(FunctionName=LAMBDA_NAME)
        
        lambda_client.update_function_configuration(
            FunctionName=LAMBDA_NAME,
            Environment={"Variables": env_vars},
            Timeout=30,
            MemorySize=512
        )
        arn = lambda_client.get_function(FunctionName=LAMBDA_NAME)["Configuration"]["FunctionArn"]
        print(f"  > Lambda updated: {arn}")
    return arn

def create_api_gateway(lambda_arn):
    print("Configuring API Gateway...")
    apis = apigw_client.get_apis()["Items"]
    api = next((a for a in apis if a["Name"] == API_NAME), None)
    
    if api:
        api_id = api["ApiId"]
        print(f"  > API exists: {api_id}")
    else:
        api = apigw_client.create_api(
            Name=API_NAME,
            ProtocolType="HTTP",
            Description="Eldoria HTTP API",
            CorsConfiguration={
                "AllowOrigins": ["*"],
                "AllowMethods": ["*"],
                "AllowHeaders": ["*"]
            }
        )
        api_id = api["ApiId"]
        print(f"  > API created: {api_id}")

    # Integration
    integrations = apigw_client.get_integrations(ApiId=api_id)["Items"]
    integration = next((i for i in integrations if i["IntegrationUri"] == lambda_arn), None)
    if integration:
        int_id = integration["IntegrationId"]
    else:
        integration = apigw_client.create_integration(
            ApiId=api_id,
            IntegrationType="AWS_PROXY",
            IntegrationUri=lambda_arn,
            PayloadFormatVersion="2.0"
        )
        int_id = integration["IntegrationId"]

    # Routes
    routes = apigw_client.get_routes(ApiId=api_id)["Items"]
    if not any(r["RouteKey"] == "$default" for r in routes):
        apigw_client.create_route(ApiId=api_id, RouteKey="$default", Target=f"integrations/{int_id}")

    # Add permission for API Gateway to invoke Lambda
    try:
        lambda_client.add_permission(
            FunctionName=LAMBDA_NAME,
            StatementId="apigateway-invoke",
            Action="lambda:InvokeFunction",
            Principal="apigateway.amazonaws.com",
            SourceArn=f"arn:aws:execute-api:{AWS_REGION}:{ACCOUNT_ID}:{api_id}/*/*"
        )
    except lambda_client.exceptions.ResourceConflictException:
        pass

    endpoint = f"https://{api_id}.execute-api.{AWS_REGION}.amazonaws.com"
    return endpoint

def main():
    print("="*50)
    print("ELDORIA BACKEND DEPLOYMENT")
    print("="*50)
    role_arn = create_iam_role()
    create_dynamodb_table()
    bucket = create_s3_bucket()
    zip_path = package_lambda()
    lambda_arn = deploy_lambda(zip_path, role_arn, bucket)
    api_url = create_api_gateway(lambda_arn)
    
    print("\n" + "="*50)
    print("OK DEPLOYMENT COMPLETE")
    print(f"API Base URL: {api_url}")
    print(f"S3 Bucket: {bucket}")
    print("\nNext steps:")
    print(f"1. Update VITE_API_BASE_URL in eldoria-frontend/.env to: {api_url}")
    print("2. Run frontend dev server: npm run dev")
    print("="*50)

if __name__ == "__main__":
    main()
