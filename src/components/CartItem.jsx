import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import {
  removeItem,
  updateQuantity,
  selectCartItems,
  selectCartTotal,
} from '../features/cart/CartSlice.jsx';

export default function CartItem({ navigate }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const [message, setMessage] = useState('');

  const checkout = () => setMessage('Thank you for shopping with Paradise Nursery! Checkout is coming soon.');

  if (items.length === 0) {
    return (
      <main className="cart-page page-shell">
        <div className="empty-cart">
          <span className="empty-cart-icon"><ShoppingBag size={34} /></span>
          <h1>Your cart is taking a little breather.</h1>
          <p>Looks like you have not added any plants yet. Your next favourite plant is waiting.</p>
          <button className="primary-button" onClick={() => navigate('plants')}>Explore Plants</button>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page page-shell">
      <div className="page-intro cart-intro">
        <span className="eyebrow">YOUR GREEN PICKS</span>
        <h1>Shopping <em>Cart</em></h1>
        <p>Review your plants and make your space a little greener.</p>
      </div>
      <div className="cart-layout">
        <section className="cart-items-panel">
          <div className="cart-panel-heading"><h2>Your items</h2><span>{items.reduce((sum, item) => sum + item.quantity, 0)} items</span></div>
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product-details">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
                <button className="remove-button" onClick={() => dispatch(removeItem(item.id))}><Trash2 size={14} /> Remove</button>
              </div>
              <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                <button aria-label="Decrease quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}><Minus size={15} /></button>
                <span>{item.quantity}</span>
                <button aria-label="Increase quantity" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}><Plus size={15} /></button>
              </div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
          <button className="text-link continue-link" onClick={() => navigate('plants')}><ArrowLeft size={16} /> Continue Shopping</button>
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-line"><span>Plants subtotal</span><strong>${total.toFixed(2)}</strong></div>
          <div className="summary-line"><span>Delivery</span><strong>Calculated later</strong></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <button className="primary-button checkout-button" onClick={checkout}>Proceed to Checkout</button>
          {message && <p className="checkout-message" role="status">{message}</p>}
          <p className="secure-note">A little more green is on its way.</p>
        </aside>
      </div>
    </main>
  );
}