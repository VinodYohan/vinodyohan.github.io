import React from 'react';
import './About.css';

const About = () => {
  const education = [
    {
      degree: "BSc in Software Engineering",
      institution: "Cardiff Metropolitan University (UK)",
      location: "Sri Lanka",
      period: "2024 – 2026"
    },
    {
      degree: "Higher Diploma in Computing & Software Engineering",
      institution: "Cardiff Metropolitan University (UK)",
      location: "Sri Lanka",
      period: "2022 – 2024"
    },
    {
      degree: "G.C.E. Advanced Level & Ordinary Level",
      institution: "St. Anne’s College, Kurunegala",
      location: "Sri Lanka",
      period: "2008 – 2021"
    }
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content glass">
          <div className="about-text">
            <p>
              I am a Software Engineering Graduate (Second Class Honors) specializing in Software Quality Assurance. 
              My passion lies in ensuring software reliability and performance through meticulous testing strategies.
            </p>
            <p>
              With hands-on experience in both manual and automated testing, I strive to bridge the gap between development 
              and end-user satisfaction by identifying and tracking defects early in the software lifecycle.
            </p>
          </div>
          <div className="education-timeline">
            <h3>Education Timeline</h3>
            <div className="timeline">
              {education.map((item, index) => (
                <div className="timeline-item" key={index}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h4>{item.degree}</h4>
                    <p className="institution">{item.institution} | {item.location}</p>
                    <span className="period">{item.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
