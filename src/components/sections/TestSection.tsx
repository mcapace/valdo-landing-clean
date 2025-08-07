'use client';

import React from 'react';

const TestSection: React.FC = () => {
  return (
    <section style={{ 
      background: 'linear-gradient(45deg, #ff0000, #00ff00, #0000ff)', 
      padding: '50px 0',
      margin: '20px 0',
      minHeight: '200px'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '0 20px',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontSize: '48px', 
          color: 'white', 
          fontWeight: 'bold',
          textShadow: '2px 2px 4px black',
          marginBottom: '20px'
        }}>
          🚨 FRESH REPO TEST - THIS SHOULD BE VISIBLE 🚨
        </h1>
        <p style={{ 
          fontSize: '24px', 
          color: 'white',
          textShadow: '1px 1px 2px black'
        }}>
          If you can see this rainbow background and text, then the fresh repository is working!
        </p>
        <div style={{ 
          background: 'yellow', 
          color: 'black', 
          padding: '20px',
          margin: '20px 0',
          borderRadius: '10px',
          fontSize: '18px',
          fontWeight: 'bold'
        }}>
          This is from a completely fresh repository to test if changes are being deployed!
        </div>
      </div>
    </section>
  );
};

export default TestSection; 