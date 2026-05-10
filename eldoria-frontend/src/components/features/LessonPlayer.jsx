import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LessonPlayer({ videoUrl, onComplete }) {
  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [showXPToast, setShowXPToast] = useState(false);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || completedRef.current) return;
    if (video.currentTime / video.duration > 0.8) {
      completedRef.current = true;
      setShowXPToast(true);
      onComplete?.();
      setTimeout(() => setShowXPToast(false), 3000);
    }
  };

  return (
    <div className="relative rounded-2xl overflow-hidden bg-guild-dark shadow-glass">
      <video
        ref={videoRef}
        className="w-full aspect-video"
        controls
        onTimeUpdate={handleTimeUpdate}
        src={videoUrl}
      >
        Your browser does not support the video tag.
      </video>

      {/* XP Toast */}
      <AnimatePresence>
        {showXPToast && (
          <motion.div
            className="absolute top-4 right-4 bg-aura-mint text-guild-dark font-mono font-bold px-4 py-2 rounded-full shadow-glass-mint"
            initial={{ opacity: 0, scale: 0.7, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: -10 }}
          >
            +50 XP ✨
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
