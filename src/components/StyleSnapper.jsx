import React, { useState, useRef } from 'react';
import './StyleSnapper.css';

const StyleSnapper = ({ onThemeSelect, onImageUpload }) => {
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const themes = [
    {
      id: 'minimalist',
      name: 'Minimalist',
      description: 'Clean, simple, and uncluttered',
      keywords: ['simple', 'clean', 'white', 'neutral', 'modern'],
      color: '#f8f9fa',
      icon: '⚪'
    },
    {
      id: 'bohemian',
      name: 'Bohemian',
      description: 'Eclectic, artistic, and free-spirited',
      keywords: ['colorful', 'patterned', 'vintage', 'artistic', 'eclectic'],
      color: '#ff6b6b',
      icon: '🌺'
    },
    {
      id: 'industrial',
      name: 'Industrial',
      description: 'Raw, urban, and edgy',
      keywords: ['metal', 'concrete', 'exposed', 'urban', 'raw'],
      color: '#6c757d',
      icon: '🏭'
    },
    {
      id: 'scandinavian',
      name: 'Scandinavian',
      description: 'Cozy, functional, and nature-inspired',
      keywords: ['wood', 'cozy', 'natural', 'light', 'functional'],
      color: '#e9ecef',
      icon: '🌲'
    },
    {
      id: 'modern',
      name: 'Modern',
      description: 'Sleek, contemporary, and sophisticated',
      keywords: ['sleek', 'contemporary', 'sophisticated', 'geometric', 'polished'],
      color: '#343a40',
      icon: '🏢'
    },
    {
      id: 'vintage',
      name: 'Vintage',
      description: 'Classic, timeless, and nostalgic',
      keywords: ['classic', 'timeless', 'antique', 'retro', 'nostalgic'],
      color: '#8b4513',
      icon: '🕰️'
    },
    {
      id: 'tropical',
      name: 'Tropical',
      description: 'Bright, vibrant, and exotic',
      keywords: ['bright', 'vibrant', 'exotic', 'tropical', 'colorful'],
      color: '#28a745',
      icon: '🌴'
    },
    {
      id: 'cozy',
      name: 'Cozy',
      description: 'Warm, comfortable, and inviting',
      keywords: ['warm', 'comfortable', 'inviting', 'soft', 'textured'],
      color: '#fd7e14',
      icon: '🏠'
    }
  ];

  const handleThemeSelect = (theme) => {
    setSelectedTheme(theme);
    onThemeSelect(theme);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedImage(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      
      onImageUpload(file);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const analyzeImageTheme = () => {
    // This would typically use AI to analyze the uploaded image
    // For demo purposes, we'll return a random theme
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    setSelectedTheme(randomTheme);
    onThemeSelect(randomTheme);
  };

  return (
    <div className="style-snapper">
      <div className="style-snapper-header">
        <h3>StyleSnapper</h3>
        <p>Discover products that match your style preferences</p>
      </div>

      <div className="style-methods">
        {/* Theme Selection */}
        <div className="theme-selection">
          <h4>Choose Your Style</h4>
          <div className="themes-grid">
            {themes.map(theme => (
              <div
                key={theme.id}
                className={`theme-card ${selectedTheme?.id === theme.id ? 'selected' : ''}`}
                onClick={() => handleThemeSelect(theme)}
                style={{ '--theme-color': theme.color }}
              >
                <div className="theme-icon">{theme.icon}</div>
                <h5>{theme.name}</h5>
                <p>{theme.description}</p>
                <div className="theme-keywords">
                  {theme.keywords.slice(0, 3).map(keyword => (
                    <span key={keyword} className="keyword-tag">{keyword}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image Upload */}
        <div className="image-upload">
          <h4>Upload Room Image</h4>
          <p>Upload a photo of your space to get personalized recommendations</p>
          
          <div className="upload-area">
            {imagePreview ? (
              <div className="image-preview">
                <img src={imagePreview} alt="Uploaded room" />
                <button onClick={removeImage} className="remove-image-btn">
                  ✕
                </button>
              </div>
            ) : (
              <div 
                className="upload-placeholder"
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="upload-icon">📷</div>
                <p>Click to upload room image</p>
                <span>or drag and drop</span>
              </div>
            )}
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </div>
          
          {uploadedImage && (
            <div className="image-actions">
              <button onClick={analyzeImageTheme} className="analyze-btn">
                Analyze Style
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Selected Theme Display */}
      {selectedTheme && (
        <div className="selected-theme">
          <h4>Selected Style: {selectedTheme.name}</h4>
          <div className="theme-details">
            <div className="theme-info">
              <p>{selectedTheme.description}</p>
              <div className="all-keywords">
                <strong>Style keywords:</strong>
                {selectedTheme.keywords.map(keyword => (
                  <span key={keyword} className="keyword-tag">{keyword}</span>
                ))}
              </div>
            </div>
            <div className="theme-color-preview" style={{ backgroundColor: selectedTheme.color }}>
              {selectedTheme.icon}
            </div>
          </div>
        </div>
      )}

      {/* Style Tips */}
      <div className="style-tips">
        <h4>Style Tips</h4>
        <div className="tips-grid">
          <div className="tip-card">
            <h5>🎨 Color Harmony</h5>
            <p>Choose 2-3 main colors and stick to them throughout your space</p>
          </div>
          <div className="tip-card">
            <h5>📏 Scale & Proportion</h5>
            <p>Ensure furniture sizes are appropriate for your room dimensions</p>
          </div>
          <div className="tip-card">
            <h5>💡 Lighting Layers</h5>
            <p>Combine ambient, task, and accent lighting for the best effect</p>
          </div>
          <div className="tip-card">
            <h5>🌿 Natural Elements</h5>
            <p>Add plants and natural materials to bring life to your space</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleSnapper;
