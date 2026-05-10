from datetime import date, datetime, timezone

# XP award amounts
XP_LESSON_COMPLETE = 50
XP_HOMEWORK_SUBMIT = 30
XP_HOMEWORK_EXCELLENT = 20   # bonus, added by teacher grading
XP_FIRST_ENROLL = 10
XP_STREAK_7DAY = 100


def calculate_streak(last_active_iso: str, current_streak: int) -> tuple[int, bool]:
    """
    Given last_active date string and current streak count, returns (new_streak, streak_broken).

    Logic:
    - today == last_active → streak unchanged (already active today)
    - today - last_active == 1 day → increment streak
    - today - last_active == 7 days exactly → award bonus XP (handled by caller)
    - > 1 day gap → streak resets to 1
    """
    try:
        last = date.fromisoformat(last_active_iso)
    except (ValueError, TypeError):
        return 1, True

    today = datetime.now(tz=timezone.utc).date()
    delta = (today - last).days

    if delta == 0:
        # Already active today, no change
        return current_streak, False
    elif delta == 1:
        # Consecutive day — increment
        return current_streak + 1, False
    else:
        # Gap — streak broken
        return 1, True


def get_guild_title(xp: int) -> str:
    """Return guild title based on XP tier."""
    xp = int(xp)
    if xp >= 5000:
        return "Eldoria Legend"
    if xp >= 2500:
        return "Void Walker"
    if xp >= 1000:
        return "Storm Channeler"
    if xp >= 500:
        return "Mana Weaver"
    if xp >= 100:
        return "Aura Seeker"
    return "Wandering Apprentice"
