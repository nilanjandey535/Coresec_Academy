import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CoursePageCard from '../components/cards/CoursePageCard';
import ServicesCard from '../components/cards/ServicesCard';
import Proposal_Form from '../components/modals/Proposal_Form';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);

  const openProposalModal = () => {
    setIsProposalModalOpen(true);
  };

  const courses = [
    {
      id: 1,
      title: 'Machine Learning for Beginners',
      level: 'Beginner',
      category: 'AI & Machine Learning',
      duration: '8 Weeks',
      price: '₹1,499',
      thumbnail: 'ml-beginner-logo',
      rating: 4.7,
      students: '850+',
      slug: 'machine-learning-beginner',
      description: 'Start your AI journey with fundamental machine learning concepts and hands-on projects. Learn data preprocessing, algorithms, and build real-world ML applications.',
      modules: [
        "Understand machine learning concepts and workflows",
        "Preprocess and clean datasets using Python",
        "Train and evaluate machine learning models",
        "Use popular ML libraries like scikit-learn",
        "Apply supervised and unsupervised learning techniques",
        "Implement classification and regression algorithms",
        "Work on real-world projects with hands-on coding"
      ]
    },
    {
      id: 2,
      title: 'Frontend Development',
      level: 'Intermediate',
      category: 'Software Development',
      duration: '8 Weeks',
      price: '₹2,999',
      thumbnail: 'frontend-web-dev-logo',
      rating: 4.9,
      students: '1000+',
      slug: 'frontend-web-development',
      description: 'Become a frontend expert with React, Redux, modern JavaScript, and responsive design.',
      modules: [
        'Build reusable React components',
        'Manage application state effectively',
        'Style applications with modern CSS',
        'Work with external APIs',
        'Optimize frontend performance',
        'Test and debug frontend code'
      ]
    },
    {
      id: 3,
      title: 'Backend Development',
      level: 'Beginner',
      category: 'Software Development',
      duration: '10 Weeks',
      price: '₹3,499',
      thumbnail: 'backend-web-dev-logo',
      rating: 4.7,
      students: '1,800+',
      slug: 'backend-web-development',
      description: 'Learn to build robust server-side applications with Node.js.',
      modules: [
        'Build RESTful APIs with Express',
        'Implement JWT authentication',
        'Work with MongoDB and Mongoose',
        'Handle file uploads and processing',
        'Implement caching strategies',
        'Deploy Node.js applications'
      ]
    },
    {
      id: 4,
      title: 'Full Stack Engineering',
      level: 'Advanced',
      category: 'Software Development',
      duration: '12 Weeks',
      price: '₹4,999',
      thumbnail: 'full-stack-web-dev-logo',
      rating: 4.9,
      students: '950+',
      slug: 'full-stack-web-development',
      description: 'Build complete web applications with React, Node.js and MongoDB.',
      modules: [
        'Build responsive frontends with React',
        'Create RESTful APIs with Node.js',
        'Design database schemas with MongoDB',
        'Implement user authentication',
        'Deploy full-stack applications',
        'Follow best practices in web development'
      ]
    },
    {
      id: 5,
      title: 'AI with Python',
      level: 'Beginner to Intermediate',
      category: 'AI & Machine Learning',
      duration: '8 Weeks',
      price: '₹2,499',
      thumbnail: 'ai-python-advanced-logo',
      rating: 4.8,
      students: '1,400+',
      slug: 'ai-with-python',
      description: 'Dive deep into artificial intelligence with Python machine learning libraries.',
      modules: [
        "Learn key AI concepts: search, logic, learning",
        "Implement intelligent agents using Python",
        "Apply machine learning on datasets",
        "Use libraries like NumPy, Pandas, scikit-learn for AI tasks",
        "Build simple classification and prediction models",
        "Create rule-based decision systems and chatbots",
        "Work on capstone projects demonstrating AI applications"
      ]
    },
    {
      id: 6,
      title: 'Cyber Security Essentials',
      level: 'Beginner to Intermediate',
      category: 'Cyber Security',
      duration: '6 Weeks',
      price: '₹2,299',
      thumbnail: 'cybersecurity-logo',
      rating: 4.6,
      students: '850+',
      slug: 'cybersecurity-essentials',
      description: 'Learn essential cybersecurity skills to protect systems and networks.',
      modules: [
        "Understand cybersecurity threats and impacts",
        "Identify malware types and defense methods",
        "Apply secure coding principles",
        "Use basic network security tools",
        "Explore ethical hacking techniques",
        "Perform vulnerability scanning and patching",
        "Strengthen personal and organizational cyber hygiene"
      ]
    },
    {
      id: 7,
      title: 'Advanced Computer Application',
      level: 'Intermediate',
      category: 'Software Development',
      duration: '12 Weeks',
      price: '₹9,999',
      thumbnail: 'advanced-computer-app-logo',
      rating: 4.7,
      students: '850+',
      slug: 'advanced-computer-application',
      description: 'Master professional computing systems and enterprise applications with advanced architecture and deployment strategies.',
      modules: [
        'Enterprise System Architecture',
        'Advanced Application Development',
        'Professional Environments',
        'System Integration',
        'Performance Optimization',
        'Security and Compliance'
      ]
    },
    {
      id: 8,
      title: 'Mobile App Development',
      level: 'Beginner',
      category: 'Software Development',
      duration: '14 Weeks',
      price: '₹12,999',
      thumbnail: 'flutter-dev-logo',
      rating: 4.8,
      students: '750+',
      slug: 'flutter-development',
      description: 'Master mobile app development with Flutter from fundamentals to advanced techniques, including state management, UI design, and app deployment.',
      modules: [
        'Dart Programming Fundamentals',
        'Flutter Widget Architecture',
        'Advanced State Management',
        'Custom Animations',
        'API Integration',
        'App Store Deployment'
      ]
    },
    {
      id: 9,
      title: 'Tech and Career Toolkit',
      level: 'Beginner',
      category: 'Career Skills',
      duration: '4 Weeks',
      price: '₹1,499',
      thumbnail: 'tech-career-toolkit-logo',
      rating: 4.8,
      students: '1,250+',
      slug: 'tech-and-career-toolkit',
      description: 'Master essential tech and career skills to kickstart your professional journey.',
      modules: [
        "Understand version control fundamentals with Git",
        "Collaborate using GitHub repositories and issues",
        "Create a professional LinkedIn profile",
        "Write impactful summaries and project descriptions",
        "Craft tailored resumes for tech roles",
        "Showcase projects and experience effectively",
        "Build a unified professional brand"
      ]
    },
    {
      id: 10,
      title: 'Machine Learning for Advance',
      level: 'Advanced',
      category: 'AI & Machine Learning',
      duration: '12 Weeks',
      price: '₹1,999',
      thumbnail: 'ml-advance-logo',
      rating: 4.9,
      students: '450+',
      slug: 'machine-learning-advance',
      description: 'Master advanced machine learning algorithms, optimization techniques, and mathematical foundations for research-level applications. Perfect for experienced practitioners seeking mathematical rigor.',
      modules: [
        "Build optimized ML models using advanced techniques",
        "Apply regularization, ensemble methods, and feature engineering",
        "Evaluate model performance with precision",
        "Understand basic neural networks and deep learning fundamentals",
        "Handle real-world datasets and data challenges",
        "Deploy ML models to production environments",
        "Interpret ML model behavior and improve accuracy"
      ]
    },
  ];

  const services = [
    {
      title: "Institutional & Corporate Training Programs",
      description: "We partner with colleges, training institutes, and organizations to design customized, industry-focused training programs aligned with their academic structure or workforce development goals. Our programs are built to strengthen practical skills, improve technical confidence, and prepare learners for real-world industry demands.",
      features: [
        "Requirement-Based Curriculum Design",
        "On-Site or Online Delivery",
        "Industry-Focused Technology Programs",
        "Structured Skill Development Roadmap",
        "Faculty & Employee Upskilling",
        "Performance Tracking & Reporting"
      ],
      technologies: ["React", "Node.js", "Python", "MongoDB", "AWS", "Machine Learning", "Cyber Security", "Mobile Development", "Full Stack Engineering"],
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop"
    }
  ];

  const tabs = [
    { id: 'all', label: 'All Courses' },
    { id: 'career-skills', label: 'Career Skills' },
    { id: 'software-development', label: 'Software Development' },
    { id: 'ai-ml', label: 'AI & Machine Learning' },
    { id: 'cyber-security', label: 'Cyber Security' }
  ];

  const filteredCourses = activeTab === 'all' 
    ? courses 
    : courses.filter(course => {
        if (activeTab === 'ai-ml') {
          return course.category.toLowerCase().includes('ai') || 
                 course.category.toLowerCase().includes('machine learning');
        }
        if (activeTab === 'software-development') {
          return course.category.toLowerCase().includes('software development');
        }
        if (activeTab === 'career-skills') {
          return course.category.toLowerCase().includes('career skills');
        }
        if (activeTab === 'cyber-security') {
          return course.category.toLowerCase().includes('cyber security');
        }
        return course.category.toLowerCase().includes(activeTab.replace('-', ' '));
      });

  // Function to group courses into rows and handle centering of last row
  const renderCoursesInRows = () => {
    const rows = [];
    for (let idx = 0; idx < filteredCourses.length; idx += 3) {
      rows.push(filteredCourses.slice(idx, idx + 3));
    }
    
    return rows.map((row, rowIndex) => {
      let justifyContent = 'space-between'; // Default for full rows
      
      if (row.length === 1) {
        justifyContent = 'center'; // Center single item
      } else if (row.length === 2) {
        justifyContent = 'center'; // Center two items with custom spacing
      }
      
      return (
        <div 
          key={`row-${rowIndex}`}
          className="flex w-full max-w-7xl mx-auto mb-12"
          style={{ justifyContent, gap: '1.5rem', flexWrap: 'wrap', alignItems: 'stretch' }}
        >
          {row.map((course, colIndex) => (
            <div key={course.id} className="flex flex-col" style={{ minWidth: '280px', maxWidth: '400px', flex: '1 1 auto' }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (rowIndex * 3 + colIndex) * 0.1 }}
                whileHover={{ y: -6 }}
                className="w-full h-full"
              >
                <CoursePageCard course={course} />
              </motion.div>
            </div>
          ))}
        </div>
      );
    });
  };
  
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section - Background Image: /public/Courses_1.png */}
        <section
          className="relative flex items-center justify-center overflow-hidden"
          style={{
            minHeight: "500px",
            backgroundImage: 'url("/Courses_1.png")', // Image located in public/Courses_1.png
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat"
          }}
        >
          {/* Overlay - Reduced opacity for better image visibility */}
          <div className="absolute inset-0 bg-black/20"></div>

          <div className="container-custom section-padding text-center relative z-10 px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="pt-16 md:pt-0"
            >
            </motion.div>
          </div>
        </section>

      {/* Courses Section */}
      <section className="section-padding" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="container-custom">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 section-title-spacing">
            {tabs.map((tab, i) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-full font-medium transition-all"
                style={{
                  backgroundColor: activeTab === tab.id ? '#DC2626' : '#fff',
                  color: activeTab === tab.id ? '#fff' : '#404040',
                  boxShadow: activeTab === tab.id ? '0 4px 20px rgba(220,38,38,0.35)' : '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="flex flex-col items-center w-full">
            {renderCoursesInRows()}
          </div>
          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-brand-gray-500 text-lg">
                No courses available in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center section-title-spacing">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Customized Training for Institutions & Organizations
            </h2>
            <div className="w-16 h-1 rounded-full mx-auto mb-4" style={{ backgroundColor: "#DC2626" }} />
            <p className="max-w-2xl mx-auto font-medium" style={{ color: "#262626" }}>
              We provide structured, requirement-based training programs for colleges, computer training centers, and corporate teams to help them build industry-ready capabilities.
            </p>
          </div>

          <div className="space-y-20 w-full">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <ServicesCard service={service} index={index} onOpenProposalModal={openProposalModal} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposal Form Modal */}
      <Proposal_Form 
        courses={courses} 
        isProposalModalOpen={isProposalModalOpen}
        setIsProposalModalOpen={setIsProposalModalOpen}
      />
      )
      </div>
    </div>
  );
};

export default Courses;