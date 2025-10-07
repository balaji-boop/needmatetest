import React, { useState } from 'react';
import './SmartBundler.css';

const SmartBundler = ({ products, onBundleSelect }) => {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [budget, setBudget] = useState(10000);

  // Generate smart bundles based on product compatibility
  const generateBundles = () => {
    const bundles = [];
    
    // Office/Work Bundle
    const officeProducts = products.filter(p => 
      p.name.toLowerCase().includes('chair') || 
      p.name.toLowerCase().includes('desk') ||
      p.name.toLowerCase().includes('office') ||
      p.name.toLowerCase().includes('ergonomic')
    );
    
    if (officeProducts.length >= 2) {
      bundles.push({
        id: 'office-bundle',
        name: 'Complete Office Setup',
        description: 'Everything you need for a comfortable workspace',
        products: officeProducts.slice(0, 3),
        totalPrice: officeProducts.slice(0, 3).reduce((sum, p) => sum + p.price, 0),
        savings: Math.floor(officeProducts.slice(0, 3).reduce((sum, p) => sum + p.price, 0) * 0.1),
        category: 'office'
      });
    }

    // Sleep/Comfort Bundle
    const sleepProducts = products.filter(p => 
      p.name.toLowerCase().includes('pillow') || 
      p.name.toLowerCase().includes('sleep') ||
      p.name.toLowerCase().includes('mask') ||
      p.name.toLowerCase().includes('bed')
    );
    
    if (sleepProducts.length >= 2) {
      bundles.push({
        id: 'sleep-bundle',
        name: 'Better Sleep Kit',
        description: 'Complete solution for better sleep quality',
        products: sleepProducts.slice(0, 3),
        totalPrice: sleepProducts.slice(0, 3).reduce((sum, p) => sum + p.price, 0),
        savings: Math.floor(sleepProducts.slice(0, 3).reduce((sum, p) => sum + p.price, 0) * 0.15),
        category: 'sleep'
      });
    }

    // Home Decor Bundle
    const decorProducts = products.filter(p => 
      p.name.toLowerCase().includes('led') || 
      p.name.toLowerCase().includes('light') ||
      p.name.toLowerCase().includes('art') ||
      p.name.toLowerCase().includes('plant') ||
      p.name.toLowerCase().includes('wall')
    );
    
    if (decorProducts.length >= 2) {
      bundles.push({
        id: 'decor-bundle',
        name: 'Room Makeover Kit',
        description: 'Transform your space with these complementary items',
        products: decorProducts.slice(0, 4),
        totalPrice: decorProducts.slice(0, 4).reduce((sum, p) => sum + p.price, 0),
        savings: Math.floor(decorProducts.slice(0, 4).reduce((sum, p) => sum + p.price, 0) * 0.12),
        category: 'decor'
      });
    }

    // Budget-based bundles
    const budgetBundles = generateBudgetBundles(products, budget);
    bundles.push(...budgetBundles);

    return bundles;
  };

  const generateBudgetBundles = (products, budget) => {
    const bundles = [];
    
    // Sort products by price
    const sortedProducts = [...products].sort((a, b) => a.price - b.price);
    
    // Find combinations that fit within budget
    for (let i = 0; i < sortedProducts.length; i++) {
      for (let j = i + 1; j < sortedProducts.length; j++) {
        const bundleProducts = [sortedProducts[i], sortedProducts[j]];
        const totalPrice = bundleProducts.reduce((sum, p) => sum + p.price, 0);
        
        if (totalPrice <= budget && totalPrice > 0) {
          bundles.push({
            id: `budget-${i}-${j}`,
            name: `Budget Bundle (₹${budget.toLocaleString()})`,
            description: `Smart combination within your budget`,
            products: bundleProducts,
            totalPrice: totalPrice,
            savings: Math.floor(totalPrice * 0.08),
            category: 'budget'
          });
        }
      }
    }
    
    return bundles.slice(0, 3); // Limit to 3 budget bundles
  };

  const bundles = generateBundles();

  const handleProductToggle = (product) => {
    setSelectedProducts(prev => 
      prev.some(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    );
  };

  const createCustomBundle = () => {
    if (selectedProducts.length < 2) {
      alert('Please select at least 2 products to create a bundle');
      return;
    }
    
    const customBundle = {
      id: 'custom-bundle',
      name: 'Custom Bundle',
      description: 'Your personalized product combination',
      products: selectedProducts,
      totalPrice: selectedProducts.reduce((sum, p) => sum + p.price, 0),
      savings: Math.floor(selectedProducts.reduce((sum, p) => sum + p.price, 0) * 0.1),
      category: 'custom'
    };
    
    onBundleSelect(customBundle);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (bundles.length === 0) {
    return (
      <div className="smart-bundler">
        <h3>Smart Bundles</h3>
        <p>No bundles available with current products.</p>
      </div>
    );
  }

  return (
    <div className="smart-bundler">
      <div className="bundler-header">
        <h3>Smart Bundles</h3>
        <p>Save money with these curated product combinations</p>
      </div>

      <div className="budget-selector">
        <label htmlFor="budget">Set your budget:</label>
        <input
          id="budget"
          type="number"
          value={budget}
          onChange={(e) => setBudget(parseInt(e.target.value) || 10000)}
          className="budget-input"
        />
        <span className="budget-display">{formatPrice(budget)}</span>
      </div>

      <div className="bundles-grid">
        {bundles.map(bundle => (
          <div key={bundle.id} className="bundle-card">
            <div className="bundle-header">
              <h4>{bundle.name}</h4>
              <div className="bundle-price">
                <span className="original-price">{formatPrice(bundle.totalPrice)}</span>
                <span className="savings">Save {formatPrice(bundle.savings)}</span>
              </div>
            </div>
            
            <p className="bundle-description">{bundle.description}</p>
            
            <div className="bundle-products">
              {bundle.products.map(product => (
                <div key={product.id} className="bundle-product">
                  <span className="product-name">{product.name}</span>
                  <span className="product-price">{formatPrice(product.price)}</span>
                </div>
              ))}
            </div>
            
            <div className="bundle-actions">
              <button 
                className="select-bundle-btn"
                onClick={() => onBundleSelect(bundle)}
              >
                Select Bundle
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="custom-bundle">
        <h4>Create Custom Bundle</h4>
        <p>Select products below to create your own bundle:</p>
        
        <div className="product-selection">
          {products.map(product => (
            <label key={product.id} className="product-checkbox">
              <input
                type="checkbox"
                checked={selectedProducts.some(p => p.id === product.id)}
                onChange={() => handleProductToggle(product)}
              />
              <span className="product-info">
                <span className="product-name">{product.name}</span>
                <span className="product-price">{formatPrice(product.price)}</span>
              </span>
            </label>
          ))}
        </div>
        
        {selectedProducts.length > 0 && (
          <div className="custom-bundle-summary">
            <p>Selected: {selectedProducts.length} products</p>
            <p>Total: {formatPrice(selectedProducts.reduce((sum, p) => sum + p.price, 0))}</p>
            <button 
              className="create-bundle-btn"
              onClick={createCustomBundle}
            >
              Create Bundle
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartBundler;
