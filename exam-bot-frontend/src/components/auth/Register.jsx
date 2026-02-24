import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AuthContext } from '../../context/AuthContext';

export default function Register() {
  const { register } = useContext(AuthContext);
  const [form, setForm] = useState({ username: '', email: '', password: '', first_name: '', last_name: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Please sign in.');
      navigate('/login');
    } catch (err) {
      // if Django sends field-specific errors
      if (err.response && err.response.data) {
        const errors = err.response.data;
        Object.keys(errors).forEach((field) => {
          errors[field].forEach((msg) => {
            toast.error(`${field}: ${msg}`);
          });
        });
      } else {
        toast.error('Failed to register. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* Top Branding */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 text-blue-600 text-xl font-bold">
          <span className="text-2xl">📘</span> ExamPrep AI
        </div>
        <h1 className="text-2xl font-bold mt-2">Create Account</h1>
        <p className="text-gray-500 text-sm">Start your AI-powered learning journey today</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-blue-50 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-center mb-1">Sign Up</h2>
        <p className="text-gray-500 text-center text-sm mb-4">
          Create your account to get started
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email (optional)"
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              placeholder="First name"
              className="w-1/2 border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              placeholder="Last name"
              className="w-1/2 border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Button */}
          <button
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded transition"
          >
            {loading ? 'Creating...' : 'Create Account'}
          </button>

          {/* Footer links */}
          <p className="text-center text-sm mt-2">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 hover:underline">Sign in</Link>
          </p>
        </form>
      </div>

      {/* Back to home */}
      <div className="mt-4 text-sm">
        <Link to="/" className="text-gray-500 hover:text-gray-700">← Back to Home</Link>
      </div>
    </div>
  );
}

