import React from "react";
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

function CTA() {
  return (
    <section className="bg-linear-to-r from-[#E50914] to-black text-white py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl text-white mb-6">Ready to Take the Next Step in Your Career?</h2>
        <p className="text-xl mb-8 text-gray-200">
          Start building industry-ready skills with structured training and guided mentorship. Take the first step toward a confident professional future.
        </p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link
            to="/contact"
            className="px-6 py-3 rounded-full bg-white text-red-600 font-semibold hover:bg-gray-100 transition-all duration-300 shadow-md"
          >
            Explore Programs
          </Link>

          {/* Join Course */}
          <Link
            to="/courses"
            className="px-6 py-3 rounded-full border border-white text-white font-semibold hover:bg-white hover:text-red-600 transition-all duration-300"
          >
            Book a Career Counseling Session
          </Link>

        </motion.div>
      </div>
    </section>
  );
}

export default CTA;
