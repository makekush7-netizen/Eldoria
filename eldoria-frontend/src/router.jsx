import { createBrowserRouter, Navigate } from 'react-router-dom';
import useAuthStore from './stores/authStore';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import CourseView from './pages/CourseView';
import LessonView from './pages/LessonView';
import LeaderboardPage from './pages/LeaderboardPage';
import StudyRoom from './pages/StudyRoom';

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, user } = useAuthStore.getState();

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to={user?.role === 'teacher' ? '/teacher' : '/student'} replace />;
  }

  return children;
}

export const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    path: '/student',
    element: <ProtectedRoute requiredRole="student"><StudentDashboard /></ProtectedRoute>,
  },
  {
    path: '/teacher',
    element: <ProtectedRoute requiredRole="teacher"><TeacherDashboard /></ProtectedRoute>,
  },
  {
    path: '/course/:courseId',
    element: <ProtectedRoute><CourseView /></ProtectedRoute>,
  },
  {
    path: '/lesson/:courseId/:lessonId',
    element: <ProtectedRoute><LessonView /></ProtectedRoute>,
  },
  {
    path: '/leaderboard',
    element: <ProtectedRoute><LeaderboardPage /></ProtectedRoute>,
  },
  {
    path: '/study-room',
    element: <ProtectedRoute><StudyRoom /></ProtectedRoute>,
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);
