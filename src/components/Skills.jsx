import { motion } from "framer-motion";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaJava,
  FaNodeJs,
  FaGitAlt,
  FaDocker,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPython,
  SiOpencv,
  SiEthereum,
  SiSolidity,
} from "react-icons/si";

// import "./styles/Skills.css";

const categories = [
  {
    title: "Frontend",
    icons: [
      { icon: <FaReact />, name: "React" },
      { icon: <FaHtml5 />, name: "HTML5" },
      { icon: <FaCss3Alt />, name: "CSS3" },
      { icon: <FaJsSquare />, name: "JavaScript" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
    ],
  },

  {
    title: "Backend",
    icons: [
      { icon: <FaJava />, name: "Java" },
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express" },
      { icon: <SiMongodb />, name: "MongoDB" },
      { icon: <SiFirebase />, name: "Firebase" },
    ],
  },

  {
    title: "AI / ML",
    icons: [
      { icon: <SiPython />, name: "Python" },
      { icon: "🤖", name: "YOLOv8" },
      { icon: "🧠", name: "CLIP" },
      { icon: <SiOpencv />, name: "OpenCV" },
    ],
  },

  {
    title: "Blockchain",
    icons: [
      { icon: <SiEthereum />, name: "Ethereum" },
      { icon: <SiSolidity />, name: "Solidity" },
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaDocker />, name: "Docker" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">

      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        <p className="section-subtitle">
          My Expertise
        </p>

        <h2 className="section-title">
          <span>Technical Skills</span>
        </h2>

        <div className="section-divider"></div>
      </motion.div>

      <div className="skills-container">

        {categories.map((category, index) => (

          <motion.div
            key={index}
            className="category-card"
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: .7,
              delay: index * .15,
            }}
            viewport={{ once: true }}
          >

            <h3>{category.title}</h3>

            <div className="floating-icons">

              {category.icons.map((skill, i) => (

                <motion.div
                  key={i}
                  className="floating-icon"

                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, 8, -8, 0],
                  }}

                  transition={{
                    repeat: Infinity,
                    duration: 3 + i,
                    delay: i * .2,
                  }}

                  whileHover={{
                    scale: 1.2,
                    rotate: 0,
                  }}
                >

                  <div className="icon">

                    {skill.icon}

                  </div>

                  <span>

                    {skill.name}

                  </span>

                </motion.div>

              ))}

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}