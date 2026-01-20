import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content" data-aos="fade-right">
          <span className="hero-subtitle">New Collection 2026</span>
          <h1>Upgrade Your Lifestyle <br /> with <span>PakByte</span> Tech</h1>
          <p>Upgrade your workflow and entertainment with the latest in tech. From powerful hardware to crystal-clear audio, find everything you need to stay ahead.</p>
          <div className="hero-btns">
            <Link to="/Product" className="btn-primary">Shop Now</Link>
            <Link to="/categories" className="btn-secondary">View Categories</Link>
          </div>
        </div>
        <div className="hero-image" data-aos="zoom-in">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000" alt="Featured Product" />
        </div>
      </section>

      {/* 2. PROMO BANNER */}
      <section className="promo-banner" data-aos="flip-up">
        <div className="promo-item">
          <i className="fas fa-shipping-fast"></i>
          <div>
            <h4>Free Shipping</h4>
            <p>On all orders over $50</p>
          </div>
        </div>
        <div className="promo-item">
          <i className="fas fa-sync-alt"></i>
          <div>
            <h4>7 Days Return</h4>
            <p>Easy return policy</p>
          </div>
        </div>
        <div className="promo-item">
          <i className="fas fa-lock"></i>
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure checkout</p>
          </div>
        </div>
      </section>

      {/* 3. CALL TO ACTION SECTION */}
      <section className="cta-section" data-aos="fade-up">
        <div className="cta-box">
          <h2>Get 20% Off Your First Purchase</h2>
          <p>Subscribe to our newsletter for the latest updates and discounts.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button type="button">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;