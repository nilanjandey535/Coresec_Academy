import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Check if current page should have transparent header (excluding contact)
  const isTransparentPage = ['/courses', '/about', '/careers'].includes(location.pathname);
  
  // Check if current page is About page
  const isAboutPage = location.pathname === '/about';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/courses', label: 'Courses' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparentPage
          ? isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
          : isScrolled
            ? 'bg-white shadow-lg shadow-gray-300/30 border-b border-gray-200'
            : 'bg-white'
      }`}
      style={{ 
        backgroundColor: isTransparentPage ? (isScrolled ? 'rgba(255,255,255,0.9)' : 'transparent') : '#ffffff' 
      }}
    >
      <nav className="container-custom px-4 py-0">
        <div className="flex items-center justify-between">
          {/* Logo - Increased size for better visibility */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.08 }}
              transition={{ type: 'spring', stiffness: 400 }}
          className={`w-28 h-28 md:w-36 md:h-36 flex items-center justify-center overflow-hidden ${
                location.pathname === '/careers' && !isScrolled
                  ? ''
                  : ''
              }`}
            >
              <img 
                src="/logo.png" 
            alt="CoreSec Logo" 
          className={`w-full h-full object-contain ${
               location.pathname === '/careers' && !isScrolled
                 ? 'filter drop-shadow-2xl brightness-125 contrast-125'
                 : 'filter drop-shadow-lg'
           }`}
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation - larger text */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={link.path}
                  className={`relative text-xl font-bold transition-colors duration-200 ${
                    isTransparentPage
                      ? isScrolled
                        ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black hover:text-[#DC2626]')
                        : (isAboutPage 
                            ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black hover:text-[#DC2626]') 
                            : (location.pathname === '/careers'
                                ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black hover:text-[#DC2626]')
                                : (location.pathname === link.path ? 'text-white' : 'text-white/90 hover:text-white')))
                      : location.pathname === link.path
                        ? 'text-[#DC2626]'
                        : 'text-black hover:text-[#DC2626]'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                      style={{ backgroundColor: '#DC2626' }}
                      initial={false}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons - larger size */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/contact"
              className="text-base px-6 py-3 rounded-full transition-all duration-300 btn-secondary"
            >
              Speak with Advisor
            </Link>
            <Link
              to="/courses"
              className="text-base px-6 py-3 rounded-full transition-all duration-300 btn-primary"
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button - larger */}
          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-3 transition-colors duration-200 ${
              isTransparentPage
                ? isScrolled
                  ? 'text-black'
                  : (isAboutPage || location.pathname === '/courses' ? 'text-black' : 'text-white')
                : 'text-black'
            }`}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.95 }}
          >
            <svg
              className="w-7 h-7 md:w-9 md:h-9"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-6 space-y-6 pb-6 border-t border-gray-200 pt-6 bg-white max-h-[calc(100vh-80px)] overflow-y-auto"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-3 text-xl font-medium ${
                      isTransparentPage
                        ? isScrolled
                          ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black')
                          : (isAboutPage || location.pathname === '/courses'
                              ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black') 
                              : (location.pathname === '/careers'
                                  ? (location.pathname === link.path ? 'text-[#DC2626]' : 'text-black')
                                  : (location.pathname === link.path ? 'text-white' : 'text-white/90')))
                        : location.pathname === link.path
                          ? 'text-[#DC2626]'
                          : 'text-black'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-6 space-y-3 border-t border-gray-200 sticky bottom-0 bg-white pb-6">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center block text-lg py-4 rounded-full transition-all duration-300 btn-secondary text-black font-semibold shadow-md"
                >
                  Speak with Advisor
                </Link>
                <Link
                  to="/courses"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full text-center block text-lg py-4 rounded-full transition-all duration-300 btn-primary bg-[#DC2626] text-white font-bold hover:bg-[#8B0000] shadow-lg"
                >
                  Apply Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;