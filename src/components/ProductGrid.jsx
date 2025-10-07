import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToWishlist, onRemoveFromWishlist, wishlist }) => {
  if (!products || products.length === 0) {
    return (
      <div className="no-products">
        <div className="no-products-content">
          <h3>No products found</h3>
          <p>Try describing your problem in a different way, or check back later for more suggestions.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid">
      <div className="grid-header">
        <h2>Recommended Solutions</h2>
        <p>Based on your needs, here are some products that might help:</p>
      </div>
      
      <div className="products-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToWishlist={onAddToWishlist}
            onRemoveFromWishlist={onRemoveFromWishlist}
            isInWishlist={wishlist.some(item => item.id === product.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductGrid;
