import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import CourseCard from "../cards/CourseCard";

const courses = [
  {
    id: 1,
    title: "Python for Beginners",
    image: "python-beginner-logo",
    tags: ["8 Weeks", "Beginner"],
    description:
      "Start your programming journey with Python, one of the most versatile and beginner-friendly languages.",
  },
  {
    id: 2,
    title: "Frontend Web Development",
    image: "frontend-web-dev-logo",
    tags: ["12 Weeks", "Beginner"],
    description:
      "Specialize in creating beautiful, responsive user interfaces with modern frontend technologies.",
  },
  {
    id: 3,
    title: "Backend Web Development",
    image: "backend-web-dev-logo",
    tags: ["14 Weeks", "Intermediate"],
    description:
      "Build scalable REST APIs using Node.js, Express.js, and manage data with MongoDB.",
  },
];

function Courses() {
  const navigate = useNavigate();
  return (
    <section className="section-padding relative overflow-hidden border-t-2 border-black bg-white">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative z-10 text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title-spacing"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Popular Courses
          </h2>
          <div
            className="w-20 h-1.5 rounded-full mx-auto mt-4"
            style={{ backgroundColor: "#DC2626" }}
          />
          <p
            className="mt-6 text-lg font-medium px-2"
            style={{ color: "#262626" }}
          >
            Learn from industry experts with practical, career-focused training
            programs
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 cards-gap mt-4">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -10, transition: { duration: 0.25 } }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-14">
          <motion.button
            onClick={() => navigate("/courses")}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-4 text-white font-bold rounded-full transition-all duration-300"
            style={{
              backgroundColor: "#DC2626",
              boxShadow: "0 8px 28px rgba(220,38,38,0.4)",
            }}
          >
            View All Courses
          </motion.button>
        </div>
      </div>
    </section>
  );
}

export default Courses;
