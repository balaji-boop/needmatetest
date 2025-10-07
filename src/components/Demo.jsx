import React, { useState } from 'react';
import './Demo.css';

const Demo = () => {
  const [selectedDemo, setSelectedDemo] = useState(null);

  const demos = [
    {
      id: 'back-pain',
      title: 'Back Pain While Working',
      description: 'I have back pain while working from home',
      products: [
        {
          id: '1',
          name: 'Ergonomic Office Chair',
          description: 'Comfortable chair designed to support proper posture',
          price: 15000,
          rating: 4.5,
          explanation: 'This ergonomic chair provides proper lumbar support and adjustable height to reduce back pain during long work sessions.',
          source: 'Amazon',
          affiliateLink: '#'
        },
        {
          id: '2',
          name: 'Lumbar Support Pillow',
          description: 'Memory foam pillow for lower back support',
          price: 2500,
          rating: 4.3,
          explanation: 'This lumbar support pillow helps maintain proper spinal alignment and reduces strain on your lower back.',
          source: 'Flipkart',
          affiliateLink: '#'
        }
      ]
    },
    {
      id: 'dull-room',
      title: 'Room Looks Dull',
      description: 'My room looks dull and boring',
      products: [
        {
          id: '3',
          name: 'LED Strip Lights',
          description: 'Color-changing LED strips to brighten your space',
          price: 800,
          rating: 4.2,
          explanation: 'These LED strips can transform your room with ambient lighting and create a more vibrant, welcoming atmosphere.',
          source: 'Amazon',
          affiliateLink: '#'
        },
        {
          id: '4',
          name: 'Wall Art Set',
          description: 'Modern canvas prints to add personality',
          price: 1200,
          rating: 4.4,
          explanation: 'Beautiful wall art can instantly transform a dull room into a space that reflects your personality and style.',
          source: 'Flipkart',
          affiliateLink: '#'
        }
      ]
    },
    {
      id: 'sleep-issues',
      title: 'Can\'t Sleep Well',
      description: 'I can\'t sleep well at night',
      products: [
        {
          id: '5',
          name: 'Memory Foam Pillow',
          description: 'Contoured pillow for better sleep quality',
          price: 2500,
          rating: 4.3,
          explanation: 'This memory foam pillow contours to your head and neck, providing optimal support for better sleep quality.',
          source: 'Amazon',
          affiliateLink: '#'
        },
        {
          id: '6',
          name: 'Sleep Mask',
          description: 'Light-blocking mask for deeper sleep',
          price: 500,
          rating: 4.1,
          explanation: 'This sleep mask blocks out light completely, helping you fall asleep faster and stay asleep longer.',
          source: 'Flipkart',
          affiliateLink: '#'
        }
      ]
    }
  ];

  return (
    <div className="demo">
      <div className="demo-header">
        <h2>Try NeedMate Demo</h2>
        <p>Click on any problem below to see how NeedMate finds solutions:</p>
      </div>

      <div className="demo-problems">
        {demos.map((demo) => (
          <button
            key={demo.id}
            className={`demo-problem ${selectedDemo === demo.id ? 'active' : ''}`}
            onClick={() => setSelectedDemo(selectedDemo === demo.id ? null : demo.id)}
          >
            <h3>{demo.title}</h3>
            <p>"{demo.description}"</p>
          </button>
        ))}
      </div>

      {selectedDemo && (
        <div className="demo-results">
          <h3>AI Analysis & Recommendations:</h3>
          <div className="demo-products">
            {demos.find(d => d.id === selectedDemo)?.products.map((product) => (
              <div key={product.id} className="demo-product">
                <h4>{product.name}</h4>
                <p className="price">₹{product.price.toLocaleString()}</p>
                <p className="description">{product.description}</p>
                <div className="explanation">
                  <strong>Why this helps:</strong> {product.explanation}
                </div>
                <div className="rating">
                  {'★'.repeat(Math.floor(product.rating))} ({product.rating}/5)
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Demo;
