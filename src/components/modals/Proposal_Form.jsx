import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SuccessPopup from './SuccessPopup';

const Proposal_Form = ({ courses, isProposalModalOpen, setIsProposalModalOpen }) => {
  const [proposalData, setProposalData] = useState({
    name: '',
    email: '',
    phone: '',
    selectedCourse: '',
    message: 'Request a training proposal',
  });
  const [showSuccess, setShowSuccess] = useState(false);

  // Hide header and footer when modal is open
  useEffect(() => {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    if (header) {
      header.style.display = isProposalModalOpen ? 'none' : 'block';
    }
    if (footer) {
      footer.style.display = isProposalModalOpen ? 'none' : 'block';
    }
  }, [isProposalModalOpen]);

  // Handle proposal form input changes
  const handleProposalInputChange = (e) => {
    const { name, value } = e.target;
    setProposalData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle proposal form submission
  const handleProposalSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: proposalData.name,
      email: proposalData.email,
      phone: proposalData.phone,
      course: proposalData.selectedCourse,
      message: proposalData.message,
      type: "Training Proposal"
    };

    try {
      // Replace "Specific_Training+Contact_Sheet_URL" with your actual Training+Contact Script URL for Specific Training Contact
      await fetch("Specific_Training+Contact_Sheet_URL", {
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
      alert("Failed to submit proposal. Please try again.");
    }
  };

  const openProposalModal = () => {
    setIsProposalModalOpen(true);
  };

  const closeProposalModal = () => {
    setIsProposalModalOpen(false);
    // Show header and footer when modal closes
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    if (header) {
      header.style.display = 'block';
    }
    if (footer) {
      footer.style.display = 'block';
    }
    setProposalData({
      name: '',
      email: '',
      phone: '',
      selectedCourse: '',
      message: 'Request a training proposal',
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    closeProposalModal();
  };

  return (
    <AnimatePresence>
      {/* Training Proposal Modal */}
      {isProposalModalOpen && (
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
                  Request a Training Proposal
                </motion.h2>
                <motion.button 
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={closeProposalModal}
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
                Fill in your details and we'll create a customized training proposal for your selected program
              </motion.p>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 bg-gradient-to-br from-white via-red-50/20 to-white">
              <form onSubmit={handleProposalSubmit} className="space-y-6 relative z-10">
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
                    value={proposalData.name}
                    onChange={handleProposalInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                    placeholder="Enter your full name"
                  />
                </motion.div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">📧</span>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={proposalData.email}
                      onChange={handleProposalInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                      placeholder="Enter your email"
                    />
                  </motion.div>
                  
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <span className="text-red-600">📱</span>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={proposalData.phone}
                      onChange={handleProposalInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200"
                      placeholder="Enter your phone number"
                    />
                  </motion.div>
                </div>
                
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                    <span className="text-red-600">🎓</span>
                    Select Course for Training *
                  </label>
                  <select
                    name="selectedCourse"
                    value={proposalData.selectedCourse}
                    onChange={handleProposalInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200 bg-white"
                  >
                    <option value="">Choose a program...</option>
                    {courses.map((course) => (
                      <option key={course.id} value={course.title}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </motion.div>
                
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                    <span className="text-red-600">💬</span>
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={proposalData.message}
                    onChange={handleProposalInputChange}
                    rows={5}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-red-600 focus:outline-none transition-all duration-300 hover:border-gray-400 hover:shadow-md focus:shadow-lg focus:ring-2 focus:ring-red-200 resize-none"
                    placeholder="Describe your training requirements..."
                  />
                </motion.div>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(220, 38, 38, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-4 px-6 rounded-xl font-bold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-xl flex items-center justify-center gap-2 relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Submit
                      {/* <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        📱
                      </motion.span> */}
                    </span>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={closeProposalModal}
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
        message="Your training proposal has been submitted successfully!"
      />
    </AnimatePresence>
  );
};

export default Proposal_Form;