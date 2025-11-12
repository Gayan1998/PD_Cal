/**
 * Validation Utilities
 * Purple Engineering - Pressure Drop Calculator
 */

export const validateRequired = (value, fieldName = 'Field') => {
  if (!value || value.toString().trim() === '') {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateNumber = (value, fieldName = 'Field') => {
  if (isNaN(value) || value === '') {
    return `${fieldName} must be a number`;
  }
  return null;
};

export const validatePositiveNumber = (value, fieldName = 'Field') => {
  const numError = validateNumber(value, fieldName);
  if (numError) return numError;
  
  if (parseFloat(value) <= 0) {
    return `${fieldName} must be greater than zero`;
  }
  return null;
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Invalid email address';
  }
  return null;
};

export const validateForm = (data, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = data[field];
    
    if (rule.required) {
      const error = validateRequired(value, rule.label);
      if (error) {
        errors[field] = error;
        return;
      }
    }
    
    if (rule.type === 'number' && value !== '') {
      const error = validateNumber(value, rule.label);
      if (error) {
        errors[field] = error;
        return;
      }
    }
    
    if (rule.type === 'positiveNumber' && value !== '') {
      const error = validatePositiveNumber(value, rule.label);
      if (error) {
        errors[field] = error;
      }
    }
  });
  
  return Object.keys(errors).length > 0 ? errors : null;
};
