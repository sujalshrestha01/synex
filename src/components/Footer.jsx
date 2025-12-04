import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section - Description and Social */}
        <div className="footer-top">
          <p className="footer-description">
            Bid farewell to outdated software and embrace seamless solutions. From concept to innovation
            we transform your ideas into successful products!
          </p>

          {/* Social Icons */}
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="Behance">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6.5 4.5h4.5c2.5 0 4.5 1.5 4.5 3.5s-2 3.5-4.5 3.5H6.5V4.5zm0 7h5c2.5 0 4.5 1.5 4.5 3.5s-2 3.5-4.5 3.5h-5v-7z" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M15 6h4M15 8h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="LinkedIn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM6 9H2v12h4V9zM4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="18" cy="6" r="1" fill="currentColor"/>
              </svg>
            </a>
            <a href="#" className="social-icon" aria-label="Dribbble">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M2 12c4-4 8-4 12 0s8 4 12 0M12 2c-2 4-2 8 0 12s2 8 0 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* Newsletter */}
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
            />
            <button 
              type="submit" 
              className="subscribe-btn"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Subscribe
              <svg 
                className={`subscribe-arrow ${isHovered ? 'hovered' : ''}`}
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none"
              >
                <path 
                  d="M4 10h12m0 0l-4-4m4 4l-4 4" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          {/* Important Links */}
          <div className="footer-column">
            <h3 className="footer-title">Important Links</h3>
            <ul className="footer-list">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Services</a></li>
              <li><a href="#">Our Projects</a></li>
              <li><a href="#">Blogs</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="footer-column">
            <h3 className="footer-title">Our Services</h3>
            <ul className="footer-list">
              <li><a href="#">Web Design & Development</a></li>
              <li><a href="#">App Design & Development</a></li>
              <li><a href="#">SaaS Development</a></li>
              <li><a href="#">eCommerce Development</a></li>
              <li><a href="#">AI Automation</a></li>
              <li><a href="#">Agentic AI</a></li>
            </ul>
          </div>

          {/* Specialized Industry */}
          <div className="footer-column">
            <h3 className="footer-title">Specialized industry</h3>
            <ul className="footer-list">
              <li><a href="#">Fintech Industry</a></li>
              <li><a href="#">E-Commerce Industry</a></li>
              <li><a href="#">Healthcare & Fitness Industry</a></li>
              <li><a href="#">Edtech Industry</a></li>
              <li><a href="#">Travel & Hospitality</a></li>
              <li>
                <a href="#" className="company-profile">
                  Company Profile
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 13l10-10m0 0H5m8 0v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h3 className="footer-title">Contact</h3>
            <ul className="footer-list contact-list">
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 14c3-3 5-5.5 5-8a5 5 0 00-10 0c0 2.5 2 5 5 8z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                Dhaka, Bangladesh
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 14c3-3 5-5.5 5-8a5 5 0 00-10 0c0 2.5 2 5 5 8z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                Edmonton, Canada
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 14c3-3 5-5.5 5-8a5 5 0 00-10 0c0 2.5 2 5 5 8z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                Dubai, UAE
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 8a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M8 14c3-3 5-5.5 5-8a5 5 0 00-10 0c0 2.5 2 5 5 8z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                Melbourne, Australia
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 3h12a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M15 4l-7 5-7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                +880 1613-408101
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 3h12a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M15 4l-7 5-7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                hello@synexdigital.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <a href="#" className="footer-link">Privacy & Policy</a>
          <p className="copyright">© 2025, Synex Digital, All rights reserved.</p>
          <a href="#" className="footer-link">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;