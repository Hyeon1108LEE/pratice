import React, { useState } from 'react';
import { BookOpen, CheckCircle, Users, ArrowRight } from 'lucide-react';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [isLogin, setIsLogin] = useState(false); // Toggle between Sign Up and Login

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Simulate auth
      onLogin({ email });
    }
  };

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="container" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)', textDecoration: 'none' }}>
          SINABRO
        </a>
        <button
          onClick={() => {
            setIsLogin(true);
            document.getElementById('cta').scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn btn-outline"
          style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
        >
          Login
        </button>
      </nav>

      {/* Hero Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container text-center">
          <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: '1.2' }}>
            Essential Guide for <br />
            <span className="text-primary">International Students</span> in Korea
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-sub)', marginBottom: '2rem' }}>
            Everything you need to know about living in Korea.
          </p>

          <a href="#cta" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            Get Free Guidebook
          </a>
        </div>
      </section>

      {/* Value Section */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {/* Card 1: Culture */}
            <div className="card text-center">
              <div style={{ color: '#0052D4', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <BookOpen size={48} />
              </div>
              <h3 className="mb-4">Korean Culture</h3>
              <p style={{ color: 'var(--text-sub)' }}>
                If you are new to Korea, get to know Korea through the guidebook.
              </p>
            </div>
            {/* Card 2: Tips */}
            <div className="card text-center">
              <div style={{ color: '#FF416C', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <CheckCircle size={48} />
              </div>
              <h3 className="mb-4">Daily Life Tips</h3>
              <p style={{ color: 'var(--text-sub)' }}>
                Housing, transportation, restaurants, and other real-life information.
              </p>
            </div>
            {/* Card 3: WhatsApp */}
            <a href="https://chat.whatsapp.com/" target="_blank" rel="noopener noreferrer" className="card text-center" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                {/* WhatsApp SVG Logo */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="#25D366"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
              </div>
              <h3 className="mb-4">WhatsApp Community</h3>
              <p style={{ color: 'var(--text-sub)' }}>
                Ask questions in real-time & Join meetups!
              </p>
            </a>
            {/* Card 4: Instagram */}
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="card text-center" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                {/* Instagram SVG Logo */}
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </div>
              <h3 className="mb-4">Instagram</h3>
              <p style={{ color: 'var(--text-sub)' }}>
                Check useful news and events through Sinabro.
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* CTA / Auth Section */}
      <section id="cta" className="section" style={{ backgroundColor: 'var(--secondary)' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="card">
            <h2 className="text-center mb-4">
              {isLogin ? 'Welcome Back' : 'Download Guidebook'}
            </h2>
            <p className="text-center mb-8" style={{ color: 'var(--text-sub)' }}>
              {isLogin
                ? 'Enter your email to access your downloads.'
                : 'Enter your email to get the free PDF and join our community.'}
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {isLogin ? 'Login' : 'Get Guidebook Now'} <ArrowRight size={20} style={{ marginLeft: '8px' }} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="text-center" style={{ padding: '2rem', color: 'var(--text-sub)', fontSize: '0.9rem' }}>
        © 2024 SINABRO. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
