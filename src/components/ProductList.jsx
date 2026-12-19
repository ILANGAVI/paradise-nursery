import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Check, ShoppingCart } from 'lucide-react';
import { addItem, selectCartItems } from '../features/cart/CartSlice.jsx';

export const plantCategories = [
  {
    name: 'Air Purifying Plants',
    description: 'Freshen your favourite corners with leafy companions.',
    plants: [
      { id: 'snake-plant', name: 'Snake Plant', price: 18, image: 'https://images.unsplash.com/photo-1593691504330-5b7f9f6e4b2b?auto=format&fit=crop&w=700&q=80', detail: 'A resilient upright plant that thrives with minimal attention.' },
      { id: 'peace-lily', name: 'Peace Lily', price: 22, image: 'https://images.unsplash.com/photo-1593691504330-5b7f9f6e4b2b?auto=format&fit=crop&w=700&q=80', detail: 'Elegant green leaves and graceful white blooms.' },
      { id: 'spider-plant', name: 'Spider Plant', price: 16, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=700&q=80', detail: 'An easy-going favourite with arching striped leaves.' },
      { id: 'rubber-plant', name: 'Rubber Plant', price: 26, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80', detail: 'Glossy, dramatic foliage that makes a statement.' },
      { id: 'areca-palm', name: 'Areca Palm', price: 30, image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=700&q=80', detail: 'Feathery palm fronds bring a tropical feel indoors.' },
      { id: 'boston-fern', name: 'Boston Fern', price: 20, image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=700&q=80', detail: 'Soft, lush fronds for a bright, humid spot.' },
    ],
  },
  {
    name: 'Low Maintenance Plants',
    description: 'Beautiful greenery for busy days and beginner growers.',
    plants: [
      { id: 'zz-plant', name: 'ZZ Plant', price: 24, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80', detail: 'Shiny leaves and an easy-care nature.' },
      { id: 'jade-plant', name: 'Jade Plant', price: 14, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80', detail: 'A charming succulent with rounded, fleshy leaves.' },
      { id: 'aloe-vera', name: 'Aloe Vera', price: 15, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80', detail: 'Sculptural succulent leaves for a sunny sill.' },
      { id: 'pothos', name: 'Golden Pothos', price: 17, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80', detail: 'Trailing vines with cheerful golden variegation.' },
      { id: 'cast-iron', name: 'Cast Iron Plant', price: 28, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80', detail: 'A hardy plant with broad, deep green leaves.' },
      { id: 'succulent-mix', name: 'Succulent Mix', price: 19, image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=700&q=80', detail: 'A playful collection of compact desert plants.' },
    ],
  },
  {
    name: 'Decorative Foliage',
    description: 'Distinctive shapes and textures to make a room your own.',
    plants: [
      { id: 'monstera', name: 'Monstera Deliciosa', price: 32, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80', detail: 'Iconic split leaves with a bold tropical look.' },
      { id: 'calathea', name: 'Calathea Orbifolia', price: 29, image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=80', detail: 'Rounded leaves with delicate silvery patterns.' },
      { id: 'bird-paradise', name: 'Bird of Paradise', price: 45, image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=700&q=80', detail: 'Large tropical leaves for a sunny open space.' },
      { id: 'philodendron', name: 'Heartleaf Philodendron', price: 21, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=700&q=80', detail: 'Heart-shaped leaves on graceful trailing stems.' },
      { id: 'fiddle-leaf', name: 'Fiddle Leaf Fig', price: 39, image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=80', detail: 'Large violin-shaped leaves with sculptural appeal.' },
      { id: 'parlor-palm', name: 'Parlor Palm', price: 25, image: 'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=700&q=80', detail: 'A compact palm with delicate, arching fronds.' },
    ],
  },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const addedIds = new Set(cartItems.map((item) => item.id));

  return (
    <main className="catalog-page page-shell">
      <div className="page-intro">
        <span className="eyebrow">THE PLANT COLLECTION</span>
        <h1>Find your <em>happy place.</em></h1>
        <p>Explore our houseplants and find the perfect green companion for your home.</p>
      </div>

      {plantCategories.map((category) => (
        <section className="plant-category" key={category.name}>
          <div className="category-heading">
            <div><h2>{category.name}</h2><p>{category.description}</p></div>
            <span className="plant-count">{category.plants.length} plants</span>
          </div>
          <div className="product-grid">
            {category.plants.map((plant) => {
              const isAdded = addedIds.has(plant.id);
              return (
                <article className="product-card" key={plant.id}>
                  <div className="product-image-wrap">
                    <img src={plant.image} alt={plant.name} loading="lazy" />
                    <span className="product-tag">HOUSEPLANT</span>
                  </div>
                  <div className="product-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.detail}</p>
                    <div className="product-card-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>
                      <button
                        className={`add-button ${isAdded ? 'added' : ''}`}
                        onClick={() => dispatch(addItem(plant))}
                        disabled={isAdded}
                      >
                        {isAdded ? <><Check size={16} /> Added</> : <><ShoppingCart size={16} /> Add to Cart</>}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}