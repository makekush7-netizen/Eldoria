import { Link } from 'react-router-dom';
import { motion, useAnimationFrame } from 'framer-motion';
import { useRef, useState } from 'react';
import AuraButton from '../components/ui/AuraButton';
import GlassCard from '../components/ui/GlassCard';
import MagicParticles from '../components/ui/MagicParticles';

const features = [
  { icon: '⚡', title: 'Farm Aura (XP)', desc: 'Complete lessons, submit homework, maintain streaks — every action earns you Aura.', glow: 'rgba(252,211,77,0.25)' },
  { icon: '🏆', title: 'Guild Leaderboard', desc: 'Compete with fellow Apprentices. Climb from Wandering Apprentice to Eldoria Legend.', glow: 'rgba(196,181,253,0.3)' },
  { icon: '🎥', title: 'CloudFront Videos', desc: 'Buttery-smooth video delivery via CDN. No buffering, just learning.', glow: 'rgba(103,232,249,0.25)' },
];

/** Shimmering text with animated gradient sweep */
function MagicHeading({ children }) {
  return (
    <span className="magic-heading-gradient">
      {children}
    </span>
  );
}

/** Orbiting glow orb */
function GlowOrb({ size, color, top, left, right, bottom, delay = 0, duration = 8 }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        top, left, right, bottom,
        background: color,
        filter: 'blur(70px)',
      }}
      animate={{
        scale: [1, 1.25, 1],
        opacity: [0.22, 0.45, 0.22],
        x: [0, 20, -10, 0],
        y: [0, -15, 10, 0],
      }}
      transition={{ duration, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

/** Twinkling star dot */
function StarDot({ x, y, delay }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-white pointer-events-none"
      style={{ left: x, top: y, boxShadow: '0 0 6px 2px rgba(196,181,253,0.9)' }}
      animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5] }}
      transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

// Pre-generate stable star positions
const STARS = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: `${(i * 37 + 5) % 95}%`,
  y: `${(i * 53 + 8) % 80}%`,
  delay: (i * 0.37) % 3,
}));

/** Feature card with interactive glow on hover */
function FeatureCard({ f, i }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      key={f.title}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.12 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
    >
      <div
        className="glass-card p-8 h-full relative overflow-hidden transition-all duration-300"
        style={{
          boxShadow: hovered ? `0 0 40px ${f.glow}, 0 8px 32px rgba(196,181,253,0.2)` : '0 8px 32px rgba(196,181,253,0.15)',
          border: hovered ? '1px solid rgba(196,181,253,0.5)' : '1px solid rgba(255,255,255,0.4)',
        }}
      >
        {/* Inner glow pulse on hover */}
        {hovered && (
          <motion.div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ background: `radial-gradient(circle at 50% 0%, ${f.glow} 0%, transparent 70%)` }}
          />
        )}
        <div className="text-4xl mb-4 relative z-10">{f.icon}</div>
        <h3 className="font-cinzel text-lg font-bold text-guild-dark mb-2 relative z-10">{f.title}</h3>
        <p className="font-dm text-sm text-guild-light leading-relaxed relative z-10">{f.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #f5f0ff 0%, #fff8e7 40%, #e8fff8 100%)' }}>

      {/* ── Particle layer ── */}
      <MagicParticles count={60} />

      {/* ── Twinkling stars ── */}
      {STARS.map((s) => <StarDot key={s.id} x={s.x} y={s.y} delay={s.delay} />)}

      {/* ── Animated glow orbs ── */}
      <GlowOrb size={420} color="radial-gradient(circle, rgba(196,181,253,0.6) 0%, transparent 70%)" top="-100px" left="-120px" duration={9} />
      <GlowOrb size={320} color="radial-gradient(circle, rgba(110,231,183,0.5) 0%, transparent 70%)" top="15%" right="-80px" delay={2} duration={7} />
      <GlowOrb size={280} color="radial-gradient(circle, rgba(252,211,77,0.4) 0%, transparent 70%)" bottom="22%" left="5%" delay={4} duration={10} />
      <GlowOrb size={220} color="radial-gradient(circle, rgba(103,232,249,0.5) 0%, transparent 70%)" bottom="8%" right="15%" delay={1} duration={8} />
      <GlowOrb size={180} color="radial-gradient(circle, rgba(253,164,175,0.4) 0%, transparent 70%)" top="45%" left="42%" delay={3} duration={12} />

      {/* ── Navbar ── */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            className="text-2xl"
            animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 4 }}
          >✨</motion.span>
          <span className="font-cinzel text-xl font-bold text-guild-dark">Eldoria</span>
        </motion.div>
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/login"><AuraButton variant="ghost" className="!px-5 !py-2 text-sm">Login</AuraButton></Link>
          <Link to="/register"><AuraButton variant="primary" className="!px-5 !py-2 text-sm">Join Academy</AuraButton></Link>
        </motion.div>
      </nav>

      {/* ── Hero ── */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md rounded-full px-5 py-2 border border-white/40 shadow-glass mb-8"
            animate={{ boxShadow: ['0 0 0px rgba(196,181,253,0)', '0 0 20px rgba(196,181,253,0.5)', '0 0 0px rgba(196,181,253,0)'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="text-aura-lavender text-sm">🐉</span>
            <span className="font-dm text-sm text-guild-mid font-medium">A Magical Academy for Modern Learners</span>
          </motion.div>

          {/* Main heading */}
          <h1 className="font-cinzel text-5xl md:text-7xl font-black text-guild-dark leading-tight mb-6">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Farm Your Aura.
            </motion.span>
            <motion.span
              className="block magic-heading-gradient"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              Level Up Your Mind.
            </motion.span>
          </h1>

          {/* Subtext */}
          <motion.p
            className="font-dm text-xl text-guild-light max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Eldoria is a gamified learning academy where students don't just take courses —
            they <strong className="text-guild-mid">earn XP, unlock guild titles, and farm Aura</strong> with every lesson watched.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <Link to="/register?role=student">
              <motion.div
                whileHover={{ scale: 1.06, boxShadow: '0 0 30px rgba(196,181,253,0.7)' }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-base px-10 py-4 inline-block"
              >
                ⚡ Enter as Student
              </motion.div>
            </Link>
            <Link to="/register?role=teacher">
              <motion.div
                whileHover={{ scale: 1.06, boxShadow: '0 0 30px rgba(252,211,77,0.6)' }}
                whileTap={{ scale: 0.97 }}
                className="btn-gold text-base px-10 py-4 inline-block"
              >
                🎓 Enter as Teacher
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="flex gap-8 mt-16 flex-wrap justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          {[['∞', 'Courses'], ['XP', 'System'], ['🔥', 'Streaks'], ['🏆', 'Leaderboard']].map(([val, label], i) => (
            <motion.div
              key={label}
              className="text-center"
              whileHover={{ scale: 1.15 }}
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
            >
              <div className="font-cinzel text-2xl font-bold text-guild-mid">{val}</div>
              <div className="font-dm text-sm text-guild-light">{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Feature Cards ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
        <motion.h2
          className="font-cinzel text-3xl font-bold text-guild-dark text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Why Eldoria?
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => <FeatureCard key={f.title} f={f} i={i} />)}
        </div>
      </div>
    </div>
  );
}
