import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "AI-Powered Attendance Tracker",
    image: "/images/attendance.png",
    description:
      "An intelligent attendance system that uses YOLOv8 to analyze classroom videos and determine student attentiveness. The system generates confidence scores, automates attendance, and provides weekly analytics through an admin dashboard.",
    technologies: [
      "React.js",
      "YOLOv8",
      "MongoDB",
      "Python",
    ],
    github: "https://github.com/manasamyakala/attendancetracker",
  },
  {
    id: 2,
    title: "AI-Driven Pet Recognition System",
    image: "/images/pett.png",
    description:
      "A Flutter application that helps reunite lost pets using CLIP image embeddings and cosine similarity. Includes Firebase Authentication, Cloudinary image storage, FastAPI backend, and MongoDB Atlas.",
    technologies: [
      "Flutter",
      "FastAPI",
      "Firebase",
      "MongoDB",
      "CLIP",
      "Cloudinary",
    ],
    github: "https://github.com/Manasamyakala/Pet_Trackk.git",
  },
  {
    id: 3,
    title: "Blockchain Crowdfunding Platform",
    image: "/images/crowd.jpg",
    description:
      "A decentralized crowdfunding platform built with Ethereum smart contracts. Users can create campaigns, contribute securely using MetaMask, and transparently track every blockchain transaction.",
    technologies: [
      "React.js",
      "Solidity",
      "Ethereum",
      "MetaMask",
    ],
    github: "https://github.com/Manasamyakala/CrowdFunding.git",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <p className="section-subtitle">
           
          </p>

          <h2 className="section-subtitle">
            <span className="gradient-text">Projects</span>
          </h2>

          <div className="section-divider"></div>

          <p className="section-description">
            Here are some of the projects I've built using AI,
            Full Stack Development, and Blockchain technologies.
          </p>
        </motion.div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="project-card"
            >

              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <div className="project-content">

                <h3 className="project-title">
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tech-stack">

                  {project.technologies.map((tech, i) => (

                    <span
                      key={i}
                      className="tech-badge"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary github-btn"
                  >
                    <FaGithub />
                    View on GitHub
                  </a>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;