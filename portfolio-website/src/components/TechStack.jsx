import { technologies } from '../data/technologies';
import './TechStack.css';

const TechStack = () => {
  return (
    <section id="tech-stack" className="tech-stack-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Tech Stack</h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
          <div className="section-underline"></div>
        </div>
        
        <div className="row g-4">
          {technologies.map((tech) => {
            const IconComponent = tech.icon;
            return (
              <div key={tech.id} className="col-6 col-md-4 col-lg-3">
                <div className="tech-item">
                  <IconComponent className="tech-icon" />
                  <span className="tech-name">{tech.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
