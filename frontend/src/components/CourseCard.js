import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaUsers, FaClock } from 'react-icons/fa';

const CourseCard = ({ course }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
    >
      {/* Course Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-400 to-blue-600">
        <img
          src={course.thumbnail || 'https://via.placeholder.com/300x200'}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          ₹{course.price}
        </div>
      </div>

      {/* Course Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 dark:text-white line-clamp-2">{course.title}</h3>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {course.description}
        </p>

        {/* Instructor */}
        <div className="flex items-center mb-3">
          <img
            src={course.instructor?.profilePicture || 'https://via.placeholder.com/40'}
            alt={course.instructor?.firstName}
            className="w-8 h-8 rounded-full mr-2"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {course.instructor?.firstName} {course.instructor?.lastName}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center">
            <FaStar className="text-yellow-400 mr-1" />
            <span>{course.rating?.average || 0}/5</span>
          </div>
          <div className="flex items-center">
            <FaUsers className="mr-1" />
            <span>{course.students?.length || 0}</span>
          </div>
          <div className="flex items-center">
            <FaClock className="mr-1" />
            <span>{course.duration?.hours || 0}h</span>
          </div>
        </div>

        {/* Enroll Button */}
        <Link
          to={`/course/${course._id}`}
          className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          View Course
        </Link>
      </div>
    </motion.div>
  );
};

export default CourseCard;
