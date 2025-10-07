import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToWishlist, onRemoveFromWishlist, isInWishlist }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const handleWishlistToggle = () => {
    if (isInWishlist) {
      onRemoveFromWishlist(product.id);
    } else {
      onAddToWishlist(product);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price);
  };

  const getStoreUrl = (p) => {
    // If a valid affiliate link is provided, use it
    if (p.affiliateLink && /^https?:\/\//i.test(p.affiliateLink)) {
      return p.affiliateLink;
    }
    const queryParts = [p.name, p.brand].filter(Boolean).join(' ');
    const q = encodeURIComponent(queryParts || p.name || '');
    const source = (p.source || '').toLowerCase();
    if (source.includes('amazon')) {
      return `https://www.amazon.in/s?k=${q}`;
    }
    if (source.includes('flipkart')) {
      return `https://www.flipkart.com/search?q=${q}`;
    }
    // Fallback to Google Shopping
    return `https://www.google.com/search?tbm=shop&q=${q}`;
  };

  const storeUrl = getStoreUrl(product);

  const getStoreSearchUrls = (p) => {
    const queryParts = [p.name, p.brand].filter(Boolean).join(' ');
    const q = encodeURIComponent(queryParts || p.name || '');
    return {
      amazon: `https://www.amazon.in/s?k=${q}`,
      flipkart: `https://www.flipkart.com/search?q=${q}`,
      croma: `https://www.croma.com/search/?text=${q}`,
      reliancedigital: `https://www.reliancedigital.in/search?q=${q}:relevance`,
      googleShopping: `https://www.google.com/search?tbm=shop&q=${q}`
    };
  };

  const storeSearchUrls = getStoreSearchUrls(product);

  const imageSrc = product.image || `https://placehold.co/600x400?text=${encodeURIComponent(product.name || 'Product')}`;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={imageSrc} alt={product.name} />
        <button 
          className={`wishlist-btn ${isInWishlist ? 'active' : ''}`}
          onClick={handleWishlistToggle}
          title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isInWishlist ? '❤️' : '🤍'}
        </button>
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatPrice(product.price)}</p>
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.floor(product.rating || 0))}</span>
          <span className="rating-text">({product.rating || 0}/5)</span>
        </div>
        
        <div className="product-description">
          <p className={showFullDescription ? 'full' : 'truncated'}>
            {product.description}
          </p>
          {product.description && product.description.length > 100 && (
            <button 
              className="toggle-description"
              onClick={() => setShowFullDescription(!showFullDescription)}
            >
              {showFullDescription ? 'Show less' : 'Show more'}
            </button>
          )}
        </div>

        <div className="why-this-helps">
          <h4>Why this helps:</h4>
          <p>{product.explanation}</p>
        </div>

        <div className="product-actions">
          <a 
            href={storeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="buy-btn"
            title={`Open ${product.source || 'Store'} for ${product.name}`}
          >
            View on {product.source || 'Store'}
          </a>
        </div>

        <div className="store-links">
          <span className="store-links-label">Compare on:</span>
          <div className="store-links-buttons">
            <a href={storeSearchUrls.amazon} target="_blank" rel="noopener noreferrer" className="store-btn amazon" title="Search on Amazon">Amazon</a>
            <a href={storeSearchUrls.flipkart} target="_blank" rel="noopener noreferrer" className="store-btn flipkart" title="Search on Flipkart">Flipkart</a>
            <a href={storeSearchUrls.croma} target="_blank" rel="noopener noreferrer" className="store-btn croma" title="Search on Croma">Croma</a>
            <a href={storeSearchUrls.reliancedigital} target="_blank" rel="noopener noreferrer" className="store-btn reliancedigital" title="Search on Reliance Digital">Reliance</a>
            <a href={storeSearchUrls.googleShopping} target="_blank" rel="noopener noreferrer" className="store-btn google" title="Search on Google Shopping">Google</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
