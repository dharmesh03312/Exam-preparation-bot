import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Landing from './components/landing/Landing';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import DashboardLayout from './components/dashboard/DashboardLayout';
import PDFUpload from './components/dashboard/PDFUpload';
import QnAInterface from './components/dashboard/QnAInterface';
import SummaryGenerator from './components/dashboard/SummaryGenerator';
import History from './components/dashboard/History';
import UserProfile from './components/dashboard/UserProfile';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Navigate to="/dashboard/qna" replace />} />
            <Route path="/dashboard/qna" element={<QnAInterface />} />
            <Route path="/dashboard/upload" element={<PDFUpload />} />
            <Route path="/dashboard/summary" element={<SummaryGenerator />} />
            <Route path="/dashboard/history" element={<History />} />
            <Route path="/dashboard/profile" element={<UserProfile />} />
          </Route>
        </Routes>
        <ToastContainer position="top-right" />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;



