import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

const Blog = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="hero" style={{ padding: '8rem 0 4rem' }}>
                <div className="hero-blob hero-blob-1"></div>
                <div className="hero-blob hero-blob-2"></div>
                <div className="container hero-content">
                    <span className="hero-badge">Resources</span>
                    <h1 className="hero-title">
                        Latest from <span className="text-gradient">Skyhook</span>
                    </h1>
                    <p className="hero-subtitle">
                        Insights, tutorials, and updates from the team building the future of platform engineering.
                    </p>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="section">
                <div className="container">
                    <div className="blog-grid">
                        {blogPosts.map((post) => (
                            <Link to={`/resources/blog/${post.id}`} key={post.id} className="card blog-card">
                                <div className="blog-card-image">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                    />
                                </div>
                                <div className="blog-meta">
                                    <span className="blog-category">{post.category}</span>
                                    <span className="blog-separator">•</span>
                                    <span className="blog-read-time">{post.readTime}</span>
                                </div>
                                <h3 className="blog-card-title">{post.title}</h3>
                                <p className="blog-excerpt">{post.excerpt}</p>
                                <div className="blog-author">
                                    <div className="author-avatar">
                                        {post.author.charAt(0)}
                                    </div>
                                    <div className="author-info">
                                        <span className="author-name">{post.author}</span>
                                        <span className="post-date">{post.date}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="section section-dark">
                <div className="container newsletter-container">
                    <h2 style={{ marginBottom: '1rem' }}>Stay in the loop</h2>
                    <p style={{ marginBottom: '2rem' }}>Subscribe to our newsletter to get the latest updates and engineering insights delivered to your inbox.</p>
                    <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="newsletter-input"
                        />
                        <button className="btn btn-primary">Subscribe</button>
                    </form>
                </div>
            </section>
        </>
    );
};

export default Blog;
