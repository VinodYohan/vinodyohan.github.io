import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Core QA & Testing",
      skills: ["Manual Testing", "QA Fundamentals", "Test Case Design", "Regression Testing", "Web App Testing", "UI Testing", "API Testing"]
    },
    {
      title: "Tools & Automation",
      skills: ["Playwright", "Postman", "Jira", "TestRail", "JMeter", "Git", "Figma"]
    },
    {
      title: "Languages & Web",
      skills: ["TypeScript", "JavaScript", "PHP", "HTML", "CSS"]
    },
    {
      title: "Data & Soft Skills",
      skills: ["Data Visualization", "Data Collection & Cleaning", "Analytical Thinking", "Attention to Detail", "Team Collaboration"]
    }
  ];

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-category glass" key={index}>
              <h3>{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span className="skill-tag" key={idx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
