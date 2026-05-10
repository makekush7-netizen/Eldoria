from fastapi import APIRouter
from decimal import Decimal
from app.db.dynamo import query_gsi
from app.progress.xp import get_guild_title

router = APIRouter()


@router.get("")
def get_leaderboard():
    """
    Returns top 10 students by XP.
    Queries GSI xp-leaderboard-index:
      - PK: leaderboard_pk = "LEADERBOARD"
      - Sorted by xp descending
      - Limit: 10
    """
    items = query_gsi(
        index_name="xp-leaderboard-index",
        pk_name="leaderboard_pk",
        pk_value="LEADERBOARD",
        scan_forward=False,  # Descending — highest XP first
        limit=10,
    )

    leaderboard = []
    for i, item in enumerate(items):
        xp = int(item.get("xp", 0))
        streak = int(item.get("streak", 0))
        leaderboard.append({
            "rank": i + 1,
            "user_id": item.get("user_id"),
            "name": item.get("name"),
            "xp": xp,
            "streak": streak,
            "guild_title": get_guild_title(xp),
        })

    return leaderboard
