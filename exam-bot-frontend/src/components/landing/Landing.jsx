import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Brain, FileText, Clock, Zap, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="bg-white text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center px-8 py-4 shadow-sm">
        <div className="flex items-center gap-2">
          <BookOpen className="text-blue-600 w-6 h-6" />
          <h1 className="text-xl font-bold">ExamPrep AI</h1>
        </div>
        <nav className="flex items-center gap-6">
          <Link to="/login" className="text-gray-700 hover:text-blue-600">
            Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold mb-4"
        >
          Transform Your Study Materials with AI
        </motion.h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          Upload any PDF and get instant answers to your questions, comprehensive summaries, 
          and personalized study assistance powered by advanced AI technology.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/register"
            className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
          >
            Start Learning Now
          </Link>
          {/* <Link
            to="/about"
            className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow hover:bg-blue-800 transition"
          >
            Learn More
          </Link> */}
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-blue-100">
        <h3 className="text-3xl font-bold text-center mb-4">
          Everything You Need to Excel
        </h3>
        <p className="text-center text-gray-600 mb-12">
          Powerful AI-driven features designed to enhance your learning experience
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: <Brain className="w-8 h-8 text-blue-600" />,
              title: "AI-Powered Q&A",
              desc: "Ask any question about your uploaded PDFs and get instant, accurate answers from our advanced AI model.",
            },
            {
              icon: <FileText className="w-8 h-8 text-blue-600" />,
              title: "Smart Summaries",
              desc: "Generate comprehensive summaries of your study materials to quickly grasp key concepts and main points.",
            },
            {
              icon: <Clock className="w-8 h-8 text-blue-600" />,
              title: "Study History",
              desc: "Track your learning progress with detailed history of all your questions, answers, and study sessions.",
            },
            {
              icon: <Zap className="w-8 h-8 text-blue-600" />,
              title: "Lightning Fast",
              desc: "Get instant responses to your queries with optimized AI processing that works in real-time.",
            },
            {
              icon: <BookOpen className="w-8 h-8 text-blue-600" />,
              title: "Multi-Format Support",
              desc: "Upload PDFs of any size and format – textbooks, research papers, notes, and more.",
            },
            {
              icon: <Users className="w-8 h-8 text-blue-600" />,
              title: "Personal Dashboard",
              desc: "Organize all your study materials and AI interactions in one clean, intuitive interface.",
            },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
            >
              {f.icon}
              <h4 className="text-lg font-semibold mt-4 mb-2">{f.title}</h4>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 text-center">
        <h3 className="text-3xl font-bold mb-4">How It Works</h3>
        <p className="text-gray-600 mb-12">
          Get started in three simple steps
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            { step: "1", title: "Upload PDF", desc: "Simply drag and drop or select your study material PDF files." },
            { step: "2", title: "Ask Questions", desc: "Type your questions or request summaries about the content." },
            { step: "3", title: "Get Answers", desc: "Receive instant, accurate responses powered by advanced AI." },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                {s.step}
              </div>
              <h4 className="text-lg font-semibold mt-4">{s.title}</h4>
              <p className="text-gray-600 text-sm mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center bg-gradient-to-r from-blue-500 to-blue-600 text-white">
        <h3 className="text-2xl font-bold mb-4">
          Ready to Revolutionize Your Study Experience?
        </h3>
        <p className="mb-6">
          Join thousands of students who are already using AI to study smarter, not harder.
        </p>
        <Link
          to="/register"
          className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
        >
          Get Started for Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-blue-50 py-10 px-8 text-gray-600">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="text-blue-600 w-6 h-6" />
              <h1 className="text-lg font-bold text-gray-800">ExamPrep AI</h1>
            </div>
            <p>Empowering students with AI-driven study tools for better learning outcomes.</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Features</h4>
            <ul className="space-y-1">
              <li>PDF Q&A</li>
              <li>Smart Summaries</li>
              <li>Study History</li>
              <li>Personal Dashboard</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Support</h4>
            <ul className="space-y-1">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Company</h4>
            <ul className="space-y-1">
              <li>About Us</li>
              <li>Blog</li>
              <li>Careers</li>
              <li>Press</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 mt-10">
          © {new Date().getFullYear()} ExamPrep AI. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

