import React, { useState } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import ProductGrid from './components/ProductGrid';
import ProductFilters from './components/ProductFilters';
import SmartBundler from './components/SmartBundler';
import StyleSnapper from './components/StyleSnapper';
import LoadingSpinner from './components/LoadingSpinner';
import Demo from './components/Demo';
import useWishlist from './hooks/useWishlist';
import aiService from './services/aiService';
import imageService from './services/imageService';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentQuery, setCurrentQuery] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const handleSendMessage = async (message) => {
    setIsLoading(true);
    setCurrentQuery(message);
    setProducts([]);

    try {
      // Analyze user intent
      const intent = await aiService.analyzeIntent(message);
      
      // Generate product recommendations
      const recommendations = await aiService.generateRecommendations(intent);
      
      // Enhance recommendations with explanations
      let enhancedProducts = await Promise.all(
        recommendations.map(async (product) => ({
          ...product,
          explanation: await aiService.generateExplanation(product, intent.problem)
        }))
      );

      // Try to enrich with images (if SERPAPI key configured)
      enhancedProducts = await imageService.enrichProductsWithImages(enhancedProducts);

      setProducts(enhancedProducts);
      setFilteredProducts(enhancedProducts);
    } catch (error) {
      console.error('Error processing request:', error);
      // Show error message to user
      const errorProduct = {
        id: 'error',
        name: 'Error',
        description: 'Sorry, we encountered an error processing your request. Please try again.',
        price: 0,
        rating: 0,
        explanation: 'There was a technical issue. Please check your internet connection and try again.',
        source: 'System',
        affiliateLink: '#'
      };
      setProducts([errorProduct]);
      setFilteredProducts([errorProduct]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (filters) => {
    let filtered = [...products];

    // Price filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && 
      product.price <= filters.priceRange[1]
    );

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.some(category => 
          product.category && product.category.toLowerCase().includes(category.toLowerCase())
        )
      );
    }

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter(product => 
        filters.brands.some(brand => 
          product.brand && product.brand.toLowerCase().includes(brand.toLowerCase())
        )
      );
    }

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => 
        product.rating >= filters.rating
      );
    }

    setFilteredProducts(filtered);
  };

  const handleClearFilters = () => {
    setFilteredProducts(products);
  };

  const handleBundleSelect = (bundle) => {
    // Add bundle products to wishlist
    bundle.products.forEach(product => {
      if (!wishlist.some(item => item.id === product.id)) {
        addToWishlist(product);
      }
    });
    alert(`Bundle "${bundle.name}" added to wishlist! Save ₹${bundle.savings.toLocaleString()}`);
  };

  const handleThemeSelect = (theme) => {
    // Filter products based on theme keywords
    const themeProducts = products.filter(product => 
      theme.keywords.some(keyword => 
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword)
      )
    );
    setFilteredProducts(themeProducts);
    setActiveTab('products');
  };

  const handleImageUpload = (file) => {
    // In a real app, this would analyze the image with AI
    console.log('Image uploaded:', file.name);
    // For demo, we'll just show a message
    alert('Image uploaded! In a real app, this would analyze your room style and suggest matching products.');
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <ChatInterface 
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
        
        {currentQuery && (
          <div className="query-display">
            <h3>Your request:</h3>
            <p>"{currentQuery}"</p>
          </div>
        )}

        {isLoading ? (
          <LoadingSpinner message="Analyzing your needs and finding the perfect solutions..." />
        ) : products.length > 0 ? (
          <div className="results-container">
            <div className="tabs">
              <button 
                className={`tab ${activeTab === 'products' ? 'active' : ''}`}
                onClick={() => setActiveTab('products')}
              >
                Products
              </button>
              <button 
                className={`tab ${activeTab === 'bundles' ? 'active' : ''}`}
                onClick={() => setActiveTab('bundles')}
              >
                Smart Bundles
              </button>
              <button 
                className={`tab ${activeTab === 'style' ? 'active' : ''}`}
                onClick={() => setActiveTab('style')}
              >
                StyleSnapper
              </button>
            </div>

            {activeTab === 'products' && (
              <div className="products-section">
                <div className="products-layout">
                  <div className="filters-sidebar">
                    <ProductFilters 
                      products={products}
                      onFilterChange={handleFilterChange}
                      onClearFilters={handleClearFilters}
                    />
                  </div>
                  <div className="products-main">
                    <ProductGrid 
                      products={filteredProducts}
                      onAddToWishlist={addToWishlist}
                      onRemoveFromWishlist={removeFromWishlist}
                      wishlist={wishlist}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'bundles' && (
              <SmartBundler 
                products={products}
                onBundleSelect={handleBundleSelect}
              />
            )}

            {activeTab === 'style' && (
              <StyleSnapper 
                onThemeSelect={handleThemeSelect}
                onImageUpload={handleImageUpload}
              />
            )}
          </div>
        ) : (
          <Demo />
        )}
      </main>
    </div>
  );
}

export default App;
