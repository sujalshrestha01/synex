import React, { useState } from 'react';
import './BlogPage.css';
import GradientBackground from './GradientBackground';
import CTASection from './CTASection';
import Footer from './Footer';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);

  const categories = [
    'All',
    'App Development',
    'Digital Marketing',
    'Graphics Design',
    'Management Software',
    'SaaS',
    'Technology and Innovation',
    'UI/UX',
    'Video Editing',
    'Web Development'
  ];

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
    },
    {
      id: 4,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "UI/UX",
      title: "How to Approach a UX Audit: A Clear Perspective"
    },
    {
      id: 5,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "UI/UX",
      title: "🚨 UX/UI Design ≠ Graphic Design 🚨"
    },
    {
      id: 6,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Web Development",
      title: "Revolutionizing E-Commerce: The Future of Website Design"
    },
    {
      id: 7,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Technology and Innovation",
      title: "OpenAI's GPT-5 Is Coming: Here's What We Know So Far 🚀"
    },
    {
      id: 8,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Web Development",
      title: "🚀 BREAKING NEWS: TypeScript Rewritten in Go for 10x Performance Boost! 🔥"
    },
    {
      id: 9,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Technology and Innovation",
      title: "The Evolution of AI Agents: 6 Key Phases Explained Simply 🚀"
    },
    {
      id: 10,
      image: "https://cdn.prod.website-files.com/6882731ac4d61f3920e257a3/68829b89842ebe1f36ba9a4e_image-1.webp",
      date: "August 26, 2025",
      category: "Technology and Innovation",
      title: "AI Agents Architecture: A Behind-the-Scenes Look at Intelligent Systems"
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  return (
    <div className="blog-page">
      {/* Hero Section with Gradient Background */}
      <section className="blog-hero">
        <GradientBackground />
        <div className="blog-hero-container">
          <h1 className="blog-hero-title">
            <span className="title-regular">Blog Highlights</span>
            <span className="title-ampersand"> & </span>
            <span className="title-italic">Additional Insights</span>
          </h1>
          <p className="blog-hero-subtitle">Get valuable insights from our blogs</p>

          <div className="blog-hero-buttons">
            <button 
              className="blog-hero-btn primary"
              onMouseEnter={() => setPrimaryHovered(true)}
              onMouseLeave={() => setPrimaryHovered(false)}
            >
              <span className="btn-text">Start a Project</span>
              <div className={`arrow-circle ${primaryHovered ? 'hovered' : ''}`}>
                <svg 
                  className={`arrow-icon ${primaryHovered ? 'hovered' : ''}`}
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
              </div>
            </button>

            <button 
              className="blog-hero-btn secondary"
              onMouseEnter={() => setSecondaryHovered(true)}
              onMouseLeave={() => setSecondaryHovered(false)}
            >
              <span className="btn-text">Schedule a Call</span>
              <svg 
                className={`arrow-icon-secondary ${secondaryHovered ? 'hovered' : ''}`}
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
          </div>
        </div>
      </section>

      {/* Blog Content Section */}
      <section className="blog-content">
        <div className="blog-content-container">
          <div className="blog-layout">
            {/* Sidebar - Categories */}
            <aside className="blog-sidebar">
              <div className="categories-box">
                <h3 className="categories-title">Blog Categories</h3>
                <ul className="categories-list">
                  {categories.map((category, index) => (
                    <li key={index}>
                      <button
                        className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(category)}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Blog Grid */}
            <div className="blog-posts-grid">
              {filteredPosts.map((post) => (
                <article key={post.id} className="blog-post-card">
                  <div className="blog-post-image-container">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="blog-post-image"
                    />
                  </div>
                  <div className="blog-post-content">
                    <div className="blog-post-meta">
                      <span className="blog-post-date">{post.date}</span>
                      <span className="blog-meta-dot">•</span>
                      <span className="blog-post-category">{post.category}</span>
                    </div>
                    <h3 className="blog-post-title">{post.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
};

export default BlogPage;