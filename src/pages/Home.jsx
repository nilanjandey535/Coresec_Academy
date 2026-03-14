import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

import { LayoutList, Briefcase, GraduationCap, Rocket, TrendingUp } from "lucide-react";

const Home = () => {
  const containerRef = useRef(null);
  const stepRefs = useRef([]);
  const [segments, setSegments] = useState([]);

  useEffect(() => {
    const generatePath = () => {
      if (!containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newSegments = [];

      // Filter out null refs and calculate positions
      const cards = stepRefs.current
        .map((el, index) => {
          if (!el) return null;

          const rect = el.getBoundingClientRect();
          // Steps 2, 4, 6, 8, 10 (indices 1, 3, 5, 7, 9) are on the right side
          const isRightSide = [1, 3, 5, 7, 9].includes(index);
          const isLeftSide = !isRightSide;

          const circleX = isLeftSide
            ? rect.left - containerRect.left + 28
            : rect.right - containerRect.left - 28;
          const centerX = rect.left - containerRect.left + rect.width / 2;
          const centerY = rect.top - containerRect.top + rect.height / 2;

          const leftEdge = rect.left - containerRect.left;
          const rightEdge = rect.right - containerRect.left;

          return {
            circleX,
            centerX,
            centerY,
            leftEdge,
            rightEdge,
            isLeftSide
          };
        })
        .filter(card => card !== null && !isNaN(card.centerY) && !isNaN(card.centerX));

      for (let i = 1; i < cards.length; i++) {
        const prev = cards[i - 1];
        const curr = cards[i];

        if (!prev || !curr) continue;

        // Validate all required values are numbers
        if (
          isNaN(prev.centerX) || isNaN(prev.centerY) ||
          isNaN(curr.centerY) || isNaN(prev.circleX) || isNaN(curr.circleX)
        ) {
          continue;
        }

        const horizontalOffset = 80;

        // Always route arrows to flow towards the center and then to destination
        // For left-side cards, exit from right edge
        // For right-side cards, exit from left edge
        const prevExitX = prev.isLeftSide
          ? prev.rightEdge + horizontalOffset
          : prev.leftEdge - horizontalOffset;

        // Entry point should be at the card edge facing the center
        const currEntryX = curr.isLeftSide
          ? curr.rightEdge - horizontalOffset
          : curr.leftEdge + horizontalOffset;

        // Validate calculated values
        if (isNaN(prevExitX) || isNaN(currEntryX)) {
          continue;
        }

        const d = `
          M ${prev.centerX} ${prev.centerY}
          L ${prevExitX} ${prev.centerY}
          L ${prevExitX} ${curr.centerY}
          L ${currEntryX} ${curr.centerY}
        `.trim();

        newSegments.push(d);
      }

      setSegments(newSegments);
    };

    // Delay initial calculation to ensure DOM is fully rendered
    const timeoutId = setTimeout(() => {
      generatePath();
    }, 100);

    window.addEventListener("resize", generatePath);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", generatePath);
    };
  }, []);

  const featuredPrograms = [
    {
      title: 'Full Stack Engineering Program',
      level: 'Advanced',
      duration: '12 Weeks',
      mode: 'Online + Live Mentorship',
      price: '₹4,999',
      outcome: 'Build and deploy full-scale web applications.',
    },
    {
      title: 'Mobile App Development',
      level: 'Beginner',
      duration: '14 Weeks',
      mode: 'Online + Live Mentorship',
      price: '₹12,999',
      outcome: 'Master mobile app development with Flutter from fundamentals to advanced techniques.',
    },
    {
      title: 'Machine Learning Specialization',
      level: 'Beginner',
      duration: '8 Weeks',
      mode: 'Online + Live Mentorship',
      price: '₹1,499',
      outcome: 'Build predictive models & real datasets.',
    },
    {
      title: 'Cyber Security Professional Track',
      level: 'Beginner to Intermediate',
      duration: '6 Weeks',
      mode: 'Online + Live Mentorship',
      price: '₹2,299',
      outcome: 'Hands-on security auditing & threat analysis.',
    },
  ];

  const whyChooseUs = [
    {
      title: 'We Teach How the Industry Actually Works',
      description:
        'Our training is built around real workflows, problem-solving methods, and development practices used in professional environments — not just textbook concepts.',
      icon: LayoutList,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: 'Exposure to Real Development Environments',
      description:
        'Students gain practical insight into how software projects are planned, built, tested, and delivered in real teams.',
      icon: Briefcase,
      iconColor: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: 'Focus on Capability, Not Just Completion',
      description:
        'We prioritize skill mastery and confidence over simply finishing a syllabus.',
      icon: GraduationCap,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: 'Continuous Mentorship Beyond the Classroom',
      description:
        'Learning doesn’t stop at lectures. We provide ongoing guidance, feedback, and direction throughout the journey.',
      icon: Rocket,
      iconColor: "text-red-600",
      bgColor: "bg-red-100"

    },
    {
      title: 'Career-Focused Learning System',
      description:
        'Every program is structured with a clear professional outcome in mind — from skill building to interview readiness.',
      icon: TrendingUp,
      iconColor: "text-orange-600",
      bgColor: "bg-orange-100"
    },
  ];

  const learningPaths = [
    {
      title: 'AI & ML Track',
      steps: [
        'Python for Beginners',
        'Machine Learning (Beginner)',
        'Machine Learning (Advanced)',
      ],
    },
    {
      title: 'Web Engineering Track',
      steps: [
        'Frontend Development',
        'Backend Development',
        'Full Stack Engineering',
      ],
    },
    {
      title: 'Security Track',
      steps: [
        'Cyber Security Essential',
        'Advanced Security & Threat Analysis (Future Upgrade)',
      ],
    },
  ];

  return (
    <div className="pt-20" style={{ backgroundColor: '#ffffff' }}>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-red-50/30 to-gray-50 min-h-screen flex items-center section-padding pt-24 md:pt-20">
        {/* Enhanced background decorations */}
        <div className="absolute inset-0 grid-pattern opacity-40"></div>

        {/* Animated floating orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-red-100 rounded-full opacity-30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute-bottom-20 -left-20 w-96 h-96 bg-red-50 rounded-full opacity-30 blur-3xl"
        />

        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black">
                Learn{' '}
                <span className="text-gradient">Technology Skills</span> That
                Actually Get You Hired
              </h1>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: '#404040' }}>
                CoreSec Academy offers industry-level training in Full Stack Development, AI with Python, Machine Learning, Cyber Security, Mobile App Development, Advanced Computer Applications, and more — built around practical projects and real career outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link to="/courses" className="btn-primary inline-block">
                    View Programs
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link to="/contact" className="btn-secondary inline-block">
                    Book Free Career Guidance
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative w-full h-[500px] flex items-center justify-center">
                {/* Main Hero Image Container */}
                <div className="relative z-10 w-full max-w-lg flex justify-center items-center">
                  {/* Main image */}
                  <div className="relative z-20 w-full animate-float">
                    <img
                      src="/hero_png.png"
                      alt="CoreSec Academy Professional Training"
                      className="w-full h-auto object-contain drop-shadow-2xl"
                      style={{ filter: "drop-shadow(0px 20px 30px rgba(220, 38, 38, 0.15))" }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding section-separator bg-white relative overflow-hidden" style={{ backgroundColor: "#f5f5f5" }}>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-red-100 to-transparent rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-red-100 to-transparent rounded-full opacity-20 blur-2xl"></div>

        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 cards-gap">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card-premium group"
            >
              {/* Icon with enhanced container */}
              <motion.div
                className="w-20 h-20 mb-6 rounded-2xl flex items-center justify-center text-5xl shadow-lg"
                style={{ background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)' }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="drop-shadow-md">🎯</span>
              </motion.div>
              <h2 className="text-2xl font-bold mb-4 text-black group-hover:text-red-600 transition-colors duration-300">Our Mission</h2>
              <p className="font-medium text-justify leading-relaxed" style={{ color: "#262626" }}>
                Our mission is to bridge the gap between academic learning and real industry requirements.
              </p>
              <div className="h-8"></div>
              <p className="font-medium text-justify leading-relaxed" style={{ color: "#262626" }}>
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
              className="card-premium group"
            >
              {/* Icon with enhanced container */}
              <motion.div
                className="w-20 h-20 mb-6 rounded-2xl flex items-center justify-center text-5xl shadow-lg"
                style={{ background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)' }}
                whileHover={{ scale: 1.1, rotate: -5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="drop-shadow-md">🔮</span>
              </motion.div>
              <h2 className="text-2xl font-bold mb-4 text-black group-hover:text-red-600 transition-colors duration-300">Our Vision</h2>
              <p className="font-medium leading-relaxed" style={{ color: "#262626" }}>
                We aim to become a trusted name in both career development and technology solutions.
              </p>
              <div className="h-8"></div>
              <p className="font-medium text-justify leading-relaxed" style={{ color: "#262626" }}>
                Our vision is to shape confident, industry-ready professionals while helping businesses innovate and scale with the right digital tools. We want CoreSec to be known not just as a training institute or a service provider — but as a long-term partner in growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding section-separator bg-gradient-to-b from-white via-red-50/20 to-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-100 rounded-full opacity-15 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-100 rounded-full opacity-15 blur-3xl"></div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="text-center section-title-spacing"
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold mb-4 text-black"
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Learn Skills That Build Your Career
            </motion.h2>
            <motion.div
              className="w-16 h-1 rounded-full mx-auto mb-4"
              style={{ backgroundColor: '#DC2626' }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: '#262626' }}>
              Our training programs are designed to give you practical knowledge, real project experience, and the confidence to step into industry roles.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Industry-Aligned Curriculum',
                description: 'All our programs are designed around current industry standards, tools, and real project workflows — so students understand how companies actually work and what employers expect.',
                icon: '📋',
                iconColor: 'text-red-600',
                bgColor: 'bg-red-100'
              },
              {
                title: 'Hands-On Development Experience',
                description: 'Students get practical exposure through real-time projects and custom development work, helping them understand how software is built, tested, and delivered in professional environments.',
                icon: '💻',
                iconColor: 'text-blue-600',
                bgColor: 'bg-blue-100'
              },
              {
                title: 'Guidance from Industry Professionals',
                description: 'Learn under trainers with real industry experience who provide practical insights into project execution, team collaboration, and current technology trends.',
                icon: '👨‍🏫',
                iconColor: 'text-green-600',
                bgColor: 'bg-green-100'
              },
              {
                title: 'Career & Interview Support',
                description: 'We continue to support our students beyond course completion with mock interviews, resume guidance, and career mentoring to help them confidently step into job opportunities.',
                icon: '🚀',
                iconColor: 'text-purple-600',
                bgColor: 'bg-purple-100'
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="p-6 rounded-xl border-2 transition-all duration-300"
                style={{ backgroundColor: '#ffffff', borderColor: '#e5e5e5' }}
              >
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center text-3xl mb-4 ${item.bgColor}`}>
                  <span>{item.icon}</span>
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="section-padding section-separator bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center section-title-spacing"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Featured Programs
            </h2>
            <div className="w-16 h-1 rounded-full mx-auto" style={{ backgroundColor: '#DC2626' }} />
          </motion.div>
          <div className="grid md:grid-cols-2 cards-gap">
            {featuredPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="card-premium"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-black">{program.title}</h3>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full" style={{ backgroundColor: 'rgba(220,38,38,0.12)', color: '#DC2626' }}>
                    {program.level}
                  </span>
                </div>
                <div className="space-y-2 mb-4 text-sm" style={{ color: '#262626' }}>
                  <p><span className="font-bold text-black">Duration:</span> {program.duration}</p>
                  <p><span className="font-bold text-black">Mode:</span> {program.mode}</p>
                  <p><span className="font-bold text-black">Price:</span> <span className="font-bold text-lg" style={{ color: '#DC2626' }}>{program.price}</span></p>
                </div>
                <p className="mb-4 font-medium" style={{ color: '#262626' }}>{program.outcome}</p>
                <Link
                  to="/courses"
                  className="font-semibold inline-block link-underline"
                  style={{ color: '#DC2626' }}
                >
                  View Program Details →
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-14">
            <motion.button
              onClick={() => window.location.href = '/courses'}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 text-white font-bold rounded-full transition-all duration-300"
              style={{
                backgroundColor: "#DC2626",
                boxShadow: "0 8px 28px rgba(220,38,38,0.4)",
              }}
            >
              View All Courses
            </motion.button>
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="section-padding section-separator relative" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container-custom relative">

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center section-title-spacing mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              Your Structured Growth Path
            </h2>
            <div className="w-16 h-1 rounded-full mx-auto" style={{ backgroundColor: '#DC2626' }} />
          </motion.div>

          {/* Timeline Container */}
          <div className="max-w-5xl mx-auto relative" ref={containerRef}>

            {/* SVG Dynamic Arrow Layer - Hidden on mobile, visible on desktop */}
            <svg className="hidden md:block absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
              <defs>
                {/* Gradient definition for arrow lines */}
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#DC2626" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#DC2626" stopOpacity="1" />
                  <stop offset="100%" stopColor="#DC2626" stopOpacity="0.3" />
                </linearGradient>

                {/* Enhanced arrowhead with glow effect */}
                <marker id="arrowhead" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
                  <path d="M 0 0 L 12 6 L 0 12 Z" fill="#DC2626" />
                </marker>

                {/* Glow filter for arrows */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {segments.map((d, idx) => (
                <g key={idx}>
                  {/* Outer glow layer */}
                  <motion.path
                    key={`glow-${idx}`}
                    d={d}
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.2"
                    initial={{ pathOffset: 0, opacity: 0 }}
                    whileInView={{ pathOffset: 1, opacity: 0.2 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, delay: idx * 0.1, ease: "easeInOut" }}
                  />
                  {/* Main gradient line */}
                  <motion.path
                    key={`main-${idx}`}
                    d={d}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd="url(#arrowhead)"
                    filter="url(#glow)"
                    initial={{ pathOffset: 0, opacity: 0, strokeDasharray: "1000" }}
                    whileInView={{ pathOffset: 1, opacity: 1, strokeDasharray: "0" }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, delay: idx * 0.1, ease: "easeInOut" }}
                  />
                  {/* Center highlight line for 3D effect */}
                  <motion.path
                    key={`highlight-${idx}`}
                    d={d}
                    fill="none"
                    stroke="#FEF2F2"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.6"
                    initial={{ pathOffset: 0, opacity: 0 }}
                    whileInView={{ pathOffset: 1, opacity: 0.6 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.5, delay: idx * 0.1 + 0.2, ease: "easeInOut" }}
                  />
                </g>
              ))}
            </svg>

            {/* Timeline Items */}
            <div className="space-y-12 md:space-y-24 relative z-10">
              {[
                { step: 1, title: 'Application Submission', desc: 'Submit your details and get started' },
                { step: 2, title: 'Career Counselling Session', desc: 'Personalized 1:1 career guidance & doubt clearing session' },
                { step: 3, title: 'Enrollment & Orientation', desc: 'Secure your spot in the program' },
                { step: 4, title: 'Core Concept Training', desc: 'Structured learning with strong technical foundations' },
                { step: 5, title: 'Hands-On Practice & Lab Sessions', desc: 'Practical coding exercises and guided lab sessions' },
                { step: 6, title: 'Weekly Assessments & Progress Tracking', desc: 'Assignments, evaluations & performance monitoring' },
                { step: 7, title: 'Real-Time Project Development', desc: 'Build industry-relevant real-world projects' },
                { step: 8, title: 'Portfolio & Resume Development', desc: 'Create a job-ready resume and project portfolio' },
                { step: 9, title: 'Mock Interviews & Career Preparation', desc: 'Technical mock interviews & soft skills training' },
                { step: 10, title: 'Certification & Placement Support', desc: 'Course completion certificate + placement assistance' }
              ].map((item, index) => {
                // Steps 2, 4, 6, 8, 10 (indices 1, 3, 5, 7, 9) should be on the right
                const isRightSide = [1, 3, 5, 7, 9].includes(index);
                const isLeftSide = !isRightSide;

                return (
                  <motion.div
                    key={item.step}
                    ref={el => stepRefs.current[index] = el}
                    initial={{ opacity: 0, x: isLeftSide ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={`flex items-center ${isLeftSide ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6`}
                  >

                    {/* Step Circle with enhanced design */}
                    <div className="flex-shrink-0">
                      <motion.div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-2xl relative"
                        style={{
                          background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
                          boxShadow: '0 10px 35px rgba(220, 38, 38, 0.4), inset 0 -2px 10px rgba(0,0,0,0.2)'
                        }}
                        initial={{ scale: 0, rotate: -180 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
                        whileHover={{
                          scale: 1.15,
                          boxShadow: '0 15px 45px rgba(220, 38, 38, 0.6)',
                          transition: { duration: 0.3 }
                        }}
                      >
                        {/* Animated ring around circle */}
                        <motion.div
                          className="absolute inset-0 rounded-full border-2 border-white/30"
                          initial={{ scale: 1, opacity: 1 }}
                          animate={{ scale: 1.4, opacity: 0 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                        />
                        {item.step}
                      </motion.div>
                    </div>

                    {/* Card with enhanced design */}
                    <div className="max-w-md w-full">
                      <motion.div
                        className="bg-white rounded-2xl p-7 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        whileHover={{
                          y: -8,
                          transition: { duration: 0.3 }
                        }}
                      >
                        {/* Decorative gradient bar at top */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-red-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Subtle background pattern */}
                        <div className="absolute inset-0 bg-gradient-to-br from-red-50/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Content */}
                        <div className="relative z-10">
                          <h3 className="text-xl font-bold text-black mb-3 group-hover:text-red-600 transition-colors duration-300">{item.title}</h3>
                          <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{item.desc}</p>
                        </div>
                      </motion.div>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How CoreSec Prepares You Differently */}
      <section className="section-padding" style={{ backgroundColor: '#f5f5f5' }}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center section-title-spacing"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
              How CoreSec Prepares You Differently
            </h2>
            <div className="w-16 h-1 rounded-full mx-auto" style={{ backgroundColor: '#DC2626' }} />
          </motion.div>
          <div className="flex flex-col items-center w-full">
            {(() => {
              // Group items into rows of 3
              const rows = [];
              for (let idx = 0; idx < whyChooseUs.length; idx += 3) {
                rows.push(whyChooseUs.slice(idx, idx + 3));
              }

              return rows.map((row, rowIndex) => {
                const isLastRow = rowIndex === rows.length - 1;
                let justifyContent = 'space-between'; // Default for full rows

                if (row.length === 1) {
                  justifyContent = 'center'; // Center single item
                } else if (row.length === 2) {
                  justifyContent = 'center'; // Space two items like 1st and 3rd in 3-item row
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
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: (rowIndex * 3 + colIndex) * 0.08 }}
                          whileHover={{ y: -8, transition: { duration: 0.25 } }}
                          className="card-premium w-full h-full"
                        >
                          <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-5 ${item.bgColor || 'bg-gray-100'} shadow-lg`}>
                            {typeof item.icon === 'string' ? (
                              <span className="text-4xl drop-shadow-sm">{item.icon}</span>
                            ) : (
                              <item.icon size={36} strokeWidth={2.5} className={`${item.iconColor || 'text-gray-600'} drop-shadow-sm`} />
                            )}
                          </div>
                          <h3 className="text-xl font-bold mb-3 text-black">{item.title}</h3>
                          <p className="text-black/80 flex-grow" style={{ color: '#262626' }}>{item.description}</p>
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

      {/* Testimonials Section */}
      <Testimonials />

      {/* Final CTA */}
      <CTA />
    </div>
  );
};

export default Home;
