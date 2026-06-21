import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaSearch, FaBell, FaUser, FaMoon, FaSun, FaMenu } from 'react-icons/fa';
import { useState } from 'react';

const Navbar = ({ darkMode, toggleDarkMode, isAuthenticated, userRole }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={`sticky top-0 z-50 shadow-lg transition-colors duration-300 ${
      darkMode 
        ? 'bg-gray-900 border-b border-gray-800' 
        : 'bg-white border-b border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <FaGraduationCap className={`text-2xl transition-colors ${
              darkMode ? 'text-blue-400 group-hover:text-blue-300' : 'text-blue-600 group-hover:text-blue-700'
            }`} />
            <span className={`font-bold text-xl ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              EduVerse
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/courses" className={`transition-colors ${
              darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
            }`}>
              Courses
            </Link>
            {isAuthenticated && (
              <Link to="/dashboard" className={`transition-colors ${
                darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                Dashboard
              </Link>
            )}
            {userRole === 'teacher' && (
              <Link to="/teacher-dashboard" className={`transition-colors ${
                darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                Teach
              </Link>
            )}
            {userRole === 'admin' && (
              <Link to="/admin-dashboard" className={`transition-colors ${
                darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                Admin
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-lg transition-colors ${
                darkMode 
                  ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {darkMode ? <FaSun /> : <FaMoon />}
            </button>

            {/* Auth Buttons */}
            {!isAuthenticated ? (
              <div className="hidden md:flex space-x-2">
                <Link to="/login" className={`px-4 py-2 rounded-lg transition-colors ${
                  darkMode
                    ? 'text-blue-400 border border-blue-400 hover:bg-blue-400 hover:text-white'
                    : 'text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white'
                }`}>
                  Login
                </Link>
                <Link to="/signup" className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  darkMode
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}>
                  Sign Up
                </Link>
              </div>
            ) : (
              <Link to="/profile" className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}>
                <FaUser />
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${
                darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <FaMenu />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
