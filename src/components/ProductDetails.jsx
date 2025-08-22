'use client';

import { useState, useEffect } from 'react';

export default function ProductDetails() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleBuyNow = () => {
    // Add your buy now logic here
    console.log('Buy Now clicked');
  };

  return (
    <div 
    style={{ padding: '20px' }}
      className={`bg-slate-800 bg-opacity-50 backdrop-blur-md p-8 rounded-xl border border-slate-700 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
    >
      <h2 className="text-3xl font-bold mb-4">TechSphere Pro</h2>
      <p className="text-slate-300 mb-6">
        Experience the future of technology with our revolutionary device. Designed for excellence and crafted with precision.
      </p>
      <ul className="mb-6 space-y-2">
        <li className="flex items-center">
          <span className="text-green-400 mr-2">✓</span> Advanced neural processing
        </li>
        <li className="flex items-center">
          <span className="text-green-400 mr-2">✓</span> Quantum-level encryption
        </li>
        <li className="flex items-center">
          <span className="text-green-400 mr-2">✓</span> Holographic display technology
        </li>
        <li className="flex items-center">
          <span className="text-green-400 mr-2">✓</span> 3-year warranty
        </li>
      </ul>
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">$499</div>
        <button 
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all hover:scale-105 active:scale-95"
          onClick={handleBuyNow}
          style={{ padding: '10px 20px' }}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}