import React, { useState } from 'react';
import { ArrowRight, Leaf, Sprout } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';

export default function App() {
  const [page, setPage] = useState('home');
  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <Navbar page={page} navigate={navigate} />
      {page === 'home' && (
        <main>
          <section className="hero">
            <div className="hero-overlay" />
            <div className="hero-content">
              <span className="hero-kicker"><Leaf size={16} /> GROW A HAPPIER HOME</span>
              <h1>Welcome to<br />Paradise <em>Nursery</em></h1>
              <p>Bring nature home. Discover beautiful houseplants that turn everyday spaces into your own little paradise.</p>
              <button className="hero-button" onClick={() => navigate('plants')}>Get Started <ArrowRight size={18} /></button>
              <div className="hero-note"><Sprout size={17} /> Find your perfect plant companion</div>
            </div>
            <div className="hero-side-label">ROOTED IN NATURE · MADE FOR HOME</div>
          </section>
          <AboutUs />
          <section className="home-cta">
            <div><span className="eyebrow">READY TO GROW?</span><h2>Your greener home starts here.</h2></div>
            <button className="primary-button" onClick={() => navigate('plants')}>Shop plants <ArrowRight size={17} /></button>
          </section>
        </main>
      )}
      {page === 'plants' && <ProductList />}
      {page === 'cart' && <CartItem navigate={navigate} />}
      <footer className="site-footer"><span>© {new Date().getFullYear()} Paradise Nursery</span><span>Made with care <Leaf size={14} /></span></footer>
    </div>
  );
}