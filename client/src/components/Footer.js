import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Youtube, Apple, Play } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed with email: ${email}`);
    setEmail('');
  };

  return (
    <footer className="bg-gray-100 text-gray-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Newsletter Subscription */}
        <div className="text-center mb-8">
          <h3 className="text-lg font-semibold mb-2">Subscribe on our newsletter</h3>
          <p className="text-sm mb-4">Get daily news on upcoming offers from many suppliers all over the world</p>
          <form onSubmit={handleSubscribe} className="flex justify-center items-center space-x-2">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-lg font-bold text-gray-900">Brand</span>
            </div>
            <p className="text-sm mb-4 max-w-xs">
              Best information about the company goes here but now lorem ipsum is
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Find store</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Categories</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Blogs</a></li>
            </ul>
          </div>

          {/* Partnership */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Partnership</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">About Us</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Find store</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Categories</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Blogs</a></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Money Refund</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Shipping</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Contact us</a></li>
            </ul>
          </div>

          {/* For users */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For users</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Login</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Register</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">Settings</a></li>
              <li><a href="#" className="text-sm hover:text-blue-600 transition-colors">My Orders</a></li>
            </ul>
          </div>

          {/* Get app */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get app</h3>
            <div className="space-y-2">
              <a href="#" className="flex items-center justify-center space-x-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm">
                <Apple className="h-5 w-5" />
                <span>Download on the App Store</span>
              </a>
              <a href="#" className="flex items-center justify-center space-x-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors text-sm">
                <Play className="h-5 w-5" />
                <span>Get it on Google Play</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and Language */}
        <div className="text-center pt-6 border-t border-gray-300 text-xs sm:text-sm">
          <p>© 2023 Ecommerce.</p>
          <div className="mt-2 flex justify-center items-center space-x-2">
            <span className="text-gray-500">English</span>
            <span className="inline-block w-5 h-5 bg-gray-300 rounded-full"></span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;