import React from 'react';

const HomePage = () => {
  return (
    <div className="min-h-screen dark:bg-gray-900">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to EduVerse</h1>
          <p className="text-xl md:text-2xl mb-8">Unlock Your Potential with World-Class Education</p>
          <a href="/courses" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Explore Courses
          </a>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 dark:text-white">Featured Courses</h2>
          <p className="text-gray-600 dark:text-gray-400">Coming soon...</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
