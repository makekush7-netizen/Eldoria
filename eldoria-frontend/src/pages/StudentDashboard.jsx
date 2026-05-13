import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import CourseCard from '../components/features/CourseCard';
import Leaderboard from '../components/features/Leaderboard';
import XPBar from '../components/ui/XPBar';
import StreakBadge from '../components/ui/StreakBadge';
import AuraButton from '../components/ui/AuraButton';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import GlassCard from '../components/ui/GlassCard';
import { useAuth } from '../hooks/useAuth';
import useCourseStore from '../stores/courseStore';
import useProgressStore from '../stores/progressStore';
import { formatXP, getGuildTitle } from '../utils/formatXP';
import { enrollInCourse } from '../api';

// Mock data for demo without backend
const MOCK_COURSES = [
  { course_id: 'c1', title: 'Mastering Python & Algorithms', description: 'From basics to DSA — your complete Python journey.', lesson_count: 12, thumbnail_url: null },
  { course_id: 'c2', title: 'React & Modern Frontend', description: 'Build stunning UIs with React 18, Zustand, and Framer Motion.', lesson_count: 8, thumbnail_url: null },
  { course_id: 'c3', title: 'AWS for Developers', description: 'Lambda, DynamoDB, S3, and API Gateway — all the cloud essentials.', lesson_count: 10, thumbnail_url: null },
];

/** Animated stat mini-card */
function StatCard({ icon, label, value, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, boxShadow: `0 0 28px ${color}` }}
      className="glass-card !p-5 flex items-center gap-4 cursor-default"
      style={{ borderColor: color.replace('0.5)', '0.25)') }}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
        style={{ background: color.replace('0.5)', '0.15)'), boxShadow: `0 0 16px ${color}` }}
      >
        {icon}
      </div>
      <div>
        <p className="font-cinzel text-xl font-bold text-guild-dark">{value}</p>
        <p className="font-dm text-xs text-guild-light">{label}</p>
      </div>
    </motion.div>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses, isLoading, fetchCourses } = useCourseStore();
  const { progress } = useProgressStore();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { fetchCourses(); }, [fetchCourses]);

  const displayCourses = courses.length > 0 ? courses : MOCK_COURSES;
  const guildTitle = getGuildTitle(user?.xp || 0);
  const xpFormatted = formatXP(user?.xp || 0);

  return (
    <PageWrapper>
      {/* ── Welcome header ── */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="font-cinzel text-3xl font-black text-guild-dark flex items-center gap-2">
            Welcome back, {user?.name?.split(' ')[0] || 'Apprentice'}!
            <motion.span
              animate={{ rotate: [0, 20, -15, 0], scale: [1, 1.3, 1] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
            >✨</motion.span>
          </h1>
          <p className="font-dm text-guild-light mt-1">
            <span className="text-guild-mid font-semibold">{guildTitle}</span> · {xpFormatted}
          </p>
        </motion.div>
        <div className="flex items-center gap-3">
          <StreakBadge streak={user?.streak || 0} />
        </div>
      </div>

      {/* ── Quick stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="⚡" label="Total Aura" value={xpFormatted} color="rgba(196,181,253,0.5)" delay={0.05} />
        <StatCard icon="🔥" label="Day Streak" value={`${user?.streak || 0}d`} color="rgba(252,211,77,0.5)" delay={0.1} />
        <StatCard icon="📚" label="Courses" value={displayCourses.length} color="rgba(103,232,249,0.5)" delay={0.15} />
        <StatCard icon="🏆" label="Guild Rank" value={guildTitle.split(' ')[0]} color="rgba(110,231,183,0.5)" delay={0.2} />
      </div>

      {/* ── XP Progress Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mb-8"
      >
        <div
          className="glass-card !p-6 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(196,181,253,0.12), rgba(103,232,249,0.08))' }}
        >
          {/* Inner shimmer decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(196,181,253,0.15) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />

          <div className="flex items-center justify-between mb-4 relative z-10">
            <span className="font-dm text-sm font-semibold text-guild-mid flex items-center gap-2">
              ✦ Your Aura Progress
            </span>
            <span className="font-mono text-sm font-bold text-aura-gold">{xpFormatted}</span>
          </div>
          <XPBar xp={user?.xp || 0} />
        </div>
      </motion.div>

      {/* ── Enrolled Courses ── */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <motion.h2
            className="font-cinzel text-xl font-bold text-guild-dark flex items-center gap-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            📚 Your Courses
          </motion.h2>
          {!showAll && displayCourses.length > 3 && (
            <AuraButton variant="ghost" className="!px-5 !py-2 text-sm" onClick={() => setShowAll(true)}>
              Discover All →
            </AuraButton>
          )}
        </div>

        {isLoading ? (
          <LoadingSpinner className="py-12" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAll ? displayCourses : displayCourses.slice(0, 3)).map((course, i) => (
              <CourseCard key={course.course_id} course={course} progress={progress[course.course_id]} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* ── Leaderboard Preview ── */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <motion.h2
            className="font-cinzel text-xl font-bold text-guild-dark"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            🏆 Guild Leaderboard
          </motion.h2>
          <Link to="/leaderboard">
            <AuraButton variant="ghost" className="!px-5 !py-2 text-sm">View Full →</AuraButton>
          </Link>
        </div>
        <GlassCard>
          <Leaderboard limit={5} compact />
        </GlassCard>
      </section>
    </PageWrapper>
  );
}
