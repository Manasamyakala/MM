import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
     { name: "Projects", link: "#projects" },
     {name:"Certifications", link:"#"},
    { name: "Skills", link: "#skills" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <header className="navbar">

      <div className="container navbar-container">

        <a href="#home" className="logo">
          <span className="gradient-text"></span>
        </a>

        <nav className="navbar-links">

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="nav-link"
            >
              {item.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="btn btn-primary navbar-btn"
          >
            <Download size={18} />
            Resume
          </a>

        </nav>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {menuOpen && (

        <div className="mobile-menu">

          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setMenuOpen(false)}
              className="mobile-link"
            >
              {item.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="btn btn-primary mobile-btn"
          >
            <Download size={18} />
            Download Resume
          </a>

        </div>

      )}

    </header>
  );
};

export default Navbar;