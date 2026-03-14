import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Careers = () => {
  const navigate = useNavigate();
  // Background image for Careers page
  const backgroundImage = '/dist/careers.png';
  
  const companyLogos = [
    { src: 'https://placehold.co/200x200/f5f5f5/333333.png?text=TCS', alt: 'TCS' },
    { src: 'https://placehold.co/200x200/f5f5f5/333333.png?text=Infosys', alt: 'Infosys' },
    { src: 'https://placehold.co/200x200/f5f5f5/333333.png?text=Wipro', alt: 'Wipro' },
    { src: 'https://placehold.co/200x200/f5f5f5/333333.png?text=Capgemini', alt: 'Capgemini' },
    { src: 'https://placehold.co/200x200/f5f5f5/333333.png?text=Accenture', alt: 'Accenture' },
  ];
  
  const testimonials = [
  {
    quote: "The career support and placement assistance helped me land my dream job within 2 months of completing the course.",
    name: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
   role: "Software Engineer at TCS"
  },
  {
    quote: "From zero coding knowledge to Full Stack Developer - the structured learning path and mentorship made all the difference.",
    name: "Arjun Mehta",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
   role: "Full Stack Developer at Infosys"
  },
  {
    quote: "The practical projects and real-world exposure gave me the confidence to crack interviews at top companies.",
    name: "Ananya Das",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
   role: "Data Scientist at Wipro"
  }
  ];
  
  const careerSupport = [
    {
      title: 'Resume Structuring',
      description:
        'Professional resume templates and expert guidance to highlight your technical skills effectively.',
      icon: '📄',
    },
    {
      title: 'LinkedIn Optimization',
      description:
        'Optimize your LinkedIn profile to attract recruiters and showcase your expertise.',
      icon: '💼',
    },
    {
      title: 'Mock Interviews',
      description:
        'Practice technical and behavioral interviews with industry professionals.',
      icon: '🎤',
    },
    {
      title: 'Technical Assessment Preparation',
      description:
        'Prepare for coding challenges, system design interviews, and technical assessments.',
      icon: '💻',
    },
    {
      title: 'Portfolio Review',
      description:
        'Get expert feedback on your projects and portfolio to make them stand out.',
      icon: '🎨',
    },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section- Background Image: /dist/careers.png */}
        <section
         className="relative flex items-center justify-center overflow-hidden"
          style={{
            minHeight: "500px",
           backgroundImage: `url("${backgroundImage}")`,
           backgroundSize: "cover",
           backgroundPosition: "center center",
           backgroundRepeat: "no-repeat"
          }}
        >
          {/* Overlay - Reduced opacity for better image visibility */}
          <div className="absolute inset-0 bg-black/20"></div>

          <div className="container-custom section-padding text-center relative z-10 px-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
             className="max-w-4xl mx-auto pt-16 md:pt-0"
            >
            </motion.div>
          </div>
        </section>

      {/* Hiring Partners */}
      {/* <div className="section-padding bg-white relative overflow-hidden"> */}
        {/* Decorative elements */}
        {/* <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-red-50 rounded-full opacity-30 blur-2xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-50 rounded-full opacity-30 blur-2xl"></div>
        </div> */}
        
        {/* <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          > */}
            {/* <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 text-black inline-block"
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Our <span className="text-gradient">Hiring Partners</span>
            </motion.h2> */}
            {/* <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-20 h-1.5 rounded-full mx-auto mb-6"
              style={{ backgroundColor: '#DC2626' }}
            />
            <p className="text-lg max-w-3xl mx-auto font-medium" style={{ color: "#262626" }}>
              We've partnered with 10+ companies to hire from our courses — and we're just getting started!
            </p>
          </motion.div> */}

          {/* <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {companyLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.08,
                  type: "spring",
                  stiffness: 300
                }}
                whileHover={{ 
                  scale: 1.1,
                  y: -8,
                  transition: { duration: 0.3 }
                }}
                className="card-premium group cursor-pointer hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-square flex items-center justify-center p-6">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="w-full h-full object-contain transition-all duration-300 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div> */}

      {/* Alumni Success Stories */}
      <section className="section-padding bg-gradient-to-br from-white via-red-50/30 to-gray-100 relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-red-100 rounded-full opacity-20 blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear", delay: 3 }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl"
          />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 text-black inline-block"
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Alumni <span className="text-gradient">Success</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-20 h-1.5 rounded-full mx-auto mb-6"
              style={{ backgroundColor: '#DC2626' }}
            />
            <p className="text-lg max-w-3xl mx-auto font-medium" style={{ color: "#262626" }}>
              Real stories from our graduates who transformed their careers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card-premium group hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-600/0 group-hover:from-red-500/5 group-hover:to-red-600/5 transition-all duration-500"></div>
                
                <div className="relative">
                  <div className="mb-4">
                    <div className="flex items-center gap-1 text-yellow-500 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + 0.3 + (i * 0.05) }}
                        >
                          ★
                        </motion.span>
                      ))}
                    </div>
                    <p className="font-medium leading-relaxed mb-4" style={{ color: "#262626" }}>
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t-2" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                    <motion.img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover shadow-md"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    />
                    <div>
                      <p className="font-bold text-black">{testimonial.name}</p>
                      <p className="text-sm" style={{ color: "#666666" }}>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Support */}
      <section className="section-padding bg-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-40 left-20 w-40 h-40 bg-red-50 rounded-full opacity-30 blur-2xl"></div>
          <div className="absolute bottom-40 right-20 w-40 h-40 bg-blue-50 rounded-full opacity-30 blur-2xl"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4 text-black inline-block"
              initial={{ scale: 0.95 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Comprehensive Career <span className="text-gradient">Support</span>
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-20 h-1.5 rounded-full mx-auto mb-6"
              style={{ backgroundColor: '#DC2626' }}
            />
            <p className="text-lg max-w-3xl mx-auto font-medium" style={{ color: "#262626" }}>
              End-to-end placement assistance with industry expert guidance
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8">
            {careerSupport.map((support, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 300
                }}
                whileHover={{ 
                  y: -8,
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] card-premium group hover:shadow-2xl transition-all duration-300 text-center"
              >
                <motion.div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
                  style={{ backgroundColor: support.color }}
                  whileHover={{ 
                    scale: 1.15,
                    rotate: 5
                  }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <span className="text-3xl">{support.icon}</span>
                </motion.div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-red-600 transition-colors duration-300" style={{ color: "#DC2626" }}>
                  {support.title}
                </h3>
                <p className="font-medium leading-relaxed" style={{ color: "#262626" }}>
                  {support.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-red-600 via-red-700 to-red-800 relative overflow-hidden">
        {/* Animated background patterns */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [360, 180, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Join hundreds of successful graduates who transformed their careers with industry-ready skills and expert guidance
            </p>
            <motion.button
              onClick={() => navigate('/courses')}
              className="text-lg px-10 py-4 rounded-xl font-bold shadow-2xl transition-all duration-300"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#DC2626'
              }}
              whileHover={{ 
                scale: 1.08,
                boxShadow: "0 12px 40px rgba(255, 255, 255, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Explore Courses
            </motion.button>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default Careers;
