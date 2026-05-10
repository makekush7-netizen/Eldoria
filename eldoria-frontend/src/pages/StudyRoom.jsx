import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';

// Phase 3 stub — WebRTC Study Rooms via LiveKit will be implemented here
// See PRD Section 9: Phase 3 readiness

export default function StudyRoom() {
  return (
    <PageWrapper>
      <div className="min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="max-w-md w-full"
        >
          <GlassCard className="text-center">
            <div className="text-6xl mb-4 animate-float inline-block">🔮</div>
            <h1 className="font-cinzel text-2xl font-bold text-guild-dark mb-3">Magic Circles Coming Soon ✨</h1>
            <p className="font-dm text-guild-light leading-relaxed">
              Real-time study rooms powered by WebRTC are being conjured.
              Gather your guild, share screens, and learn together — coming in Phase 3.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {['Screen Share', 'Voice Chat', 'Whiteboard', 'Study Pods'].map((f) => (
                <span key={f} className="text-xs bg-aura-lavender/15 text-guild-mid px-3 py-1.5 rounded-full font-dm font-medium">
                  {f}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
