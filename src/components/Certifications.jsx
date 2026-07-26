import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const courses = [
    { title: "Automation and Modern Testing Tools", provider: "Board Infinity" },
    { title: "Foundations of Software Testing and Validation", provider: "University of Leeds" },
    { title: "AI Course in Software Testing and Documentation", provider: "Simplilearn" },
    { title: "Build AI Agents with n8n", provider: "Edureka!" },
    { title: "Introduction to Networking", provider: "NVIDIA" },
    { title: "AI for App Building & Data Analysis", provider: "Google" }
  ];

  return (
    <section className="certifications section" id="certifications">
      <div className="container">
        <h2 className="section-title">Certifications & Courses</h2>
        
        <div className="certs-container">
          <div className="cert-highlights glass">
            <h3>Key Achievements</h3>
            <div className="achievement">
              <h4>Annual International Research Symposium 2024</h4>
              <p>Team presentation for the collaborative MediMate project. Received a certificate for participation and contribution.</p>
            </div>
            <div className="achievement">
              <h4>ICBT Exito Participation 2024</h4>
              <p>Showcased the MediMate project demonstrating its features. Recognized for contribution and collaboration in presenting the platform.</p>
            </div>
          </div>

          <div className="courses-grid">
            {courses.map((course, index) => (
              <div className="course-card glass" key={index}>
                <div className="course-icon">🎓</div>
                <div className="course-info">
                  <h4>{course.title}</h4>
                  <p>{course.provider}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
