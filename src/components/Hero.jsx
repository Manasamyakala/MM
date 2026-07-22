import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

import NetworkAnimation from "./NetworkAnimation";

import "./styles/hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <motion.div
            className="hero-badge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="dot"></span>
            Open To Work
          </motion.div>

          <p className="hero-intro">
            Hello, I'm
          </p>

          <h1 className="hero-title">
            Manasa
            <span> Myakala</span>
          </h1>

          <div className="hero-role">

            <TypeAnimation
              sequence={[
                "I build an automated solutions.",
                1800,
                "Interested in decentralized systems."
                
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
              speed={45}
            />

          </div>

          <p className="hero-description">

            I build scalable full-stack applications,
            blockchain platforms, and AI-powered solutions
            that solve real-world problems using modern
            technologies.

          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              View Projects
              <ArrowRight size={20} />
            </button>

            <button className="secondary-btn">
              <Download size={20} />
              Resume
            </button>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <NetworkAnimation />
        </motion.div>

      </div>

    </section>
  );
}