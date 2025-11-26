import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const post = blogPosts.find((p) => p.id === slug);

    useEffect(() => {
        if (!post) {
            navigate('/resources/blog');
        }
        window.scrollTo(0, 0);
    }, [post, navigate]);

    if (!post) return null;

    return (
        <>
            <article>
                {/* Header */}
                <header className="section-dark post-header">
                    <div className="container" style={{ maxWidth: '800px' }}>
                        <Link to="/resources/blog" className="btn btn-ghost post-back-link">
                            ← Back to Blog
                        </Link>
                        <div className="post-meta-header">
                            <span className="hero-badge" style={{ marginBottom: 0 }}>{post.category}</span>
                            <span style={{ color: 'var(--text-tertiary)' }}>{post.readTime}</span>
                        </div>
                        <h1 className="post-title">{post.title}</h1>
                        <div className="post-author-large">
                            <div className="author-avatar-large">
                                {post.author.charAt(0)}
                            </div>
                            <div className="author-info">
                                <span className="author-name-large">{post.author}</span>
                                <span className="post-date-large">{post.date}</span>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                <div className="container post-featured-image">
                    <div className="image-container">
                        <img src={post.image} alt={post.title} />
                    </div>
                </div>

                {/* Content */}
                <div className="container post-content-container">
                    <div
                        className="blog-content"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </div>
            </article>

            {/* Related Posts */}
            <section className="section section-dark">
                <div className="container">
                    <h2 style={{ marginBottom: '3rem' }}>Read Next</h2>
                    <div className="blog-grid">
                        {blogPosts
                            .filter(p => p.id !== post.id)
                            .slice(0, 3)
                            .map((relatedPost) => (
                                <Link to={`/resources/blog/${relatedPost.id}`} key={relatedPost.id} className="card blog-card">
                                    <div className="blog-meta">
                                        <span className="blog-category">{relatedPost.category}</span>
                                    </div>
                                    <h3 className="blog-card-title" style={{ fontSize: '1.25rem' }}>{relatedPost.title}</h3>
                                    <p className="blog-excerpt" style={{ fontSize: '0.95rem' }}>{relatedPost.excerpt}</p>
                                </Link>
                            ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default BlogPost;
