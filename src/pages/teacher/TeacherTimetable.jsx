// src/pages/teacher/TeacherTimetable.jsx
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

const timetableData = {
  'Oct 21 - Oct 25': {
    Mon: [
      { time: '09:00', subject: 'Math', room: 'R-201, G10A', color: 'bg-blue-100 text-blue-700' },
      { time: '11:00', subject: 'History', room: 'R-105, GRC', color: 'bg-yellow-100 text-yellow-700' },
      { time: '14:00', subject: 'Art', room: 'A-L, GRC', color: 'bg-purple-100 text-purple-700' },
    ],
    Tue: [
      { time: '10:00', subject: 'Physics', room: 'L-3, G11B', color: 'bg-indigo-100 text-indigo-700' },
      { time: '13:00', subject: 'English', room: 'R-204, G10A', color: 'bg-green-100 text-green-700' },
    ],
    Wed: [
      { time: '09:00', subject: 'Math', room: 'R-201, G10A', color: 'bg-blue-100 text-blue-700' },
    ],
    Thu: [
      { time: '10:00', subject: 'Physics', room: 'L-3, G11B', color: 'bg-indigo-100 text-indigo-700' },
      { time: '13:00', subject: 'English', room: 'R-204, G10A', color: 'bg-green-100 text-green-700' },
    ],
    Fri: [
      { time: '09:00', subject: 'Math', room: 'R-201, G10A', color: 'bg-blue-100 text-blue-700' },
      { time: '11:00', subject: 'History', room: 'R-105, GRC', color: 'bg-yellow-100 text-yellow-700' },
    ],
    Lunch: { time: '12:00', day: 'Tue', label: 'Lunch Break', color: 'bg-gray-100 text-gray-600' },
  },
};

export default function TeacherTimetable() {
  const [week] = useState('Oct 21 - Oct 25');
  const data = timetableData[week];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      {/* Header */}
      <div className="bg-white border-b lg:border-b-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-2">
            Timetable
          </h1>
          <p className="text-sm lg:text-base text-gray-600 mt-1">
            Your weekly schedule at a glance.
          </p>
        </div>
      </div>

      {/* Mobile Week Selector */}
      <div className="lg:hidden p-4 bg-white border-b flex items-center justify-between">
        <select className="text-sm font-medium bg-gray-50 px-3 py-2 rounded-lg border">
          <option>This Week: {week}</option>
        </select>
        <button className="p-2">
          <Search className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Desktop Week Selector */}
      <div className="hidden lg:block p-4 lg:p-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">This Week: {week}</h2>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Table - FULL GRID LINES */}
      <div className="hidden lg:block p-4 lg:p-8 max-w-7xl mx-auto overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="w-24 text-left text-sm font-medium text-gray-600 pb-6"></th>
              {days.map((day, i) => (
                <th
                  key={day}
                  className={`text-center text-sm font-semibold text-gray-800 pb-6 ${
                    i < days.length - 1 ? 'border-r border-gray-200' : ''
                  }`}
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((time, idx) => {
              const isLunch = time === '12:00';
              const lunchDay = data.Lunch?.day;
              return (
                <tr key={time} className={idx > 0 ? 'border-t border-gray-200' : ''}>
                  <td className="text-sm font-medium text-gray-600 pr-6 py-5 align-top border-r border-gray-200">
                    {time}
                  </td>
                  {days.map((day, i) => {
                    if (isLunch && day === lunchDay) {
                      return (
                        <td
                          key={day}
                          colSpan={5}
                          className="text-center py-5 border-t border-gray-200"
                        >
                          <div className="inline-block px-8 py-3 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                            Lunch Break
                          </div>
                        </td>
                      );
                    }
                    const slot = data[day]?.find(s => s.time === time);
                    if (slot) {
                      return (
                        <td
                          key={day}
                          className={`py-3 px-2 border-r border-gray-200 ${
                            i === days.length - 1 ? 'border-r-0' : ''
                          }`}
                        >
                          <div className={`p-5 rounded-2xl ${slot.color} text-sm shadow-sm`}>
                            <div className="font-bold text-base">{slot.subject}</div>
                            <div className="text-xs opacity-80 mt-1">{slot.room}</div>
                          </div>
                        </td>
                      );
                    }
                    return (
                      <td
                        key={day}
                        className={`py-3 border-r border-gray-200 ${
                          i === days.length - 1 ? 'border-r-0' : ''
                        }`}
                      ></td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Vertical Layout - MORE SPACING + DIVIDERS */}
      <div className="lg:hidden p-6 space-y-10">
        {days.map((day, dayIdx) => (
          <div key={day} className={dayIdx > 0 ? 'pt-8 border-t border-gray-200' : ''}>
            <h3 className="text-lg font-bold text-gray-800 mb-5">{day}</h3>
            <div className="space-y-6">
              {data[day]?.map((slot, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <span className="text-sm font-semibold text-gray-600 w-20">{slot.time}</span>
                  <div className={`flex-1 p-5 rounded-2xl ${slot.color} shadow-sm`}>
                    <div className="font-bold text-base">{slot.subject}</div>
                    <div className="text-sm opacity-80 mt-1">{slot.room}</div>
                  </div>
                </div>
              ))}
              {day === data.Lunch?.day && (
                <div className="flex gap-4 items-center">
                  <span className="text-sm font-semibold text-gray-600 w-20">12:00</span>
                  <div className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-full text-sm font-medium text-center shadow-sm">
                    Lunch Break
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}