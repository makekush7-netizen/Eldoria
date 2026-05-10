import { useEffect } from 'react';
import { motion } from 'framer-motion';
import useProgressStore from '../../stores/progressStore';
import { formatXP } from '../../utils/formatXP';
import { streakIcon } from '../../utils/streakIcon';
import { getGuildTitle } from '../../utils/formatXP';
import LoadingSpinner from '../ui/LoadingSpinner';

const RANK_ICONS = ['🥇', '🥈', '🥉'];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

export default function Leaderboard({ limit = 10, compact = false }) {
  const { leaderboard, isLoading, fetchLeaderboard } = useProgressStore();

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  if (isLoading) return <LoadingSpinner className="py-8" />;

  const topThree = leaderboard.slice(0, 3);
  const rest = leaderboard.slice(3, limit);

  if (compact) {
    return (
      <motion.div className="space-y-2" variants={listVariants} initial="hidden" animate="show">
        {leaderboard.slice(0, 5).map((entry, i) => (
          <motion.div key={entry.user_id || i} variants={itemVariants}
            className="flex items-center gap-3 bg-white/40 rounded-2xl px-4 py-2 border border-white/40">
            <span className="font-mono text-sm font-bold text-guild-mid w-6">{i < 3 ? RANK_ICONS[i] : `#${i + 1}`}</span>
            <span className="flex-1 font-dm text-sm font-medium text-guild-dark truncate">{entry.name}</span>
            <span className="font-mono text-xs text-aura-lavender font-semibold">{formatXP(entry.xp)}</span>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <div>
      {/* Top 3 podium */}
      <motion.div className="grid grid-cols-3 gap-4 mb-6" variants={listVariants} initial="hidden" animate="show">
        {topThree.map((entry, i) => (
          <motion.div key={entry.user_id || i} variants={itemVariants}
            className={`glass-card p-6 text-center ${i === 0 ? 'border-2 border-aura-gold/40' : ''}`}>
            <div className="text-4xl mb-2">{RANK_ICONS[i]}</div>
            <p className="font-cinzel text-sm font-bold text-guild-dark mb-1 truncate">{entry.name}</p>
            <p className="font-mono text-lg font-bold text-aura-lavender">{formatXP(entry.xp)}</p>
            <p className="text-xs text-guild-light font-dm mt-1">{getGuildTitle(entry.xp)}</p>
            <p className="text-xs mt-2">{streakIcon(entry.streak)} {entry.streak}d streak</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Ranks 4–10 */}
      <motion.div className="space-y-2" variants={listVariants} initial="hidden" animate="show">
        {rest.map((entry, i) => (
          <motion.div key={entry.user_id || i} variants={itemVariants}
            className="flex items-center gap-4 glass-card !p-4 !rounded-2xl">
            <span className="font-mono text-sm font-bold text-guild-light w-8">#{i + 4}</span>
            <span className="flex-1 font-dm font-medium text-guild-dark">{entry.name}</span>
            <span className="text-xs text-guild-light font-dm hidden md:block">{getGuildTitle(entry.xp)}</span>
            <span className="text-sm">{streakIcon(entry.streak)} {entry.streak}d</span>
            <span className="font-mono text-sm font-bold text-aura-lavender">{formatXP(entry.xp)}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
