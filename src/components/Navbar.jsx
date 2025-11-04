// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, Calendar, BookOpen, FileText, Wallet, Ellipsis, 
  User, Menu, X, ChevronDown, LogOut,
  Beaker, Book, Calculator, Paintbrush
} from 'lucide-react';

const courseItems = [
  { label: 'Physics - Section A', href: '/teacher/courses/physics-a', icon: Beaker },
  { label: 'History of Ancient Civilizations', href: '/teacher/courses/history', icon: Book },
  { label: 'Advanced Mathematics', href: '/teacher/courses/math', icon: Calculator },
  { label: 'Art & Design', href: '/teacher/courses/art', icon: Paintbrush },
];

const menuItems = [
  { label: 'Home', href: '/teacher/dashboard', icon: Home },
  { label: 'Timetable', href: '/teacher/timetable', icon: Calendar },
  { label: 'Courses', href: '/teacher/courses', icon: BookOpen, hasDropdown: true },
  { label: 'Grades', href: '/teacher/grading', icon: FileText },
  { label: 'Payroll & Leave', href: '/teacher/payroll', icon: Wallet },
  { label: 'More', href: '/teacher/more', icon: Ellipsis },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const isActive = (path) => location.pathname === path;
  const isCoursesActive = () => location.pathname.startsWith('/teacher/courses');

  // Close dropdown and drawer on route change
  useEffect(() => {
    setCoursesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleCourseSelect = (href) => {
    setCoursesOpen(false);
    navigate(href);
  };

  const handleLogout = () => {
    // Add your logout logic here (e.g., clear token, redirect)
    navigate('/login');
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-col bg-white shadow-md h-screen fixed left-0 top-0 z-10">
        <div className="p-6 border-b">
          <h1 className="text-4xl font-bold text-indigo-600">EduDash</h1>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            if (item.hasDropdown) {
              return (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setCoursesOpen(!coursesOpen)}
                    className={`w-full flex items-center justify-between gap-3 px-5 py-4 rounded-xl text-lg font-semibold transition-all ${
                      isCoursesActive()
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-6 h-6" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform ${coursesOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {coursesOpen && (
                    <div className="mt-1 ml-8 space-y-1">
                      {courseItems.map((course, i) => {
                        const CourseIcon = course.icon;
                        return (
                          <Link
                            key={i}
                            to={course.href}
                            onClick={() => setCoursesOpen(false)}
                            className={`flex items-center gap-3 px-5 py-3 rounded-xl text-base transition-all ${
                              isActive(course.href)
                                ? 'bg-indigo-50 text-indigo-700 font-medium'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <CourseIcon className="w-5 h-5" />
                            <span>{course.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center gap-3 px-5 py-4 rounded-xl text-lg font-semibold transition-all ${
                  isActive(item.href)
                    ? 'bg-indigo-100 text-indigo-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Profile + Logout (Desktop Only) */}
        <div className="p-5 border-t">
          <div className="flex items-center justify-between">
            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-200 rounded-full flex items-center justify-center">
                <User className="w-7 h-7 text-orange-600" />
              </div>
              <div>
                <p className="text-xl font-semibold text-gray-900">Isabella Reed</p>
                <p className="text-base text-gray-500">Teacher</p>
              </div>
            </div>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="hidden lg:flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav
        key={location.pathname}
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50"
      >
        <div className="flex justify-around py-3 px-2">
          {menuItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = item.hasDropdown ? isCoursesActive() : isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div key={item.label} className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCoursesOpen((prev) => !prev);
                    }}
                    className={`flex flex-col items-center p-3 rounded-xl transition-all min-w-16 ${
                      active ? 'text-indigo-600' : 'text-gray-500'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                    <span className="text-xs mt-1">{item.label}</span>
                  </button>

                  {coursesOpen && (
                    <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 z-60">
                      {courseItems.map((course, i) => {
                        const CourseIcon = course.icon;
                        return (
                          <button
                            key={i}
                            onClick={() => handleCourseSelect(course.href)}
                            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all hover:bg-indigo-50 text-left ${
                              isActive(course.href) ? 'text-indigo-700 font-medium bg-indigo-50' : 'text-gray-700'
                            }`}
                          >
                            <CourseIcon className="w-5 h-5" />
                            <span className="flex-1">{course.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.href}
                className={`flex flex-col items-center p-3 rounded-xl transition-all min-w-16 ${
                  active ? 'text-indigo-600' : 'text-gray-500'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md"
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />
          <aside className="fixed left-0 top-0 h-full w-72 bg-white shadow-xl z-50 lg:hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h1 className="text-xl font-bold text-indigo-600">EduDash</h1>
              <button onClick={() => setMobileOpen(false)}>
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <nav className="p-4 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                if (item.hasDropdown) {
                  return (
                    <div key={item.label}>
                      <button
                        onClick={() => setCoursesOpen(!coursesOpen)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                          isCoursesActive()
                            ? 'bg-indigo-100 text-indigo-700'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </div>
                        <ChevronDown className={`w-5 h-5 transition-transform ${coursesOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {coursesOpen && (
                        <div className="mt-1 ml-6 space-y-1">
                          {courseItems.map((course, i) => {
                            const CourseIcon = course.icon;
                            return (
                              <button
                                key={i}
                                onClick={() => {
                                  setCoursesOpen(false);
                                  setMobileOpen(false);
                                  navigate(course.href);
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl text-sm transition-all text-left ${
                                  isActive(course.href)
                                    ? 'bg-indigo-50 text-indigo-700 font-medium'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                              >
                                <CourseIcon className="w-5 h-5" />
                                <span>{course.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive(item.href)
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Logout in Mobile Drawer */}
            <div className="p-4 border-t">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}