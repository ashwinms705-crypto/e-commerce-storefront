import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCatalog from './components/ProductCatalog';
import WishlistPanel from './components/WishlistPanel';
import './App.css';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Wishlist A state initialized from localStorage
  const [wishlistA, setWishlistA] = useState(() => {
    try {
      const saved = localStorage.getItem('wishlist_a');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  // Wishlist B state initialized from localStorage
  const [wishlistB, setWishlistB] = useState(() => {
    try {
      const saved = localStorage.getItem('wishlist_b');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Merged Wishlist state initialized from localStorage
  const [wishlistMerged, setWishlistMerged] = useState(() => {
    try {
      const saved = localStorage.getItem('wishlist_merged');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Fetch catalog from local JSON on mount
  useEffect(() => {
    fetch('./products.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch product catalog.');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Handler to add product to Wishlist A (preventing duplicates)
  const handleAddToWishlistA = (productId) => {
    if (wishlistA.includes(productId)) return; // Prevent duplicate additions
    const updatedList = [...wishlistA, productId];
    setWishlistA(updatedList);
    localStorage.setItem('wishlist_a', JSON.stringify(updatedList));
  };

  // Handler to remove product from Wishlist A
  const handleRemoveFromWishlistA = (productId) => {
    const updatedList = wishlistA.filter((id) => id !== productId);
    setWishlistA(updatedList);
    localStorage.setItem('wishlist_a', JSON.stringify(updatedList));
  };

  // Handler to clear all products from Wishlist A
  const handleClearWishlistA = () => {
    setWishlistA([]);
    localStorage.setItem('wishlist_a', JSON.stringify([]));
  };

  // Handler to add product to Wishlist B (preventing duplicates)
  const handleAddToWishlistB = (productId) => {
    if (wishlistB.includes(productId)) return; // Prevent duplicate additions
    const updatedList = [...wishlistB, productId];
    setWishlistB(updatedList);
    localStorage.setItem('wishlist_b', JSON.stringify(updatedList));
  };

  // Handler to remove product from Wishlist B
  const handleRemoveFromWishlistB = (productId) => {
    const updatedList = wishlistB.filter((id) => id !== productId);
    setWishlistB(updatedList);
    localStorage.setItem('wishlist_b', JSON.stringify(updatedList));
  };

  // Handler to clear all products from Wishlist B
  const handleClearWishlistB = () => {
    setWishlistB([]);
    localStorage.setItem('wishlist_b', JSON.stringify([]));
  };

  // Handler to merge Wishlist A and Wishlist B (preserving order of first occurrence)
  const handleMergeWishlists = () => {
    // JavaScript Set preserves insertion order, automatically filtering duplicates.
    const mergedSet = new Set([...wishlistA, ...wishlistB]);
    const mergedArray = Array.from(mergedSet);
    setWishlistMerged(mergedArray);
    localStorage.setItem('wishlist_merged', JSON.stringify(mergedArray));
  };

  // Map product IDs to full product objects for Wishlist A
  const wishlistAProducts = wishlistA
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  // Map product IDs to full product objects for Wishlist B
  const wishlistBProducts = wishlistB
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  // Map product IDs to full product objects for Merged Wishlist
  const wishlistMergedProducts = wishlistMerged
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const isMergeDisabled = wishlistA.length === 0 && wishlistB.length === 0;

  return (
    <div className="app-container">
      <Navbar />
      
      <main className="main-layout">
        {/* Left side: Product Catalog */}
        <div className="layout-left">
          <ProductCatalog
            products={products}
            loading={loading}
            error={error}
            onAddToWishlistA={handleAddToWishlistA}
            onAddToWishlistB={handleAddToWishlistB}
            wishlistA={wishlistA}
            wishlistB={wishlistB}
          />
        </div>

        {/* Right side: Wishlists Workspace */}
        <div className="layout-right">
          <div className="workspace-sticky">
            <div className="workspace-header">
              <h2 className="workspace-title">Wishlist Workspace</h2>
              <p className="workspace-subtitle">Manage and merge your shopping lists</p>
            </div>

            {/* Merge Actions panel */}
            <div className="merge-card">
              <div className="merge-status-placeholder">
                <span className={`merge-indicator-badge ${wishlistMerged.length > 0 ? 'merged' : ''}`}>
                  {wishlistMerged.length > 0 ? 'Lists Merged' : 'Pending Merge'}
                </span>
                <p>
                  {wishlistMerged.length > 0
                    ? `Combined into ${wishlistMerged.length} unique items`
                    : 'Click below to merge Wishlist A and Wishlist B'}
                </p>
              </div>
              <button
                onClick={handleMergeWishlists}
                className="btn-merge"
                disabled={isMergeDisabled}
              >
                Merge Wishlists (A + B)
              </button>
            </div>

            {/* Grid of Wishlist Panels */}
            <div className="wishlists-panels-container">
              <div className="input-panels">
                <WishlistPanel
                  title="Wishlist A"
                  items={wishlistAProducts}
                  onRemoveItem={handleRemoveFromWishlistA}
                  onClear={handleClearWishlistA}
                  type="a"
                />
                <WishlistPanel
                  title="Wishlist B"
                  items={wishlistBProducts}
                  onRemoveItem={handleRemoveFromWishlistB}
                  onClear={handleClearWishlistB}
                  type="b"
                />
              </div>

              <div className="output-panel">
                <WishlistPanel
                  title="Merged Wishlist"
                  items={wishlistMergedProducts}
                  onRemoveItem={null} // Read-only snapshot of merge
                  type="merged"
                />
                {wishlistMergedProducts.length > 0 && (
                  <p className="merged-helper-text">
                    ℹ️ This list is a snapshot of your last merge. Updates to Wishlist A/B will reflect here only after merging again.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


