import React, { useState } from 'react';
import './ProductFilters.css';

const ProductFilters = ({ products, onFilterChange, onClearFilters }) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 50000],
    categories: [],
    brands: [],
    rating: 0
  });

  // Extract unique categories and brands from products
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];

  const handlePriceChange = (min, max) => {
    const newFilters = { ...filters, priceRange: [min, max] };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCategoryToggle = (category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    const newFilters = { ...filters, categories: newCategories };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleBrandToggle = (brand) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    
    const newFilters = { ...filters, brands: newBrands };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRatingChange = (rating) => {
    const newFilters = { ...filters, rating };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      priceRange: [0, 50000],
      categories: [],
      brands: [],
      rating: 0
    };
    setFilters(clearedFilters);
    onClearFilters();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="product-filters">
      <div className="filters-header">
        <h3>Filter Products</h3>
        <button onClick={clearAllFilters} className="clear-filters-btn">
          Clear All
        </button>
      </div>

      <div className="filter-section">
        <h4>Price Range</h4>
        <div className="price-range">
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(parseInt(e.target.value) || 0, filters.priceRange[1])}
              className="price-input"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(filters.priceRange[0], parseInt(e.target.value) || 50000)}
              className="price-input"
            />
          </div>
          <div className="price-display">
            {formatPrice(filters.priceRange[0])} - {formatPrice(filters.priceRange[1])}
          </div>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="filter-section">
          <h4>Categories</h4>
          <div className="filter-options">
            {categories.map(category => (
              <label key={category} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                />
                <span>{category}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {brands.length > 0 && (
        <div className="filter-section">
          <h4>Brands</h4>
          <div className="filter-options">
            {brands.map(brand => (
              <label key={brand} className="filter-option">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="filter-section">
        <h4>Minimum Rating</h4>
        <div className="rating-filter">
          {[1, 2, 3, 4, 5].map(rating => (
            <button
              key={rating}
              className={`rating-btn ${filters.rating >= rating ? 'active' : ''}`}
              onClick={() => handleRatingChange(rating)}
            >
              ★
            </button>
          ))}
          <span className="rating-text">
            {filters.rating > 0 ? `${filters.rating}+ stars` : 'Any rating'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
