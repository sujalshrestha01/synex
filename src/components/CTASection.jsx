import React, { useState, useEffect, useRef } from 'react';
import GradientBackground from './GradientBackground';
import './CTASection.css';

const CTASection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const visible = rect.top < window.innerHeight * 0.8;
        if (visible && !isVisible) {
          setIsVisible(true);
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible]);

  return (
    <section 
      className={`cta-section ${isVisible ? 'fade-in' : ''}`}
      ref={sectionRef}
    >
      <GradientBackground />
      
      <div className="cta-container">
        <h2 className="cta-title">
          <span className="title-line">Your Brand Deserves</span>
          <span className="title-line">
            <span className="title-italic">Next-Level</span>
            <span className="title-regular"> Results</span>
          </span>
        </h2>

        <div className="cta-buttons">
          {/* Primary Button */}
          <button 
            className="cta-btn primary"
            onMouseEnter={() => setPrimaryHovered(true)}
            onMouseLeave={() => setPrimaryHovered(false)}
          >
            <span className={`btn-text ${primaryHovered ? 'hovered' : ''}`}>
              Start Your Project
            </span>
            <div className="arrow-circle">
              <svg 
                className={`arrow-icon ${primaryHovered ? 'hovered' : ''}`}
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none"
              >
                <path 
                  d="M4 10h12m0 0l-4-4m4 4l-4 4" 
                  stroke="white" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>

          {/* Secondary Button */}
          <button 
            className="cta-btn secondary"
            onMouseEnter={() => setSecondaryHovered(true)}
            onMouseLeave={() => setSecondaryHovered(false)}
          >
            <span className={`btn-text ${secondaryHovered ? 'hovered' : ''}`}>
              Schedule a Call
            </span>
            <svg 
              className={`arrow-icon-secondary ${secondaryHovered ? 'hovered' : ''}`}
              width="20" 
              height="20" 
              viewBox="0 0 20 20" 
              fill="none"
            >
              <path 
                d="M4 10h12m0 0l-4-4m4 4l-4 4" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;