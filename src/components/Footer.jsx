import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand-side">
          <span className="brand-name-footer">Go Business</span>
        </div>
        <nav className="footer-links-center" aria-label="Footer">
          <a href="#about" className="footer-link-item">About</a>
          <a href="#contact" className="footer-link-item">Contact</a>
          <a href="#privacy" className="footer-link-item">Privacy</a>
          <a href="#terms" className="footer-link-item">Terms</a>
        </nav>
        <div className="footer-copyright-side">
          <span className="copyright-text">© 2024 Go Business, Inc.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
