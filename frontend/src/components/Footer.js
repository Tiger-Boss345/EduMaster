import React from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`transition-colors duration-300 ${
      darkMode ? 'bg-gray-900 border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className={`font-bold text-lg mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              About EduVerse
            </h3>
            <p className={`text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Empowering students through accessible, quality education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-bold text-lg mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>Courses</a></li>
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>Dashboard</a></li>
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className={`font-bold text-lg mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Support
            </h3>
            <ul className="space-y-2">
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>FAQ</a></li>
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>Help Center</a></li>
              <li><a href="#" className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>Contact Us</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className={`font-bold text-lg mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                <FaFacebook size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                <FaTwitter size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                <FaLinkedin size={20} />
              </a>
              <a href="#" className={`transition-colors ${
                darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
              }`}>
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className={`border-t ${
          darkMode ? 'border-gray-800' : 'border-gray-200'
        } mt-8 pt-8 text-center text-sm ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          <p>&copy; 2024 EduVerse. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
