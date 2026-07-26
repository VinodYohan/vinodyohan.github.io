import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: "OpenCart E-Commerce Automation",
      stack: ["Playwright", "TypeScript", "GitHub Actions"],
      description: "Developed an end-to-end automation testing framework for an e-commerce platform covering 25+ test cases. Implemented Page Object Model (POM) and data-driven testing using JSON.",
      repo: "https://github.com/VinodYohan/opencart-automation"
    },
    {
      title: "SriLanka Railways Web Testing",
      stack: ["Jira", "Manual Testing"],
      description: "Conducted comprehensive manual testing executing 30+ test cases covering booking flow, validation, and UI consistency across multiple browsers.",
      repo: "https://github.com/VinodYohan/SriLanka-Railways-Web-Testing"
    },
    {
      title: "Cargills Online E-Commerce",
      stack: ["Postman", "API Testing", "Jira"],
      description: "Designed and executed 30+ manual test cases. Conducted API testing using Postman to validate HTTP status codes, JSON responses, and response times.",
      repo: "https://github.com/VinodYohan/cargillsonline-Manual-Testing-Project"
    },
    {
      title: "CornealScope Classification System",
      stack: ["Machine Learning", "PHP", "Web"],
      description: "Contributed to the development and testing workflows of an AI-powered corneal ulcer classification platform to validate image upload and diagnostic accuracy.",
      repo: "https://github.com/VinodYohan/cornealscope"
    },
    {
      title: "ParaBank Demo Banking App",
      stack: ["Playwright", "Automation", "Manual"],
      description: "Manual and Automation Testing project for ParaBank demo banking application. Includes test cases, execution reports, and automated functional test scripts.",
      repo: "https://github.com/VinodYohan/parabank-manual-automation-testing"
    },
    {
      title: "Outer Clove Restaurant",
      stack: ["HTML", "Web App"],
      description: "Developed a stylish and sophisticated web application for the prestigious Outer Clove Restaurant as part of a web application development module.",
      repo: "https://github.com/VinodYohan/Outer-clove"
    }
  ];

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div className="project-card glass" key={index}>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((tech, idx) => (
                    <span key={idx}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="repo-link">
                  View Repository ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
