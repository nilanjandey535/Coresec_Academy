import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Import logos
import CyberSecurityLogo from '../components/logos/CyberSecurityLogo';
import AIWithPythonLogo from '../components/logos/AIWithPythonLogo';
import BackendWebDevelopmentLogo from '../components/logos/BackendWebDevelopmentLogo';
import FrontendWebDevelopmentLogo from '../components/logos/FrontendWebDevelopmentLogo';
import FullStackWebDevelopmentLogo from '../components/logos/FullStackWebDevelopmentLogo';
import TechCareerToolkitLogo from '../components/logos/TechCareerToolkitLogo';
import AdvancedComputerApplicationLogo from '../components/logos/AdvancedComputerApplicationLogo';
import FlutterDevelopmentLogo from '../components/logos/FlutterDevelopmentLogo';
import MachineLearningBeginnerLogo from '../components/logos/MachineLearningBeginnerLogo';
import MachineLearningAdvanceLogo from '../components/logos/MachineLearningAdvanceLogo';

// Import course data
import { courseData } from '../data/courseData';
import Enrollment_Form from '../components/modals/Enrollment_Form';

// Define animation constants
const ANIMATION_TIMING = {
  fast: '150ms',
  medium: '300ms',
  slow: '600ms',
  xslow: '900ms'
};

const ANIMATION_EASING = {
  primary: 'cubic-bezier(0.22, 1, 0.36, 1)',
  secondary: 'cubic-bezier(0.4, 0, 0.2, 1)',
  elastic: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
};

const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  
  // Get course data based on the URL parameter
  const courseSlug = courseId || 'python-for-beginners';
  const course = courseData[courseSlug] || courseData['python-for-beginners'];
  
  // State for enrollment form modal
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  
  // Check if logo is a specific identifier
  const isCyberSecurityLogo = course.logo === "cybersecurity-logo";
  const isAIPythonLogo = course.logo === "ai-python-advanced-logo";
  const isBackendWebDevLogo = course.logo === "backend-web-dev-logo";
  const isFrontendWebDevLogo = course.logo === "frontend-web-dev-logo";
  const isFullStackWebDevLogo = course.logo === "full-stack-web-dev-logo";
  const isMLBeginnerLogo = course.logo === "ml-beginner-logo";
  const isMLAdvanceLogo = course.logo === "ml-advance-logo";
  const isMLIntermediateLogo = course.logo === "ml-intermediate-logo";
  const isTechCareerToolkitLogo = course.logo === "tech-career-toolkit-logo";
  const isAdvancedComputerAppLogo = course.logo === "advanced-computer-app-logo";
  const isFlutterDevLogo = course.logo === "flutter-dev-logo";

  // State for accordion
  const [openAccordionIndex, setOpenAccordionIndex] = useState(null);
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);

  // Toggle accordion
  const toggleAccordion = (index) => {
    setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  };

  // Toggle FAQ accordion
  const toggleFaq = (index) => {
    setFaqOpenIndex(faqOpenIndex === index ? null : index);
  };
  
//   // Handle form input changes
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };
  
//   // Handle form submission
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
    
// //     // Format data for WhatsApp
// //     const whatsappMessage = `*New Course Enrollment Inquiry*

// // *Course:* ${formData.course}
// // *Name:* ${formData.name}
// // *Email:* ${formData.email}
// // *Phone:* ${formData.phone}

// // *Message:* ${formData.message}`;
    
// //     // WhatsApp business number (replace with your actual number)
// //     const whatsappNumber = '919883048422'; // Include country code without +
    
// //     // Encode message for URL
// //     const encodedMessage = encodeURIComponent(whatsappMessage);
    
// //     // Open WhatsApp with pre-filled message
// //     const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
// //     window.open(whatsappUrl, '_blank');
    
// //     // Close modal after submission
// //     setIsEnrollModalOpen(false);
    
// //     // Reset form
// //     setFormData({
// //       name: '',
// //       email: '',
// //       phone: '',
// //       experience: '',
// //       message: '',
// //       course: course.hero.title
// //     });
// //   };
  
//   // Close modal

//   //Handle new submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const data = {
//       name: formData.name,
//       email: formData.email,
//       phone: formData.phone,
//       experience: formData.experience,
//       message: formData.message,
//       course: course.hero.title,
//       duration: course.snapshot.duration,
//       level: course.snapshot.level
//     };

