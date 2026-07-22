import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <p className="section-subtitle">
            Get To Know Me
          </p>

          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>

          <div className="section-divider"></div>
        </motion.div>

        <div className="about-grid">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="about-image-wrapper"
          >
            <img
              src="/images/Manasa.jpeg"
              alt="Manasa"
              className="about-image"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="about-content"
          >
            {/* <h3 className="about-title">
              Hello, I'm <span className="gradient-text">Manasa 👋</span>
            </h3> */}

            <p className="about-text">
              I'm a Computer Science undergraduate passionate about building
              intelligent software by combining Artificial Intelligence,
              Full Stack Development, and Blockchain technologies.
            </p>

            <p className="about-text">
              I enjoy solving real-world challenges through technology and have
              developed projects including an AI-powered Attendance Tracker
              using YOLOv8, an AI-driven Pet Recognition System powered by CLIP,
              and a Blockchain-based Crowdfunding Platform using Ethereum Smart
              Contracts.
            </p>

            <p className="about-text">
              I'm continuously improving my skills in Data Structures &
              Algorithms, Backend Development, Cloud Technologies, and
              modern software engineering while exploring innovative solutions
              that create meaningful impact.
            </p>

            <p className="about-text">
              My goal is to become a software engineer who builds scalable,
              secure, and user-focused applications while continuously learning
              emerging technologies and contributing to impactful projects.
            </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;