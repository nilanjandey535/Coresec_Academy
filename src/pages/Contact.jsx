import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SuccessPopup from '../components/modals/SuccessPopup';

const Contact = () => {
  const navigate = useNavigate();
  // Background image for Contact page
  const backgroundImage = 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      program: formData.program,
      message: formData.message,
      type: "Contact Form"
    };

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
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/');
  };

  const faqs = [
    {
      question: 'Do you provide certification?',
      answer:
        'Yes, all programs include a completion certificate upon evaluation.',
    },
    {
      question: 'Is placement guaranteed?',
      answer:
        'We provide structured career support and interview preparation, but hiring depends on performance.',
    },
    {
      question: 'Are programs suitable for working professionals?',
      answer: 'Yes, flexible schedules are available.',
    },
    {
      question: 'What is the refund policy?',
      answer:
        'We offer a 7-day money-back guarantee if you are not satisfied with the program.',
    },
    {
      question: 'Do you provide job placement assistance?',
      answer:
        'Yes, we provide resume building, LinkedIn optimization, mock interviews, and portfolio review.',
    },
  ];

  const programs = [
    'Full Stack Engineering',
    'AI with Python',
    'Machine Learning',
    'Cyber Security',
    'Frontend Development',
    'Backend Development',
    'Python for Beginners',
    'Other',
  ];

  return (
    <div className="pt-20 min-h-screen relative overflow-hidden">
      {/* Background Image - Enhanced */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src={backgroundImage}
         alt="Contact Background"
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
      
      {/* Content */}
      <div className="relative z-10">
      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <motion.div
          initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
         className="text-center mb-12"
          >
            <motion.h1 
          className="text-4xl md:text-5xl font-bold mb-4 text-black"
            initial={{ scale: 0.95 }}
             animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              Get in <span className="text-gradient">Touch</span>
            </motion.h1>
            <motion.div 
          className="w-20 h-1.5 rounded-full mx-auto mb-6" 
             style={{ backgroundColor: '#DC2626' }}
           initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
            />
            <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: '#404040' }}>
              Have questions? We&apos;re here to help. Reach out to us and we&apos;ll get
              back to you as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="section-padding bg-white/80 backdrop-blur-sm">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-14">
            {/* Contact Form */}
            <motion.div
            initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
           >
              <motion.h2 
          className="text-2xl font-bold mb-8 text-black"
            initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
               transition={{ duration: 0.5 }}
             >
               Request Information
             </motion.h2>
             <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                   htmlFor="name"
                   className="block text-sm font-semibold text-black mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                   id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                   required
                   className="w-full px-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626] transition-all duration-300 hover:border-gray-400 shadow-sm hover:shadow-md"
                    style={{ borderColor: "#e5e5e5" }}
                  />
                </div>
                <div>
                  <label
                   htmlFor="email"
                   className="block text-sm font-semibold text-black mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                   id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                   required
                   className="w-full px-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626] transition-all duration-300 hover:border-gray-400 shadow-sm hover:shadow-md"
                    style={{ borderColor: "#e5e5e5" }}
                  />
                </div>
                <div>
                  <label
                   htmlFor="phone"
                   className="block text-sm font-semibold text-black mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                   id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                   required
                   className="w-full px-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626] transition-all duration-300 hover:border-gray-400 shadow-sm hover:shadow-md"
                    style={{ borderColor: "#e5e5e5" }}
                  />
                </div>
                <div>
                  <label
                   htmlFor="program"
                   className="block text-sm font-semibold text-black mb-2"
                  >
                    Interested Program
                  </label>
                  <select
                   id="program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                   required
                   className="w-full px-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626] transition-all duration-300 hover:border-gray-400 shadow-sm hover:shadow-md"
                    style={{ borderColor: "#e5e5e5" }}
                  >
                    <option value="">Select a program</option>
                    {programs.map((program) => (
                      <option key={program} value={program}>
                        {program}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                   htmlFor="message"
                   className="block text-sm font-semibold text-black mb-2"
                  >
                    Message
                  </label>
                  <textarea
                   id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                   required
                   className="w-full px-4 py-3.5 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#DC2626] focus:border-[#DC2626] transition-all duration-300 hover:border-gray-400 shadow-sm hover:shadow-md resize-none"
                    style={{ borderColor: "#e5e5e5" }}
                  ></textarea>
                </div>
                <motion.button 
               type="submit" 
                className="btn-primary w-full"
                  whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                 >
                  {isSubmitted ? 'Request Sent!' : 'Request Information'}
                </motion.button>
              </form>
            </motion.div>

            {/* Direct Contact Details */}
            <motion.div
            initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
           >
              <motion.h2 
         className="text-2xl font-bold mb-8 text-black"
           initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
               transition={{ duration: 0.5 }}
             >
               Direct Contact
             </motion.h2>
             <div className="space-y-6">
                {[
                 { icon: '📞', title: 'Phone', content: '+91 84368 98284', href: 'tel:+918436898284', color: 'rgba(220,38,38,0.12)' },
                 { 
                   icon: (
                      <svg className="w-7 h-7" fill="#25D366" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                   ), 
                   title: 'WhatsApp', 
                   content: 'Chat on WhatsApp', 
                   href: 'https://wa.me/918436898284', 
                   target: '_blank', 
                   color: 'rgba(37, 211, 102, 0.12)' 
                 },
                 { icon: '✉️', title: 'Email', content: 'info@yourcompany.com', href: 'mailto:info@yourcompany.com', color: 'rgba(220,38,38,0.12)' },
                 { icon: '📍', title: 'Office Address', content: 'Sector 5, Salt Lake\nKolkata, India', color: 'rgba(220,38,38,0.12)' }
               ].map((item, idx) => (
                <motion.div
                  key={idx}
                 initial={{ x: 30, opacity: 0 }}
                   whileInView={{ x: 0, opacity: 1 }}
                   viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-premium group hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow duration-300"
                     style={{ backgroundColor: item.color }}
                     whileHover={{ scale: 1.1 }}
                     transition={{ type: "spring", stiffness: 400 }}
                    >
                      {typeof item.icon === 'string' ? (
                        <span className="text-2xl">{item.icon}</span>
                      ) : (
                        item.icon
                      )}
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2 text-black group-hover:text-red-600 transition-colors duration-300">{item.title}</h3>
                      {item.href ? (
                        <a 
                         href={item.href} 
                         target={item.target || '_self'}
                        rel={item.target ? 'noopener noreferrer' : undefined}
                       className="hover:underline font-semibold text-red-600 transition-all duration-300"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="font-medium leading-relaxed" style={{ color: "#262626" }}>{item.content}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-br from-white via-red-50/30 to-gray-100 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h2 
        className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
             viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Frequently Asked Questions
            </motion.h2>
            <motion.div 
         className="w-20 h-1.5 rounded-full mx-auto mb-6" 
             style={{ backgroundColor: '#DC2626' }}
          initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
             viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
               key={index}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
               whileHover={{ scale: 1.01, y: -2 }}
             className="card-premium group cursor-pointer"
              >
                <motion.h3 
             className="font-bold text-lg mb-3 group-hover:text-red-600 transition-all duration-300 flex items-start gap-2"
                whileHover={{ x: 4 }}
               >
                  <span className="text-red-600 flex-shrink-0">Q:</span>
                  <span>{faq.question}</span>
                </motion.h3>
                <motion.p 
             className="font-medium pl-6 leading-relaxed"
               style={{ color: "#262626" }}
              initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
               >
                  <span className="text-red-600 font-semibold mr-2">A:</span>
                  {faq.answer}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* Success Popup */}
      <SuccessPopup 
        isOpen={showSuccess} 
        onClose={handleSuccessClose} 
        message="Your information request has been submitted successfully!"
      />
    </div>
  );
};

export default Contact;
