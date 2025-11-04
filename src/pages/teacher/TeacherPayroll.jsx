// src/pages/teacher/TeacherPayroll.jsx
import { useState } from 'react';
import { Download, ChevronLeft, Home, Calendar, BookOpen, FileText, MoreVertical, Wallet } from 'lucide-react';

const paySlips = [
  { month: 'May 2024', current: true },
  { month: 'April 2024' },
  { month: 'March 2024' },
  { month: 'February 2024' },
];

const leaveApplications = [
  { type: 'Sick Leave', dates: 'Apr 15, 2024', status: 'Approved' },
  { type: 'Personal Leave', dates: 'Mar 20 – Mar 21, 2024', status: 'Approved' },
  { type: 'Vacation', dates: 'Feb 05 – Feb 10, 2024', status: 'Rejected' },
];

export default function TeacherPayroll() {
  const [activeTab, setActiveTab] = useState('payroll'); // 'payroll' or 'leave'

  return (
    <div className="min-h-screen bg-gray-50 pb-20 lg:pb-0">
      {/* Header */}
      <div className="bg-white border-b lg:border-b-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <button className="lg:hidden p-2 rounded-full hover:bg-gray-100">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h1 className="text-xl lg:text-3xl font-bold text-gray-900">Payroll & Leave</h1>
          </div>
          <p className="text-sm lg:text-lg text-gray-600">
            Manage your financial information and leave requests.
          </p>
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="sticky top-0 bg-white border-b lg:hidden z-10">
        <div className="flex">
          {['Payroll', 'Leave'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={`flex-1 py-3 text-sm font-medium transition ${
                activeTab === tab.toLowerCase()
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Payroll Section */}
          <div className={activeTab === 'payroll' ? 'block' : 'hidden lg:block'}>
            <h2 className="text-lg lg:text-xl font-bold text-gray-800 mb-4 hidden lg:block">
              Payroll
            </h2>

            {/* Current Month */}
            <div className="bg-white p-4 lg:p-6 rounded-2xl shadow-sm">
              <h3 className="text-sm lg:text-base font-medium text-gray-700 mb-2">Current Month</h3>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                  <	div>
                    <p className="font-semibold text-gray-800">Pay Slip</p>
                    <p className="text-sm text-gray-500">May 2024</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-200 rounded-lg transition">
                  <Download className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Previous Slips */}
            <div className="bg-white p-4 lg:p-6 rounded-2xl shadow-sm mt-4">
              <h3 className="text-sm lg:text-base font-medium text-gray-700 mb-3">Previous Slips</h3>
              <div className="space-y-3">
                {paySlips.filter(s => !s.current).map((slip, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-200 rounded-lg">
                        <FileText className="w-4 h-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800 text-sm lg:text-base">Pay Slip</p>
                        <p className="text-xs lg:text-sm text-gray-500">{slip.month}</p>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-gray-500" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leave Section – Only visible on mobile when active */}
          <div className={activeTab === 'leave' ? 'block' : 'hidden lg:block'}>
            <h2 className="text-lg lg:text-xl font-bold text-gray-800 mb-4 hidden lg:block">
              Leave
            </h2>

            {/* Leave Balance */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 lg:p-8 rounded-2xl shadow-sm">
              <p className="text-sm lg:text-base font-medium text-indigo-600 uppercase tracking-wider">
                Leave Balance
              </p>
              <p className="text-4xl lg:text-5xl font-bold text-indigo-700 mt-2">12</p>
              <p className="text-sm lg:text-base text-indigo-600 mt-1">Days available</p>
              <button className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition">
                Apply for Leave
              </button>
            </div>

            {/* Recent Applications */}
            <div className="bg-white p-6 lg:p-8 rounded-2xl shadow-sm mt-6">
              <h3 className="text-sm lg:text-base font-medium text-gray-700 mb-4">
                Recent Applications
              </h3>
              <div className="space-y-4">
                {leaveApplications.map((app, i) => (
                  <div key={i} className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-800 text-sm lg:text-base">{app.type}</p>
                      <p className="text-xs lg:text-sm text-gray-500">{app.dates}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        app.status === 'Approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile bottom nav removed to avoid duplicate overlay with global Navbar */}
    </div>
  );
}