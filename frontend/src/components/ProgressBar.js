import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const ProgressBar = ({ completed, total, label }) => {
  const percentage = (completed / total) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold dark:text-gray-300">{label}</span>
        <span className="text-sm text-gray-600 dark:text-gray-400">{completed}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
