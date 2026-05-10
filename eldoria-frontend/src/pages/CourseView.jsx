import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import AuraButton from '../components/ui/AuraButton';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import useCourseStore from '../stores/courseStore';
import useProgressStore from '../stores/progressStore';
import { useAuth } from '../hooks/useAuth';

const MOCK_COURSE = {
  course_id: 'c1',
  title: 'Mastering Python & Algorithms',
  description: 'From basics to DSA — your complete Python journey through the guild.',
  thumbnail_url: null,
  lessons: [
    { lesson_id: 'l1', title: 'Python Basics & Setup', duration_secs: 1800, order: 1 },
    { lesson_id: 'l2', title: 'Control Flow & Functions', duration_secs: 2400, order: 2 },
    { lesson_id: 'l3', title: 'OOP in Python', duration_secs: 3000, order: 3 },
    { lesson_id: 'l4', title: 'Arrays & Linked Lists', duration_secs: 2700, order: 4 },
    { lesson_id: 'l5', title: 'Trees & Graphs', duration_secs: 3600, order: 5 },
  ],
};

function formatDuration(secs) {
  const m = Math.floor(secs / 60);
  return `${m} min`;
}

export default function CourseView() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { currentCourse, isLoading, fetchCourse } = useCourseStore();
  const { progress, fetchProgress } = useProgressStore();
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [lessonForm, setLessonForm] = useState({ title: '', video_url: '', order: 1, duration_secs: 0 });

  useEffect(() => {
    fetchCourse(courseId);
    if (user?.role === 'student') fetchProgress(courseId);
  }, [courseId, fetchCourse, fetchProgress, user?.role]);

  const course = currentCourse || MOCK_COURSE;
  const courseProgress = progress[courseId] || {};
  const lessons = [...(course.lessons || [])].sort((a, b) => a.order - b.order);

  return (
    <PageWrapper>
      {isLoading ? (
        <LoadingSpinner className="py-20" />
      ) : (
        <>
          {/* Course Banner */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="relative h-52 rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-aura-lavender/40 to-aura-cyan/30 flex items-end">
            {course.thumbnail_url && <img src={course.thumbnail_url} alt={course.title} className="absolute inset-0 w-full h-full object-cover" />}
            <div className="relative z-10 p-8 bg-gradient-to-t from-guild-dark/60 to-transparent w-full">
              <h1 className="font-cinzel text-2xl font-black text-white">{course.title}</h1>
              <p className="font-dm text-sm text-white/80 mt-1">{course.description}</p>
            </div>
          </motion.div>

          <div className="flex items-center justify-between mb-5">
            <p className="font-dm text-sm text-guild-light">{lessons.length} lessons · {lessons.reduce((a, l) => a + l.duration_secs, 0) / 60 | 0} min total</p>
            {user?.role === 'teacher' && (
              <AuraButton variant="gold" className="!px-5 !py-2 text-sm" onClick={() => setShowAddLesson(!showAddLesson)}>
                {showAddLesson ? '✕ Cancel' : '+ Add Lesson'}
              </AuraButton>
            )}
          </div>

          {/* Lesson List */}
          <GlassCard className="!p-6">
            <div className="space-y-3">
              {lessons.map((lesson, i) => {
                const done = courseProgress[lesson.lesson_id]?.completed;
                return (
                  <motion.div key={lesson.lesson_id}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-aura-lavender/10 cursor-pointer transition-all group"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => navigate(`/lesson/${courseId}/${lesson.lesson_id}`)}
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-mono font-bold shrink-0
                      ${done ? 'bg-aura-mint text-guild-dark' : 'bg-white/60 text-guild-light border border-aura-lavender/20'}`}>
                      {done ? '✓' : i + 1}
                    </div>
                    <div className="flex-1">
                      <p className={`font-dm font-medium ${done ? 'text-guild-light line-through' : 'text-guild-dark group-hover:text-guild-mid'}`}>
                        {lesson.title}
                      </p>
                      <p className="text-xs text-guild-light mt-0.5">{formatDuration(lesson.duration_secs)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-aura-mint font-semibold">+50 XP</span>
                      <span className="text-guild-light group-hover:text-guild-mid transition-colors">→</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </GlassCard>
        </>
      )}
    </PageWrapper>
  );
}
