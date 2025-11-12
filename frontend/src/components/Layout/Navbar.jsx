/**
 * Navbar Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-purple-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-purple-600">PE</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Purple Engineering</h1>
              <p className="text-sm text-purple-200">Pressure Drop Calculator</p>
            </div>
          </Link>

          {/* Admin Link */}
          <Link
            to="/admin/login"
            className="text-purple-200 hover:text-white text-sm font-medium transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
