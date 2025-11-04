// src/pages/teacher/TeacherCourses.jsx
import { useParams } from 'react-router-dom';
import { Upload } from 'lucide-react';

const courseData = {
  'physics-a': {
    name: 'Physics - Section A',
    materials: [
      { title: 'Course Syllabus', date: '2024-07-26', icon: 'File', color: 'bg-blue-100 text-blue-600' },
      { title: 'Mechanics Notes', date: '2024-07-20', icon: 'Book', color: 'bg-indigo-100 text-indigo-600' },
      { title: 'Lab Safety Guide', date: '2024-07-15', icon: 'Alert', color: 'bg-red-100 text-red-600' },
    ],
  },
  'history': {
    name: 'History of Ancient Civilizations',
    materials: [
      { title: 'Course Syllabus', date: '2024-07-26', icon: 'File', color: 'bg-blue-100 text-blue-600' },
      { title: 'Chapter 1 Notes', date: '2024-07-20', icon: 'Book', color: 'bg-indigo-100 text-indigo-600' },
      { title: 'Practice Problems', date: '2024-07-15', icon: 'Test Tube', color: 'bg-purple-100 text-purple-600' },
      { title: 'Lecture Slides: Mesopotamia', date: '2024-07-10', icon: 'Presentation', color: 'bg-green-100 text-green-600' },
      { title: 'Midterm Study Guide', date: '2024-07-05', icon: 'Spreadsheet', color: 'bg-pink-100 text-pink-600' },
    ],
  },
  'math': {
    name: 'Advanced Mathematics',
    materials: [
      { title: 'Calculus Overview', date: '2024-07-25', icon: 'File', color: 'bg-blue-100 text-blue-600' },
      { title: 'Derivatives Guide', date: '2024-07-18', icon: 'Book', color: 'bg-indigo-100 text-indigo-600' },
      { title: 'Practice Set #1', date: '2024-07-12', icon: 'Test Tube', color: 'bg-purple-100 text-purple-600' },
    ],
  },
  'art': {
    name: 'Art & Design',
    materials: [
      { title: 'Design Principles', date: '2024-07-22', icon: 'File', color: 'bg-blue-100 text-blue-600' },
      { title: 'Color Theory', date: '2024-07-17', icon: 'Presentation', color: 'bg-green-100 text-green-600' },
      { title: 'Sketching Basics', date: '2024-07-10', icon: 'Paintbrush', color: 'bg-orange-100 text-orange-600' },
    ],
  },
};

export default function TeacherCourses() {
  const { courseId } = useParams();
  const course = courseData[courseId] || courseData['history'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      {/* Header with Upload Button */}
      <div className="bg-white border-b lg:border-b-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">{course.name}</h1>
            <p className="text-sm lg:text-base text-gray-600 mt-1">
              Manage your course materials and student attendance.
            </p>
          </div>

          <button className="bg-indigo-600 text-white py-2.5 px-5 rounded-xl font-medium flex items-center gap-2 hover:bg-indigo-700 transition w-full lg:w-auto justify-center">
            <Upload className="w-5 h-5" />
            Upload Material
          </button>
        </div>
      </div>

      {/* Tabs + Materials */}
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        <div className="flex border-b mb-6">
          <button className="px-4 py-2 text-sm font-medium text-indigo-600 border-b-2 border-indigo-600">
            Materials
          </button>
          <button className="px-4 py-2 text-sm font-medium text-gray-500">
            Attendance
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {course.materials.map((item, i) => (
            <div
              key={i}
              className="bg-white p-4 lg:p-6 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <div className={`p-3 rounded-xl ${item.color} mb-3`}>
                <span className="text-xl">{item.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-800 text-sm lg:text-base">{item.title}</h3>
              <p className="text-xs lg:text-sm text-gray-500 mt-1">Uploaded on {item.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ No duplicate navbars here — Navbar.jsx handles navigation globally */}
    </div>
  );
}
