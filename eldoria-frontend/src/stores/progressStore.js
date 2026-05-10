import { create } from 'zustand';
import { getProgress, markLessonComplete, getLeaderboard } from '../api';

const useProgressStore = create((set) => ({
  progress: {},     // { [courseId]: { [lessonId]: { completed, xp_gained } } }
  leaderboard: [],  // [{ userId, name, xp, streak, rank }]
  isLoading: false,

  fetchProgress: async (courseId) => {
    set({ isLoading: true });
    try {
      const data = await getProgress(courseId);
      set((state) => ({
        progress: { ...state.progress, [courseId]: data },
        isLoading: false,
      }));
    } catch {
      set({ isLoading: false });
    }
  },

  markComplete: async (courseId, lessonId) => {
    try {
      const data = await markLessonComplete(courseId, lessonId);
      set((state) => ({
        progress: {
          ...state.progress,
          [courseId]: {
            ...(state.progress[courseId] || {}),
            [lessonId]: { completed: true, xp_gained: data.xp_gained },
          },
        },
      }));
      return data; // { xp_gained, total_xp, streak }
    } catch {
      return null;
    }
  },

  fetchLeaderboard: async () => {
    set({ isLoading: true });
    try {
      const data = await getLeaderboard();
      set({ leaderboard: data, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },
}));

export default useProgressStore;
