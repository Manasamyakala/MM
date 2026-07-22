import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Award,
  BrainCircuit,
} from "lucide-react";

const timeline = [
  {
    icon: <GraduationCap size={28} />,
    year: "2024 - Present",
    title: "B.Tech in Computer Science & Engineering",
    company: "Keshav Memorial Institute of Technology",
    description:
      "Currently pursuing B.Tech in Computer Science Engineering.Strengthening knowledge in Data Structures, Full Stack Development, AI/ML, and Blockchain."
  },
  {
    icon: <Award size={28} />,
    year: "2021 - 2024",
    title: "Diploma in Computer Science Engineering",
    company: "Government Polytechnic for Women",
    description:
      "Built a strong foundation in programming, databases, networking, and software engineering."
  },
  
 
];

const Experience = () => {
  return (
    <section id="experience" className="experience-section">

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <p className="section-subtitle">
            Journey
          </p>

          {/* <h2 className="section-title">
            Education & <span className="gradient-text">Experience</span>
          </h2> */}

          <div className="section-divider"></div>
        </motion.div>

        <div className="timeline">

          {timeline.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="timeline-item"
            >

              <div className="timeline-icon">
                {item.icon}
              </div>

              <div className="timeline-card">

                <span className="timeline-year">
                  {item.year}
                </span>

                <h3 className="timeline-title">
                  {item.title}
                </h3>

                <h4 className="timeline-company">
                  {item.company}
                </h4>

                <p className="timeline-description">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Experience;