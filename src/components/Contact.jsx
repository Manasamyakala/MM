import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >

          <p className="section-subtitle">
            Contact
          </p>

          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>

          <div className="section-divider"></div>

          <p className="section-description">
            Let's build something amazing together.
          </p>

        </motion.div>

        <div className="contact-grid">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3 className="contact-title">
              Contact Information
            </h3>

            <div className="contact-info">

              <div className="contact-card">

                <div className="contact-icon">
                  <Mail size={28}/>
                </div>

                <div>
                  <h4>Email</h4>
                  <p>manasamyakala35@gmail.com</p>
                </div>

              </div>

              <div className="contact-card">

                <div className="contact-icon">
                  <Phone size={28}/>
                </div>

                <div>
                  <h4>Phone</h4>
                  <p>+91 9008007001</p>
                </div>

              </div>

              <div className="contact-card">

                <div className="contact-icon">
                  <MapPin size={28}/>
                </div>

                <div>
                  <h4>Location</h4>
                  <p>Hyderabad, Telangana</p>
                </div>

              </div>

            </div>

            <div className="contact-social">

              <a
                href="https://github.com/Manasamyakala"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                <FaGithub/>
              </a>

              <a
                href="https://www.linkedin.com/in/manasa-myakala-16123732b"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
              >
                <FaLinkedin/>
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <form className="contact-form">

              <input
                type="text"
                placeholder="Your Name"
                className="form-input"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="form-input"
              />

              <input
                type="text"
                placeholder="Subject"
                className="form-input"
              />

              <textarea
                rows={6}
                placeholder="Your Message"
                className="form-textarea"
              />

              <button
                type="submit"
                className="btn btn-primary contact-btn"
              >
                <Send size={20}/>
                Send Message
              </button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Contact;