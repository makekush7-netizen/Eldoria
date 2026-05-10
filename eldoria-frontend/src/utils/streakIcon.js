/** Returns streak emoji/icon based on streak count */
export function streakIcon(streak) {
  if (!streak || streak === 0) return '✨';
  if (streak >= 30) return '⭐';
  if (streak >= 7) return '🐉';
  return '🔥';
}

/** Returns streak color class */
export function streakColor(streak) {
  if (!streak || streak === 0) return 'text-guild-light';
  if (streak >= 30) return 'text-aura-gold';
  if (streak >= 7) return 'text-aura-lavender';
  return 'text-aura-rose';
}
