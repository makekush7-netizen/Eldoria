import boto3
from boto3.dynamodb.conditions import Key, Attr
from app.config import DYNAMO_TABLE_NAME, AWS_REGION

# Credentials resolved via:
# 1. Lambda IAM Role (in production on AWS)
# 2. ~/.aws/credentials (local dev — run `aws configure` once)
# NEVER pass aws_access_key_id= or aws_secret_access_key= here

dynamodb = boto3.resource("dynamodb", region_name=AWS_REGION)
table = dynamodb.Table(DYNAMO_TABLE_NAME)

s3_client = boto3.client("s3", region_name=AWS_REGION)


def put_item(item: dict) -> dict:
    """Put a single item. item must include 'pk' and 'sk'."""
    response = table.put_item(Item=item)
    return response


def get_item(pk: str, sk: str) -> dict | None:
    """Get a single item by PK+SK. Returns None if not found."""
    response = table.get_item(Key={"pk": pk, "sk": sk})
    return response.get("Item")


def query_items(pk: str, sk_prefix: str = None) -> list[dict]:
    """Query all items with a given PK, optionally filtering SK begins_with."""
    if sk_prefix:
        response = table.query(
            KeyConditionExpression=Key("pk").eq(pk) & Key("sk").begins_with(sk_prefix)
        )
    else:
        response = table.query(
            KeyConditionExpression=Key("pk").eq(pk)
        )
    return response.get("Items", [])


def update_item(pk: str, sk: str, updates: dict) -> dict:
    """Update specific attributes. updates = { 'field': value }"""
    if not updates:
        return {}

    # Build UpdateExpression dynamically from updates dict
    expr_parts = []
    expr_names = {}
    expr_values = {}

    for i, (key, value) in enumerate(updates.items()):
        placeholder_name = f"#attr{i}"
        placeholder_value = f":val{i}"
        expr_parts.append(f"{placeholder_name} = {placeholder_value}")
        expr_names[placeholder_name] = key
        expr_values[placeholder_value] = value

    update_expression = "SET " + ", ".join(expr_parts)

    response = table.update_item(
        Key={"pk": pk, "sk": sk},
        UpdateExpression=update_expression,
        ExpressionAttributeNames=expr_names,
        ExpressionAttributeValues=expr_values,
        ReturnValues="ALL_NEW",
    )
    return response.get("Attributes", {})


def delete_item(pk: str, sk: str) -> None:
    """Delete a single item."""
    table.delete_item(Key={"pk": pk, "sk": sk})


def scan_with_filter(filter_expression) -> list[dict]:
    """Scan table with a filter expression. Use sparingly — OK at college scale."""
    response = table.scan(FilterExpression=filter_expression)
    return response.get("Items", [])


def query_gsi(
    index_name: str,
    pk_name: str,
    pk_value: str,
    sk_name: str = None,
    limit: int = None,
    scan_forward: bool = True,
) -> list[dict]:
    """Query a GSI. Used for leaderboard (xp-leaderboard-index)."""
    kwargs = {
        "IndexName": index_name,
        "KeyConditionExpression": Key(pk_name).eq(pk_value),
        "ScanIndexForward": scan_forward,
    }
    if limit:
        kwargs["Limit"] = limit

    response = table.query(**kwargs)
    return response.get("Items", [])
