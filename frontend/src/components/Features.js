import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptop, FaShieldAlt, FaChartLine, FaUsers, FaClock, FaAward } from 'react-icons/fa';

const FeatureCard = ({ icon: Icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
    >
      <Icon className="text-blue-600 dark:text-blue-400 text-3xl mb-4" />
      <h3 className="font-bold text-lg mb-2 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
    </motion.div>
  );
};

const Features = () => {
  const features = [
    {
      icon: FaLaptop,
      title: 'Interactive Learning',
      description: 'Engage with video lectures, interactive quizzes, and hands-on assignments.'
    },
    {
      icon: FaUsers,
      title: 'Expert Instructors',
      description: 'Learn from experienced educators and industry professionals.'
    },
    {
      icon: FaChartLine,
      title: 'Progress Tracking',
      description: 'Monitor your learning journey with detailed progress analytics.'
    },
    {
      icon: FaAward,
      title: 'Certifications',
      description: 'Earn recognized certificates upon course completion.'
    },
    {
      icon: FaClock,
      title: 'Learn at Your Pace',
      description: 'Access courses anytime, anywhere, on any device.'
    },
    {
      icon: FaShieldAlt,
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security.'
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold dark:text-white mb-4">Why Choose EduVerse?</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover what makes EduVerse the perfect platform for your educational journey.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
