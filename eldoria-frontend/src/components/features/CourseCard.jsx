import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { formatXP } from '../../utils/formatXP';

const PASTEL_GRADIENTS = [
  'from-aura-lavender/30 to-aura-cyan/20',
  'from-aura-mint/30 to-aura-lavender/20',
  'from-aura-gold/30 to-aura-mint/20',
  'from-aura-cyan/30 to-aura-rose/20',
  'from-aura-rose/30 to-aura-gold/20',
];

export default function CourseCard({ course, progress, index = 0 }) {
  const navigate = useNavigate();
  const gradient = PASTEL_GRADIENTS[index % PASTEL_GRADIENTS.length];
  const completedLessons = progress ? Object.values(progress).filter((p) => p.completed).length : 0;
  const totalLessons = course.lesson_count || course.lessons?.length || 0;
  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <motion.div
      className="glass-card p-0 overflow-hidden cursor-pointer group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4, shadow: '0 16px 48px rgba(196,181,253,0.3)' }}
      onClick={() => navigate(`/course/${course.course_id}`)}
    >
      {/* Thumbnail / Header */}
      <div className={`h-36 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        {course.thumbnail_url ? (
          <img src={course.thumbnail_url} alt={course.title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-5xl opacity-60">📚</span>
        )}
        <div className="absolute top-3 right-3 bg-white/70 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-mono font-semibold text-guild-mid">
          {totalLessons} lessons
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-cinzel text-base font-bold text-guild-dark mb-1 line-clamp-2 group-hover:text-guild-mid transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-guild-light font-dm line-clamp-2 mb-4">{course.description}</p>

        {/* Progress bar */}
        {totalLessons > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-guild-light mb-1 font-dm">
              <span>{completedLessons}/{totalLessons} lessons</span>
              <span className="font-mono text-aura-lavender">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-white/60 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-aura-lavender to-aura-cyan rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 + index * 0.05 }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-aura-mint font-semibold">
            +{totalLessons * 50} XP potential
          </span>
          <span className="text-xs text-guild-light font-dm">Continue →</span>
        </div>
      </div>
    </motion.div>
  );
}
