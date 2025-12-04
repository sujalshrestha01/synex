import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './BlogHighlights.css';

const BlogHighlights = () => {
  const [isBlogVisible, setIsBlogVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const blogRef = useRef(null);

  // Scroll animation effect
  useEffect(() => {
    const handleScroll = () => {
      if (blogRef.current) {
        const rect = blogRef.current.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        if (isVisible && !isBlogVisible) {
          setIsBlogVisible(true);
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isBlogVisible]);

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "UI/UX",
      title: "The Importance of Wireframes in Design"
    },
    {
      id: 2,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Web Development",
      title: "Latest Web Design Trends for 2025"
    },
    {
      id: 3,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Web Development",
      title: "How AI is Revolutionizing Web Design?"
    }
  ];

  return (
    <div className="blog-highlights-section">
      <div className="blog-container" ref={blogRef}>
        {/* Header */}
        <div className={`blog-header ${isBlogVisible ? 'fade-in-up' : ''}`}>
          <div className="blog-header-content">
            <div>
              <h2 className="blog-title">Blog Highlights</h2>
              <p className="blog-subtitle">
                Discover more stories, insights, and ideas from across our blog
              </p>
            </div>
            <Link 
              to="/blogs"
              className="all-articles-btn"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <span className={`all-articles-text ${isHovered ? 'hovered' : ''}`}>
                All Articles
              </span>
              <div className={`arrow-circle ${isHovered ? 'hovered' : ''}`}>
                <svg className={`arrow-icon ${isHovered ? 'hovered' : ''}`} width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Blog Grid */}
        <div className={`blog-grid ${isBlogVisible ? 'fade-in-up' : ''}`}>
          {blogPosts.map((post, index) => (
            <article 
              key={post.id} 
              className="blog-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="blog-image-container">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="blog-image"
                />
                <div className="blog-image-overlay"></div>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">{post.date}</span>
                  <span className="blog-dot">.</span>
                  <span className="blog-category">{post.category}</span>
                </div>
                <h3 className="blog-post-title">{post.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogHighlights;
