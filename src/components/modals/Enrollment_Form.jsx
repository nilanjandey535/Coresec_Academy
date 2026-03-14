import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SuccessPopup from './SuccessPopup';

const Enrollment_Form = ({ courses, isEnrollModalOpen, setIsEnrollModalOpen }) => {
  const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      experience: '',
      message: '',
      course: courses?.hero?.title || ''
    });
  const [showSuccess, setShowSuccess] = useState(false);
  
    // Hide header when modal is open
    useEffect(() => {
      const header= document.querySelector('header');
      if (header) {
        if (isEnrollModalOpen) {
          header.style.display = 'none';
        } else {
          header.style.display = 'block';
        }
      }
    }, [isEnrollModalOpen]);

    // Handle form input changes
    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };

    //Handle new submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        experience: formData.experience,
        message: formData.message,
        course: courses?.hero?.title || ''
        };

        try {
          //Replace "Enrollment_Sheet_URL" with your actual Google Apps Script URL of Enrollment Course
          await fetch("Enrollment_Sheet_URL", {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        setShowSuccess(true);

        } catch (error) {
        console.error("Error:", error);
        }
    };

    const closeModal = () => {
        setIsEnrollModalOpen(false);
    };

    const handleSuccessClose = () => {
        setShowSuccess(false);
        closeModal();
    };

    return (
      <AnimatePresence>
        {/* Enrollment Form Modal */}
        {isEnrollModalOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative overflow-hidden"
          >
            {/* Animated background pattern */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-40 h-40 bg-red-600 rounded-full blur-3xl"
              />
            </div>
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#C1121F] via-[#DC2626] to-[#8B0000] p-6 rounded-t-2xl relative overflow-hidden">
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer"></div>
              
              <div className="flex justify-between items-center relative z-10">
                <motion.h2 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold text-white"
                >
                  Enroll in {courses?.hero?.title}
                </motion.h2>
                <motion.button 
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeModal}
                  className="text-white hover:text-gray-200 text-2xl font-bold transition-colors z-10"
                >
                  ×
                </motion.button>
              </div>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/90 mt-2 relative z-10"
              >
                Fill in your details and our team will contact you shortly
              </motion.p>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 bg-gradient-to-br from-white via-red-50/20 to-white">
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">👤</span>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                     required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                      placeholder="Enter your full name"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">📧</span>
                      Email Address*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                     required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                      placeholder="Enter your email"
                    />
                  </motion.div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">📱</span>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                     required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                      placeholder="Enter your phone number"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">⚡</span>
                      Experience Level
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                    >
                      <option value="">Select your experience</option>
                      <option value="Beginner">Beginner (0-1 years)</option>
                      <option value="Intermediate">Intermediate (1-3 years)</option>
                      <option value="Advanced">Advanced (3+ years)</option>
                      <option value="Professional">Professional</option>
                    </select>
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                    <span className="text-red-600">💬</span>
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200 resize-none"
                    placeholder="Any specific questions or requirements..."
                  />
                </motion.div>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="bg-gradient-to-r from-red-50 to-white p-4 rounded-xl border-2 border-red-100"
                >
                  <div className="flex items-start gap-3">
                    <motion.div 
                      className="text-2xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      📋
                    </motion.div>
                      <h3 className="font-bold text-lg text-red-700">Course Details</h3>
                      <p className="text-sm text-[#4A4A4A] font-medium">{courses?.hero?.title}</p>
                      <p className="text-sm text-[#4A4A4A]">Duration: {courses?.snapshot?.duration} • Level: {courses?.snapshot?.level}</p>
                    </div>
                </motion.div>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(220, 38, 38, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-6 rounded-xl font-bold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-xl flex items-center justify-center gap-2 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Submit
                    </span>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={closeModal}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-gray-200 to-gray-300 text-[#111111] py-4 px-6 rounded-xl font-bold hover:from-gray-300 hover:to-gray-400 transition-all duration-300 shadow-md"
                  >
                    Cancel
                  </motion.button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Success Popup */}
      <SuccessPopup 
        isOpen={showSuccess} 
        onClose={handleSuccessClose} 
        message={`Your enrollment for ${courses?.hero?.title || 'the course'} has been submitted successfully!`}
      />
    </AnimatePresence>
  );
}

export default Enrollment_Form;
