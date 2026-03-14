import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/cards/ProjectCard';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform Redesign',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      description: 'Complete redesign of a major e-commerce platform resulting in 40% increase in conversion rates and improved user experience.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Redis', 'AWS'],
      results: [
        '40% increase in conversion rate',
        '60% reduction in page load time',
        'Improved mobile responsiveness',
        'Enhanced user engagement metrics'
      ],
      client: 'TechRetail Inc.'
    },
    {
      id: 2,
      title: 'AI-Powered Customer Support System',
      category: 'Artificial Intelligence',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      description: 'Implemented an intelligent chatbot system that reduced customer service costs by 60% while improving response times.',
      technologies: ['Python', 'TensorFlow', 'NLP', 'Dialogflow', 'Firebase'],
      results: [
        '60% reduction in support costs',
        'Average response time under 2 seconds',
        '95% customer satisfaction rate',
        '24/7 automated support availability'
      ],
      client: 'Global Services Ltd.'
    },
    {
      id: 3,
      title: 'Enterprise Resource Planning System',
      category: 'Software Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      description: 'Built a comprehensive ERP solution for manufacturing companies to streamline operations and improve efficiency.',
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Angular', 'Docker'],
      results: [
        '35% improvement in operational efficiency',
        'Real-time inventory tracking',
        'Automated reporting system',
        'Reduced manual errors by 80%'
      ],
      client: 'Manufacturing Corp.'
    },
    {
      id: 4,
      title: 'Cybersecurity Infrastructure Upgrade',
      category: 'Cyber Security',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
      description: 'Comprehensive security overhaul including penetration testing, vulnerability assessment, and implementation of zero-trust architecture.',
      technologies: ['SIEM', 'Firewalls', 'Encryption', 'IDS/IPS', 'Zero Trust'],
      results: [
        'Zero security breaches post-implementation',
        '100% compliance with industry standards',
        '99.9% system uptime achieved',
        'Reduced threat detection time by 75%'
      ],
      client: 'Financial Services Group'
    },
    {
      id: 5,
      title: 'Mobile Banking Application',
      category: 'Mobile Development',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
      description: 'Developed a secure mobile banking app with biometric authentication and real-time transaction monitoring.',
      technologies: ['React Native', 'Biometrics', 'Blockchain', 'Push Notifications'],
      results: [
        '200,000+ downloads in first quarter',
        '99.9% transaction success rate',
        'Bank-level security certification',
        '4.8/5 app store rating'
      ],
      client: 'National Bank'
    },
    {
      id: 6,
      title: 'Data Analytics Dashboard',
      category: 'Data Science',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      description: 'Created interactive dashboards for business intelligence with predictive analytics capabilities.',
      technologies: ['Python', 'Tableau', 'Power BI', 'Machine Learning', 'SQL'],
      results: [
        'Data-driven decision making increased by 70%',
        'Real-time KPI monitoring',
        'Predictive analytics accuracy of 92%',
        'Reduced reporting time by 85%'
      ],
      client: 'Retail Analytics Co.'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web-development', label: 'Web Development' },
    { id: 'artificial-intelligence', label: 'AI & Machine Learning' },
    { id: 'software-development', label: 'Software Development' },
    { id: 'cyber-security', label: 'Cyber Security' },
    { id: 'mobile-development', label: 'Mobile Development' },
    { id: 'data-science', label: 'Data Science' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => 
        project.category.toLowerCase().replace(' ', '-').replace('&', 'and') === activeFilter
      );

  return (
    <div className="min-h-screen bg-brand-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-red to-primary-dark text-white py-20">
        <div className="container-custom section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Explore our diverse portfolio of successful projects across various industries and technologies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-0 z-10 shadow-sm">
        <div className="container-custom section-padding">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary-red text-white shadow-md'
                    : 'bg-brand-gray-100 text-brand-gray-700 hover:bg-brand-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container-custom section-padding">
          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-semibold text-brand-gray-700 mb-2">
                No projects found
              </h3>
              <p className="text-brand-gray-500">
                Try selecting a different category to see our projects.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-gray-900 text-white">
        <div className="container-custom section-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              By The Numbers
            </h2>
            <p className="text-brand-gray-300 max-w-2xl mx-auto">
              Our commitment to excellence reflected in measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '150+', label: 'Projects Completed' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '50+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-red mb-2">
                  {stat.number}
                </div>
                <div className="text-brand-gray-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;