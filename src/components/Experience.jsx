import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="experience-card glass">
          <div className="exp-header">
            <div className="exp-title">
              <h3>Software Quality Assurance Engineer - Internship</h3>
              <h4>Sky Smart Technology (Pvt) Ltd</h4>
            </div>
            <div className="exp-meta">
              <span className="exp-date">07/2026 – Present</span>
              <span className="exp-location">Kegalla, Moronthota - On Site</span>
            </div>
          </div>
          <ul className="exp-responsibilities">
            <li>Assisted in manual and automated testing of web and mobile applications to ensure functionality, performance, and reliability.</li>
            <li>Collaborated with development teams to identify, document, and track defects using industry‑standard tools.</li>
            <li>Applied QA methodologies including test case design, regression testing, and exploratory testing.</li>
            <li>Gained exposure to DevOps practices such as CI/CD pipelines and automation frameworks.</li>
            <li>Contributed to improving overall software quality and user experience by supporting continuous improvement initiatives.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
