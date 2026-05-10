import useCourseStore from '../stores/courseStore';

export function useCourse() {
  const { courses, currentCourse, isLoading, error, fetchCourses, fetchCourse, createCourse, addLesson, clearError } =
    useCourseStore();
  return { courses, currentCourse, isLoading, error, fetchCourses, fetchCourse, createCourse, addLesson, clearError };
}
