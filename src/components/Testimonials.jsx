import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

import client1 from '../assets/images/client1.png';
import client2 from '../assets/images/client2.png';
import client3 from '../assets/images/client3.png';
import client4 from '../assets/images/client4.png';

const Testimonials = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [isClientsVisible, setIsClientsVisible] = useState(false);
  const [isFaqVisible, setIsFaqVisible] = useState(false);
  
  const clientsRef = useRef(null);
  const faqRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (clientsRef.current) {
        const rect = clientsRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        if (isVisible && !isClientsVisible) {
          setIsClientsVisible(true);
        }
      }
      
      if (faqRef.current) {
        const rect = faqRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        if (isVisible && !isFaqVisible) {
          setIsFaqVisible(true);
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClientsVisible, isFaqVisible]);

  const testimonials = [
    { id: 1, image: client1, text: "One step ahead. They've become an essential part of our growth." },
    { id: 2, image: client2, text: "Incredible results and a team that truly cares. Our leads have never looked better." },
    { id: 3, image: client3, text: "They understood our goals and delivered beyond expectations. Highly recommend!" },
    { id: 4, image: client4, text: "Clear communication, and real results. Everything you want in a marketing partner." }
  ];

  const faqs = [
    {
      id: 1,
      question: "How can I start a project with Synex Digital?",
      answer: "Starting a project with Synex Digital is simple! Just reach out to us through our contact form or give us a call. We'll schedule a consultation to discuss your goals, requirements, and timeline. From there, we'll create a customized proposal and roadmap for your project."
    },
    {
      id: 2,
      question: "What makes Synex Digital different from other agencies?",
      answer: "We combine technical excellence with a client-first approach. Our team stays ahead of industry trends, delivers transparent communication, and treats your success as our own. We're not just vendors—we're your long-term growth partners."
    },
    {
      id: 3,
      question: "Is Synex Digital a start-up-friendly agency?",
      answer: "Absolutely! We love working with startups and understand the unique challenges you face. We offer flexible pricing, scalable solutions, and strategic guidance to help you launch and grow efficiently. Many of our clients started as early-stage startups."
    },
    {
      id: 4,
      question: "What development tools and technologies do we use to stay ahead in Software Development?",
      answer: "We utilize cutting-edge technologies including React, Node.js, Python, AWS, Docker, and modern CI/CD pipelines. Our team continuously evaluates and adopts the best tools to ensure your projects are built with industry-leading standards and future-proof architecture."
    },
    {
      id: 5,
      question: "How do we handle project scope changes or unexpected challenges during the development process?",
      answer: "We use agile methodologies that embrace change. When scope adjustments arise, we assess the impact, communicate transparently about timeline and budget implications, and work collaboratively to find the best path forward. Our flexible approach ensures we can pivot while keeping your project on track."
    }
  ];

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  return (
    <div className="testimonials-page">
      <div className="testimonials-container">
        <div 
          ref={clientsRef}
          className={`testimonials-header ${isClientsVisible ? 'fade-in-up' : ''}`}
        >
          <h1>
            <span className="love-text">Our Clients Love</span>
            <span className="recommend-text">to Recommend US</span>
          </h1>
          <p className="subtitle">Heartfelt Feedback from Happy Clients</p>
        </div>

        <div className={`testimonials-grid ${isClientsVisible ? 'fade-in-up' : ''}`}>
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className={`testimonial-card card-${index + 1}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <img 
                src={testimonial.image} 
                alt={`Client ${testimonial.id}`} 
                className="client-image"
              />
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>

        <div className="faq-section" ref={faqRef}>
          <div className={`faq-header ${isFaqVisible ? 'fade-in-up' : ''}`}>
            <h2>
              <span className="questions-text">Your Questions</span>
              <span className="answered-text">Answered!</span>
            </h2>
          </div>

          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div 
                key={faq.id} 
                className={`faq-item ${activeFaq === faq.id ? 'active' : ''} ${isFaqVisible ? 'fade-in-up' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <button 
                  className="faq-question"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <span>{faq.question}</span>
                  <svg className="faq-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path 
                      d="M5 7.5L10 12.5L15 7.5" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;