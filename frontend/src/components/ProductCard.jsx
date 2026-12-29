import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const inStock = product.stock > 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      qty: 1,
    }));
  };

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        <img src={product.imageUrl} alt={product.name} className="product-image" loading="lazy" />
        <div className="card-badges">
          {product.category && <span className="badge badge-category">{product.category}</span>}
          <span className={`badge badge-stock${inStock ? '' : ' out'}`}>
            {inStock ? `In Stock (${product.stock})` : 'Out of Stock'}
          </span>
        </div>
        {inStock && (
          <button className="card-quick-add" onClick={handleQuickAdd}>
            + Add to Cart
          </button>
        )}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        {(product.rating > 0 || product.numReviews > 0) && (
          <div className="card-rating">
            <span>★</span>
            <span>{product.rating?.toFixed(1) || '0.0'}</span>
            <span className="reviews">({product.numReviews || 0} reviews)</span>
          </div>
        )}
        <div className="price-row">
          <p className="price">₹{product.price}</p>
          <Link to={`/product/${product._id}`} className="btn">View</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
