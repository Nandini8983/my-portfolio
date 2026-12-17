
import React from "react";
import "./App.css";

function App() {
  const skills = [
    "Python", "Java", "C", "MySQL",
    "Nmap", "Wireshark", "Iptables",
    "Metasploit", "SQLMap", "Snort",
    "Zenmap", "Parrot OS", "TCP/IP",
    "DNS", "HTTP/HTTPS", "Firewall Concepts"
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>NANDINI<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="hero">
        <div className="hero-text">
          <p className="small-title">WELCOME TO MY PORTFOLIO</p>

          <h1>Hello, I'm <span>Nandini Chintada</span></h1>

          <h2>Computer Science Engineer</h2>

          <p className="intro">
            A practical learner with an interest in
            Software Development and Cybersecurity.
            Passionate about learning new technologies
            and solving real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-btn">
              Contact Me
            </a>

            <a href="/Resume.pdf" download className="secondary-btn">
              Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src="/profile.jpg" alt="Nandini Chintada" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>

        <div className="about-box">
          <p>
            I am a Computer Science and Engineering graduate
            from GMR Institute of Technology with 8.0 CGPA.
            I have knowledge of Python, Java, C, MySQL and
            Cybersecurity fundamentals. I am a quick learner,
            self-motivated and interested in professional growth.
          </p>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section light-section">
        <p className="section-label">MY ACADEMIC BACKGROUND</p>
        <h2>Education</h2>

        <div className="card-grid">
          <div className="info-card">
            <span className="card-number">01</span>
            <h3>B.Tech</h3>
            <p>Computer Science & Engineering</p>
            <p>GMR Institute of Technology</p>
            <strong>2022 – 2026 | 8.0 CGPA</strong>
          </div>

          <div className="info-card">
            <span className="card-number">02</span>
            <h3>Intermediate</h3>
            <p>BIEAP, Srikakulam</p>
            <p>Intermediate (10+2)</p>
            <strong>2020 – 2022 | 70%</strong>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <p className="section-label">WHAT I KNOW</p>
        <h2>Technical Skills</h2>

        <div className="skill-list">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section light-section">
        <p className="section-label">MY WORK</p>
        <h2>Projects</h2>

        <div className="card-grid">

          <div className="info-card project-card">
            <span className="card-number">01</span>
            <h3>Securing Digital Systems</h3>
            <p>
              Pre-Login and Post-Login Security Landscape
              for User Protection.
            </p>
            <p>
              A security-focused web application providing
              secure login, brute-force protection, monitoring
              and logging of suspicious activities.
            </p>
          </div>

          <div className="info-card project-card">
            <span className="card-number">02</span>
            <h3>AI Based Phishing URL Detection</h3>
            <p>
              Using Natural Language Processing for SOC Monitoring.
            </p>
            <p>
              Uses an AI-based approach with NLP to identify
              potentially phishing URLs and flag suspicious URLs.
            </p>
          </div>

        </div>
      </section>

      {/* INTERNSHIPS */}
      <section id="internships" className="section">
        <p className="section-label">MY EXPERIENCE</p>
        <h2>Internships</h2>

        <div className="card-grid">

          <div className="info-card">
            <span className="card-number">01</span>
            <h3>Java Development Internship</h3>
            <p>
              Worked with Core Java concepts including OOP,
              Exception Handling, File Handling and Collections.
            </p>
          </div>

          <div className="info-card">
            <span className="card-number">02</span>
            <h3>AWS Cloud Computing Internship</h3>
            <p>
              Internship experience in AWS Cloud Computing.
            </p>
            <p>
              Related certification: AWS Academy Cloud Foundations.
            </p>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section light-section">
        <p className="section-label">MY ACHIEVEMENTS</p>
        <h2>Certifications</h2>

        <div className="about-box">
          <ul className="certificate-list">
            <li>Certified Ethical Hacker (CEH) – In Progress</li>
            <li>Cybersecurity Fundamentals Specialization – IBM</li>
            <li>Introduction to Cybersecurity – Infosec</li>
            <li>AWS Academy Cloud Foundations – AWS Academy</li>
            <li>Introduction to Software Engineering – IBM</li>
          </ul>
        </div>
      </section>

      {/* PROFESSIONAL SKILLS */}
      <section className="section">
        <p className="section-label">PERSONAL STRENGTHS</p>
        <h2>Professional Skills</h2>

        <div className="skill-list">
          <span>Quick Learner</span>
          <span>Time Management</span>
          <span>Emotional Intelligence</span>
          <span>Self-Motivation</span>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <p className="section-label">GET IN TOUCH</p>
        <h2>Let's Connect</h2>

        <p>Email: chn750668@gmail.com</p>
        <p>Phone: +91 6302445002</p>

        <p>
          GitHub:{" "}
          <a href="https://github.com/Nandini8983"
             target="_blank" rel="noreferrer">
            Nandini8983
          </a>
        </p>

        <a href="mailto:chn750668@gmail.com" className="primary-btn">
          Send Email
        </a>
      </section>

      <footer>
        <p>© 2026 Nandini Chintada | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;
