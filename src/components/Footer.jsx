import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content glass">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>I'm currently seeking a QA/SQA internship to apply my expertise and contribute to high-quality software delivery.</p>
            <a href="mailto:venuravinodyohan2003@gmail.com" className="email-link">venuravinodyohan2003@gmail.com</a>
            <p className="phone">📞 0760495704</p>
            <p className="location">📍 Kurunegala, Sri Lanka</p>
          </div>
          <div className="social-links">
            <a href="https://github.com/VinodYohan" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/vinod-yohan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Vinod Yohan. Designed with React & Vite.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
