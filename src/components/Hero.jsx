import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const toRotate = ["Software Engineering Graduate", "SQA Engineer", "QA Automation Engineer"];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => { clearInterval(ticker) };
  }, [text, isDeleting]);

  const tick = () => {
    let i = loopNum % toRotate.length;
    let fullText = toRotate[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prev => prev / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150);
    }
  };

  return (
    <section className="hero section" id="home">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="greeting">Hello, I'm</span>
          <h1 className="name">Vinod Yohan</h1>
          <h2 className="role">
            <span className="wrap">{text}</span><span className="cursor">|</span>
          </h2>
          <p className="bio">
            Specializing in Software Quality Assurance. Skilled in manual and automation testing, test case design, bug reporting, API/web testing, and tools like Playwright, Postman, and Jira.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary glass">Contact Me</a>
          </div>
        </div>
        <div className="hero-image glass animate-fade-in">
          <img src="/vinod2.png" alt="Vinod Yohan" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
