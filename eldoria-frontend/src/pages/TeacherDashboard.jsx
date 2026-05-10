import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import GlassCard from '../components/ui/GlassCard';
import AuraButton from '../components/ui/AuraButton';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import CourseCard from '../components/features/CourseCard';
import UploadModal from '../components/features/UploadModal';
import { useAuth } from '../hooks/useAuth';
import useCourseStore from '../stores/courseStore';
import { timeAgo } from '../utils/timeAgo';

const MOCK_TEACHER_COURSES = [
  { course_id: 'tc1', title: 'Intro to Machine Learning', description: 'PyTorch, transformers, and building your first model.', lesson_count: 9, student_count: 24, thumbnail_url: null },
  { course_id: 'tc2', title: 'Advanced React Patterns', description: 'Compound components, render props, and zustand patterns.', lesson_count: 6, student_count: 18, thumbnail_url: null },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { courses, isLoading, fetchCourses, createCourse } = useCourseStore();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', thumbnail_url: '' });
  const [creating, setCreating] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { fetchCourses(); }, [fetchCourses]);

  const displayCourses = courses.length > 0 ? courses : MOCK_TEACHER_COURSES;

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    const result = await createCourse(form);
    setCreating(false);
    if (result.success) {
      setShowCreateForm(false);
      setForm({ title: '', description: '', thumbnail_url: '' });
    }
  };

  const stats = [
    { label: 'Total Courses', value: displayCourses.length, icon: '📚' },
    { label: 'Total Students', value: displayCourses.reduce((a, c) => a + (c.student_count || 0), 0), icon: '🧑‍🎓' },
    { label: 'Total Lessons', value: displayCourses.reduce((a, c) => a + (c.lesson_count || 0), 0), icon: '🎥' },
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <motion.div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div>
          <h1 className="font-cinzel text-3xl font-black text-guild-dark">
            Guild Master's Den 🎓
          </h1>
          <p className="font-dm text-guild-light mt-1">Welcome back, {user?.name?.split(' ')[0]}</p>
        </div>
        <AuraButton variant="gold" onClick={() => setShowCreateForm(!showCreateForm)}>
          {showCreateForm ? '✕ Cancel' : '+ Create Course'}
        </AuraButton>
      </motion.div>

      {/* Create Course Form */}
      <AnimatePresence>
        {showCreateForm && (
          <motion.div className="mb-8" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <GlassCard>
              <h2 className="font-cinzel text-lg font-bold text-guild-dark mb-5">New Course</h2>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Course Title</label>
                    <input className="aura-input" placeholder="Mastering Python" value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                  </div>
                  <div>
                    <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Thumbnail URL (optional)</label>
                    <input className="aura-input" placeholder="https://..." value={form.thumbnail_url}
                      onChange={(e) => setForm({ ...form, thumbnail_url: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block font-dm text-sm font-medium text-guild-mid mb-1.5">Description</label>
                  <textarea className="aura-input resize-none h-24" placeholder="Describe the journey..."
                    value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
                </div>
                <AuraButton type="submit" disabled={creating}>{creating ? 'Creating...' : 'Create Course ✨'}</AuraButton>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <GlassCard className="!p-6 text-center">
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="font-mono text-2xl font-bold text-guild-dark">{s.value}</div>
              <div className="font-dm text-sm text-guild-light mt-1">{s.label}</div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* My Courses */}
      <section>
        <h2 className="font-cinzel text-xl font-bold text-guild-dark mb-5">My Courses</h2>
        {isLoading ? (
          <LoadingSpinner className="py-12" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayCourses.map((course, i) => (
              <div key={course.course_id} className="relative">
                <CourseCard course={course} index={i} />
                <div className="absolute top-3 left-3 flex gap-2">
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/course/${course.course_id}`); }}
                    className="bg-white/80 text-guild-mid text-xs px-3 py-1 rounded-full font-dm font-medium hover:bg-white transition-colors">
                    Manage
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageWrapper>
  );
}
