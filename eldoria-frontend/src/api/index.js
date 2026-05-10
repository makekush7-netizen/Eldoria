import axios from 'axios';
import useAuthStore from '../stores/authStore';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token from memory store on every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If 401 → logout user
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

// ── Auth ─────────────────────────────────────────────────
export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password }).then((r) => r.data);

export const registerUser = (name, email, password, role) =>
  api.post('/auth/register', { name, email, password, role }).then((r) => r.data);

export const getCurrentUser = () =>
  api.get('/auth/me').then((r) => r.data);

// ── Courses ───────────────────────────────────────────────
export const getCourses = () =>
  api.get('/courses').then((r) => r.data);

export const getCourse = (id) =>
  api.get(`/courses/${id}`).then((r) => r.data);

export const createCourse = (data) =>
  api.post('/courses', data).then((r) => r.data);

export const addLesson = (courseId, data) =>
  api.post(`/courses/${courseId}/lessons`, data).then((r) => r.data);

// ── Progress ──────────────────────────────────────────────
export const getProgress = (courseId) =>
  api.get(`/progress/${courseId}`).then((r) => r.data);

export const markLessonComplete = (courseId, lessonId) =>
  api.post('/progress/complete', { course_id: courseId, lesson_id: lessonId }).then((r) => r.data);

export const enrollInCourse = (courseId) =>
  api.post('/progress/enroll', { course_id: courseId }).then((r) => r.data);

export const getLeaderboard = () =>
  api.get('/leaderboard').then((r) => r.data);

// ── Storage (pre-signed upload flow) ─────────────────────
// Flow: Step 1 — get presigned URL. Step 2 — PUT file directly to S3.
// Lambda never receives the file binary (avoids 6MB payload limit).
export const getPresignedUrl = (filename, fileType, folder) =>
  api.post('/storage/presign', { filename, file_type: fileType, folder }).then((r) => r.data);

// ── Submissions ───────────────────────────────────────────
export const submitHomework = (lessonId, fileUrl, courseId) =>
  api.post('/submissions', { lesson_id: lessonId, pdf_url: fileUrl, course_id: courseId }).then((r) => r.data);

export const getSubmissions = (lessonId) =>
  api.get(`/submissions/${lessonId}`).then((r) => r.data);

export default api;
