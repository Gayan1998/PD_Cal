/**
 * Calculator Service
 * Purple Engineering - Pressure Drop Calculator
 */

import api from './api';

const calculatorService = {
  /**
   * Get all strainer types
   */
  getStrainerTypes: async () => {
    const response = await api.get('/strainer-types/read.php');
    return response.data;
  },

  /**
   * Get all strainers
   */
  getAllStrainers: async () => {
    const response = await api.get('/strainers/read-by-type.php');
    return response.data;
  },

  /**
   * Get strainers by type
   */
  getStrainersByType: async (typeId) => {
    const response = await api.get(`/strainers/read-by-type.php?type_id=${typeId}`);
    return response.data;
  },

  /**
   * Get strainer sizes by strainer
   */
  getStrainerSizes: async (strainerId) => {
    const response = await api.get(`/strainer-sizes/read-by-strainer.php?strainer_id=${strainerId}`);
    return response.data;
  },

  /**
   * Get all screen types
   */
  getScreenTypes: async () => {
    const response = await api.get('/screen-types/read.php');
    return response.data;
  },

  /**
   * Get setting by key
   */
  getSetting: async (key) => {
    const response = await api.get(`/settings/read.php?key=${key}`);
    return response.data;
  },

  /**
   * Calculate pressure drop
   */
  calculate: async (data) => {
    const response = await api.post('/calculator/calculate.php', data);
    return response.data;
  },
};

export default calculatorService;
