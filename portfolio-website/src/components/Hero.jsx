import './Hero.css';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Rishabh Sharma
          </h1>
          <p className="hero-subtitle">Full Stack Developer</p>
          <div className="hero-underline"></div>
          
          <div className="hero-description">
            <p>Passionate full-stack developer crafting scalable and intuitive digital experiences with modern technologies.</p>
            <p>Specializing in MERN stack (MongoDB, Express, React, Node.js) and Java Spring Boot ecosystem to build robust enterprise applications.</p>
            <p>Experienced in microservices architecture, RESTful APIs, and cloud deployment with a focus on clean code and best practices.</p>
          </div>
          
          <div className="hero-buttons">
            <button className="btn btn-primary-custom" onClick={scrollToContact}>
              Contact Me
            </button>
            <button className="btn btn-outline-custom">
              Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