//     try {
//       await fetch("https://script.google.com/macros/s/AKfycbzRRflvKZl3CD0zgLZFCL0jhSJBi-BEXjw1B6xhQPsFAC8KLPmGmSjRZnbYocTqYZYu/exec", {
//         method: "POST",
//         body: JSON.stringify(data)
//       });

//       alert("Form submitted successfully!");
//       closeModal();

//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };

//   const closeModal = () => {
//     setIsEnrollModalOpen(false);
//   };
  
  // Download syllabus PDF for specific course
  const downloadSyllabus = () => {
    // Map course slugs to their respective PDF files
    const pdfMapping = {
      "machine-learning-beginner": { file: "Machine_Learning__Beginner.pdf", name: "Machine_Learning_Beginner_Syllabus.pdf" },
      "machine-learning-advance": { file: "MACHINE_LEARNING_Intermediate.pdf", name: "Machine_Learning_Advanced_Syllabus.pdf" },
      "frontend-web-development": { file: "FRONTEND_DEVELOPMENT.pdf", name: "Frontend_Development_Syllabus.pdf" },
      "backend-web-development": { file: "BACKEND_DEVELOPMENT.pdf", name: "Backend_Development_Syllabus.pdf" },
      "full-stack-web-development": { file: "New_Full_Stack_Development.pdf", name: "Full_Stack_Web_Development_Syllabus.pdf" },
      "cybersecurity-essentials": { file: "CYBERSECURITY_ESSENTIALS.pdf", name: "Cybersecurity_Essentials_Syllabus.pdf" },
      "flutter-development": { file: "FLUTTER_DEVELOPMENT.pdf", name: "Flutter_Development_Syllabus.pdf" },
      "ai-with-python": { file: "AI_WITH_PYTHON.pdf", name: "AI_With_Python_Syllabus.pdf" },
      "advanced-computer-application": { file: "New_Computer_Application.pdf", name: "Advanced_Computer_Application_Syllabus.pdf" },
      "tech-and-career-toolkit": { file: "TECH_AND_CAREER_TOOLKIT.pdf", name: "Tech_And_Career_Toolkit_Syllabus.pdf" }
    };

    // Get the PDF configuration for the current course
    const pdfConfig = pdfMapping[courseSlug];
    
    if (pdfConfig) {
      // Create download link
      const link = document.createElement("a");
      link.href = `/pdf/${pdfConfig.file}`;
      link.download = pdfConfig.name;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      // Fallback: Show alert if PDF not found
      alert("Syllabus PDF is coming soon for this course!");
    }
  };
  

  // Refs for animations
  const progressBarRef = useRef(null);
  const [progressVisible, setProgressVisible] = useState(false);
  const lastScrollY = useRef(0);

  // Handle scroll animations
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Only trigger animations when scrolling down
      if (currentScrollY > lastScrollY.current) {
        if (progressBarRef.current) {
          const rect = progressBarRef.current.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.75 && !progressVisible) {
            setProgressVisible(true);
          }
        }
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [progressVisible]);

  // Course snapshot data
  const courseSnapshot = [
    { icon: "⏱️", label: "Duration", value: course.snapshot.duration },
    { icon: "📊", label: "Level", value: course.snapshot.level },
    { icon: "🎬", label: "Mode", value: course.snapshot.mode },
    { icon: "🌍", label: "Language", value: course.snapshot.language },
    { icon: "📄", label: "Certificate", value: course.snapshot.certificate },
    { icon: "⚙️", label: "Projects", value: course.snapshot.projectsCount },
  ];

  // What you will learn content
  const learnOutcomes = course.learnOutcomes;

  // Syllabus content
  const syllabusModules = course.syllabusModules;

  // Projects content
  const projects = course.projects;

  // Advantages content
  const advantages = course.advantages;

  // Career opportunities content
  const careerOpportunities = course.careerOpportunities;

  // Schedule content
  const schedule = course.schedule;

  // Who this course is for content
  const targetAudience = course.targetAudience;

  // Highlights content
  const highlights = course.highlights;

  // FAQ content
  const faqs = course.faqs;

  return (
    <div className="pt-24 min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={courseData.backgroundImage}
          alt="Background"
          className="w-full h-full object-cover opacity-40 blur-[2px]"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-red-50/90 to-white/95"></div>
        
        {/* Animated floating shapes */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-20 w-72 h-72 bg-red-100 rounded-full opacity-20 blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute bottom-20 left-20 w-72 h-72 bg-blue-100 rounded-full opacity-20 blur-3xl"
        />
      </div>

      {/* Content Sections */}
      <div className="relative z-10">
      {/* Hero Section */}
      <section className="relative pt-28 pb-20" 
               style={{
                background: 'linear-gradient(135deg, #FFFFFF, #F4F4F6)',
                backgroundImage: 'radial-gradient(circle at 70% 40%, rgba(193,18,31,0.08), transparent 60%)'
               }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-[#111111]">{course.hero.title}</h1>
              <p className="text-xl text-[#4A4A4A]">{course.hero.description}</p>
              <ul className="space-y-3">
                {course.hero.heroBullets.map((bullet, index) => (
                  <li key={index} className="flex items-center gap-2 text-[#111111]">
                    <span className="text-lg text-[#C1121F]">●</span> {bullet}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setIsEnrollModalOpen(true)}
                  className="px-8 py-4 bg-[#C1121F] text-white rounded-full hover:bg-[#8B0000] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:-translate-y-1 shadow-[0_4px_12px_rgba(193,18,31,0.2)]"
                >
                  Enroll Now
                </button>
                <button 
                  onClick={downloadSyllabus}
                  className="px-8 py-4 bg-transparent border-2 border-[#111111] text-[#111111] rounded-full hover:border-[#C1121F] hover:text-[#C1121F] transition-all duration-300 flex items-center gap-2"
                >
                  <span>📥</span>
                  <span>Download Syllabus</span>
                </button>
              </div>
            </div>
            <div className="flex justify-center items-center min-h-[400px]">
              {isCyberSecurityLogo ? (
                <CyberSecurityLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isAIPythonLogo ? (
                <AIWithPythonLogo size="w-80 h-80 md:w-96 md:h-96" isBeginnerPython={false} className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isBackendWebDevLogo ? (
                <BackendWebDevelopmentLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isFrontendWebDevLogo ? (
                <FrontendWebDevelopmentLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isFullStackWebDevLogo ? (
                <FullStackWebDevelopmentLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isTechCareerToolkitLogo ? (
                <TechCareerToolkitLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isAdvancedComputerAppLogo ? (
                <AdvancedComputerApplicationLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isFlutterDevLogo ? (
                <FlutterDevelopmentLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isMLBeginnerLogo ? (
                <MachineLearningBeginnerLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isMLAdvanceLogo ? (
                <MachineLearningAdvanceLogo size="w-80 h-80 md:w-96 md:h-96" className="transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover" />
              ) : isMLIntermediateLogo ? (
                <img 
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800"
                  alt="Machine Learning Intermediate"
                  className="w-80 h-80 md:w-96 md:h-96 object-contain transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover"
                />
              ) : (
                <img 
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
                  alt={course.hero.title}
                  className="w-80 h-80 md:w-96 md:h-96 object-contain transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:animate-logo-hover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Course Snapshot */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 place-items-center justify-center w-full">
            {courseSnapshot.map((item, index) => (
              <div 
                key={index} 
                className="bg-[#FFFFFF] rounded-2xl p-6 text-center border border-[rgba(0,0,0,0.15)] shadow-[4px_0px_12px_rgba(0,0,0,0.08)] transition-all duration-280 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-lg hover:border-[#C1121F] w-full h-full flex flex-col items-center justify-between"
              >
                <div className="text-3xl mb-2 text-[#C1121F] transition-transform duration-200 ease-linear hover:animate-card-icon-rotate">{item.icon}</div>
                <div className="text-sm text-[#4A4A4A] mb-1">{item.label}</div>
                <div className="font-semibold text-[#111111] break-words">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Will Learn */}
      <section className="py-12 bg-gradient-to-br from-white via-red-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4 text-center text-[#111111]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            What You Will Learn
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="w-24 h-1.5 bg-gradient-to-r from-[#C1121F] to-[#8B0000] rounded-full mx-auto mb-12"
          />
          
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Side - Learning Outcomes List */}
            <div className="space-y-4">
              {learnOutcomes.map((outcome, index) => (
                <motion.div 
                  key={index} 
                  className="group flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-200 shadow-md hover:shadow-xl hover:border-[#C1121F]/30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <motion.div 
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-[#C1121F] to-[#8B0000] flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="text-lg font-bold">✓</span>
                  </motion.div>
                  <p className="text-[#4A4A4A] font-medium leading-relaxed pt-1">{outcome}</p>
                </motion.div>
              ))}
            </div>
            
            {/* Right Side - Animated Progress Visualization */}
            <div className="flex flex-col justify-center items-center">
              <motion.div 
                ref={progressBarRef}
                className="relative w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl border border-gray-100"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-[#C1121F]/10 to-[#8B0000]/10 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-[#C1121F]/5 to-transparent rounded-full blur-lg"></div>
                
                {/* Progress Bar Container */}
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-[#111111] mb-2">Your Industry Readiness</h3>
                    <p className="text-[#4A4A4A] text-sm"></p>
                  </div>
                  
                  {/* Animated Circular Progress */}
                  <div className="relative w-48 h-48 mx-auto mb-6">
                    {/* Background Circle */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 192 192">
                      <circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke="#E5E7EB"
                        strokeWidth="16"
                        fill="none"
                      />
                      {/* Animated Progress Circle */}
                      <motion.circle
                        cx="96"
                        cy="96"
                        r="80"
                        stroke={`url(#gradient-${courseSlug})`}
                        strokeWidth="16"
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 502 }}
                        animate={{ strokeDashoffset: progressVisible ? 0 : 502 }}
                        transition={{ duration: 2.5, delay: 0.5, ease: "easeOut" }}
                        style={{
                          strokeDasharray: 502,
                        }}
                      />
                      <defs>
                        <linearGradient id={`gradient-${courseSlug}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#C1121F" />
                          <stop offset="100%" stopColor="#8B0000" />
                        </linearGradient>
                      </defs>
                    </svg>
                    {/* Center Text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                        className="text-center"
                      >
                        <div className="text-4xl font-bold text-[#111111]">100%</div>
                        <div className="text-xs text-[#4A4A4A] mt-1">Complete</div>
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <motion.div 
                      className="text-center p-3 bg-gradient-to-br from-[#C1121F]/5 to-transparent rounded-xl"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2, duration: 0.5 }}
                    >
                      <div className="text-2xl font-bold text-[#C1121F]">{learnOutcomes.length}</div>
                      <div className="text-xs text-[#4A4A4A] mt-1">Outcomes</div>
                    </motion.div>
                    <motion.div 
                      className="text-center p-3 bg-gradient-to-br from-[#C1121F]/5 to-transparent rounded-xl"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.3, duration: 0.5 }}
                    >
                      <div className="text-2xl font-bold text-[#C1121F]">100%</div>
                      <div className="text-xs text-[#4A4A4A] mt-1">Practical</div>
                    </motion.div>
                    <motion.div 
                      className="text-center p-3 bg-gradient-to-br from-[#C1121F]/5 to-transparent rounded-xl"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4, duration: 0.5 }}
                    >
                      <div className="text-2xl font-bold text-[#C1121F]">∞</div>
                      <div className="text-xs text-[#4A4A4A] mt-1">Practice</div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus Breakdown */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Syllabus Breakdown</h2>
          <div className="space-y-4">
            {syllabusModules.map((module, index) => (
              <div 
                key={index} 
                className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[rgba(0,0,0,0.15)] shadow-[6px_0px_16px_rgba(0,0,0,0.12),4px_0px_8px_rgba(0,0,0,0.08)]"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-6 flex justify-between items-center text-[#111111] transition-colors duration-420 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F5F5F5]"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <h3 className="text-xl font-semibold">{module.title}</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    {module.duration && (
                      <motion.div 
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C1121F] to-[#8B0000] rounded-full shadow-lg"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                        whileHover={{ scale: 1.05, boxShadow: "0 6px 20px rgba(193, 18, 31, 0.4)" }}
                      >
                        <motion.span 
                          className="text-white text-lg"
                          animate={{ rotate: [0, 15, -15, 0] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                        >
                          ⏱️
                        </motion.span>
                        <span className="text-white font-bold text-sm whitespace-nowrap">{module.duration}</span>
                      </motion.div>
                    )}
                    <span className="text-xl text-[#4A4A4A] w-8 text-center">{openAccordionIndex === index ? '−' : '+'}</span>
                  </div>
                </button>
                {openAccordionIndex === index && (
                  <div className="p-6 border-l-4 border-[#C1121F] bg-[rgba(193,18,31,0.05)]">
                    <ul className="space-y-2 text-[#4A4A4A]">
                      {module.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2">
                          <span className="mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hands-On Projects */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Hands-On Projects</h2>
          <div className="grid md:grid-cols-3 gap-6 place-items-center justify-center w-full">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="bg-[#FFFFFF] rounded-2xl p-6 border border-[rgba(0,0,0,0.15)] shadow-[4px_0px_12px_rgba(0,0,0,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-lg hover:border-[#C1121F] w-full"
              >
                <h3 className="text-xl font-bold mb-2 text-[#111111]">{project.title}</h3>
                <p className="text-[#4A4A4A]">{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Advantages</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 place-items-center justify-center w-full">
            {advantages.map((advantage, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 bg-[#FFFFFF] border border-[rgba(0,0,0,0.15)] shadow-[6px_0px_16px_rgba(0,0,0,0.12),4px_0px_8px_rgba(0,0,0,0.08)] min-h-[180px] justify-between text-[#111111] transition-colors duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:border-b-2 hover:border-[#C1121F] hover:shadow-[8px_0px_20px_rgba(0,0,0,0.15),6px_0px_12px_rgba(0,0,0,0.1)] w-full">
                <div className="text-2xl mb-2 text-[#C1121F]">⭐</div>
                <p className="text-[#4A4A4A]">{advantage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Career Opportunities</h2>
          <div className="flex flex-col items-center">
            <div className="space-y-8 w-full max-w-md">
              {careerOpportunities.map((opportunity, index) => (
                <div key={index} className="relative">
                  <div className="flex items-center p-4 bg-[#FFFFFF] rounded-xl border border-[rgba(0,0,0,0.15)] shadow-[4px_0px_12px_rgba(0,0,0,0.08)] transition-all duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-lg">
                    <div className="mr-4">
                      <div className="w-12 h-12 rounded-full bg-[#C1121F] flex items-center justify-center text-white font-bold hover:shadow-[0_0_10px_rgba(193,18,31,0.3)] transition-shadow">
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-[#111111]">{opportunity.role}</h3>
                      <p className="text-[#4A4A4A]">{opportunity.description}</p>
                    </div>
                  </div>
                  {index < careerOpportunities.length -1 && (
                    <div className="absolute left-6 top-12 h-8 w-0.5 bg-gray-300"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who This Course Is For */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Who This Course Is For</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#111111]">Perfect for:</h3>
              <ul className="space-y-3">
                {targetAudience.for.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#111111]">
                    <span className="text-[#C1121F] text-xl">✓</span>
                    <span className="text-[#4A4A4A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-[#111111]">Not recommended for:</h3>
              <ul className="space-y-3">
                {targetAudience.notFor.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-[#111111]">
                    <span className="text-gray-500 text-xl">✗</span>
                    <span className="text-[#4A4A4A]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Enrollment */}
      <section className="py-16 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl p-8 text-center" style={{
            background: '#FFFFFF',
            backgroundImage: 'radial-gradient(circle at center, rgba(193,18,31,0.05), transparent 70%)'
          }}>
            <h2 className="text-4xl font-bold mb-4 text-[#111111]">Investment in Your Future</h2>
            <div className="text-5xl font-bold text-[#111111] mb-2">{course.pricing.price}</div>
            <p className="text-[#4A4A4A] mb-6">{course.pricing.paymentInfo}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsEnrollModalOpen(true)}
                className="px-8 py-4 bg-[#C1121F] text-white rounded-full hover:bg-[#8B0000] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-104"
              >
                Enroll Now
              </button>
              <a 
                href="tel:+918436898284"
                className="px-8 py-4 bg-transparent border-2 border-[#111111] text-[#111111] rounded-full hover:bg-[#111111] hover:text-white transition-all text-center"
              >
                Talk to Counselor
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-8 bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6 text-center text-[#111111]">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-[#FFFFFF] rounded-xl overflow-hidden border border-[rgba(0,0,0,0.15)] shadow-[6px_0px_16px_rgba(0,0,0,0.12),4px_0px_8px_rgba(0,0,0,0.08)]"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-6 flex justify-between items-center text-[#111111] transition-colors duration-420 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F5F5F5]"
                >
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="text-xl text-[#4A4A4A]">{faqOpenIndex === index ? '−' : '+'}</span>
                </button>
                {faqOpenIndex === index && (
                  <div className="p-6 border-l-4 border-[#C1121F] bg-[rgba(193,18,31,0.05)]">
                    <p className="text-[#4A4A4A]">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Enrollment Form Modal */}
      <Enrollment_Form 
        courses={course} 
        isEnrollModalOpen={isEnrollModalOpen}
        setIsEnrollModalOpen={setIsEnrollModalOpen}
      />
    </div>
  );
}

export default CourseDetail;
