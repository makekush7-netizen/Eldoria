import { create } from 'zustand';
import { getCourses, getCourse, createCourse, addLesson } from '../api';

const useCourseStore = create((set) => ({
  courses: [],
  currentCourse: null,
  isLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getCourses();
      set({ courses: data, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Failed to fetch courses' });
    }
  },

  fetchCourse: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const data = await getCourse(courseId);
      set({ currentCourse: data, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Failed to fetch course' });
    }
  },

  createCourse: async (courseData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await createCourse(courseData);
      set((state) => ({ courses: [...state.courses, data], isLoading: false }));
      return { success: true, course: data };
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Failed to create course' });
      return { success: false };
    }
  },

  addLesson: async (courseId, lessonData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await addLesson(courseId, lessonData);
      set((state) => ({
        currentCourse: state.currentCourse
          ? { ...state.currentCourse, lessons: [...(state.currentCourse.lessons || []), data] }
          : state.currentCourse,
        isLoading: false,
      }));
      return { success: true };
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.detail || 'Failed to add lesson' });
      return { success: false };
    }
  },

  clearError: () => set({ error: null }),
}));

export default useCourseStore;
