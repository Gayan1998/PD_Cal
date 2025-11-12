/**
 * Card Component
 * Purple Engineering - Pressure Drop Calculator
 */

import React from 'react';

const Card = ({ 
  children, 
  title = null,
  footer = null,
  className = '',
  onClick = null,
  hoverable = false,
}) => {
  const hoverClasses = hoverable ? 'hover:shadow-lg hover:border-purple-300 cursor-pointer transition-all duration-200' : '';
  
  return (
    <div 
      className={`card ${hoverClasses} ${className}`}
      onClick={onClick}
    >
      {title && (
        <div className="mb-4 pb-4 border-b border-gray-200">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        </div>
      )}
      <div>{children}</div>
      {footer && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
