/**
 * Admin Service
 * Purple Engineering - Pressure Drop Calculator
 */

import api from './api';

const adminService = {
  // Strainer Types
  createStrainerType: async (data) => {
    const response = await api.post('/strainer-types/create.php', data);
    return response.data;
  },

  updateStrainerType: async (data) => {
    const response = await api.put('/strainer-types/update.php', data);
    return response.data;
  },

  deleteStrainerType: async (id) => {
    const response = await api.delete('/strainer-types/delete.php', { data: { id } });
    return response.data;
  },

  // Strainer Sizes
  getAllStrainerSizes: async () => {
    const response = await api.get('/strainer-sizes/read.php');
    return response.data;
  },

  createStrainerSize: async (data) => {
    const response = await api.post('/strainer-sizes/create.php', data);
    return response.data;
  },

  updateStrainerSize: async (data) => {
    const response = await api.put('/strainer-sizes/update.php', data);
    return response.data;
  },

  deleteStrainerSize: async (id) => {
    const response = await api.delete('/strainer-sizes/delete.php', { data: { id } });
    return response.data;
  },

  // Strainers (Models)
  createStrainer: async (data) => {
    const response = await api.post('/strainers/create.php', data);
    return response.data;
  },

  updateStrainer: async (data) => {
    const response = await api.put('/strainers/update.php', data);
    return response.data;
  },

  deleteStrainer: async (id) => {
    const response = await api.delete('/strainers/delete.php', { data: { id } });
    return response.data;
  },

  // Screen Types
  createScreenType: async (data) => {
    const response = await api.post('/screen-types/create.php', data);
    return response.data;
  },

  updateScreenType: async (data) => {
    const response = await api.put('/screen-types/update.php', data);
    return response.data;
  },

  deleteScreenType: async (id) => {
    const response = await api.delete('/screen-types/delete.php', { data: { id } });
    return response.data;
  },

  // Settings
  getAllSettings: async () => {
    const response = await api.get('/settings/read.php');
    return response.data;
  },

  updateSetting: async (key, value) => {
    const response = await api.put('/settings/update.php', {
      setting_key: key,
      setting_value: value,
    });
    return response.data;
  },
};

export default adminService;
