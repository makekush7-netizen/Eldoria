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

export default function StudentDashboard() {
  const { user } = useAuth();
  const { courses, isLoading, fetchCourses } = useCourseStore();
  const { progress } = useProgressStore();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { fetchCourses(); }, [fetchCourses]);

  const displayCourses = courses.length > 0 ? courses : MOCK_COURSES;

  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-cinzel text-3xl font-black text-guild-dark">
            Welcome back, {user?.name?.split(' ')[0] || 'Apprentice'}! ✨
          </h1>
          <p className="font-dm text-guild-light mt-1">{getGuildTitle(user?.xp || 0)} · {formatXP(user?.xp || 0)}</p>
        </motion.div>
        <div className="flex items-center gap-3">
          <StreakBadge streak={user?.streak || 0} />
        </div>
      </div>

      {/* XP Bar */}
      <GlassCard className="mb-8 !p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="font-dm text-sm font-semibold text-guild-mid">Your Aura Progress</span>
          <span className="font-mono text-sm font-bold text-aura-gold">{formatXP(user?.xp || 0)}</span>
        </div>
        <XPBar xp={user?.xp || 0} />
      </GlassCard>

      {/* Enrolled Courses */}
      <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-cinzel text-xl font-bold text-guild-dark">📚 Your Courses</h2>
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

      {/* Leaderboard Preview */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-cinzel text-xl font-bold text-guild-dark">🏆 Guild Leaderboard</h2>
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
