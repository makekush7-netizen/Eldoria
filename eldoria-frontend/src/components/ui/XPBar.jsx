import { motion } from 'framer-motion';

const XP_PER_LEVEL = 500;

export default function XPBar({ xp = 0, className = '' }) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const xpInLevel = xp % XP_PER_LEVEL;
  const percent = Math.min((xpInLevel / XP_PER_LEVEL) * 100, 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm text-guild-mid font-semibold">Level {level}</span>
        <span className="font-mono text-sm text-aura-lavender font-semibold">
          {xpInLevel} / {XP_PER_LEVEL} XP
        </span>
      </div>
      <div className="w-full h-3 bg-white/60 rounded-full overflow-hidden shadow-inner">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-aura-lavender to-aura-cyan"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        />
      </div>
      <p className="text-xs text-guild-light mt-1 font-dm">
        {XP_PER_LEVEL - xpInLevel} XP to Level {level + 1}
      </p>
    </div>
  );
}
