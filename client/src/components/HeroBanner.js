
  import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, MessageCircle } from 'lucide-react';

const HeroBanner = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/category/electronics');
  };

  const handleLogin = () => {
    alert('Login functionality coming soon!');
  };

  return (
    <div className="bg-gradient-to-r from-teal-100 to-white rounded-2xl p-8 mb-8 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Latest trending Electronic items
          </h1>
          <button
            onClick={handleLearnMore}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Learn more
          </button>
        </div>
        <div className="relative">
          <div className="flex space-x-4">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop"
              alt="Headphones"
              className="w-32 h-32 object-cover rounded-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop"
              alt="Smartphone"
              className="w-32 h-32 object-cover rounded-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop"
              alt="Laptop"
              className="w-32 h-32 object-cover rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="absolute right-4 top-4 space-y-4">
        <div className="bg-blue-600 text-white p-4 rounded-lg">
          <p className="text-sm mb-2">Hi, user let's get started</p>
          <button
            onClick={handleLogin}
            className="bg-white text-blue-600 px-4 py-2 rounded text-sm font-semibold hover:bg-gray-100 transition-colors"
          >
            Log in
          </button>
        </div>
        <div className="bg-orange-500 text-white p-4 rounded-lg">
          <p className="text-sm">$5 off with a new supplier</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-700">Send quotes with another professional</p>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;