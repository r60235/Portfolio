import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-copyright">
          © {currentYear} Adarsh Balika • All rights reserved
        </p>
        <p className="footer-credits">
          Built with <span className="heart">❤️</span> using Bootstrap and React
        </p>
      </div>
    </footer>
  );
};

export default Footer;
