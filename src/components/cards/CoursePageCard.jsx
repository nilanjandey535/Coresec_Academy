import { BarChart, CheckCircle, Clock, Star, Users } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import CyberSecurityLogo from "../logos/CyberSecurityLogo";
import AIWithPythonLogo from "../logos/AIWithPythonLogo";
import BackendWebDevelopmentLogo from "../logos/BackendWebDevelopmentLogo";
import FrontendWebDevelopmentLogo from "../logos/FrontendWebDevelopmentLogo";
import FullStackWebDevelopmentLogo from "../logos/FullStackWebDevelopmentLogo";
import TechCareerToolkitLogo from "../logos/TechCareerToolkitLogo";
import AdvancedComputerApplicationLogo from "../logos/AdvancedComputerApplicationLogo";
import FlutterDevelopmentLogo from "../logos/FlutterDevelopmentLogo";
import MachineLearningBeginnerLogo from "../logos/MachineLearningBeginnerLogo";
import MachineLearningAdvanceLogo from "../logos/MachineLearningAdvanceLogo";

function CoursePageCard({ course }) {
  // Check if thumbnail is the cybersecurity logo identifier
  const isCyberSecurityLogo = course.thumbnail === "cybersecurity-logo";
  // Check if thumbnail is the AI with Python logo identifier
  const isAIPythonLogo = course.thumbnail === "ai-python-advanced-logo";
  // Check if thumbnail is the Backend Web Development logo identifier
  const isBackendWebDevLogo = course.thumbnail === "backend-web-dev-logo";
  // Check if thumbnail is the Frontend Web Development logo identifier
  const isFrontendWebDevLogo = course.thumbnail === "frontend-web-dev-logo";
  // Check if thumbnail is the Full Stack Web Development logo identifier
  const isFullStackWebDevLogo = course.thumbnail === "full-stack-web-dev-logo";
  // Check if thumbnail is the Tech & Career Toolkit logo identifier
  const isTechCareerToolkitLogo = course.thumbnail === "tech-career-toolkit-logo";
  // Check if thumbnail is the Advanced Computer Application logo identifier
  const isAdvancedComputerAppLogo = course.thumbnail === "advanced-computer-app-logo";
  // Check if thumbnail is the Flutter Development logo identifier
  const isFlutterDevLogo = course.thumbnail === "flutter-dev-logo";
  // Check if thumbnail is the Machine Learning Beginner logo identifier
  const isMLBeginnerLogo = course.thumbnail === "ml-beginner-logo";
  // Check if thumbnail is the Machine Learning Advance logo identifier
  const isMLAdvanceLogo = course.thumbnail === "ml-advance-logo";
  
  // State for expanded modules
  const [isExpanded, setIsExpanded] = useState(false);
  const displayedModules = isExpanded ? course.modules: course.modules.slice(0, 3);
  
 return (
    <section
      className="bg-white rounded-2xl overflow-hidden transition-all duration-300 group border-2 hover:border-[#DC2626] hover:shadow-xl h-full flex flex-col"
      style={{
        borderColor: "#e5e5e5",
        boxShadow: "0 8px 28px rgba(0,0,0,0.06)",
      }}
    >
        
      {/* Course Header */}
      <section className="h-48 relative bg-black">
        {isCyberSecurityLogo ? (
          <CyberSecurityLogo size="w-full h-full" />
        ) : isAIPythonLogo ? (
          <AIWithPythonLogo size="w-full h-full" isBeginnerPython={false} />
        ) : isBackendWebDevLogo ? (
          <BackendWebDevelopmentLogo size="w-full h-full" />
        ) : isFrontendWebDevLogo ? (
          <FrontendWebDevelopmentLogo size="w-full h-full" />
        ) : isFullStackWebDevLogo ? (
          <FullStackWebDevelopmentLogo size="w-full h-full" />
        ) : isTechCareerToolkitLogo ? (
          <TechCareerToolkitLogo size="w-full h-full" />
        ) : isAdvancedComputerAppLogo ? (
          <AdvancedComputerApplicationLogo size="w-full h-full" />
        ) : isFlutterDevLogo ? (
          <FlutterDevelopmentLogo size="w-full h-full" />
        ) : isMLBeginnerLogo ? (
          <MachineLearningBeginnerLogo size="w-full h-full" />
        ) : isMLAdvanceLogo ? (
          <MachineLearningAdvanceLogo size="w-full h-full" />
        ) : (
          <img 
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full text-xs bg-white">
              {course.level}
            </span>
            <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-full">
              <Star className="text-yellow-400 fill-yellow-400" size={14} />
              <span className="text-white text-xs">{course.rating}</span>
            </div>
          </div>
        </div>
      </section>
      {/* Course Content */}
      <section className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl text-black mb-3 group-hover:text-[#DC2626] transition-colors">
          {course.title}
        </h3>
        <p className="text-black text-sm mb-4 flex-grow">{course.description}</p>
        <div className="grid grid-cols-3 gap-2 mb-4 text-xs text-black">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{course.students}</span>
          </div>
          <div className="flex items-center gap-1">
            <BarChart size={14} />
            <span>{course.level}</span>
          </div>
        </div>
        <div className="mb-4">
          <div className="text-sm text-black mb-2 font-semibold">What you'll learn:</div>
          <div className="space-y-2">
            <AnimatePresence>
              {displayedModules.map((module, moduleIndex) => (
                <motion.div
                  key={moduleIndex}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: moduleIndex * 0.05 }}
                className="flex items-start gap-2 text-sm text-black bg-gradient-to-r from-gray-50 to-transparent p-2 rounded-lg hover:from-red-50 transition-all duration-300"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CheckCircle
                    className="text-[#DC2626] shrink-0 mt-0.5"
                      size={14}
                    />
                  </motion.div>
                  <span className="font-medium">{module}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {course.modules.length > 3 && (
            <motion.button
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            className="text-xs font-semibold text-[#DC2626] mt-3 flex items-center gap-1 hover:text-[#B00710] transition-colors"
            >
              {isExpanded ? (
                <>
                  <span>Show Less</span>
                  <span className="text-lg">↑</span>
                </>
              ) : (
                <>
                  <span>+{course.modules.length - 3} more modules</span>
                  <span className="text-lg">↓</span>
                </>
              )}
            </motion.button>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="text-2xl text-[#E50914]">{course.price}</div>
          <Link 
            to={`/courses/${course.slug}`}
            className="px-4 py-2 bg-[#E50914] text-white rounded-full hover:bg-[#B00710] transition-colors text-sm cursor-pointer block text-center"
          >
            Enroll Now
          </Link>
        </div>
      </section>
    </section>
  );
}

export default CoursePageCard;
