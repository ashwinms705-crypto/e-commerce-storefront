import React from 'react';
import ProductCard from './ProductCard';

export default function ProductCatalog({
  products = [],
  loading = false,
  error = null,
  onAddToWishlistA,
  onAddToWishlistB,
  wishlistA = [],
  wishlistB = [],
}) {
  if (loading) {
    return (
      <section className="catalog-section">
        <h2 className="section-title">Loading Catalog...</h2>
        <div className="products-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="product-card skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-text skeleton-title"></div>
              <div className="skeleton-text skeleton-desc"></div>
              <div className="skeleton-buttons"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="catalog-section error-container">
        <h2 className="section-title">Error Loading Storefront</h2>
        <p className="error-message">{error}</p>
      </section>
    );
  }

  return (
    <section className="catalog-section">
      <div className="catalog-header">
        <h2 className="section-title">Explore Catalog</h2>
        <span className="catalog-count">{products.length} Items Available</span>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToWishlistA={onAddToWishlistA}
            onAddToWishlistB={onAddToWishlistB}
            isInA={wishlistA.includes(product.id)}
            isInB={wishlistB.includes(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
