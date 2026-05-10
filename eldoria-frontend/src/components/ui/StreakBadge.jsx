import { motion } from 'framer-motion';
import { streakIcon, streakColor } from '../../utils/streakIcon';

export default function StreakBadge({ streak = 0, className = '' }) {
  const icon = streakIcon(streak);
  const color = streakColor(streak);

  return (
    <motion.div
      className={`flex items-center gap-2 bg-white/60 backdrop-blur-md rounded-full px-4 py-2 shadow-glass border border-white/40 ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.span
        className="text-xl"
        animate={{ rotate: streak > 0 ? [0, -10, 10, -10, 0] : 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        {icon}
      </motion.span>
      <div className="flex flex-col">
        <span className={`font-mono text-sm font-bold ${color}`}>{streak}d</span>
        <span className="text-xs text-guild-light font-dm leading-none">streak</span>
      </div>
    </motion.div>
  );
}
