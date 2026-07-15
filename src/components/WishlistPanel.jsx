import React from 'react';

export default function WishlistPanel({
  title,
  items = [],
  onRemoveItem = () => {},
  onClear = null,
  type = 'a', // 'a', 'b', or 'merged'
}) {
  const accentClass = `panel-${type}`;
  
  return (
    <div className={`wishlist-panel ${accentClass}`}>
      <div className="panel-header">
        <h3 className="panel-title">
          <span className="panel-icon">
            {type === 'a' ? '💖' : type === 'b' ? '💙' : '💚'}
          </span>
          {title}
        </h3>
        <div className="panel-actions">
          {items.length > 0 && onClear && (
            <button
              onClick={onClear}
              className="btn-clear-panel"
              title={`Clear all items from ${title}`}
            >
              Clear
            </button>
          )}
          <span className="panel-count">{items.length} items</span>
        </div>
      </div>


      <div className="panel-content">
        {items.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">💭</span>
            <p className="empty-state-text">Your list is empty.</p>
            <p className="empty-state-subtext">Add products from the catalog to populate this list.</p>
          </div>
        ) : (
          <ul className="wishlist-items">
            {items.map((item) => (
              <li key={item.id} className="wishlist-item animate-fade-in">
                <img src={item.image} alt={item.name} className="item-thumbnail" />
                <div className="item-details">
                  <h4 className="item-name">{item.name}</h4>
                  <span className="item-price">${item.price.toFixed(2)}</span>
                </div>
                {onRemoveItem && (
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="btn-remove"
                    aria-label={`Remove ${item.name}`}
                  >
                    ✕
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
