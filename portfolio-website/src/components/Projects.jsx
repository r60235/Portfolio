import { projects } from '../data/projects';
import { FaEye, FaCode } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">Building solutions that solve real-world problems</p>
          <div className="section-underline"></div>
        </div>
        
        <div className="row g-4">
          {projects.map((project) => (
            <div key={project.id} className="col-12 col-md-6 col-lg-4">
              <div className="project-card">
                <div className="project-image-container">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1a1a1a/10b981?text=' + project.title;
                    }}
                  />
                  <div className="project-overlay">
                    <div className="project-links">
                      <a href={project.demoLink} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaEye /> Demo
                      </a>
                      <a href={project.codeLink} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaCode /> Code
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
