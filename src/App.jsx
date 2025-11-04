// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherTimetable from './pages/teacher/TeacherTimetable';
import TeacherGrading from './pages/teacher/Teachergrading';
import TeacherPayroll from './pages/teacher/TeacherPayroll';
import TeacherCourses from './pages/teacher/Teachercourses'; // ← USE YOUR PAGE

export default function App() {
  return (
    <div className="flex">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/teacher/dashboard" replace />} />
          <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
          <Route path="/teacher/timetable" element={<TeacherTimetable />} />
          <Route path="/teacher/grading" element={<TeacherGrading />} />
          <Route path="/teacher/payroll" element={<TeacherPayroll />} />

          {/* Dynamic Course Page */}
          <Route path="/teacher/courses/:courseId" element={<TeacherCourses />} />

          <Route path="*" element={<Navigate to="/teacher/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}