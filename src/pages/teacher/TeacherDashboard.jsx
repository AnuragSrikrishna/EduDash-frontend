// src/pages/teacher/TeacherDashboard.jsx
import { Bell, User, Clock, BookOpen, FileText, Calendar, Upload, ChevronRight } from 'lucide-react';

const classes = [
  { time: '9:00 AM - 10:00 AM', subject: 'Mathematics', room: 'Room 201 | Section A', icon: BookOpen },
  { time: '10:30 AM - 11:30 AM', subject: 'Science', room: 'Room 202 | Section B', icon: FileText },
  { time: '12:00 PM - 1:00 PM', subject: 'English', room: 'Room 203 | Section A', icon: BookOpen },
];

const notifications = [
  { text: 'New student added to your class', time: '2 hours ago', icon: User },
  { text: 'Attendance marked for Mathematics', time: '1 day ago', icon: FileText },
  { text: 'New announcement from principal', time: '2 days ago', icon: Bell },
];

const quickLinks = [
  { label: 'Upload Materials', icon: Upload, color: 'bg-blue-100 text-blue-600' },
  { label: 'Grades', icon: FileText, color: 'bg-green-100 text-green-600' },
  { label: 'Timetable', icon: Calendar, color: 'bg-purple-100 text-purple-600' },
  { label: 'Requests', icon: Bell, color: 'bg-orange-100 text-orange-600' },
];

export default function TeacherDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      {/* Main Content — Shifted left & larger on desktop */}
      <div className="p-4 md:p-6 lg:p-10 lg:pl-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
              Welcome back, Isabella!
            </h1>
            <p className="text-gray-600 mt-1 text-base lg:text-lg">
              Here's your dashboard for today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full bg-white shadow-md hover:shadow-lg transition">
              <Bell className="w-6 h-6 text-gray-700" />
            </button>
            <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
              <User className="w-7 h-7 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left: Today's Classes */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-800 mb-5 flex items-center gap-3">
                <Clock className="w-6 h-6 text-indigo-600" />
                Today’s Classes
              </h2>
              <div className="space-y-5">
                {classes.map((cls, i) => {
                  const Icon = cls.icon;
                  return (
                    <div
                      key={i}
                      className="bg-white p-5 lg:p-6 rounded-2xl shadow-md flex items-center gap-5 hover:shadow-xl transition cursor-pointer"
                    >
                      <div className="hidden md:block p-4 bg-indigo-50 rounded-xl">
                        <Icon className="w-7 h-7 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm lg:text-base font-medium text-gray-600">{cls.time}</p>
                        <p className="text-lg lg:text-xl font-bold text-gray-800 mt-1">{cls.subject}</p>
                        <p className="text-sm lg:text-base text-gray-500 mt-1">{cls.room}</p>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-400" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Links - Desktop Only */}
            <div className="hidden lg:block">
              <h3 className="text-xl lg:text-2xl font-bold text-gray-800 mb-5">Quick Links</h3>
              <div className="grid grid-cols-4 gap-4">
                {quickLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={i}
                      className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition"
                    >
                      <div className={`p-4 rounded-full ${link.color} mb-3`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Quick Attendance */}
            <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-md">
              <h3 className="text-lg lg:text-xl font-bold text-gray-800 mb-3">Quick Attendance</h3>
              <p className="text-sm lg:text-base text-gray-600 mb-4">Mathematics, Sec A</p>
              <button className="text-base lg:text-lg text-indigo-600 font-semibold flex items-center mt-3 hover:underline">
                <span>Mark</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Leave Balance */}
            <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-md">
              <h3 className="text-lg lg:text-xl font-bold text-gray-800 mb-3">Leave Balance</h3>
              <p className="text-4xl lg:text-5xl font-bold text-black">5</p>
              <button className="text-base lg:text-lg text-indigo-600 font-semibold flex items-center mt-3 hover:underline">
                Apply <ChevronRight className="w-5 h-5 ml-1" />
              </button>
            </div>

            {/* Notifications */}
            <div className="bg-white p-5 lg:p-6 rounded-2xl shadow-md">
              <h3 className="text-lg lg:text-xl font-bold text-gray-800 mb-4">Notifications</h3>
              <div className="space-y-4">
                {notifications.map((notif, i) => {
                  const Icon = notif.icon;
                  return (
                    <div key={i} className="flex items-start gap-4 text-sm lg:text-base">
                      <div className="p-2.5 bg-gray-100 rounded-full flex-shrink-0">
                        <Icon className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium leading-tight">{notif.text}</p>
                        <p className="text-xs lg:text-sm text-gray-500 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Links - Mobile Only */}
            <div className="lg:hidden">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Quick Links</h3>
              <div className="grid grid-cols-4 gap-2">
                {quickLinks.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={i}
                      className="flex flex-col items-center p-3 bg-white rounded-lg shadow-sm"
                    >
                      <div className={`p-2 rounded-full ${link.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs mt-1 text-gray-700">
                        {link.label.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}