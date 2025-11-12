/**
 * Footer Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-xl font-bold">Purple Engineering</h3>
            <p className="text-gray-400 text-sm mt-1">Excellence in Filtration Solutions</p>
          </div>
          <div className="text-center md:text-right text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Purple Engineering. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
