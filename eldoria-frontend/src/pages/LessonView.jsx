import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import LessonPlayer from '../components/features/LessonPlayer';
import UploadModal from '../components/features/UploadModal';
import GlassCard from '../components/ui/GlassCard';
import AuraButton from '../components/ui/AuraButton';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import useCourseStore from '../stores/courseStore';
import useProgressStore from '../stores/progressStore';
import { submitHomework } from '../api';

const MOCK_LESSON = {
  lesson_id: 'l1',
  title: 'Python Basics & Setup',
  video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  pdf_url: null,
  duration_secs: 1800,
  order: 1,
};

export default function LessonView() {
  const { courseId, lessonId } = useParams();
  const { currentCourse, fetchCourse } = useCourseStore();
  const { markComplete } = useProgressStore();
  const [lesson, setLesson] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [xpToast, setXpToast] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!currentCourse) fetchCourse(courseId);
  }, [courseId, currentCourse, fetchCourse]);

  useEffect(() => {
    if (currentCourse?.lessons) {
      setLesson(currentCourse.lessons.find((l) => l.lesson_id === lessonId) || MOCK_LESSON);
    } else {
      setLesson(MOCK_LESSON);
    }
  }, [currentCourse, lessonId]);

  const handleComplete = async () => {
    const data = await markComplete(courseId, lessonId);
    if (data) {
      setXpToast(data.xp_gained || 50);
      setTimeout(() => setXpToast(null), 3000);
    }
  };

  const handleSubmitHomework = async (fileUrl) => {
    await submitHomework(lessonId, fileUrl, courseId);
    setSubmitted(true);
    setShowUpload(false);
  };

  if (!lesson) return <PageWrapper><LoadingSpinner className="py-20" /></PageWrapper>;

  return (
    <PageWrapper>
      {/* XP Toast */}
      <AnimatePresence>
        {xpToast && (
          <motion.div
            className="fixed top-24 right-6 z-50 bg-aura-mint text-guild-dark font-mono font-bold px-6 py-3 rounded-full shadow-glass-mint"
            initial={{ opacity: 0, y: -20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
          >
            +{xpToast} XP Earned! ✨
          </motion.div>
        )}
      </AnimatePresence>

      <motion.h1 className="font-cinzel text-2xl font-black text-guild-dark mb-6"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        {lesson.title}
      </motion.h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Video (60%) */}
        <div className="lg:w-[60%]">
          <LessonPlayer videoUrl={lesson.video_url} onComplete={handleComplete} />
          <p className="text-xs text-guild-light font-dm mt-2 text-center">
            Watch &gt;80% to earn XP automatically
          </p>
        </div>

        {/* Right: Details (40%) */}
        <div className="lg:w-[40%] space-y-4">
          <GlassCard className="!p-6">
            <h2 className="font-cinzel text-base font-bold text-guild-dark mb-3">Lesson Details</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-dm">
                <span className="text-guild-light">Duration</span>
                <span className="text-guild-dark font-medium">{Math.floor(lesson.duration_secs / 60)} min</span>
              </div>
              <div className="flex justify-between text-sm font-dm">
                <span className="text-guild-light">XP Reward</span>
                <span className="font-mono text-aura-mint font-semibold">+50 XP</span>
              </div>
              <div className="flex justify-between text-sm font-dm">
                <span className="text-guild-light">Homework XP</span>
                <span className="font-mono text-aura-gold font-semibold">+30 XP</span>
              </div>
            </div>
          </GlassCard>

          {/* Homework */}
          <GlassCard className="!p-6">
            <h2 className="font-cinzel text-base font-bold text-guild-dark mb-3">📄 Homework</h2>
            {lesson.pdf_url && (
              <a href={lesson.pdf_url} target="_blank" rel="noreferrer"
                className="block mb-4 text-sm font-dm text-aura-lavender hover:text-guild-mid transition-colors">
                ⬇ Download Assignment PDF
              </a>
            )}
            {submitted ? (
              <div className="bg-aura-mint/20 rounded-2xl p-4 text-center">
                <p className="text-aura-mint font-dm font-semibold">✓ Submitted!</p>
                <p className="text-xs text-guild-light mt-1">+30 XP earned</p>
              </div>
            ) : (
              <AuraButton onClick={() => setShowUpload(true)} className="w-full !block text-center">
                Upload Homework PDF
              </AuraButton>
            )}
          </GlassCard>
        </div>
      </div>

      <UploadModal
        isOpen={showUpload}
        onClose={() => setShowUpload(false)}
        onSuccess={handleSubmitHomework}
        folder={`submissions/${lessonId}`}
      />
    </PageWrapper>
  );
}
