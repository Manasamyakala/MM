import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          {/* Left */}

          <div className="footer-about">

            <h2 className="footer-logo">
              Manasa<span className="gradient-text">.</span>
            </h2>

            <p className="footer-description">
              Computer Science Undergraduate passionate about Artificial
              Intelligence, Full Stack Development, Blockchain, and building
              scalable software solutions for real-world challenges.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="footer-heading">
              Quick Links
            </h3>

            <ul className="footer-links">

              <li><a href="#home">Home</a></li>

              <li><a href="#about">About</a></li>

              <li><a href="#experience">Experience</a></li>

              <li><a href="#skills">Skills</a></li>

              <li><a href="#projects">Projects</a></li>

              <li><a href="#contact">Contact</a></li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="footer-heading">
              Connect With Me
            </h3>

            <div className="footer-social">

              <a
                href="https://github.com/manasamyakala"
                target="_blank"
                rel="noreferrer"
                className="footer-icon"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/manasa-myakala-16123732b"
                target="_blank"
                rel="noreferrer"
                className="footer-icon"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:manasamyakala35@gmail.com"
                className="footer-icon"
              >
                <FaEnvelope />
              </a>

            </div>

            <div className="footer-contact">

              <p>📍 Hyderabad, Telangana</p>

              <p>📧 manasamyakala35@gmail.com</p>

  

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Manasa Myakala. All Rights Reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="scroll-top"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
};

export default Footer;