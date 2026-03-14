import { motion } from "framer-motion";
import { Zap, Trophy, Brain, ChartSpline } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Brain size={40} />,
      title: "AI-Powered Automation",
      description:
        "CoreSec AI Business OS™ handles leads, customers, and operations 24×7 — automatically.",
    },
    {
      icon: <Zap size={40} />,
      title: "All-in-One Ecosystem",
      description:
        "Website, app, dashboard, AI agents & automation — fully integrated and customized for you.",
    },
    {
      icon: <ChartSpline size={40} />,
      title: "Continuous Optimization",
      description:
        "Monthly improvements, analytics, and updates ensure your business keeps growing.",
    },
    {
      icon: <Trophy size={40} />,
      title: "Business Results First",
      description:
        "Every solution is built to increase revenue, reduce workload, and streamline your processes.",
    },
  ];

  return (
    <section className="section-padding relative overflow-hidden" style={{ backgroundColor: "#0a0a0a" }}>
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(220,38,38,0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(220,38,38,0.06) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center section-title-spacing"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Why Choose <span style={{ color: "#DC2626" }}>CoreSec</span>
          </h2>
          <div className="w-20 h-1 rounded-full mx-auto mb-4" style={{ backgroundColor: "#DC2626" }} />
          <p className="max-w-2xl mx-auto text-white/90" style={{ color: "#e5e5e5" }}>
            We deliver AI-powered systems that automate operations, increase
            conversions, and scale your business — not just software.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 cards-gap">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className="text-center rounded-2xl p-6 border-2 transition-all duration-300"
              style={{
                backgroundColor: "#171717",
                borderColor: "#262626",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <motion.div
                whileHover={{ scale: 1.12 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5"
                style={{ backgroundColor: "rgba(220,38,38,0.2)", color: "#DC2626" }}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-white font-bold mb-3 text-lg">{item.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "#a3a3a3" }}>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
