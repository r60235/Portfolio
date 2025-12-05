import { contactInfo } from '../data/contact';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Connect</h2>
          <p className="section-subtitle">Let's collaborate on something amazing together</p>
          <div className="section-underline"></div>
        </div>
        
        <div className="row g-4">
          {contactInfo.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <div key={contact.id} className="col-12 col-md-6">
                <a 
                  href={contact.link} 
                  className="contact-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconComponent className="contact-icon" />
                  <div className="contact-info">
                    <h3 className="contact-platform">{contact.platform}</h3>
                    <p className="contact-text">{contact.text}</p>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
