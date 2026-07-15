import React from 'react';

export default function ProductCard({
  product,
  onAddToWishlistA = () => {},
  onAddToWishlistB = () => {},
  isInA = false,
  isInB = false,
}) {
  const { name, price, category, image, description } = product;

  return (
    <article className="product-card animate-fade-in">
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" loading="lazy" />
        <span className="product-category">{category}</span>
      </div>
      <div className="product-info">
        <div className="product-header">
          <h3 className="product-title">{name}</h3>
          <span className="product-price">${price.toFixed(2)}</span>
        </div>
        <p className="product-description">{description}</p>
        <div className="product-actions">
          <button
            onClick={() => onAddToWishlistA(product.id)}
            className={`btn-wishlist btn-wishlist-a ${isInA ? 'active' : ''}`}
            aria-label={`Add ${name} to Wishlist A`}
          >
            <span className="heart-icon">💖</span>
            {isInA ? 'In Wishlist A' : 'Add to A'}
          </button>
          <button
            onClick={() => onAddToWishlistB(product.id)}
            className={`btn-wishlist btn-wishlist-b ${isInB ? 'active' : ''}`}
            aria-label={`Add ${name} to Wishlist B`}
          >
            <span className="heart-icon">💙</span>
            {isInB ? 'In Wishlist B' : 'Add to B'}
          </button>
        </div>
      </div>
    </article>
  );
}
