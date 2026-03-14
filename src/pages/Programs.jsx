import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CoursePageCard from '../components/cards/CoursePageCard';

const Programs = () => {
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');

  const programs = [
    {
      id: 1,
      title: 'Python for Beginners',
      level: 'Beginner',
      category: 'Artificial Intelligence',
      duration: '8 Weeks',
      price: '₹5,999',
      thumbnail: 'python-beginner-logo',
      rating: 4.8,
      students: '1,250+',
      slug: 'python-for-beginners',
      description: 'Master Python fundamentals and build your first projects with hands-on learning.',
      modules: [
        'Variables and Data Types',
        'Control Structures',
        'Functions and Modules',
        'File Handling',
        'Error Handling',
        'Object-Oriented Programming'
      ]
    },
    {
      id: 2,
      title: 'Frontend Development',
      level: 'Intermediate',
      category: 'Web Engineering',
      duration: '12 Weeks',
      price: '₹8,999',
      thumbnail: 'frontend-web-dev-logo',
      rating: 4.9,
      students: '2,100+',
      slug: 'frontend-web-development',
      description: 'Become a frontend expert with React, modern JavaScript, and responsive design.',
      modules: [
        'HTML5 and CSS3',
        'JavaScript ES6+',
        'React Fundamentals',
        'State Management',
        'Responsive Design',
        'Performance Optimization'
      ]
    },
    {
      id: 3,
      title: 'Backend Development',
      level: 'Intermediate',
      category: 'Web Engineering',
      duration: '14 Weeks',
      price: '₹8,999',
      thumbnail: 'backend-web-dev-logo',
      rating: 4.7,
      students: '1,800+',
      slug: 'backend-web-development',
      description: 'Build robust backend systems with Node.js, Express, and database management.',
      modules: [
        'Node.js Fundamentals',
        'Express.js Framework',
        'RESTful APIs',
        'Database Design',
        'Authentication & Security',
        'Deployment Strategies'
      ]
    },
    {
      id: 4,
      title: 'Full Stack Engineering',
      level: 'Advanced',
      category: 'Web Engineering',
      duration: '24 Weeks',
      price: '₹24,999',
      thumbnail: 'full-stack-web-dev-logo',
      rating: 4.9,
      students: '950+',
      slug: 'full-stack-web-development',
      description: 'Master both frontend and backend to become a complete full-stack developer.',
      modules: [
        'Advanced React Patterns',
        'Database Architecture',
        'Cloud Deployment',
        'Microservices',
        'DevOps Practices',
        'Project Management'
      ]
    },
    {
      id: 5,
      title: 'AI with Python',
      level: 'Intermediate',
      category: 'Artificial Intelligence',
      duration: '16 Weeks',
      price: '₹14,999',
      thumbnail: 'ai-python-advanced-logo',
      rating: 4.8,
      students: '1,400+',
      slug: 'ai-with-python',
      description: 'Dive deep into artificial intelligence with Python machine learning libraries.',
      modules: [
        'Data Preprocessing',
        'Supervised Learning',
        'Neural Networks',
        'Computer Vision',
        'Natural Language Processing',
        'Model Deployment'
      ]
    },
    {
      id: 6,
      title: 'Cyber Security Essentials',
      level: 'Intermediate',
      category: 'Cyber Security',
      duration: '10 Weeks',
      price: '₹9,999',
      thumbnail: 'cybersecurity-logo',
      rating: 4.6,
      students: '850+',
      slug: 'cybersecurity-essentials',
      description: 'Learn essential cybersecurity skills to protect systems and networks.',
      modules: [
        'Network Security',
        'Ethical Hacking',
        'Vulnerability Assessment',
        'Incident Response',
        'Security Tools',
        'Compliance & Regulations'
      ]
    }
  ];

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const categories = [
    'All',
    'Web Engineering',
    'Artificial Intelligence',
    'Machine Learning',
    'Cyber Security',
  ];
  const durations = ['All', 'Under 10 Weeks', '10–20 Weeks', '20+ Weeks'];

  const getDurationCategory = (duration) => {
    const weeks = parseInt(duration);
    if (weeks < 10) return 'Under 10 Weeks';
    if (weeks <= 20) return '10–20 Weeks';
    return '20+ Weeks';
  };

  const filteredPrograms = programs.filter((program) => {
    const matchesLevel =
      selectedLevel === 'All' || program.level === selectedLevel;
    const matchesCategory =
      selectedCategory === 'All' || program.category === selectedCategory;
    const programDurationCategory = getDurationCategory(program.duration);
    const matchesDuration =
      selectedDuration === 'All' || programDurationCategory === selectedDuration;
    return matchesLevel && matchesCategory && matchesDuration;
  });

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="section-padding bg-gradient-to-br from-brand-white via-brand-gray-50 to-brand-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Explore Our Professional Programs
            </h1>
            <p className="text-lg text-brand-gray-700 max-w-3xl mx-auto">
              Structured, industry-aligned technology programs designed to equip
              professionals with real-world expertise.
            </p>
          </motion.div>

          {/* Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {/* Level Filter */}
              <div>
                <label className="block text-sm font-semibold text-brand-gray-700 mb-2">
                  Level
                </label>
                <div className="flex flex-wrap gap-2">
                  {levels.map((level) => (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedLevel === level
                          ? 'bg-primary-red text-white'
                          : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold text-brand-gray-700 mb-2">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedCategory === category
                          ? 'bg-primary-red text-white'
                          : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Filter */}
              <div>
                <label className="block text-sm font-semibold text-brand-gray-700 mb-2">
                  Duration
                </label>
                <div className="flex flex-wrap gap-2">
                  {durations.map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setSelectedDuration(duration)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedDuration === duration
                          ? 'bg-primary-red text-white'
                          : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Program Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedLevel}-${selectedCategory}-${selectedDuration}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPrograms.map((program, index) => (
                <motion.div
                  key={program.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <CoursePageCard course={program} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredPrograms.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-brand-gray-500 text-lg">
                No programs match your filters. Try adjusting your selection.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Programs;
