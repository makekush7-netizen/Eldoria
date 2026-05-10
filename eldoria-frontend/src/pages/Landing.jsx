import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuraButton from '../components/ui/AuraButton';
import GlassCard from '../components/ui/GlassCard';

const features = [
  { icon: '⚡', title: 'Farm Aura (XP)', desc: 'Complete lessons, submit homework, maintain streaks — every action earns you Aura.' },
  { icon: '🏆', title: 'Guild Leaderboard', desc: 'Compete with fellow Apprentices. Climb from Wandering Apprentice to Eldoria Legend.' },
  { icon: '🎥', title: 'CloudFront Videos', desc: 'Buttery-smooth video delivery via CDN. No buffering, just learning.' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-cream-100 overflow-hidden relative">
      {/* Decorative blobs */}
      <div className="blob w-96 h-96 bg-aura-lavender top-[-80px] left-[-80px] animate-float" />
      <div className="blob w-72 h-72 bg-aura-mint top-[20%] right-[-60px] animate-float-slow" />
      <div className="blob w-64 h-64 bg-aura-gold bottom-[25%] left-[10%] animate-float" style={{ animationDelay: '2s' }} />
      <div className="blob w-48 h-48 bg-aura-cyan bottom-[10%] right-[20%] animate-float-slow" style={{ animationDelay: '1s' }} />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✨</span>
          <span className="font-cinzel text-xl font-bold text-guild-dark">Eldoria</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login"><AuraButton variant="ghost" className="!px-5 !py-2 text-sm">Login</AuraButton></Link>
          <Link to="/register"><AuraButton variant="primary" className="!px-5 !py-2 text-sm">Join Academy</AuraButton></Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-24 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-md rounded-full px-5 py-2 border border-white/40 shadow-glass mb-8">
            <span className="text-aura-lavender text-sm">🐉</span>
            <span className="font-dm text-sm text-guild-mid font-medium">A Magical Academy for Modern Learners</span>
          </div>

          <h1 className="font-cinzel text-5xl md:text-7xl font-black text-guild-dark leading-tight mb-6">
            Farm Your Aura.
            <br />
            <span className="bg-gradient-to-r from-aura-lavender via-guild-mid to-aura-cyan bg-clip-text text-transparent">
              Level Up Your Mind.
            </span>
          </h1>

          <p className="font-dm text-xl text-guild-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Eldoria is a gamified learning academy where students don't just take courses —
            they <strong className="text-guild-mid">earn XP, unlock guild titles, and farm Aura</strong> with every lesson watched.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register?role=student">
              <AuraButton variant="primary" className="text-base !px-10 !py-4">
                ⚡ Enter as Student
              </AuraButton>
            </Link>
            <Link to="/register?role=teacher">
              <AuraButton variant="gold" className="text-base !px-10 !py-4">
                🎓 Enter as Teacher
              </AuraButton>
            </Link>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="flex gap-8 mt-16 flex-wrap justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {[['∞', 'Courses'], ['XP', 'System'], ['🔥', 'Streaks'], ['🏆', 'Leaderboard']].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="font-cinzel text-2xl font-bold text-guild-mid">{val}</div>
              <div className="font-dm text-sm text-guild-light">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Feature Cards */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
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
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <GlassCard className="h-full">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-cinzel text-lg font-bold text-guild-dark mb-2">{f.title}</h3>
                <p className="font-dm text-sm text-guild-light leading-relaxed">{f.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
