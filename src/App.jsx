import React from 'react';
import './index.css';

function App() {
  const handleClick = () => {
    alert('Hello from your new Mobile-First PWA!');
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Hello World</h1>
        <p className="subtitle">
          Welcome to your stunning, mobile-first Progressive Web App.
        </p>
        <button className="button" onClick={handleClick}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
