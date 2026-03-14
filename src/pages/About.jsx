import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // No global background - only Hero section has About_Coresec.png
  const backgroundImage = null;
  

  const instructors = [
    {
      name: 'Ankit Mehra',
      role: 'Full Stack Architect',
      experience: '8 Years Experience',
      specialization: 'Scalable Web Systems',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=300&q=80',
      bio: 'Building robust web applications with modern technologies and best practices.',
    },
    {
      name: 'Riya Desai',
      role: 'AI Research Engineer',
      experience: '7 Years Experience',
      specialization: 'NLP & Deep Learning',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=300&q=80',
      bio: 'Pioneering natural language processing solutions and deep learning models.',
    },
    {
      name: 'Siddharth Rao',
      role: 'Cyber Security Consultant',
      experience: '9 Years Experience',
      specialization: 'Enterprise Security Audits',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=300&q=80',
      bio: 'Securing enterprise systems with comprehensive security assessments and solutions.',
    },
    {
      name: 'Priya Sharma',
      role: 'Frontend Development Specialist',
      experience: '6 Years Experience',
      specialization: 'React & Modern UI/UX',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=300&q=80',
      bio: 'Creating stunning user interfaces with React and modern frontend technologies.',
    },
    {
      name: 'Vikram Patel',
      role: 'DevOps & Cloud Engineer',
      experience: '7 Years Experience',
      specialization: 'AWS & Kubernetes',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=300&h=300&q=80',
      bio: 'Deploying and managing scalable cloud infrastructure with AWS and Kubernetes.',
    },
  ];

  const impactNumbers = [
    { value: '1000+', label: 'Professionals Trained' },
    { value: '50+', label: 'Real-World Projects' },
    { value: '95%', label: 'Satisfaction Rate' },
    { value: '8', label: 'Specialized Programs' },
  ];

  const philosophy = [
    {
      title: 'Project-Based Learning',
      description:
        'You learn by building real projects — not just watching lectures. Every concept is applied through practical implementation to help you understand how professional work actually happens.',
    },
    {
      title: 'Industry-Relevant Case Studies',
      description:
        'We teach through real industry examples and practical scenarios so you understand how companies solve problems using technology.',
    },
    {
      title: 'Mentor-Led Guidance',
      description:
        'Learn directly from professionals who have worked in real industry environments and guide you with practical insights beyond theory.',
    },
    {
      title: 'Performance Evaluation',
      description:
        'Regular assessments and practical reviews ensure your skills meet industry expectations and improve consistently.',
    },
    {
      title: 'Continuous Feedback System',
      description:
        'We provide ongoing feedback, doubt-clearing sessions, and improvement guidance to help you grow steadily throughout the program.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10">
      {/* Hero Section - Background Image: /public/About_Coresec.png */}
      <section 
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          minHeight: "400px",
          backgroundImage: 'url("/About_Coresec.png")', // Image located in public/About_Coresec.png
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, rgba(220,38,38,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,38,38,0.06) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container-custom relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 pt-16 md:pt-0"
          >
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white border-t-2 border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1176"
                alt="Team Collaboration"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl text-black relative inline-block">
                Our Story
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] flex-shrink-0 -ml-1"></span>
                  <div className="flex-grow h-full bg-[#DC2626]"></div>
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] flex-shrink-0 -mr-1"></span>
                </div>
              </h2>
              <p className="text-black">
                CoreSec was created with one clear purpose — to make technology
                and career-building accessible, affordable, and meaningful for
                everyone. We started not as a traditional IT company or training
                institute, but as a vision: to build strong foundations (CORE)
                and secure futures (SEC) for students and businesses.
              </p>
              <p className="font-semibold text-black">From day one, we noticed two real problems in the market:</p>
              <p className="font-semibold text-xl" style={{ color: "black" }}>
                Students were struggling to get proper guidance, real skills,
                and affordable quality education.
              </p>
              <p className="text-xl font-semibold" style={{ color: "black" }}>
                New and growing businesses couldn&apos;t afford the technology,
                automation, and support they needed to scale.
              </p>
              <p className="text-black">
                <span className="font-semibold" style={{ color: "#DC2626" }}>For Students:</span>
                <br />
                We design practical, industry-focused courses that bridge the
                gap between academic knowledge and corporate expectations — with
                career guidance, real projects, and student-friendly pricing.{" "}
                <br /> <br />
                <span className="font-semibold" style={{ color: "#DC2626" }}>
                  For Businesses:
                </span>
                <br />
                We build modern websites, mobile apps, backend systems,
                dashboards, cloud setups, and our signature{" "}
                <span className="font-semibold" style={{ color: "#DC2626" }}>
                  CoreSec AI Business OS™
                </span>{" "}
                — a complete automation ecosystem that helps companies work
                smarter, save time, and grow faster. <br /> <br />
                Today, CoreSec stands at the intersection of technology,
                automation, and education, offering complete digital solutions
                under one roof. Our mission is simple: strengthen the core,
                secure the future — for individuals and for businesses. <br />{" "}
                <br />
                No matter how small you start or how big you dream, CoreSec is
                committed to walking with you, guiding you, and empowering you
                to grow with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding section-separator bg-white" style={{ backgroundColor: "#f5f5f5" }}>
        <div className="container-custom">
          <div className="grid md:grid-cols-2 cards-gap">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-premium"
            >
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold mb-4 text-black">Our Mission</h2>
              <p className="font-medium text-justify" style={{ color: "#262626" }}>
                Our mission is to bridge the gap between academic learning and real industry requirements.
              </p>
              <div className="h-8"></div>
              <p className="font-medium text-justify" style={{ color: "#262626" }}>
                We are committed to delivering practical, career-focused education that prepares students 
                to become confident and job-ready professionals. At the same time, we support businesses 
                with reliable and smart technology solutions that enhance efficiency and accelerate digital 
                growth. Through real-world skills and result-driven solutions, we strive to create meaningful 
                impact for both individuals and organizations.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-premium"
            >
              <div className="text-4xl mb-4">🔮</div>
              <h2 className="text-2xl font-bold mb-4 text-black">Our Vision</h2>
              <p className="font-medium" style={{ color: "#262626" }}>
                We aim to become a trusted name in both career development and technology solutions.
              </p>
              <div className="h-8"></div>
              <p className="font-medium text-justify" style={{ color: "#262626" }}>
                Our vision is to shape confident, industry-ready professionals while helping businesses innovate and scale with the right digital tools. We want CoreSec to be known not just as a training institute or a service provider — but as a long-term partner in growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How We Prepare You for the Real World
            </h2>
          </motion.div>
          <div className="flex flex-col items-center w-full">
            {(() => {
              // Group items into rows of 3
              const rows = [];
              for (let idx = 0; idx < philosophy.length; idx += 3) {
                rows.push(philosophy.slice(idx, idx + 3));
              }
              
              return rows.map((row, rowIndex) => {
                let justifyContent = 'space-between'; // Default for full rows
                
                if (row.length === 1) {
                  justifyContent = 'center'; // Center single item
                } else if (row.length === 2) {
                  justifyContent = 'center'; // Center two items like 1st and 3rd in 3-item row
                }
                
                return (
                  <div 
                    key={`row-${rowIndex}`}
                    className="flex w-full max-w-7xl mx-auto mb-8"
                    style={{ justifyContent, gap: '1.5rem', flexWrap: 'wrap' }}
                  >
                    {row.map((item, colIndex) => (
                      <div key={`${rowIndex}-${colIndex}`} className="flex-1" style={{ minWidth: '280px', maxWidth: '400px' }}>
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: (rowIndex * 3 + colIndex) * 0.1 }}
                          className="card-premium w-full h-full"
                        >
                          <h3 className="text-xl font-bold mb-3 text-primary-red">
                            {item.title}
                          </h3>
                          <p className="text-brand-gray-700 flex-grow">{item.description}</p>
                        </motion.div>
                      </div>
                    ))}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      </section>

      {/* Leadership / Instructors */}
      <section className="section-padding" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Leadership / Instructors
            </h2>
            <div className="w-20 h-1 rounded-full mx-auto mb-6" style={{ backgroundColor: '#DC2626' }} />
            <p className="text-lg max-w-2xl mx-auto" style={{ color: '#404040' }}>
              Learn from industry experts with proven track records and real-world experience
            </p>
          </motion.div>
                
          {/* Responsive Grid Container */}
          <div className="flex flex-col items-center w-full max-w-7xl mx-auto px-4">
            {(() => {
              // Group items into rows of 3
              const rows = [];
              for (let idx = 0; idx < instructors.length; idx += 3) {
                rows.push(instructors.slice(idx, idx + 3));
              }
              
              return rows.map((row, rowIndex) => {
                let justifyContent = 'space-between'; // Default for full rows
                
                if (row.length === 1) {
                  justifyContent = 'center'; // Center single item
                } else if (row.length === 2) {
                  justifyContent = 'center'; // Center two items like 1st and 3rd in 3-item row
                }
                
                return (
                  <div 
                    key={`row-${rowIndex}`}
                    className="flex w-full mb-8"
                    style={{ justifyContent, gap: '1.5rem', flexWrap: 'wrap' }}
                  >
                    {row.map((instructor, colIndex) => (
                      <motion.div
                        key={`${rowIndex}-${colIndex}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: (rowIndex * 3 + colIndex) * 0.1 }}
                        whileHover={{ y: -5, transition: { duration: 0.2 } }}
                        className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
                        style={{ minWidth: '280px', maxWidth: '400px', flex: '1' }}
                      >
                        {/* Instructor Image */}
                        <div className="relative h-40 overflow-hidden">
                          <img 
                            src={instructor.image}
                            alt={instructor.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                          <div className="absolute bottom-2 left-2">
                            <h3 className="text-base font-bold text-white mb-0.5">{instructor.name}</h3>
                            <p className="text-red-200 text-xs font-medium">{instructor.role}</p>
                          </div>
                        </div>
                              
                        {/* Instructor Details */}
                        <div className="p-3">
                          <div className="mb-2">
                            <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: 'rgba(220,38,38,0.1)', color: '#DC2626' }}>
                              {instructor.experience}
                            </span>
                          </div>
                                
                          <div className="mb-2">
                            <h4 className="font-bold text-black text-xs mb-1">Specialization</h4>
                            <p className="text-gray-600 text-xs">{instructor.specialization}</p>
                          </div>
                                
                          <div>
                            <h4 className="font-bold text-black text-xs mb-1">About</h4>
                            <p className="text-gray-500 text-xs leading-relaxed">{instructor.bio}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                );
              });
            })()}
          </div>
        </div>
      </section>

      
      </div>
    </div>
  );
};

export default About;