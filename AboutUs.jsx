import React from 'react';
import { Leaf, Heart, Sun } from 'lucide-react';

export default function AboutUs() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span className="eyebrow">OUR STORY</span>
        <h2>A little more green, a lot more joy.</h2>
        <p>
          Paradise Nursery helps everyone create a calmer, healthier space with
          beautiful, carefully selected houseplants. Whether you are new to
          plant care or growing your indoor jungle, we are here to help nature
          feel at home.
        </p>
      </div>
      <div className="values-grid">
        <article className="value-card">
          <Leaf size={27} />
          <h3>Thoughtfully selected</h3>
          <p>Plants chosen for their beauty, character, and suitability for home life.</p>
        </article>
        <article className="value-card">
          <Heart size={27} />
          <h3>Care made simple</h3>
          <p>Friendly plant inspiration to help you grow confidence with every leaf.</p>
        </article>
        <article className="value-card">
          <Sun size={27} />
          <h3>Bring spaces to life</h3>
          <p>Small green additions can make everyday spaces feel more welcoming.</p>
        </article>
      </div>
    </section>
  );
}