import React, { useContext } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { AuthContext } from '../../context/AuthContext';
import { BookOpen } from "lucide-react";

export default function DashboardLayout() {
  const { toggleTheme } = useContext(AppContext);
  const { logout, user } = useContext(AuthContext);
  const { pathname } = useLocation();
  const link = (to, label) => (
  <Link 
    to={to} 
    className={`block px-3 py-2 rounded transition-colors duration-200
      ${pathname === to 
        ? 'bg-blue-600 text-white' 
        : 'text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-black dark:hover:text-white'
      }`}
  >
    {label}
  </Link>
);


  return (
    <div className="min-h-screen grid grid-cols-12">
      <aside className="col-span-3 md:col-span-2 bg-white dark:bg-gray-900 border-r dark:border-gray-700 p-4 space-y-2 text-gray-900 dark:text-gray-100">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="text-blue-600 w-6 h-6" />
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100">
            ExamPrep AI
          </h1>
        </div>

        {link('/dashboard/qna', 'Q&A')}
        {link('/dashboard/upload', 'Upload PDFs')}
        {link('/dashboard/summary', 'Summarize')}
        {link('/dashboard/history', 'History')}
        {link('/dashboard/profile', 'Profile')}
        <div className="mt-6 space-x-2">
          <button onClick={toggleTheme} className="px-3 py-1 border rounded">Theme</button>
          <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
        </div>
      </aside>
      <main className="col-span-9 md:col-span-10 p-6">
        <Outlet />
      </main>
    </div>
  );
}



