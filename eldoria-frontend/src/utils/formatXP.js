/** Format raw XP number to display string. e.g. 1200 → "1.2K Aura" */
export function formatXP(xp) {
  if (!xp && xp !== 0) return '0 Aura';
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K Aura`;
  return `${xp} Aura`;
}

/** Format XP as a plain number string for badges */
export function formatXPShort(xp) {
  if (!xp && xp !== 0) return '0';
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}K`;
  return `${xp}`;
}

/** Get guild title based on XP tier */
export function getGuildTitle(xp) {
  if (xp >= 5000) return 'Eldoria Legend';
  if (xp >= 2500) return 'Void Walker';
  if (xp >= 1000) return 'Storm Channeler';
  if (xp >= 500) return 'Mana Weaver';
  if (xp >= 100) return 'Aura Seeker';
  return 'Wandering Apprentice';
}
