import React from 'react';
import { ShoppingBag, Sprout } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/CartSlice.jsx';

export default function Navbar({ page, navigate }) {
  const cartCount = useSelector(selectCartCount);

  return (
    <header className="navbar">
      <button className="brand" onClick={() => navigate('home')} aria-label="Paradise Nursery home">
        <span className="brand-mark"><Sprout size={23} /></span>
        <span>Paradise <strong>Nursery</strong></span>
      </button>
      <nav className="nav-links" aria-label="Main navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => navigate('home')}>Home</button>
        <button className={page === 'plants' ? 'active' : ''} onClick={() => navigate('plants')}>Plants</button>
        <button className={`cart-nav ${page === 'cart' ? 'active' : ''}`} onClick={() => navigate('cart')}>
          <ShoppingBag size={19} /> Cart <span className="cart-count">{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}