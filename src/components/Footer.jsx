import { Github, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#" className="logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 17" />
          </svg>
          <span className="logo-text">U😘😘awal</span>
        </a>

        <div className="social-links">
          <a href="https://github.com/ujjawalgupta-08" className="social-link neo-box"><Github size={20} /> GitHub</a>
          <a href="https://www.linkedin.com/in/ujjawalgupta08/" className="social-link neo-box"><Linkedin size={20} /> LinkedIn</a>
        </div>
      </div>
      <div className="copyright">
        <p>Copyright. Portfolio {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
};

export default Footer;
