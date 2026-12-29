import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data.slice(0, 8)); // Featured products
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="home-container">
      <div className="hero-banner">
        <h1>Welcome to ShopNest</h1>
        <p>Discover premium products across electronics, fashion and home essentials — curated for quality, priced for everyone.</p>
        <div className="hero-actions">
          <Link to="/shop" className="btn">Shop Now</Link>
          <Link to="/shop" className="btn-ghost">Explore Collections</Link>
        </div>
      </div>
      <h2>Featured Products</h2>
      {loading ? (
        <div className="skeleton-grid">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-img"></div>
              <div className="skeleton-line mid"></div>
              <div className="skeleton-line short"></div>
              <div className="skeleton-line"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
      {!loading && products.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/shop" className="btn-ghost">View All Products →</Link>
        </div>
      )}
    </div>
  );
};

export default Home;
