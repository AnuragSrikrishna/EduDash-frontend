// src/pages/teacher/TeacherGrading.jsx
import { ChevronDown, Save, Upload, Home, Calendar, BookOpen, FileText, Wallet, MoreVertical } from 'lucide-react';
import { useState } from 'react';

const students = [
  { name: 'Ethan Harper', id: '12345', grade: 'A', comment: 'Excellent work on the final project.', status: 'Graded' },
  { name: 'Olivia Bennett', id: '67890', grade: 'B', comment: 'Good effort, needs improvement on lab reports.', status: 'Graded' },
  { name: 'Noah Carter', id: '24680', grade: 'C', comment: 'Struggled with the midterm exam.', status: 'Graded' },
  { name: 'Ava Mitchell', id: '13579', grade: 'A', comment: 'Top performer in class participation.', status: 'Graded' },
  { name: 'Liam Foster', id: '97531', grade: '', comment: '', status: 'Pending' },
  { name: 'Isabella Reed', id: '86420', grade: '', comment: '', status: 'Pending' },
];

export default function TeacherGrading() {
  const [selectedClass] = useState('Physics - Section B');

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      {/* Header */}
      <div className="bg-white border-b lg:border-b-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <h1 className="text-xl lg:text-3xl font-bold text-gray-900">Gradebook</h1>
          <p className="text-sm lg:text-lg text-gray-600">
            Manage student grades for {selectedClass}
          </p>
        </div>
      </div>

      {/* Class Selector + Action Buttons */}
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          {/* Class Dropdown */}
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-xl px-4 py-3 pr-10 text-sm lg:text-lg font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full lg:w-auto"
              defaultValue={selectedClass}
            >
              <option>Physics - Section B</option>
              <option>Mathematics - Section A</option>
              <option>Chemistry - Section C</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
          </div>

          {/* Action Buttons */}
            <div className="flex gap-3">
            <button className="flex-1 lg:flex-initial px-5 lg:px-6 py-2.5 lg:py-3 bg-gray-100 text-gray-700 rounded-xl text-sm lg:text-base font-medium flex items-center justify-center gap-2 hover:bg-gray-200 transition">
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button className="flex-1 lg:flex-initial px-5 lg:px-6 py-2.5 lg:py-3 bg-indigo-600 text-white rounded-xl text-sm lg:text-base font-medium flex items-center justify-center gap-2 hover:bg-indigo-700 transition">
              <Upload className="w-4 h-4" />
              Publish Grades
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                {['STUDENT NAME', 'STUDENT ID', 'GRADE', 'COMMENTS', 'STATUS'].map((header) => (
                  <th
                    key={header}
                    className="px-6 py-4 text-left text-sm lg:text-base font-semibold text-gray-600 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {students.map((student, i) => (
                <tr key={i} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-medium text-gray-900">{student.name}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm text-gray-600">{student.id}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {student.status === 'Graded' ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                        {student.grade}
                      </span>
                    ) : (
                      <input
                        type="text"
                        placeholder="—"
                        className="w-16 px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {student.status === 'Graded' ? (
                      <p className="text-sm text-gray-600 max-w-xs">{student.comment}</p>
                    ) : (
                      <input
                        type="text"
                        placeholder="Add a comment..."
                        className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        student.status === 'Graded'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4">
          {students.map((student, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{student.name}</p>
                  <p className="text-xs text-gray-500">ID: {student.id}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    student.status === 'Graded'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {student.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-600 w-16">Grade</span>
                  {student.status === 'Graded' ? (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                      {student.grade}
                    </span>
                  ) : (
                    <input
                      type="text"
                      placeholder="—"
                      className="flex-1 px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  )}
                </div>

                {student.status === 'Graded' ? (
                  <p className="text-sm text-gray-600">{student.comment}</p>
                ) : (
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    className="w-full px-3 py-1 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile bottom nav removed to avoid duplicate overlay with global Navbar */}
    </div>
  );
}