import { motion } from 'framer-motion';

const Industries = () => {
  const industries = [
    {
      title: 'Technology & Software',
      description:
        'Prepare for roles in software development, cloud computing, and enterprise solutions.',
      programs: ['Full Stack Engineering', 'Backend Development'],
    },
    {
      title: 'Artificial Intelligence',
      description:
        'Build expertise in AI, machine learning, and data science for cutting-edge roles.',
      programs: ['AI with Python', 'Machine Learning'],
    },
    {
      title: 'Cybersecurity',
      description:
        'Protect organizations from threats with advanced security skills and certifications.',
      programs: ['Cyber Security Essential'],
    },
    {
      title: 'FinTech',
      description:
        'Combine technology and finance expertise for roles in financial technology companies.',
      programs: ['Full Stack Engineering', 'Backend Development'],
    },
    {
      title: 'E-commerce & Retail',
      description:
        'Develop scalable platforms and systems for online retail and marketplace businesses.',
      programs: ['Full Stack Engineering', 'Frontend Development'],
    },
    {
      title: 'Healthcare Technology',
      description:
        'Build solutions for healthcare systems, medical devices, and health data analytics.',
      programs: ['AI with Python', 'Machine Learning'],
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-brand-white via-brand-gray-50 to-brand-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Industries We <span className="text-gradient">Serve</span>
            </h1>
            <p className="text-lg text-brand-gray-700 max-w-3xl mx-auto">
              Our programs prepare professionals for diverse technology roles across
              multiple industries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-premium"
              >
                <h3 className="text-xl font-bold mb-3 text-primary-red">
                  {industry.title}
                </h3>
                <p className="text-brand-gray-700 mb-4">{industry.description}</p>
                <div className="pt-4 border-t border-brand-gray-200">
                  <p className="text-sm font-semibold text-brand-gray-600 mb-2">
                    Relevant Programs:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {industry.programs.map((program, pIndex) => (
                      <span
                        key={pIndex}
                        className="px-3 py-1 bg-primary-red/10 text-primary-red text-xs font-medium rounded-full"
                      >
                        {program}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-brand-gray-50">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Enter Your Target Industry?
            </h2>
            <p className="text-lg text-brand-gray-700 mb-8">
              Explore our programs designed for your industry
            </p>
            <a
              href="/programs"
              className="btn-primary inline-block"
            >
              View All Programs
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
