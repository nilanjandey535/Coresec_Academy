import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Anish Saha",
    role: "Student, Web Developer",
    comment:
      "This course helped me a lot as an intermediate web developer. The explanations were clear and practical. I feel it would be amazing if you could create a full 6–12 month beginner-to-advanced program. It would help freshers start from zero and build strong skills. Thank you for the guidance!",
    rating: 4,
  },
  {
    name: "Sobhan Halder",
    role: "Student, AI Course",
    comment:
      "The course was really good, especially the React and Node.js parts — I learned a lot. If possible, I would love to have sessions on Django and more No-SQL databases too, not just MongoDB. In college we mostly learn SQL, so understanding a variety of No-SQL technologies would help us a lot. Overall great experience!",
    rating: 5,
  },
  {
    name: "Nilanjan Dey",
    role: "Student",
    comment:
      "I really enjoyed the way the concepts were explained. Everything was taught step by step, which made even the difficult parts easier to understand. I gained a lot of confidence while practicing the tasks.",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="section-padding relative overflow-hidden bg-white">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center section-title-spacing"
        >
          <h2 className="text-4xl font-bold text-black mb-4">
            What Our <span style={{ color: "#DC2626" }}>Clients Say</span>
          </h2>
          <div className="w-20 h-1 rounded-full mx-auto mb-4" style={{ backgroundColor: "#DC2626" }} />
          <p className="max-w-2xl mx-auto text-black font-medium" style={{ color: "#262626" }}>
            Don&apos;t just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 cards-gap">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
              className="rounded-2xl p-6 flex flex-col justify-between border-2 transition-all duration-300"
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#ffffff",
                boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
              }}
            >
              <section>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="fill-[#DC2626]"
                      style={{ color: "#DC2626" }}
                      size={20}
                    />
                  ))}
                </div>
                <p className="text-black mb-6 italic leading-relaxed font-medium" style={{ color: "#171717" }}>
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
              </section>
              <div className="pt-4 border-t border-white/20">
                <div className="text-black font-bold">{testimonial.name}</div>
                <div className="text-sm font-semibold" style={{ color: "#DC2626" }}>{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;